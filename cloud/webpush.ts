/**
 * Web Push, with nothing but WebCrypto.
 *
 * Two standards do all the work:
 *   RFC 8292 (VAPID) — the server signs a short JWT so the push service
 *                      (Apple, Google, Mozilla) knows who is sending;
 *   RFC 8291/8188    — the message is encrypted to the phone's own key, so
 *                      the push service carries it without reading it.
 *
 * No npm package: the repo's zero-dependency rule, and the usual Node
 * library leans on Node crypto calls Deno Deploy only half supports.
 * `encryptPayload` is checked byte for byte against the worked example in
 * RFC 8291 §5 (see cloud/webpush.test.ts).
 */

export type PushSubscriptionJSON = {
  endpoint: string;
  keys: { p256dh: string; auth: string };
};

export type VapidKeys = {
  publicKey: string; // base64url, 65-byte uncompressed P-256 point
  privateKey: string; // base64url, 32-byte private scalar "d"
};

const enc = new TextEncoder();

/* Bytes backed by a plain ArrayBuffer, which is what WebCrypto and fetch
   accept under the stricter TypeScript lib types. */
type Bytes = Uint8Array<ArrayBuffer>;
const utf8 = (s: string): Bytes => new Uint8Array(enc.encode(s));

/* ---------- base64url ---------- */

export function b64u(bytes: Uint8Array | ArrayBuffer): string {
  const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let s = "";
  for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function unb64u(s: string): Bytes {
  const pad = s.length % 4 ? "=".repeat(4 - (s.length % 4)) : "";
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/") + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function concat(...parts: Uint8Array[]): Bytes {
  const n = parts.reduce((a, p) => a + p.length, 0);
  const out = new Uint8Array(n);
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
}

/* ---------- keys ---------- */

function jwkFrom(publicRaw: Bytes, d?: Bytes): JsonWebKey {
  const jwk: JsonWebKey = {
    kty: "EC",
    crv: "P-256",
    x: b64u(publicRaw.slice(1, 33)),
    y: b64u(publicRaw.slice(33, 65)),
    ext: true,
  };
  if (d) jwk.d = b64u(d);
  return jwk;
}

export async function generateVapidKeys(): Promise<VapidKeys> {
  const pair = (await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, [
    "sign",
    "verify",
  ])) as CryptoKeyPair;
  const raw = new Uint8Array(await crypto.subtle.exportKey("raw", pair.publicKey));
  const jwk = await crypto.subtle.exportKey("jwk", pair.privateKey);
  return { publicKey: b64u(raw), privateKey: jwk.d as string };
}

/* ---------- VAPID (RFC 8292) ---------- */

export async function vapidHeader(
  endpoint: string,
  keys: VapidKeys,
  subject: string,
  nowSec = Math.floor(Date.now() / 1000),
): Promise<string> {
  const aud = new URL(endpoint).origin;
  const header = b64u(utf8(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  /* Apple refuses tokens that live longer than a day; twelve hours is safe
     everywhere. */
  const claims = b64u(utf8(JSON.stringify({ aud, exp: nowSec + 12 * 3600, sub: subject })));
  const unsigned = header + "." + claims;
  const key = await crypto.subtle.importKey(
    "jwk",
    jwkFrom(unb64u(keys.publicKey), unb64u(keys.privateKey)),
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["sign"],
  );
  /* WebCrypto already returns r||s, which is exactly the JWS ES256 form. */
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, utf8(unsigned));
  return "vapid t=" + unsigned + "." + b64u(sig) + ", k=" + keys.publicKey;
}

/* ---------- payload encryption (RFC 8291 + RFC 8188 aes128gcm) ---------- */

async function hmac(key: Bytes, data: Bytes): Promise<Bytes> {
  const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
  ]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, data));
}

/* HKDF with a single output block, which is all Web Push ever needs. */
async function hkdf(salt: Bytes, ikm: Bytes, info: Bytes, len: number) {
  const prk = await hmac(salt, ikm);
  const okm = await hmac(prk, concat(info, new Uint8Array([1])));
  return okm.slice(0, len);
}

export type EncryptOptions = {
  /* Only for the RFC test: a fixed sender key pair and salt. */
  senderPrivate?: Bytes;
  senderPublic?: Bytes;
  salt?: Bytes;
};

export async function encryptPayload(
  sub: PushSubscriptionJSON,
  plaintext: Bytes,
  opts: EncryptOptions = {},
): Promise<Bytes> {
  const uaPublic = unb64u(sub.keys.p256dh);
  const authSecret = unb64u(sub.keys.auth);

  let asPrivate: CryptoKey;
  let asPublic: Bytes;
  if (opts.senderPrivate && opts.senderPublic) {
    asPublic = opts.senderPublic;
    asPrivate = await crypto.subtle.importKey(
      "jwk",
      jwkFrom(asPublic, opts.senderPrivate),
      { name: "ECDH", namedCurve: "P-256" },
      false,
      ["deriveBits"],
    );
  } else {
    const pair = (await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, [
      "deriveBits",
    ])) as CryptoKeyPair;
    asPrivate = pair.privateKey;
    asPublic = new Uint8Array(await crypto.subtle.exportKey("raw", pair.publicKey));
  }

  const uaKey = await crypto.subtle.importKey(
    "raw",
    uaPublic,
    { name: "ECDH", namedCurve: "P-256" },
    false,
    [],
  );
  const ecdhSecret = new Uint8Array(
    await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, asPrivate, 256),
  );

  const keyInfo = concat(utf8("WebPush: info\0"), uaPublic, asPublic);
  const ikm = await hkdf(authSecret, ecdhSecret, keyInfo, 32);

  const salt = opts.salt || crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, utf8("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdf(salt, ikm, utf8("Content-Encoding: nonce\0"), 12);

  /* One record: the data, then the 0x02 "last record" delimiter. */
  const padded = concat(plaintext, new Uint8Array([2]));
  const aes = await crypto.subtle.importKey("raw", cek, { name: "AES-GCM" }, false, ["encrypt"]);
  const cipher = new Uint8Array(
    await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, aes, padded),
  );

  const rs = new Uint8Array([0, 0, 16, 0]); // record size 4096
  return concat(salt, rs, new Uint8Array([asPublic.length]), asPublic, cipher);
}

/* ---------- send ---------- */

export type SendResult = { ok: boolean; status: number; gone: boolean; error?: string };

export async function sendPush(
  sub: PushSubscriptionJSON,
  message: unknown,
  keys: VapidKeys,
  subject: string,
  ttlSec = 24 * 3600,
): Promise<SendResult> {
  try {
    const body = await encryptPayload(sub, utf8(JSON.stringify(message)));
    const res = await fetch(sub.endpoint, {
      method: "POST",
      headers: {
        Authorization: await vapidHeader(sub.endpoint, keys, subject),
        "Content-Encoding": "aes128gcm",
        "Content-Type": "application/octet-stream",
        TTL: String(ttlSec),
        Urgency: "high",
      },
      body,
    });
    const text = res.ok ? "" : (await res.text()).slice(0, 300);
    /* 404/410: the phone unsubscribed or the app was deleted. Forget it. */
    return { ok: res.ok, status: res.status, gone: res.status === 404 || res.status === 410, error: text };
  } catch (e) {
    return { ok: false, status: 0, gone: false, error: String((e as Error)?.message || e) };
  }
}
