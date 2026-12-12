/**
 * deno test -A --unstable-kv cloud/family.test.ts
 *
 * End to end without a phone: a reminder is written, comes due, and the
 * push that goes out is caught, its VAPID signature verified, and its body
 * decrypted with the "phone's" private key. Plus the Michigan-time maths.
 */
import { createFamily, nextOccurrence, upcomingEvents, zoned, zonedToUtc } from "./family.ts";
import { b64u, unb64u } from "./webpush.ts";

function eq(a: unknown, b: unknown, msg: string) {
  if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(msg + "\n got:  " + JSON.stringify(a) + "\n want: " + JSON.stringify(b));
}

Deno.test("zonedToUtc handles both sides of DST", () => {
  eq(new Date(zonedToUtc(2026, 12, 12, 7, 0)).toISOString(), "2026-12-12T12:00:00.000Z", "EST is UTC-5");
  eq(new Date(zonedToUtc(2026, 7, 4, 7, 0)).toISOString(), "2026-07-04T11:00:00.000Z", "EDT is UTC-4");
  const z = zoned(Date.parse("2027-03-14T12:30:00Z")); // the morning clocks spring forward
  eq([z.hh, z.mm], [8, 30], "after spring-forward");
});

Deno.test("nextOccurrence: once, weekdays, weekly, monthly on the 31st", () => {
  const now = Date.parse("2026-12-12T15:00:00Z"); // Sat 10am in Michigan
  eq(nextOccurrence({ date: "2026-12-12", time: "09:00", repeat: "none" }, now), null, "past one-off");
  eq(new Date(nextOccurrence({ date: "2026-12-12", time: "18:30", repeat: "none" }, now)!).toISOString(), "2026-12-12T23:30:00.000Z", "tonight");
  eq(new Date(nextOccurrence({ date: "2026-12-01", time: "07:00", repeat: "weekdays" }, now)!).toISOString(), "2026-12-14T12:00:00.000Z", "Saturday → Monday");
  eq(new Date(nextOccurrence({ date: "2026-12-01", time: "07:00", repeat: "weekly" }, now)!).toISOString(), "2026-12-15T12:00:00.000Z", "every Tuesday");
  eq(new Date(nextOccurrence({ date: "2027-01-31", time: "08:00", repeat: "monthly" }, Date.parse("2027-02-01T00:00:00Z"))!).toISOString(), "2027-02-28T13:00:00.000Z", "31st → end of February");
});

Deno.test("calendar: a TZID event and an all-day event land on the right day", () => {
  const ics = [
    "BEGIN:VCALENDAR",
    "BEGIN:VEVENT", "SUMMARY:Dentist", "DTSTART;TZID=America/New_York:20261215T150000", "END:VEVENT",
    "BEGIN:VEVENT", "SUMMARY:Church supper", "DTSTART;VALUE=DATE:20261220", "END:VEVENT",
    "BEGIN:VEVENT", "SUMMARY:Choir", "DTSTART:20261203T010000Z", "RRULE:FREQ=WEEKLY;BYDAY=WE", "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const ev = upcomingEvents(ics, Date.parse("2026-12-12T15:00:00Z"), 10);
  const dentist = ev.find((e) => e.title === "Dentist")!;
  eq([dentist.date, dentist.time], ["2026-12-15", "15:00"], "dentist at 3pm local");
  eq(ev.find((e) => e.title === "Church supper")!.time, null, "all-day has no time");
  /* 01:00Z Thursday is 8pm Wednesday in Michigan. */
  eq(ev.filter((e) => e.title === "Choir").map((e) => e.date + " " + e.time), ["2026-12-16 20:00"], "choir Wednesdays 8pm");
});

/* A fake phone: an ECDH key pair and an auth secret, plus decryption. */
async function fakePhone() {
  const pair = (await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"])) as CryptoKeyPair;
  const pub = new Uint8Array(await crypto.subtle.exportKey("raw", pair.publicKey));
  const auth = crypto.getRandomValues(new Uint8Array(16));
  const hmac = async (k: Uint8Array, d: Uint8Array) =>
    new Uint8Array(await crypto.subtle.sign("HMAC", await crypto.subtle.importKey("raw", k as Uint8Array<ArrayBuffer>, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]), d as Uint8Array<ArrayBuffer>));
  const cat = (...p: Uint8Array[]) => {
    const o = new Uint8Array(p.reduce((a, x) => a + x.length, 0));
    let i = 0;
    for (const x of p) { o.set(x, i); i += x.length; }
    return o;
  };
  const hk = async (salt: Uint8Array, ikm: Uint8Array, info: Uint8Array, n: number) =>
    (await hmac(await hmac(salt, ikm), cat(info, new Uint8Array([1])))).slice(0, n);
  const te = new TextEncoder();
  async function decrypt(body: Uint8Array) {
    const salt = body.slice(0, 16);
    const idlen = body[20];
    const asPub = body.slice(21, 21 + idlen);
    const cipher = body.slice(21 + idlen);
    const asKey = await crypto.subtle.importKey("raw", asPub, { name: "ECDH", namedCurve: "P-256" }, false, []);
    const secret = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: asKey }, pair.privateKey, 256));
    const ikm = await hk(auth, secret, cat(te.encode("WebPush: info\0"), pub, asPub), 32);
    const cek = await hk(salt, ikm, te.encode("Content-Encoding: aes128gcm\0"), 16);
    const nonce = await hk(salt, ikm, te.encode("Content-Encoding: nonce\0"), 12);
    const aes = await crypto.subtle.importKey("raw", cek as Uint8Array<ArrayBuffer>, { name: "AES-GCM" }, false, ["decrypt"]);
    const plain = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: nonce as Uint8Array<ArrayBuffer> }, aes, cipher));
    if (plain[plain.length - 1] !== 2) throw new Error("missing last-record delimiter");
    return JSON.parse(new TextDecoder().decode(plain.slice(0, -1)));
  }
  return { sub: { endpoint: "https://push.example.test/send/" + b64u(auth), keys: { p256dh: b64u(pub), auth: b64u(auth) } }, decrypt };
}

