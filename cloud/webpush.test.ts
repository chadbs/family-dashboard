/**
 * deno test cloud/webpush.test.ts
 *
 * The encryption is checked against the worked example in RFC 8291 §5: same
 * keys, same salt, so the output must match to the byte. The VAPID token is
 * checked by verifying its signature with the public key.
 */
import { b64u, encryptPayload, generateVapidKeys, unb64u, vapidHeader } from "./webpush.ts";

function assertEq(a: unknown, b: unknown, msg: string) {
  if (a !== b) throw new Error(msg + "\n  got:  " + a + "\n  want: " + b);
}

Deno.test("aes128gcm matches RFC 8291 section 5", async () => {
  const sub = {
    endpoint: "https://push.example.net/push/JzLQ3raZJfFBR0aqvOMsLrt54w4rJUsV",
    keys: {
      p256dh:
        "BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4",
      auth: "BTBZMqHH6r4Tts7J_aSIgg",
    },
  };
  const out = await encryptPayload(
    sub,
    new TextEncoder().encode("When I grow up, I want to be a watermelon"),
    {
      senderPrivate: unb64u("yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw"),
      senderPublic: unb64u(
        "BP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A8",
      ),
      salt: unb64u("DGv6ra1nlYgDCS1FRnbzlw"),
    },
  );
  assertEq(
    b64u(out),
    "DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN",
    "ciphertext differs from the RFC",
  );
});

Deno.test("VAPID token verifies with the public key", async () => {
  const keys = await generateVapidKeys();
  const header = await vapidHeader(
    "https://web.push.apple.com/abc",
    keys,
    "https://solanyk-house.chadbs.deno.net",
  );
  const m = header.match(/^vapid t=([^,]+), k=(.+)$/);
  if (!m) throw new Error("bad header " + header);
  assertEq(m[2], keys.publicKey, "k= must be the public key");
  const [h, c, s] = m[1].split(".");
  const claims = JSON.parse(new TextDecoder().decode(unb64u(c)));
  assertEq(claims.aud, "https://web.push.apple.com", "aud is the push service origin");
  const pub = await crypto.subtle.importKey(
    "raw",
    unb64u(keys.publicKey),
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["verify"],
  );
  const ok = await crypto.subtle.verify(
    { name: "ECDSA", hash: "SHA-256" },
    pub,
    unb64u(s),
    new TextEncoder().encode(h + "." + c),
  );
  assertEq(ok, true, "signature must verify");
});
