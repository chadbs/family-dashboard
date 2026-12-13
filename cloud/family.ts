/**
 * The family layer: reminders that reach a phone, notes to each other, the
 * monthly budget, and the family calendar.
 *
 * Wired into main.ts with `createFamily(deps)`. Everything here is additive:
 * it never changes how the hub blob is read or written, it only reacts to
 * writes in the `reminders` and `notes` collections and serves a few
 * routes of its own.
 *
 * Routes
 *   GET  /api/push/key          the VAPID public key a phone subscribes with
 *   POST /api/push/subscribe    {person, subscription}
 *   POST /api/push/unsubscribe  {endpoint}
 *   POST /api/push/test         {person, endpoint?}  → a test notification
 *   GET  /api/push/status       devices per person, last scheduler tick
 *   GET  /api/budget/pin        {set} — whether a PIN exists. Never the PIN.
 *   POST /api/budget/pin        set the PIN, or change it with the current one
 *   POST /api/budget/unlock     {pin} or X-Budget-PIN → {token, expiresAt, budget}
 *   POST /api/budget/lock       X-Budget-Token → forget that device token
 *   POST /api/budget/plan       X-Budget-PIN or X-Budget-Token → planOverride
 *   GET  /api/budget            the ledger summary; PIN or device token required
 *   POST /api/budget            replace the summary (scripts/budget-from-ledger.js); PIN or token
 *   GET  /api/budget/meta       {sourceVersion, updatedAt}; PIN or token, so a sync can skip
 *   GET  /api/calendar          the next three weeks of the Google calendar
 *   POST /api/trip              {person, store} "I am at the store": pings the other phone
 *   POST /api/trip/end          done shopping
 *
 * Scheduling: every reminder's next firing time is kept in a KV index
 * ["push","due",ms,id]. A Deno cron ticks every minute and reads only the
 * part of that index that is already due, which is normally nothing — one
 * cheap list call. The wall display's polling also nudges a tick, so a
 * reminder still goes out if cron is ever unavailable.
 *
 * Times are the family's: America/Detroit. Deno Deploy runs in UTC, so
 * "7:00 every weekday" is turned into an instant here, DST and all.
 */

import { type PushSubscriptionJSON, b64u, generateVapidKeys, sendPush, type VapidKeys } from "./webpush.ts";

type Obj = Record<string, unknown>;

export type FamilyDeps = {
  kv: Deno.Kv;
  json: (body: unknown, status?: number) => Response;
  isObj: (v: unknown) => v is Obj;
  bumpVersion: () => Promise<string>;
  merge: (target: unknown, patch: Obj) => Obj;
};

export const TZ = "America/Detroit";
/* The people with phones. The girls appear on the wall, not in a pocket. */
export const PEOPLE = ["Chad", "Kenzie"];
const SITE = "https://solanyk-house.chadbs.deno.net";

/* ---------- time, in Michigan ---------- */

const partsFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: TZ,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
  weekday: "short",
});
const DOW: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

export function zoned(ms: number) {
  const p: Record<string, string> = {};
  for (const x of partsFmt.formatToParts(new Date(ms))) p[x.type] = x.value;
  return {
    y: +p.year,
    m: +p.month,
    d: +p.day,
    hh: +p.hour,
    mm: +p.minute,
    ss: +p.second,
    dow: DOW[p.weekday],
  };
}

/* The UTC instant at which Michigan's wall clock reads y-m-d hh:mm. */
export function zonedToUtc(y: number, m: number, d: number, hh = 0, mm = 0): number {
  const want = Date.UTC(y, m - 1, d, hh, mm);
  let t = want;
  for (let i = 0; i < 3; i++) {
    const z = zoned(t);
    const seen = Date.UTC(z.y, z.m - 1, z.d, z.hh, z.mm);
    const diff = want - seen;
    if (diff === 0) break;
    t += diff;
  }
  return t;
}

export function dayKeyOf(ms: number) {
  const z = zoned(ms);
  return z.y + "-" + String(z.m).padStart(2, "0") + "-" + String(z.d).padStart(2, "0");
}

/* ---------- reminders: when is the next one? ---------- */

export type Reminder = {
  text?: string;
  who?: string; // "Chad" | "Kenzie" | "all"
  date?: string; // YYYY-MM-DD, the first (or only) day
  time?: string; // HH:MM, 24h
  repeat?: string; // none | daily | weekdays | weekly | monthly | yearly
  done?: boolean;
  next?: number | null;
  lastFiredAt?: number;
};