Deno.test("a due reminder and a new note reach the right phone, encrypted and signed", async () => {
  const path = await Deno.makeTempFile({ suffix: ".kv" });
  const kv = await Deno.openKv(path);
  const realFetch = globalThis.fetch;
  const caught: Array<{ url: string; headers: Headers; body: Uint8Array }> = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (!url.startsWith("https://push.example.test/")) return realFetch(input, init);
    caught.push({ url, headers: new Headers(init?.headers), body: new Uint8Array(init!.body as Uint8Array) });
    return new Response(null, { status: 201 });
  }) as typeof fetch;

  try {
    const isObj = (v: unknown): v is Record<string, unknown> => v !== null && typeof v === "object" && !Array.isArray(v);
    const fam = createFamily({
      kv,
      json: (b, s = 200) => new Response(JSON.stringify(b), { status: s }),
      isObj,
      bumpVersion: async () => "1",
      merge: (t, p) => ({ ...(t as object), ...p }),
    });
    const kenzie = await fakePhone();
    const chad = await fakePhone();
    const post = (p: string, b: unknown) =>
      fam.handle(new Request("http://x" + p, { method: "POST", body: JSON.stringify(b) }), new URL("http://x" + p));
    eq((await (await post("/api/push/subscribe", { person: "Kenzie", subscription: kenzie.sub }))!.json()).ok, true, "subscribe Kenzie");
    eq((await (await post("/api/push/subscribe", { person: "Chad", subscription: chad.sub }))!.json()).ok, true, "subscribe Chad");

    /* A reminder for Kenzie, due a minute ago (as if it was just set for now). */
    const z = zoned(Date.now() + 60000);
    const date = z.y + "-" + String(z.m).padStart(2, "0") + "-" + String(z.d).padStart(2, "0");
    const time = String(z.hh).padStart(2, "0") + ":" + String(z.mm).padStart(2, "0");
    await kv.set(["hub", "colls", "reminders", "r1"], { text: "Call the pediatrician", who: "Kenzie", date, time, repeat: "daily" });
    await fam.afterItemWrite("reminders", "r1", false, "set");
    const sched = (await kv.get<Record<string, unknown>>(["hub", "colls", "reminders", "r1"])).value!;
    if (!sched.next) throw new Error("reminder was not scheduled");
    /* Pull it forward so it is due now. */
    const idx = (await kv.get<number>(["push", "idx", "r1"])).value!;
    await kv.atomic().delete(["push", "due", idx, "r1"]).set(["push", "due", Date.now() - 1000, "r1"], true).set(["push", "idx", "r1"], Date.now() - 1000).commit();
    await fam.tick();

    eq(caught.length, 1, "exactly one push, to Kenzie only");
    eq(caught[0].url, kenzie.sub.endpoint, "went to Kenzie's phone");
    eq(caught[0].headers.get("content-encoding"), "aes128gcm", "aes128gcm");
    const msg = await kenzie.decrypt(caught[0].body);
    eq([msg.title, msg.body], ["Reminder", "Call the pediatrician"], "payload decrypts");

    /* The JWT verifies with the key the phone subscribed with. */
    const pubKey = (await (await fam.handle(new Request("http://x/api/push/key"), new URL("http://x/api/push/key")))!.json()).publicKey;
    const m = /^vapid t=([^,]+), k=(.+)$/.exec(caught[0].headers.get("authorization")!)!;
    eq(m[2], pubKey, "k is the served public key");
    const [hh, cc, ss] = m[1].split(".");
    const vk = await crypto.subtle.importKey("raw", unb64u(pubKey), { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
    eq(await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, vk, unb64u(ss), new TextEncoder().encode(hh + "." + cc)), true, "JWT signature");

    /* Daily: rescheduled for tomorrow, and a second tick sends nothing. */
    const after = (await kv.get<Record<string, unknown>>(["hub", "colls", "reminders", "r1"])).value!;
    /* (The test pulled the due time forward, so the still-upcoming slot a
       minute from now is next; from that slot on, it is a day later.) */
    eq(after.next, sched.next, "next is the upcoming slot");
    eq(nextOccurrence(after as never, Number(after.next)), Number(after.next) + 86400000, "then tomorrow, same time");
    await fam.tick();
    eq(caught.length, 1, "no double send");

    /* A note from Chad to everyone buzzes Kenzie, not Chad. */
    await kv.set(["hub", "colls", "notes", "n1"], { text: "Picked up milk", from: "Chad", to: "all", at: Date.now() });
    await fam.afterItemWrite("notes", "n1", false, "set");
    eq(caught.length, 2, "one note push");
    eq(caught[1].url, kenzie.sub.endpoint, "note went to Kenzie");
    const note = await kenzie.decrypt(caught[1].body);
    eq([note.title, note.body], ["Note from Chad", "Picked up milk"], "note payload");

    /* An edit to an existing note does not buzz again. */
    await fam.afterItemWrite("notes", "n1", true, "patch");
    eq(caught.length, 2, "patch does not re-send");
  } finally {
    globalThis.fetch = realFetch;
    kv.close();
    await Deno.remove(path).catch(() => {});
  }
});

