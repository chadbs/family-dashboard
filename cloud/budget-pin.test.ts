/**
 * deno test -A --unstable-kv cloud/budget-pin.test.ts
 *
 * The digits below are a test fixture, not the family's PIN.
 */
import { createFamily } from "./family.ts";

function eq(a: unknown, b: unknown, msg: string) {
  if (JSON.stringify(a) !== JSON.stringify(b)) {
    throw new Error(msg + "\n got:  " + JSON.stringify(a) + "\n want: " + JSON.stringify(b));
  }
}

const PIN = "2468";
const NEXT = "1357";
const IP = "203.0.113.10";

function setup(kv: Deno.Kv) {
  const isObj = (v: unknown): v is Record<string, unknown> =>
    v !== null && typeof v === "object" && !Array.isArray(v);
  const fam = createFamily({
    kv,
    json: (b, s = 200) => new Response(JSON.stringify(b), { status: s }),
    isObj,
    bumpVersion: async () => "1",
    merge: (t, p) => ({ ...(isObj(t) ? t : {}), ...p }),
  });
  async function call(method: string, path: string, opts: { pin?: string; token?: string; body?: unknown; ip?: string } = {}) {
    const headers: Record<string, string> = {};
    if (opts.pin) headers["x-budget-pin"] = opts.pin;
    if (opts.token) headers["x-budget-token"] = opts.token;
    if (opts.ip) headers["x-forwarded-for"] = opts.ip;
    const init: RequestInit = { method, headers };
    if (opts.body !== undefined) {
      headers["content-type"] = "application/json";
      init.body = JSON.stringify(opts.body);
    }
    const res = await fam.handle(new Request("http://x" + path, init), new URL("http://x" + path));
    if (!res) throw new Error("no response for " + method + " " + path);
    const text = await res.text();
    let json: Record<string, unknown> = {};
    try {
      json = text ? JSON.parse(text) : {};
    } catch {
      json = { raw: text };
    }
    return { status: res.status, json };
  }
  return { call };
}