function daysInMonth(y: number, m: number) {
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

export function nextOccurrence(r: Reminder, afterMs: number): number | null {
  const dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(r.date || ""));
  if (!dm) return null;
  const tm = /^(\d{1,2}):(\d{2})$/.exec(String(r.time || "8:00")) || ["", "8", "00"];
  const hh = Math.min(23, +tm[1]);
  const mi = Math.min(59, +tm[2]);
  const sy = +dm[1], sm = +dm[2], sd = +dm[3];
  const repeat = r.repeat || "none";

  if (repeat === "none") {
    const t = zonedToUtc(sy, sm, sd, hh, mi);
    return t > afterMs ? t : null;
  }

  /* Walk calendar days in "wall clock" space (a UTC Date used as a plain
     calendar), starting at whichever is later: the first day, or the day
     before `afterMs`. 400 days covers a yearly reminder. */
  const startDay = Date.UTC(sy, sm - 1, sd);
  const a = zoned(afterMs);
  const fromDay = Math.max(startDay, Date.UTC(a.y, a.m - 1, a.d) - 86400000);
  const startDow = new Date(startDay).getUTCDay();
  for (let i = 0; i < 400; i++) {
    const cal = new Date(fromDay + i * 86400000);
    const y = cal.getUTCFullYear(), m = cal.getUTCMonth() + 1, d = cal.getUTCDate();
    const dow = cal.getUTCDay();
    let hit = false;
    if (repeat === "daily") hit = true;
    else if (repeat === "weekdays") hit = dow >= 1 && dow <= 5;
    else if (repeat === "weekly") hit = dow === startDow;
    else if (repeat === "monthly") hit = d === Math.min(sd, daysInMonth(y, m));
    else if (repeat === "yearly") hit = m === sm && d === Math.min(sd, daysInMonth(y, m));
    if (!hit) continue;
    const t = zonedToUtc(y, m, d, hh, mi);
    if (t > afterMs) return t;
  }
  return null;
}

/* ---------- the calendar feed ---------- */

type IcsEvent = { title: string; dtstart: string; tzUtc: boolean; allDay: boolean; rrule?: string; exdates: string[] };

function parseIcsEvents(ics: string): IcsEvent[] {
  const lines = ics.replace(/\r\n/g, "\n").split("\n");
  const unfolded: string[] = [];
  for (const ln of lines) {
    if ((ln.startsWith(" ") || ln.startsWith("\t")) && unfolded.length) unfolded[unfolded.length - 1] += ln.slice(1);
    else unfolded.push(ln);
  }
  const events: IcsEvent[] = [];
  let cur: Partial<IcsEvent> & { exdates: string[] } | null = null;
  for (const ln of unfolded) {
    if (ln === "BEGIN:VEVENT") {
      cur = { exdates: [] };
      continue;
    }
    if (ln === "END:VEVENT") {
      if (cur && cur.title && cur.dtstart) events.push(cur as IcsEvent);
      cur = null;
      continue;
    }
    if (!cur) continue;
    const i = ln.indexOf(":");
    if (i < 0) continue;
    const key = ln.slice(0, i);
    const val = ln.slice(i + 1);
    const name = key.split(";")[0].toUpperCase();
    if (name === "SUMMARY") {
      cur.title = val.replace(/\\,/g, ",").replace(/\\n/gi, " ").replace(/\\;/g, ";").trim();
    } else if (name === "DTSTART") {
      cur.allDay = /VALUE=DATE/i.test(key) || /^\d{8}$/.test(val);
      cur.tzUtc = /Z$/.test(val);
      cur.dtstart = val;
    } else if (name === "RRULE") cur.rrule = val;
    else if (name === "EXDATE") val.split(",").forEach((v) => cur!.exdates.push(v.trim()));
  }
  return events;
}

/* An ICS time as Michigan wall-clock fields. TZID times are treated as
   local (the family's calendar is in Eastern); trailing-Z times are UTC. */
function icsWall(v: string, allDay: boolean) {
  const m = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2}))?(Z)?/.exec(v);
  if (!m) return null;
  if (allDay) return { y: +m[1], m: +m[2], d: +m[3], hh: 0, mm: 0 };
  if (m[7]) {
    const z = zoned(Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)));
    return { y: z.y, m: z.m, d: z.d, hh: z.hh, mm: z.mm };
  }
  return { y: +m[1], m: +m[2], d: +m[3], hh: +(m[4] || 0), mm: +(m[5] || 0) };
}

/* The same expansion the Surface's server.js does (DAILY/WEEKLY/MONTHLY/
   YEARLY, INTERVAL, BYDAY, UNTIL, COUNT, EXDATE), but walking calendar days
   in wall-clock space so it gives the right answer on a UTC server. */