Deno.test("I'm at the store: pings the other phone, then items added by hand ping the shopper", async () => {
  const path = await Deno.makeTempFile({ suffix: ".kv" });
  const kv = await Deno.openKv(path);
  const realFetch = globalThis.fetch;
  const caught: Array<{ url: string; body: Uint8Array }> = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (!url.startsWith("https://push.example.test/")) return realFetch(input, init);
    caught.push({ url, body: new Uint8Array(init!.body as Uint8Array) });
    return new Response(null, { status: 201 });
  }) as typeof fetch;
  try {
    const isObj = (v: unknown): v is Record<string, unknown> => v !== null && typeof v === "object" && !Array.isArray(v);
    const fam = createFamily({ kv, json: (b, s = 200) => new Response(JSON.stringify(b), { status: s }), isObj, bumpVersion: async () => "1", merge: (t, p) => ({ ...(t as object), ...p }) });
    const kenzie = await fakePhone();
    const chad = await fakePhone();
    const post = (p: string, b: unknown) => fam.handle(new Request("http://x" + p, { method: "POST", body: JSON.stringify(b) }), new URL("http://x" + p));
    await post("/api/push/subscribe", { person: "Kenzie", subscription: kenzie.sub });
    await post("/api/push/subscribe", { person: "Chad", subscription: chad.sub });
    await kv.set(["hub", "colls", "grocery", "g0"], { name: "Milk", done: false, src: "added", at: new Date(Date.now() - 86400000).toISOString() });

    const res = await (await post("/api/trip", { person: "Chad", store: "Meijer" }))!.json();
    eq([res.ok, res.left, res.sent], [true, 1, 1], "trip started, one thing left, one push");
    eq(caught[0].url, kenzie.sub.endpoint, "start pings Kenzie");
    const start = await kenzie.decrypt(caught[0].body);
    eq(start.title, "Chad is at Meijer", "start title");
    eq(start.url, "/#grocery", "opens the list");

    const add = async (id: string, item: Record<string, unknown>) => {
      await kv.set(["hub", "colls", "grocery", id], { done: false, at: new Date().toISOString(), ...item });
      await fam.afterItemWrite("grocery", id, false, "set");
    };
    await add("g1", { name: "Eggs", src: "added", by: "Kenzie" });
    eq(caught.length, 2, "Kenzie's add pings Chad");
    eq(caught[1].url, chad.sub.endpoint, "to Chad");
    eq((await chad.decrypt(caught[1].body)).body, "Eggs", "lists the item");
    await add("g2", { name: "Bread", qty: "2 loaves", src: "added", by: "Kenzie" });
    const second = await chad.decrypt(caught[2].body);
    eq([second.title, second.body], ["Kenzie added to the list", "Eggs, Bread (2 loaves)"], "running list");
    await add("g3", { name: "Butter", src: "Weekly staples" });
    await add("g4", { name: "Coffee", src: "added", by: "Chad" });
    eq(caught.length, 3, "rebuilds and the shopper's own adds stay quiet");

    await post("/api/trip/end", {});
    await add("g5", { name: "Jam", src: "added", by: "Kenzie" });
    eq(caught.length, 3, "nothing after the trip ends");
  } finally {
    globalThis.fetch = realFetch;
    kv.close();
    await Deno.remove(path).catch(() => {});
  }
});