Deno.test("budget document stays closed until the PIN, then a token can read it", async () => {
  const path = await Deno.makeTempFile({ suffix: ".kv" });
  const kv = await Deno.openKv(path);
  try {
    const { call } = setup(kv);
    eq((await call("GET", "/api/budget/pin")).json, { set: false }, "no pin yet");

    const blocked = await call("POST", "/api/budget", {
      body: { months: [{ m: "2026-01", out: 1 }] },
    });
    eq(blocked.status, 401, "post without a pin is rejected");
    eq((await kv.get(["hub", "docs", "budget"])).value, null, "rejected post wrote nothing");

    eq((await call("GET", "/api/budget")).status, 401, "get without a pin is rejected");
    eq((await call("GET", "/api/budget/meta")).status, 401, "meta without a pin is rejected");

    eq((await call("POST", "/api/budget/pin", { body: { pin: "12" } })).json.error, "pin must be 4 digits", "shape");
    eq((await call("POST", "/api/budget/pin", { body: { pin: PIN }, ip: IP })).json, { ok: true, set: true }, "first set");
    eq((await call("GET", "/api/budget/pin")).json, { set: true }, "now set");

    const stored = (await kv.get<Record<string, unknown>>(["budget", "pin"])).value!;
    if (!stored.salt || !stored.hash || stored.pin) throw new Error("kv record should be a salted hash, not the pin");
    if (JSON.stringify(stored).includes(PIN)) throw new Error("the pin digits leaked into the kv record");

    eq((await call("POST", "/api/budget/pin", { body: { pin: NEXT }, ip: IP })).json.error, "current pin required", "change needs the current pin");

    const summary = {
      months: [{ m: "2026-01", in: 10, out: 4 }],
      categories: [{ name: "Groceries", avg: 4, total: 4 }],
      byMonth: { "2026-01": { Groceries: 4 } },
      flags: [],
      plan: { spend: 100, save: 50 },
      source: "test",
    };
    eq((await call("POST", "/api/budget", { body: summary, ip: IP })).status, 401, "post still needs the pin");
    const posted = await call("POST", "/api/budget", { pin: PIN, body: summary, ip: IP });
    eq(posted.json, { ok: true, months: 1 }, "posted");

    const plan = await call("POST", "/api/budget/plan", {
      pin: PIN,
      ip: IP,
      body: { planOverride: { spend: 80, save: 20 } },
    });
    eq(plan.json.planOverride, { spend: 80, save: 20 }, "plan saved");

    const again = {
      ...summary,
      months: [{ m: "2026-01", in: 10, out: 5 }, { m: "2026-02", in: 10, out: 6 }],
      planOverride: { spend: 1, save: 1 },
    };
    await call("POST", "/api/budget", { pin: PIN, body: again, ip: IP });
    const doc = (await kv.get<Record<string, unknown>>(["hub", "docs", "budget"])).value!;
    eq(doc.planOverride, { spend: 80, save: 20 }, "ledger refresh keeps the family's plan");
    eq((doc.months as unknown[]).length, 2, "months replaced");

    const read = await call("GET", "/api/budget", { pin: PIN, ip: IP });
    eq(read.status, 200, "get with pin");
    eq((read.json.months as unknown[]).length, 2, "get returns the document");
    eq((await call("GET", "/api/budget/meta", { pin: PIN, ip: IP })).json.source, undefined, "meta has no extra fields");
    const meta = await call("GET", "/api/budget/meta", { pin: PIN, ip: IP });
    eq(meta.json.updatedAt, null, "meta updatedAt");

    const unlocked = await call("POST", "/api/budget/unlock", { pin: PIN, ip: IP });
    eq(unlocked.status, 200, "unlock");
    const token = String(unlocked.json.token || "");
    if (token.length < 20) throw new Error("token missing");
    eq((unlocked.json.budget as { months: unknown[] }).months.length, 2, "unlock returns the document");

    const viaToken = await call("GET", "/api/budget", { token });
    eq((viaToken.json.months as unknown[]).length, 2, "token reads");

    eq((await call("POST", "/api/budget/lock", { token })).json.ok, true, "lock");
    eq((await call("GET", "/api/budget", { token })).status, 401, "locked token is dead");

    const changed = await call("POST", "/api/budget/pin", { body: { pin: NEXT, currentPin: PIN }, ip: IP });
    eq(changed.json, { ok: true, set: true }, "changed");
    eq((await call("GET", "/api/budget", { pin: PIN, ip: IP })).status, 401, "old pin is dead");
    eq((await call("GET", "/api/budget", { pin: NEXT, ip: IP })).status, 200, "new pin works");
  } finally {
    kv.close();
    await Deno.remove(path).catch(() => {});
  }
});

Deno.test("five wrong pins lock that IP out for a few minutes", async () => {
  const path = await Deno.makeTempFile({ suffix: ".kv" });
  const kv = await Deno.openKv(path);
  try {
    const { call } = setup(kv);
    const ip = "203.0.113.50";
    eq((await call("POST", "/api/budget/pin", { body: { pin: PIN }, ip })).json.ok, true, "set");
    for (let i = 0; i < 4; i++) {
      const res = await call("POST", "/api/budget/unlock", { pin: "0000", ip });
      eq(res.status, 401, "wrong " + (i + 1));
      eq(res.json.error, "wrong pin", "still guessing");
    }
    const fifth = await call("POST", "/api/budget/unlock", { pin: "0000", ip });
    eq(fifth.status, 429, "fifth wrong locks");
    eq(fifth.json.error, "too many tries", "lock error");
    const during = await call("GET", "/api/budget", { pin: PIN, ip });
    eq(during.status, 429, "right pin waits too");

    for await (const e of kv.list<{ fails: number; until: number }>({ prefix: ["budget", "lock"] })) {
      await kv.set(e.key, { fails: 0, until: Date.now() - 1000 });
    }
    eq((await call("GET", "/api/budget", { pin: PIN, ip })).status, 200, "after the window the pin works");
  } finally {
    kv.close();
    await Deno.remove(path).catch(() => {});
  }
});