function expand(e: IcsEvent, fromDay: number, toDay: number): Array<{ day: number; hh: number; mm: number }> {
  const s = icsWall(e.dtstart, e.allDay);
  if (!s) return [];
  const start = Date.UTC(s.y, s.m - 1, s.d);
  const out: Array<{ day: number; hh: number; mm: number }> = [];
  const push = (day: number) => {
    if (day >= fromDay && day <= toDay) out.push({ day, hh: s.hh, mm: s.mm });
  };
  if (!e.rrule) {
    push(start);
    return out;
  }
  const R: Record<string, string> = {};
  e.rrule.split(";").forEach((p) => {
    const [k, v] = p.split("=");
    if (k) R[k.toUpperCase()] = v;
  });
  const freq = (R.FREQ || "").toUpperCase();
  const interval = Math.max(1, parseInt(R.INTERVAL || "1", 10) || 1);
  const untilW = R.UNTIL ? icsWall(R.UNTIL, !/T/.test(R.UNTIL)) : null;
  const until = untilW ? Date.UTC(untilW.y, untilW.m - 1, untilW.d) : Infinity;
  const count = R.COUNT ? parseInt(R.COUNT, 10) : Infinity;
  const DOWS: Record<string, number> = { SU: 0, MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6 };
  const byday = R.BYDAY
    ? R.BYDAY.split(",").map((d) => DOWS[d.slice(-2).toUpperCase()]).filter((n) => n !== undefined)
    : null;
  const ex = new Set(
    e.exdates.map((v) => {
      const w = icsWall(v, e.allDay);
      return w ? Date.UTC(w.y, w.m - 1, w.d) : -1;
    }),
  );
  let n = 0;
  const day = 86400000;
  for (let k = 0; k < 5000; k++) {
    let cands: number[] = [];
    if (freq === "DAILY") cands = [start + k * interval * day];
    else if (freq === "WEEKLY") {
      const wk = start + k * 7 * interval * day;
      const wkDow = new Date(wk).getUTCDay();
      const days = (byday && byday.length ? byday : [wkDow]).slice().sort((a, b) => a - b);
      cands = days.map((dw) => wk + (dw - wkDow) * day);
    } else if (freq === "MONTHLY" || freq === "YEARLY") {
      const d0 = new Date(start);
      const c = freq === "MONTHLY"
        ? Date.UTC(d0.getUTCFullYear(), d0.getUTCMonth() + k * interval, d0.getUTCDate())
        : Date.UTC(d0.getUTCFullYear() + k * interval, d0.getUTCMonth(), d0.getUTCDate());
      if (new Date(c).getUTCDate() === d0.getUTCDate()) cands = [c];
    } else break;
    let stop = false;
    for (const c of cands) {
      if (c < start) continue;
      if (c > until || n >= count) {
        stop = true;
        break;
      }
      n++;
      if (!ex.has(c)) push(c);
    }
    if (stop) break;
    if (cands.length && cands[0] > toDay + 7 * day) break;
  }
  return out;
}

export function upcomingEvents(ics: string, nowMs: number, days = 21) {
  const z = zoned(nowMs);
  const fromDay = Date.UTC(z.y, z.m - 1, z.d);
  const toDay = fromDay + days * 86400000;
  const out: Array<{ title: string; date: string; time: string | null; at: number }> = [];
  for (const e of parseIcsEvents(ics)) {
    for (const o of expand(e, fromDay, toDay)) {
      const d = new Date(o.day);
      const y = d.getUTCFullYear(), m = d.getUTCMonth() + 1, dd = d.getUTCDate();
      out.push({
        title: e.title,
        date: y + "-" + String(m).padStart(2, "0") + "-" + String(dd).padStart(2, "0"),
        time: e.allDay ? null : String(o.hh).padStart(2, "0") + ":" + String(o.mm).padStart(2, "0"),
        at: e.allDay ? zonedToUtc(y, m, dd, 0, 0) : zonedToUtc(y, m, dd, o.hh, o.mm),
      });
    }
  }
  return out.sort((a, b) => a.at - b.at).slice(0, 80);
}

/* ---------- the layer itself ---------- */

async function sha256hex(s: string) {
  const b = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
  return Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
}

export function createFamily(deps: FamilyDeps) {
  const { kv, json, isObj, bumpVersion } = deps;

  /* ----- VAPID keys -----
     Deno Deploy env vars win (VAPID_PUBLIC_KEY / VAPID_PRIVATE_KEY). Without
     them the server makes a pair once and keeps it in KV, so notifications
     work the day this ships with nothing to configure. Neither is ever in
     the repo. If env keys are added later, phones notice the new public key
     and quietly re-subscribe. */
  let vapid: VapidKeys | null = null;
  let vapidSource = "";
  async function keys(): Promise<VapidKeys> {
    if (vapid) return vapid;
    const pub = Deno.env.get("VAPID_PUBLIC_KEY");
    const priv = Deno.env.get("VAPID_PRIVATE_KEY");
    if (pub && priv) {
      vapid = { publicKey: pub.trim(), privateKey: priv.trim() };
      vapidSource = "env";
      return vapid;
    }
    const path = ["push", "vapid"];
    const cur = await kv.get<VapidKeys>(path);
    if (cur.value) {
      vapid = cur.value;
    } else {
      const fresh = await generateVapidKeys();
      const res = await kv.atomic().check(cur).set(path, fresh).commit();
      vapid = res.ok ? fresh : (await kv.get<VapidKeys>(path)).value!;
    }
    vapidSource = "kv";
    return vapid;
  }
  const subject = () => Deno.env.get("VAPID_SUBJECT") || SITE;

  /* ----- subscriptions ----- */

  type SubRecord = { person: string; sub: PushSubscriptionJSON; at: number; ua?: string };

  async function subsFor(people: string[]) {
    const out: Array<{ key: Deno.KvKey; rec: SubRecord }> = [];
    for await (const e of kv.list<SubRecord>({ prefix: ["push", "subs"] })) {
      if (e.value && people.includes(e.value.person)) out.push({ key: e.key, rec: e.value });
    }
    return out;
  }

  function audience(who: unknown, except?: unknown): string[] {
    const list = who === "all" || !who ? PEOPLE.slice() : PEOPLE.filter((p) => p === who);
    return list.filter((p) => p !== except);
  }

  let lastSent = 0;
  async function notify(people: string[], message: Obj) {
    const subs = await subsFor(people);
    const k = await keys();
    let sent = 0;
    const errors: string[] = [];
    await Promise.all(
      subs.map(async ({ key, rec }) => {
        const r = await sendPush(rec.sub, message, k, subject());
        if (r.ok) sent++;
        else {
          errors.push(rec.person + ": " + r.status + " " + (r.error || ""));
          if (r.gone) await kv.delete(key);
        }
      }),
    );
    if (sent) lastSent = Date.now();
    return { devices: subs.length, sent, errors };
  }

  /* ----- the due index ----- */

  async function reindex(id: string, next: number | null) {
    const idxKey = ["push", "idx", id];
    const old = await kv.get<number>(idxKey);
    const op = kv.atomic();
    if (old.value) op.delete(["push", "due", old.value, id]);
    if (next) op.set(idxKey, next).set(["push", "due", next, id], true);
    else op.delete(idxKey);
    await op.commit();
  }

  async function scheduleReminder(id: string) {
    const path = ["hub", "colls", "reminders", id];
    const cur = await kv.get<Reminder>(path);
    if (!cur.value) {
      await reindex(id, null);
      return;
    }
    const r = cur.value;
    const next = r.done ? null : nextOccurrence(r, Date.now());
    if ((r.next ?? null) !== next) await kv.set(path, { ...r, next });
    await reindex(id, next);
  }

  /* Called by main.ts after every item op. */
  async function afterItemWrite(coll: string, id: string, existed: boolean, mode: string) {
    if (coll === "reminders") {
      await scheduleReminder(id);
    } else if (coll === "notes" && !existed && mode !== "delete") {
      const n = (await kv.get<Obj>(["hub", "colls", "notes", id])).value;
      if (!n || !n.text) return;
      const people = audience(n.to, n.from);
      if (!people.length) return;
      await notify(people, {
        title: "Note from " + String(n.from || "the house"),
        body: String(n.text).slice(0, 240),
        url: "/#foryou",
        tag: "note-" + id,
      });
    } else if (coll === "grocery" && !existed && mode !== "delete") {
      await pingShopper(id);
    }
  }

  /* ----- "I'm at the store" -----
     docs.trip = {by, store, at, until}. Starting one pings the other phone;
     while it lasts, things added to the list by hand ping the shopper — one
     notification that grows ("Kenzie added: eggs, bread"), replaced in place
     by its tag. A rebuild from the week's dinners does not ping. */

  const TRIP_MS = 2 * 3600 * 1000;
  const STORES = ["Meijer", "ALDI", "Costco", "the store"];

  async function activeTrip(): Promise<Obj | null> {
    const t = (await kv.get<Obj>(["hub", "docs", "trip"])).value;
    return t && t.by && Number(t.until) > Date.now() ? t : null;
  }

  async function pingShopper(id: string) {
    const item = (await kv.get<Obj>(["hub", "colls", "grocery", id])).value;
    if (!item || item.src !== "added") return;
    const trip = await activeTrip();
    if (!trip || item.by === trip.by) return;
    const since = Number(trip.at) || 0;
    const added: string[] = [];
    let who = "";
    for await (const e of kv.list<Obj>({ prefix: ["hub", "colls", "grocery"] })) {
      const it = e.value;
      if (!it || it.done || it.src !== "added" || it.by === trip.by) continue;
      if (Date.parse(String(it.at || "")) < since) continue;
      added.push(String(it.name || "").trim() + (it.qty ? " (" + it.qty + ")" : ""));
      if (it.by) who = String(it.by);
    }
    if (!added.length) return;
    await notify([String(trip.by)], {
      title: (who || "Someone") + " added to the list",
      body: added.join(", ").slice(0, 240),
      url: "/#grocery",
      tag: "trip-add-" + since,
    });
  }

  async function startTrip(person: string, store: string) {
    let left = 0;
    for await (const e of kv.list<Obj>({ prefix: ["hub", "colls", "grocery"] })) {
      if (e.value && !e.value.done) left++;
    }
    const now = Date.now();
    const trip = { by: person, store, at: now, until: now + TRIP_MS };
    await kv.set(["hub", "docs", "trip"], trip);
    await bumpVersion();
    const others = PEOPLE.filter((p) => p !== person);
    const sent = await notify(others, {
      title: person + " is at " + store,
      body: (left ? left + (left === 1 ? " thing" : " things") + " on the list. " : "The list is empty. ") +
        "Need anything else? Add it and " + person + "'s phone will buzz.",
      url: "/#grocery",
      tag: "trip-" + now,
    });
    return { trip, left, ...sent };
  }

  /* ----- the tick ----- */

  let lastTick = 0;
  let ticking = false;
  /* A heartbeat in KV, at most every ten minutes per source, so the status
     route can tell whether cron is really firing (memory is per isolate). */
  const beatAt: Record<string, number> = {};
  async function tick(source = "cron") {
    if (ticking) return;
    ticking = true;
    try {
      const now = Date.now();
      lastTick = now;
      if (now - (beatAt[source] || 0) > 10 * 60 * 1000) {
        beatAt[source] = now;
        await kv.set(["push", "meta", "beat", source], now);
      }
      const due = kv.list<boolean>({ start: ["push", "due", 0], end: ["push", "due", now + 1] }, { limit: 25 });
      let fired = 0;
      for await (const e of due) {
        const dueAt = e.key[2] as number;
        const id = e.key[3] as string;
        /* Claim it: whichever isolate deletes the entry first sends. */
        const claim = await kv.atomic().check(e).delete(e.key).commit();
        if (!claim.ok) continue;
        const path = ["hub", "colls", "reminders", id];
        const cur = await kv.get<Reminder>(path);
        const r = cur.value;
        if (!r || r.done) {
          await kv.delete(["push", "idx", id]);
          continue;
        }
        /* A reminder more than six hours stale (the server was down) is
           skipped rather than delivered at a confusing hour. */
        if (now - dueAt < 6 * 3600 * 1000) {
          await notify(audience(r.who), {
            title: r.who === "all" ? "Reminder for everyone" : "Reminder",
            body: String(r.text || "").slice(0, 240),
            url: "/#foryou",
            tag: "rem-" + id + "-" + dueAt,
          });
          fired++;
        }
        const next = nextOccurrence(r, Math.max(now, dueAt));
        await kv.set(path, { ...r, lastFiredAt: dueAt, next });
        await reindex(id, next);
      }
      if (fired) await bumpVersion();
    } catch (err) {
      console.warn("reminder tick failed:", (err as Error)?.message || err);
    } finally {
      ticking = false;
    }
  }

  /* The wall polls every 20 seconds while it is on; that is a free second
     clock for reminders. At most one tick every 50 seconds from here. */
  function nudge() {
    if (Date.now() - lastTick > 50000) tick("poll");
  }

  /* ----- tidy (nightly, from main.ts) ----- */
  async function tidy(): Promise<string[]> {
    const report: string[] = [];
    const now = Date.now();
    let notes = 0;
    for await (const e of kv.list<Obj>({ prefix: ["hub", "colls", "notes"] })) {
      const at = Number(e.value?.at) || 0;
      if (now - at > 21 * 86400000) {
        await kv.delete(e.key);
        notes++;
      }
    }
    if (notes) report.push(notes + " old notes");
    let rems = 0;
    for await (const e of kv.list<Reminder & { doneAt?: number }>({ prefix: ["hub", "colls", "reminders"] })) {
      const r = e.value;
      if (!r || r.next) continue;
      const last = Number(r.doneAt || r.lastFiredAt) || 0;
      if (last && now - last > 30 * 86400000) {
        await kv.delete(e.key);
        await kv.delete(["push", "idx", String(e.key[3])]);
        rems++;
      }
    }
    if (rems) report.push(rems + " finished reminders");
    return report;
  }

  /* ----- calendar ----- */

  async function icalUrl(): Promise<string> {
    const env = Deno.env.get("CALENDAR_ICAL_URL");
    if (env) return env;
    try {
      const src = await Deno.readTextFile(new URL("../public/config.js", import.meta.url));
      const m = /calendarICalUrl:\s*"([^"]+)"/.exec(src);
      return m ? m[1] : "";
    } catch {
      return "";
    }
  }

  async function calendar() {
    const cacheKey = ["hub", "meta", "calendar"];
    const cached = await kv.get<{ at: number; events: unknown[] }>(cacheKey);
    if (cached.value && Date.now() - cached.value.at < 30 * 60 * 1000) return cached.value;
    const url = await icalUrl();
    if (!/^https:\/\//.test(url)) return { at: Date.now(), events: [] };
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) throw new Error("calendar " + res.status);
      const value = { at: Date.now(), events: upcomingEvents(await res.text(), Date.now()) };
      await kv.set(cacheKey, value);
      return value;
    } catch (e) {
      console.warn("calendar fetch failed:", (e as Error)?.message);
      return cached.value || { at: Date.now(), events: [] };
    }
  }

  /* ----- routes ----- */

  async function body(req: Request): Promise<Obj | null> {
    try {
      const b = await req.json();
      return isObj(b) ? b : null;
    } catch {
      return null;
    }
  }

  function validSub(s: unknown): s is PushSubscriptionJSON {
    if (!isObj(s) || typeof s.endpoint !== "string" || !/^https:\/\//.test(s.endpoint)) return false;
    const k = s.keys as Obj | undefined;
    return !!k && typeof k.p256dh === "string" && typeof k.auth === "string" && s.endpoint.length < 1000;
  }

  /* ----- budget PIN -----
     The PIN never lands in the repo, not even hashed: a 4-digit hash can be
     walked. KV holds a random salt and a PBKDF2 hash. Devices that unlock
     get a random token, and only the hash of that token is kept. */
  const PIN_KEY: Deno.KvKey = ["budget", "pin"];
  const BUDGET_KEY: Deno.KvKey = ["hub", "docs", "budget"];
  const PIN_RE = /^\d{4}$/;
  const PIN_ITERS = 120_000;
  const PIN_MAX_FAILS = 5;
  const PIN_LOCK_MS = 5 * 60 * 1000;
  const TOKEN_MS = 30 * 24 * 60 * 60 * 1000;
  type PinRec = { salt: string; hash: string; iters: number };
  type LockRec = { fails: number; until: number };
  type Bytes = Uint8Array<ArrayBuffer>;

  function b64(bytes: Uint8Array): string {
    let s = "";
    for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s);
  }
  function unb64(s: string): Bytes {
    const bin = atob(s);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out as Bytes;
  }
  function safeEqual(a: string, b: string): boolean {
    const enc = new TextEncoder();
    const x = enc.encode(a);
    const y = enc.encode(b);
    const n = Math.max(x.length, y.length);
    let d = x.length ^ y.length;
    for (let i = 0; i < n; i++) d |= (x[i] || 0) ^ (y[i] || 0);
    return d === 0;
  }
  async function pbkdf2(pin: string, salt: Bytes, iters: number): Promise<Bytes> {
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits(
      { name: "PBKDF2", hash: "SHA-256", salt, iterations: iters },
      key,
      256,
    );
    return new Uint8Array(bits) as Bytes;
  }
  function clientIp(req: Request): string {
    const fwd = req.headers.get("x-forwarded-for");
    const first = fwd ? fwd.split(",")[0].trim() : "";
    const ip = first || (req.headers.get("x-real-ip") || "").trim() || "local";
    return ip.slice(0, 80);
  }
  async function lockKey(ip: string): Promise<Deno.KvKey> {
    return ["budget", "lock", await sha256hex(ip)];
  }
  async function noteFail(ip: string): Promise<Response> {
    const key = await lockKey(ip);
    const now = Date.now();
    const cur = (await kv.get<LockRec>(key)).value;
    if (cur && cur.until > now) return json({ ok: false, error: "too many tries" }, 429);
    const fails = (cur && cur.until <= now ? cur.fails : cur?.fails || 0) + 1;
    if (fails >= PIN_MAX_FAILS) {
      await kv.set(key, { fails: 0, until: now + PIN_LOCK_MS }, { expireIn: PIN_LOCK_MS });
      return json({ ok: false, error: "too many tries" }, 429);
    }
    await kv.set(key, { fails, until: 0 }, { expireIn: 15 * 60 * 1000 });
    return json({ ok: false, error: "wrong pin" }, 401);
  }
  /* null means the PIN checked out. A Response is the rejection. */
  async function checkPin(req: Request, pin: string): Promise<Response | null> {
    const rec = (await kv.get<PinRec>(PIN_KEY)).value;
    if (!rec) return json({ ok: false, error: "no pin set" }, 401);
    const ip = clientIp(req);
    const key = await lockKey(ip);
    const cur = (await kv.get<LockRec>(key)).value;
    if (cur && cur.until > Date.now()) return json({ ok: false, error: "too many tries" }, 429);
    if (!PIN_RE.test(pin)) return noteFail(ip);
    const got = b64(await pbkdf2(pin, unb64(rec.salt), rec.iters || PIN_ITERS));
    if (!safeEqual(got, rec.hash)) return noteFail(ip);
    await kv.delete(key);
    return null;
  }
  async function tokenOk(token: string): Promise<boolean> {
    if (!token || token.length > 200) return false;
    const key: Deno.KvKey = ["budget", "token", await sha256hex(token)];
    const rec = (await kv.get<{ exp: number }>(key)).value;
    if (!rec) return false;
    if (!rec.exp || rec.exp < Date.now()) {
      await kv.delete(key);
      return false;
    }
    return true;
  }
  /* A device token or the PIN. Missing credentials are not a failed guess. */
  async function authorize(req: Request): Promise<Response | null> {
    const token = (req.headers.get("x-budget-token") || "").trim();
    if (token && (await tokenOk(token))) return null;
    const pin = (req.headers.get("x-budget-pin") || "").trim();
    if (!pin) return json({ ok: false, error: "pin required" }, 401);
    return checkPin(req, pin);
  }
  async function storePin(pin: string) {
    const salt = crypto.getRandomValues(new Uint8Array(16)) as Bytes;
    const hash = b64(await pbkdf2(pin, salt, PIN_ITERS));
    await kv.set(PIN_KEY, { salt: b64(salt), hash, iters: PIN_ITERS } satisfies PinRec);
  }
  async function issueToken(): Promise<{ token: string; expiresAt: string }> {
    const token = b64u(crypto.getRandomValues(new Uint8Array(32)));
    const exp = Date.now() + TOKEN_MS;
    await kv.set(["budget", "token", await sha256hex(token)], { exp }, { expireIn: TOKEN_MS });
    return { token, expiresAt: new Date(exp).toISOString() };
  }
  async function revokeTokens() {
    const doomed: Deno.KvKey[] = [];
    for await (const e of kv.list({ prefix: ["budget", "token"] })) doomed.push(e.key);
    for (const k of doomed) await kv.delete(k);
  }
  async function budgetDoc(): Promise<Obj> {
    return (await kv.get<Obj>(BUDGET_KEY)).value || {};
  }

  async function handle(req: Request, url: URL): Promise<Response | null> {
    const p = url.pathname;

    if (p === "/api/push/key") {
      return json({ publicKey: (await keys()).publicKey });
    }

    if (p === "/api/push/subscribe" && req.method === "POST") {
      const b = await body(req);
      if (!b || !validSub(b.subscription)) return json({ ok: false, error: "subscription required" }, 400);
      const person = String(b.person || "");
      if (!PEOPLE.includes(person)) return json({ ok: false, error: "person must be one of " + PEOPLE.join(", ") }, 400);
      const sub = b.subscription as PushSubscriptionJSON;
      const rec: SubRecord = {
        person,
        sub: { endpoint: sub.endpoint, keys: { p256dh: sub.keys.p256dh, auth: sub.keys.auth } },
        at: Date.now(),
        ua: (req.headers.get("user-agent") || "").slice(0, 160),
      };
      await kv.set(["push", "subs", await sha256hex(sub.endpoint)], rec);
      return json({ ok: true });
    }

    if (p === "/api/push/unsubscribe" && req.method === "POST") {
      const b = await body(req);
      if (!b || typeof b.endpoint !== "string") return json({ ok: false, error: "endpoint required" }, 400);
      await kv.delete(["push", "subs", await sha256hex(b.endpoint)]);
      return json({ ok: true });
    }

    if (p === "/api/push/test" && req.method === "POST") {
      const b = (await body(req)) || {};
      const person = String(b.person || "");
      if (!PEOPLE.includes(person)) return json({ ok: false, error: "person required" }, 400);
      const message = {
        title: "The Solanyk House",
        body: "Notifications are working on this phone, " + person + ".",
        url: "/#foryou",
        tag: "test",
      };
      if (typeof b.endpoint === "string") {
        const rec = (await kv.get<SubRecord>(["push", "subs", await sha256hex(b.endpoint)])).value;
        if (!rec) return json({ ok: false, error: "this phone is not subscribed yet" });
        const r = await sendPush(rec.sub, message, await keys(), subject());
        if (r.gone) await kv.delete(["push", "subs", await sha256hex(b.endpoint)]);
        return json({ ok: r.ok, status: r.status, error: r.error || undefined });
      }
      return json({ ok: true, ...(await notify([person], message)) });
    }

    if (p === "/api/push/status") {
      await keys();
      const devices: Obj = {};
      PEOPLE.forEach((x) => (devices[x] = 0));
      for await (const e of kv.list<SubRecord>({ prefix: ["push", "subs"] })) {
        if (e.value) devices[e.value.person] = ((devices[e.value.person] as number) || 0) + 1;
      }
      let scheduled = 0;
      for await (const _ of kv.list({ prefix: ["push", "idx"] })) scheduled++;
      const beats: Obj = {};
      for await (const e of kv.list<number>({ prefix: ["push", "meta", "beat"] })) {
        beats[String(e.key[3])] = new Date(e.value).toISOString();
      }
      return json({
        keys: vapidSource,
        devices,
        scheduled,
        lastTick: lastTick ? new Date(lastTick).toISOString() : null,
        /* Last tick seen from each clock: "cron" (Deno cron) and "poll" (the
           wall nudging). Written at most every ten minutes. */
        heartbeat: beats,
        lastSent: lastSent ? new Date(lastSent).toISOString() : null,
        now: new Date().toISOString(),
        zone: TZ,
      });
    }

    if (p === "/api/trip" && req.method === "POST") {
      const b = (await body(req)) || {};
      const person = String(b.person || "");
      if (!PEOPLE.includes(person)) return json({ ok: false, error: "person required" }, 400);
      const store = STORES.includes(String(b.store)) ? String(b.store) : "the store";
      return json({ ok: true, ...(await startTrip(person, store)) });
    }

    if (p === "/api/trip/end" && req.method === "POST") {
      await kv.set(["hub", "docs", "trip"], {});
      await bumpVersion();
      return json({ ok: true });
    }

    if (p === "/api/budget/pin" && req.method === "GET") {
      const rec = await kv.get(PIN_KEY);
      return json({ set: !!rec.value });
    }

    if (p === "/api/budget/pin" && req.method === "POST") {
      const b = (await body(req)) || {};
      const next = typeof b.pin === "string" ? b.pin.trim() : "";
      if (!PIN_RE.test(next)) return json({ ok: false, error: "pin must be 4 digits" }, 400);
      const cur = await kv.get(PIN_KEY);
      if (cur.value) {
        const presented = typeof b.currentPin === "string" ? b.currentPin.trim() : "";
        const headerPin = (req.headers.get("x-budget-pin") || "").trim();
        const current = presented || headerPin;
        if (!current) return json({ ok: false, error: "current pin required" }, 401);
        const gate = await checkPin(req, current);
        if (gate) return gate;
      }
      await storePin(next);
      await revokeTokens();
      if (cur.value) await bumpVersion();
      return json({ ok: true, set: true });
    }

    if (p === "/api/budget/unlock" && req.method === "POST") {
      let pin = (req.headers.get("x-budget-pin") || "").trim();
      if (!pin) {
        const b = await body(req);
        if (b && typeof b.pin === "string") pin = b.pin.trim();
      }
      if (!pin) return json({ ok: false, error: "pin required" }, 401);
      const gate = await checkPin(req, pin);
      if (gate) return gate;
      const issued = await issueToken();
      return json({ ok: true, token: issued.token, expiresAt: issued.expiresAt, budget: await budgetDoc() });
    }

    if (p === "/api/budget/lock" && req.method === "POST") {
      const token = (req.headers.get("x-budget-token") || "").trim();
      if (token) await kv.delete(["budget", "token", await sha256hex(token)]);
      return json({ ok: true });
    }

    if (p === "/api/budget/plan" && req.method === "POST") {
      const gate = await authorize(req);
      if (gate) return gate;
      const b = (await body(req)) || {};
      const cur = await budgetDoc();
      const next: Obj = { ...cur };
      if (b.planOverride === null) {
        delete next.planOverride;
      } else if (isObj(b.planOverride)) {
        const spend = Math.max(0, Number(b.planOverride.spend) || 0);
        const save = Math.max(0, Number(b.planOverride.save) || 0);
        next.planOverride = { spend, save };
      } else {
        return json({ ok: false, error: "planOverride required" }, 400);
      }
      await kv.set(BUDGET_KEY, next);
      await bumpVersion();
      return json({ ok: true, planOverride: next.planOverride || null });
    }

    if (p === "/api/budget/meta") {
      const gate = await authorize(req);
      if (gate) return gate;
      const doc = await budgetDoc();
      return json({ sourceVersion: doc.sourceVersion || null, updatedAt: doc.updatedAt || null });
    }

    if (p === "/api/budget" && req.method === "GET") {
      const gate = await authorize(req);
      if (gate) return gate;
      return json(await budgetDoc());
    }

    if (p === "/api/budget" && req.method === "POST") {
      const gate = await authorize(req);
      if (gate) return gate;
      const raw = await req.text();
      /* One KV value tops out at 64 KiB; the summary is ~15 KiB. */
      if (raw.length > 60_000) return json({ ok: false, error: "too large" }, 413);
      let b: unknown;
      try {
        b = JSON.parse(raw);
      } catch {
        return json({ ok: false, error: "invalid json" }, 400);
      }
      if (!isObj(b) || !Array.isArray(b.months) || !b.months.length) {
        return json({ ok: false, error: "months[] required" }, 400);
      }
      const cur = await budgetDoc();
      /* A plan the family set in the app outlives every refresh. */
      const next: Obj = { ...b, receivedAt: new Date().toISOString() };
      if (cur.planOverride) next.planOverride = cur.planOverride;
      await kv.set(BUDGET_KEY, next);
      await bumpVersion();
      return json({ ok: true, months: (b.months as unknown[]).length });
    }

    if (p === "/api/calendar") {
      return json(await calendar());
    }

    return null;
  }

  return { handle, afterItemWrite, tick, nudge, tidy };
}
