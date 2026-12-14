/**
 * The Solanyk House — the family app, hosted.
 *
 * This is the always-on copy: it holds the family's data and serves the app
 * to every screen. The Surface upstairs is no longer the source of truth for
 * any of it — it is just another client, one that happens to show the display
 * view and to push the backyard sensor up here when it is awake.
 *
 * Runs on Deno Deploy. Storage is Deno KV, which is strongly consistent, so an
 * edit made on one phone is visible to the other as soon as it polls.
 *
 * Routes
 *   GET  /                    the app
 *   GET  /display             the app in always-on wall mode
 *   GET  /manifest.webmanifest
 *   GET  /api/hub             the whole state blob
 *   POST /api/hub             {ops:[...]}, applied onto current state
 *   GET  /api/hub/version     change token, for cheap polling
 *   GET  /api/hub/weather     backyard sensor + Open-Meteo forecast
 *   POST /api/sensor          the Surface pushes AcuRite readings here
 *   POST /api/assistant       {text, kind?} → ask Dashboard Bot (no PIN; rate-limited)
 *   GET  /sw.js               the service worker (notifications)
 *   GET  /icon-*.png          home-screen icons
 *   /api/push/*, /api/budget, /api/calendar — reminders, notes, budget,
 *                             calendar: see family.ts
 *
 * There is no authentication on the rest of the house, by the family's
 * explicit choice: Kenzie opens a link and it works. The budget document is
 * the exception. GET /api/hub always returns it empty. Reading or writing it
 * takes the family PIN or a device token issued after the PIN. The PIN is
 * not in the repo. Nothing else secret goes in here.
 */

/* On Deno Deploy this opens the hosted database. Locally it opens a file:
   set HOUSE_KV_PATH to point it somewhere disposable while developing. */
import { createFamily } from "./family.ts";

const kv = await Deno.openKv(Deno.env.get("HOUSE_KV_PATH") || undefined);

/* Mirrors the shape the app's own store uses. Anything not named here is
   rejected, so a bad client can never invent keys. */
const DOCS = [
  "config",
  "routine",
  "checks",
  "plan",
  "daily",
  "weather",
  "rewards",
  "rewardShop",
  "chores",
  "cart",
  "assistant",
  "picks",
  "budget",
  "trip",
] as const;
const COLLS = ["recipes", "jobs", "projects", "grocery", "reminders", "notes"] as const;

const LAT = 42.8717;
const LON = -85.8639;

type Obj = Record<string, unknown>;

const isObj = (v: unknown): v is Obj =>
  v !== null && typeof v === "object" && !Array.isArray(v);

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

/* ---------- state ---------- */

async function readBlob() {
  const docs: Obj = {};
  const colls: Obj = {};
  DOCS.forEach((k) => (docs[k] = {}));
  COLLS.forEach((k) => (colls[k] = {}));

  const entries = kv.list<Obj>({ prefix: ["hub"] });
  for await (const e of entries) {
    const [, kind, a, b] = e.key as string[];
    if (kind === "docs" && DOCS.includes(a as never)) docs[a] = e.value;
    else if (kind === "colls" && COLLS.includes(a as never)) {
      (colls[a] as Obj)[b] = e.value;
    }
  }
  /* The ledger is not part of the public blob. Phones that have unlocked
     read it from GET /api/budget, and refresh it when this version changes. */
  docs.budget = {};
  return { docs, colls, version: await readVersion() };
}

async function readVersion() {
  const v = await kv.get<number>(["hub", "meta", "version"]);
  return String(v.value ?? 0);
}

async function bumpVersion() {
  const v = Date.now();
  await kv.set(["hub", "meta", "version"], v);
  return String(v);
}

/* Recursive merge, identical to the rule the app's own store follows, so the
   copy in the browser and the copy up here can never drift apart. Arrays
   replace wholesale. */
function merge(target: unknown, patch: Obj): Obj {
  const out: Obj = isObj(target) ? { ...target } : {};
  for (const k of Object.keys(patch)) {
    const v = patch[k];
    out[k] = isObj(v) ? merge(out[k], v) : v;
  }
  return out;
}

/* Reminders, notes, push, budget, calendar. */
const family = createFamily({ kv, json, isObj, bumpVersion, merge });

type Op = {
  type?: string;
  key?: string;
  coll?: string;
  id?: string;
  mode?: string;
  body?: unknown;
};

/* One write. Anything unrecognised is skipped rather than throwing, so a
   newer client can never wedge an older deployment. */
async function applyOp(op: Op) {
  if (!op || typeof op !== "object") return;

  if (op.type === "doc") {
    /* Budget writes go through POST /api/budget, which checks the PIN.
       A hub op must not be a back door. */
    if (op.key === "budget") return;
    if (!op.key || !DOCS.includes(op.key as never)) return;
    const body = isObj(op.body) ? op.body : {};
    const path = ["hub", "docs", op.key];
    if (op.mode === "merge") {
      const cur = await kv.get<Obj>(path);
      await kv.set(path, merge(cur.value, body));
    } else {
      await kv.set(path, body);
    }
    return;
  }

  if (op.type === "item") {
    if (!op.coll || !COLLS.includes(op.coll as never)) return;
    if (!op.id || typeof op.id !== "string" || op.id.length > 200) return;
    const path = ["hub", "colls", op.coll, op.id];
    /* Reminders, notes and grocery adds can buzz a phone, so family.ts
       hears about every write to them. */
    const watched = op.coll === "reminders" || op.coll === "notes" || op.coll === "grocery";
    const existed = watched ? (await kv.get(path)).value != null : false;
    if (op.mode === "delete") {
      await kv.delete(path);
    } else {
      const body = isObj(op.body) ? op.body : {};
      if (op.mode === "patch") {
        const cur = await kv.get<Obj>(path);
        await kv.set(path, merge(cur.value, body));
      } else {
        await kv.set(path, body);
      }
    }
    if (watched) await family.afterItemWrite(op.coll, op.id, existed, op.mode || "set");
  }
}

/* ---------- weather ---------- */

const FORECAST_TTL_MS = 10 * 60 * 1000;

async function forecast() {
  const cached = await kv.get<{ at: number; data: Obj }>(["hub", "meta", "forecast"]);
  if (cached.value && Date.now() - cached.value.at < FORECAST_TTL_MS) {
    return cached.value.data;
  }
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=" + LAT + "&longitude=" + LON +
    "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,is_day" +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
    "&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America%2FDetroit&forecast_days=7";
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("forecast " + res.status);
    const data = (await res.json()) as Obj;
    await kv.set(["hub", "meta", "forecast"], { at: Date.now(), data });
    return data;
  } catch {
    /* Stale beats blank: the family would rather see this morning's forecast
       than an empty card. */
    return cached.value ? cached.value.data : null;
  }
}

/* The backyard reading only counts while it is fresh. The Surface sleeps and
   loses power, so a reading from yesterday must not be shown as "now". */
const SENSOR_FRESH_MS = 90 * 60 * 1000;

async function sensorReading() {
  const s = await kv.get<{ at: number; reading: Obj }>(["hub", "meta", "sensor"]);
  if (!s.value) return null;
  if (Date.now() - s.value.at > SENSOR_FRESH_MS) return null;
  return s.value.reading;
}

/* ---------- prices ---------- */

/* public/prices.json is written nightly by the price-sweep routine and
   committed, so every push carries fresh Meijer/ALDI prices up here. */
let pricesCache: { at: number; body: string } | null = null;

async function prices() {
  if (pricesCache && Date.now() - pricesCache.at < 5 * 60 * 1000) return pricesCache.body;
  try {
    const body = await Deno.readTextFile(new URL("../public/prices.json", import.meta.url));
    JSON.parse(body);
    pricesCache = { at: Date.now(), body };
    return body;
  } catch {
    return "{}";
  }
}

/* ---------- recipe import ---------- */

/* Kenzie's pins all point at recipe blogs, and nearly every recipe blog
   carries a schema.org Recipe block (JSON-LD) for Google. That block is the
   clean recipe with none of the page's ads: name, photo, ingredients, steps,
   time, servings, author. This pulls it out, so a link becomes a recipe in
   the box with one paste. */

const UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";

async function fetchPage(url: string) {
  const res = await fetch(url, {
    headers: { "user-agent": UA, accept: "text/html,application/xhtml+xml" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error("page " + res.status);
  const text = await res.text();
  return { html: text, finalUrl: res.url || url };
}

/* A Pinterest pin page is not the recipe; it points at the blog. Best
   effort: find the pin's outbound link and follow that instead. */
function pinterestSource(html: string): string | null {
  const m =
    html.match(/"link"\s*:\s*"(https?:\\\/\\\/[^"]+?)"/) ||
    html.match(/property="og:see_also"\s+content="(https?:[^"]+)"/) ||
    html.match(/"sourceUrl"\s*:\s*"(https?:[^"]+?)"/);
  if (!m) return null;
  const u = m[1].replace(/\\\//g, "/");
  return /pinterest\./i.test(u) ? null : u;
}

function decodeEntities(s: string) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function stripTags(s: string) {
  return decodeEntities(String(s).replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

function findRecipeNode(node: unknown): Obj | null {
  if (!node) return null;
  if (Array.isArray(node)) {
    for (const n of node) {
      const hit = findRecipeNode(n);
      if (hit) return hit;
    }
    return null;
  }
  if (!isObj(node)) return null;
  const t = node["@type"];
  const types = Array.isArray(t) ? t : [t];
  if (types.some((x) => typeof x === "string" && /recipe/i.test(x))) return node;
  if (node["@graph"]) return findRecipeNode(node["@graph"]);
  if (node["mainEntity"]) return findRecipeNode(node["mainEntity"]);
  return null;
}

function isoDuration(v: unknown): string {
  if (typeof v !== "string") return "";
  const m = /^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?/i.exec(v.trim());
  if (!m) return "";
  const mins = (Number(m[1] || 0) * 24 + Number(m[2] || 0)) * 60 + Number(m[3] || 0);
  if (!mins) return "";
  if (mins < 60) return mins + " min";
  const h = Math.floor(mins / 60);
  const r = mins % 60;
  return r ? h + " hr " + r + " min" : h + " hr";
}

function firstString(v: unknown): string {
  if (typeof v === "string") return v.trim();
  if (Array.isArray(v)) return firstString(v[0]);
  if (isObj(v)) return firstString(v["url"] ?? v["name"] ?? v["@id"] ?? v["text"]);
  return "";
}

/* An author is a person's name or nothing. Some sites only reference the
   author by a schema id like "https://site/#/schema/person/abc" — that is
   not a name and must never be shown as one. */
function authorName(v: unknown): string {
  if (typeof v === "string") return /^https?:\/\//i.test(v) ? "" : v.trim();
  if (Array.isArray(v)) {
    for (const x of v) {
      const n = authorName(x);
      if (n) return n;
    }
    return "";
  }
  if (isObj(v)) {
    const n = v["name"];
    return typeof n === "string" && !/^https?:\/\//i.test(n) ? n.trim() : "";
  }
  return "";
}

/* Turn one lump of instruction text into steps. Paragraphs, list items and
   line breaks are the obvious boundaries. Some sites ship the whole method as
   a single run of prose with the numbers glued to the previous sentence —
   "…until smooth.2. In a large bowl…" — so also break before a number that
   starts a new sentence. Then the "1." prefixes come off.

   Every path into stepsFrom funnels through here, including the one where a
   site wraps that whole blob in a single HowToStep object. */
function pushSteps(text: string, out: string[]) {
  stripTags(String(text).replace(/<\/?(?:li|p|br|div|h\d)[^>]*>/gi, "\n"))
    .split(/\n+|(?<=[.!?])\s*(?=\d{1,2}\.\s*[A-Z])/)
    .map((s) => s.replace(/^\s*(?:step\s*)?\d+[.):]\s*/i, "").trim())
    .filter((s) => s.length > 3)
    .forEach((s) => out.push(s));
}

function stepsFrom(v: unknown, out: string[] = []): string[] {
  if (!v) return out;
  if (typeof v === "string") {
    pushSteps(v, out);
    return out;
  }
  if (Array.isArray(v)) {
    v.forEach((x) => stepsFrom(x, out));
    return out;
  }
  if (isObj(v)) {
    if (v["itemListElement"]) return stepsFrom(v["itemListElement"], out);
    const text = firstString(v["text"]) || firstString(v["name"]);
    if (text) pushSteps(text, out);
  }
  return out;
}

function extractRecipe(html: string, pageUrl: string) {
  const blocks = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  let node: Obj | null = null;
  for (const b of blocks) {
    try {
      node = findRecipeNode(JSON.parse(b[1].trim()));
    } catch {
      /* some sites ship slightly broken JSON; try the next block */
    }
    if (node) break;
  }

  const og = (prop: string) => {
    const m =
      html.match(new RegExp('<meta[^>]+property=["\']og:' + prop + '["\'][^>]+content=["\']([^"\']+)', "i")) ||
      html.match(new RegExp('<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:' + prop + '["\']', "i"));
    return m ? decodeEntities(m[1]) : "";
  };

  const host = (() => {
    try {
      return new URL(pageUrl).hostname.replace(/^www\./, "");
    } catch {
      return "";
    }
  })();

  if (!node) {
    return {
      found: false,
      name: og("title") || "",
      image: og("image") || "",
      source: og("site_name") || host,
      sourceUrl: pageUrl,
      ingredients: [] as string[],
      steps: [] as string[],
      time: "",
      servings: "",
    };
  }

  const ingredients = ([] as unknown[])
    .concat(node["recipeIngredient"] ?? node["ingredients"] ?? [])
    .map((x) => stripTags(String(x)).replace(/\s*\(\s*\$[^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean);
  let steps = stepsFrom(node["recipeInstructions"]);
  if (!steps.length && node["description"]) steps = stepsFrom(node["description"]);
  const author = authorName(node["author"]);
  const yieldV = node["recipeYield"];
  const servings = Array.isArray(yieldV) ? String(yieldV[0]) : yieldV ? String(yieldV) : "";

  return {
    found: true,
    name: stripTags(firstString(node["name"]) || og("title")),
    image: firstString(node["image"]) || og("image") || "",
    source: author || og("site_name") || host,
    sourceUrl: pageUrl,
    ingredients,
    steps,
    time: isoDuration(node["totalTime"]) || isoDuration(node["cookTime"]) || "",
    servings: servings.replace(/[^\d].*$/, "").trim() || servings.trim(),
    keywords: stripTags(firstString(node["keywords"]) || ""),
  };
}

/* The pin's number, from a pinterest.com/pin/… address. */
function pinId(u: string): string | null {
  const m = /pinterest\.[^/]+\/pin\/(?:[^/?#]*--)?(\d{6,})/i.exec(u);
  return m ? m[1] : null;
}

/* Pinterest often answers a server with a sign-in wall instead of the pin.
   Its public widget feed (the one embedded pins use) still names the
   page a pin points at, so ask that when the pin page is no help. Best
   effort: any failure just means no link. */
async function pinterestWidgetSource(id: string): Promise<string | null> {
  try {
    const res = await fetch("https://widgets.pinterest.com/v3/pidgets/pins/info/?pin_ids=" + id, {
      headers: { "user-agent": UA, accept: "application/json" },
    });
    if (!res.ok) return null;
    const j = await res.json();
    const pin = j && Array.isArray(j.data) ? j.data[0] : null;
    const link = pin && typeof pin.link === "string" ? pin.link : "";
    return /^https?:\/\//i.test(link) && !/pinterest\./i.test(link) ? link : null;
  } catch {
    return null;
  }
}

async function importRecipe(rawUrl: string) {
  let url = rawUrl.trim();
  if (!/^https?:\/\//i.test(url)) url = "https://" + url;
  const isPin = (u: string) => /pinterest\.|\/\/pin\.it\//i.test(u);
  if (!isPin(url)) {
    const page = await fetchPage(url);
    return extractRecipe(page.html, page.finalUrl);
  }
  let page: { html: string; finalUrl: string } | null = null;
  try {
    page = await fetchPage(url);
  } catch {
    page = null;
  }
  let src = page ? pinterestSource(page.html) : null;
  if (!src) {
    const id = pinId(page ? page.finalUrl : url) || pinId(url);
    if (id) src = await pinterestWidgetSource(id);
  }
  if (src) {
    const blog = await fetchPage(src);
    return extractRecipe(blog.html, blog.finalUrl);
  }
  if (!page) throw new Error("pin unreachable");
  return extractRecipe(page.html, page.finalUrl);
}

/* ---------- voice ----------

   The Bible game and the morning verse are read aloud to a four-year-old and
   a two-year-old, and the browser's built-in speech sounds like a 1998 sat
   nav. So we synthesise properly with ElevenLabs — but only once per line,
   ever: every clip is cached in KV under a hash of its text and served from
   there afterwards, which keeps a free account comfortably inside its monthly
   allowance. The app's own lines are a fixed, small corpus.

   If ELEVENLABS_API_KEY is not set, or the month's budget is spent, or the
   upstream is unhappy, this hands back 204 and the client quietly falls back
   to the browser voice. The feature is never load-bearing. */

const VOICE_KEY = () => Deno.env.get("ELEVENLABS_API_KEY") || "";

/* Which voice reads to the girls. An explicit ELEVENLABS_VOICE_ID always
   wins; otherwise we ask the account what it actually has, because the
   stock voice list differs between accounts and a hard-coded id from
   someone else's library just 400s. Warm, unhurried, female voices first. */
const VOICE_WANTED = [
  "rachel", "sarah", "lily", "alice", "jessica", "matilda", "bella",
  "aria", "charlotte", "dorothy", "elli", "freya", "grace",
];
/* The stock voices, which are the ones a free account is allowed to use
   over the API. Community "library" voices answer 402 unless the account
   pays, so they are never candidates. */
const VOICE_DEFAULTS: Array<[string, string]> = [
  ["21m00Tcm4TlvDq8ikWAM", "Rachel"],
  ["EXAVITQu4vr4xnSDxMaL", "Sarah"],
  ["FGY2WhTYpPnrIDTdsKH5", "Laura"],
  ["pFZP5JQG7iQjIQuC4Bku", "Lily"],
  ["Xb7hH8MSUJpSbSDYk0k2", "Alice"],
];
let voiceIdCache = "";
let voiceNameCache = "";
let voiceError = "";
let candidateCache: Array<[string, string]> | null = null;

/* Every voice worth trying, best first. An explicit ELEVENLABS_VOICE_ID is
   the only candidate; otherwise the account's own premade voices, ranked by
   how well they read to a small child, then the known stock ids as a
   backstop for a key that cannot list anything. */
async function candidateVoices(): Promise<Array<[string, string]>> {
  const forced = Deno.env.get("ELEVENLABS_VOICE_ID");
  if (forced) return [[forced, "configured"]];
  if (candidateCache) return candidateCache;

  const out: Array<[string, string]> = [];
  const key = VOICE_KEY();
  if (key) {
    try {
      const res = await fetch("https://api.elevenlabs.io/v2/voices?page_size=100", {
        headers: { "xi-api-key": key },
      });
      if (res.ok) {
        const data = await res.json();
        const list: Array<{ voice_id?: string; name?: string; category?: string }> =
          Array.isArray(data?.voices) ? data.voices : [];
        list
          .filter((v) => v.voice_id && v.category === "premade")
          .sort((a, b) => {
            const ra = VOICE_WANTED.indexOf((a.name || "").toLowerCase());
            const rb = VOICE_WANTED.indexOf((b.name || "").toLowerCase());
            return (ra < 0 ? 99 : ra) - (rb < 0 ? 99 : rb);
          })
          .forEach((v) => out.push([v.voice_id as string, v.name || "?"]));
      } else {
        voiceError = "voices " + res.status + ": " + (await res.text()).slice(0, 160);
      }
    } catch (e) {
      voiceError = "voices: " + String((e as Error)?.message || e);
    }
  }
  VOICE_DEFAULTS.forEach((d) => {
    if (!out.some((v) => v[0] === d[0])) out.push(d);
  });
  candidateCache = out;
  return out;
}

/* What the clip cache is keyed on. Stable across restarts, so a redeploy
   never re-synthesises what it already has. */
function voiceTag() {
  return Deno.env.get("ELEVENLABS_VOICE_ID") || "auto";
}
/* flash v2.5 bills at half a credit per character, so a 10,000-credit free
   month is ~20,000 characters. We stop well short of that and never spend a
   character twice. Older accounts may not have flash; fall back in order and
   remember whichever one the account actually accepts. */
const VOICE_MODELS = ["eleven_flash_v2_5", "eleven_turbo_v2_5", "eleven_multilingual_v2"];
let modelCache = "";
/* A free month is 10,000 credits and flash bills half a credit a character,
   so the real ceiling is ~20,000 characters. This sits well under it, with
   room for the catechism lines, and it is only ever a guard: every clip is
   cached for good, so a settled month spends almost nothing. */
const VOICE_MONTHLY_CHARS = 15000;
const VOICE_MAX_CHARS = 400;
const CHUNK = 48 * 1024;

async function sha256(s: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .slice(0, 32);
}

function monthKey() {
  const d = new Date();
  return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0");
}

async function voiceUsed() {
  const r = await kv.get<number>(["voice", "used", monthKey()]);
  return typeof r.value === "number" ? r.value : 0;
}

async function voiceStatus(probe: boolean) {
  const used = await voiceUsed();
  const out: Obj = {
    enabled: !!VOICE_KEY(),
    used,
    cap: VOICE_MONTHLY_CHARS,
    month: monthKey(),
    model: modelCache || VOICE_MODELS[0],
  };
  if (probe) {
    const list = await candidateVoices();
    out.voiceName = voiceNameCache || (list[0] ? list[0][1] : "");
    out.candidates = list.slice(0, 6).map((v) => v[1]);
    out.lastError = voiceError;
  }
  return out;
}

/* KV hands bytes back over a generic buffer type that Response will not
   accept; one copy into a plain array settles it. The clips are tens of
   kilobytes, so this costs nothing worth measuring. */
function audioBody(bytes: Uint8Array) {
  const copy = new Uint8Array(bytes.length);
  copy.set(bytes);
  return copy;
}

const AUDIO_HEADERS = {
  "content-type": "audio/mpeg",
  /* The text is the cache key, so a clip can never change. Let the phone and
     the edge keep it for a year. */
  "cache-control": "public, max-age=31536000, immutable",
};

async function cachedClip(hash: string) {
  const meta = await kv.get<{ n: number }>(["voice", "clip", hash]);
  if (!meta.value) return null;
  const parts: Uint8Array[] = [];
  for (let i = 0; i < meta.value.n; i++) {
    const part = await kv.get<Uint8Array>(["voice", "clip", hash, i]);
    if (!part.value) return null;
    parts.push(part.value);
  }
  const total = parts.reduce((n, p) => n + p.length, 0);
  const out = new Uint8Array(total);
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

async function storeClip(hash: string, bytes: Uint8Array) {
  const n = Math.ceil(bytes.length / CHUNK);
  if (n > 10) return; /* far larger than anything we say; skip the cache */
  for (let i = 0; i < n; i++) {
    await kv.set(["voice", "clip", hash, i], bytes.slice(i * CHUNK, (i + 1) * CHUNK));
  }
  await kv.set(["voice", "clip", hash], { n });
}

/* One in-flight request per line, so a screen that asks twice while the first
   is still being synthesised does not pay twice. */
const voiceInFlight = new Map<string, Promise<Uint8Array | null>>();

async function synthesise(text: string, hash: string): Promise<Uint8Array | null> {
  const key = VOICE_KEY();
  if (!key) return null;
  const used = await voiceUsed();
  if (used + text.length > VOICE_MONTHLY_CHARS) return null;
  const voices = voiceIdCache ? [[voiceIdCache, voiceNameCache] as [string, string]] : await candidateVoices();
  const models = modelCache ? [modelCache] : VOICE_MODELS;

  for (const [voice, vName] of voices) {
    for (const model of models) {
      const res = await fetch(
        "https://api.elevenlabs.io/v1/text-to-speech/" + voice + "?output_format=mp3_22050_32",
        {
          method: "POST",
          headers: { "xi-api-key": key, "content-type": "application/json" },
          body: JSON.stringify({
            text,
            model_id: model,
            voice_settings: { stability: 0.4, similarity_boost: 0.75, use_speaker_boost: true },
          }),
        }
      );
      if (res.ok) {
        const bytes = new Uint8Array(await res.arrayBuffer());
        if (!bytes.length) continue;
        voiceIdCache = voice;
        voiceNameCache = vName;
        modelCache = model;
        voiceError = "";
        await kv.set(["voice", "used", monthKey()], used + text.length);
        await storeClip(hash, bytes);
        return bytes;
      }
      const body = (await res.text()).slice(0, 160);
      voiceError = vName + "/" + model + " " + res.status + ": " + body;
      console.warn("elevenlabs " + voiceError);
      /* A bad key will not fix itself by trying more combinations. */
      if (res.status === 401 || res.status === 403) return null;
      /* This voice needs a paid plan; the model is not the problem. */
      if (res.status === 402) break;
    }
  }
  return null;
}

async function say(raw: string): Promise<Response> {
  const text = raw.trim().replace(/\s+/g, " ").slice(0, VOICE_MAX_CHARS);
  if (!text) return new Response(null, { status: 204 });
  /* The cache key names the voice, so changing voices does not serve the
     old one back. It deliberately does not name the model: the same words
     in the same voice are the same clip whichever engine produced them. */
  const hash = await sha256(voiceTag() + "|" + text);

  const hit = await cachedClip(hash);
  if (hit) return new Response(audioBody(hit), { headers: { ...AUDIO_HEADERS, "x-clip": "hit" } });

  let job = voiceInFlight.get(hash);
  if (!job) {
    job = synthesise(text, hash).finally(() => voiceInFlight.delete(hash));
    voiceInFlight.set(hash, job);
  }
  let bytes: Uint8Array | null = null;
  try {
    bytes = await job;
  } catch (e) {
    console.warn("voice failed: " + String((e as Error)?.message || e));
  }
  /* No key, no budget, or a bad day upstream: the client uses its own voice. */
  if (!bytes) return new Response(null, { status: 204 });
  return new Response(audioBody(bytes), { headers: { ...AUDIO_HEADERS, "x-clip": "new" } });
}

/* ---------- vendored libraries ----------

   The Bible tab's games run on Phaser, which is far too big to inline into
   the page every phone loads. It lives in hub/vendor, is fetched only when
   a game is opened, and is served gzipped and cached for a year — the file
   name carries the version, so a new version is a new URL. */

const VENDOR = new Set(["phaser-4.2.1.min.js"]);
const vendorCache = new Map<string, { raw: Uint8Array; gz: Uint8Array }>();

async function vendor(name: string, req: Request): Promise<Response> {
  if (!VENDOR.has(name)) return new Response("Not found", { status: 404 });
  let hit = vendorCache.get(name);
  if (!hit) {
    const raw = await Deno.readFile(new URL("../hub/vendor/" + name, import.meta.url));
    const gz = new Uint8Array(
      await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer()
    );
    hit = { raw, gz };
    vendorCache.set(name, hit);
  }
  const gzip = /\bgzip\b/.test(req.headers.get("accept-encoding") || "");
  const headers: Record<string, string> = {
    "content-type": "application/javascript; charset=utf-8",
    "cache-control": "public, max-age=31536000, immutable",
    "vary": "accept-encoding",
  };
  if (gzip) headers["content-encoding"] = "gzip";
  return new Response(audioBody(gzip ? hit.gz : hit.raw), { headers });
}

/* ---------- Bunny Express ----------

   The kids' 3D train game (game/dist) at /game, for phones and tablets.
   The Shield runs the same build from its own app. Files are small and
   few; each is read once per isolate and gzipped when it helps. */

const GAME_TYPES: Record<string, string> = {
  html: "text/html; charset=utf-8", js: "application/javascript; charset=utf-8",
  css: "text/css; charset=utf-8", json: "application/json", svg: "image/svg+xml",
  png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp",
  glb: "model/gltf-binary", wasm: "application/wasm", pck: "application/octet-stream",
  woff2: "font/woff2", txt: "text/plain; charset=utf-8",
  apk: "application/vnd.android.package-archive",
  mp3: "audio/mpeg",
};
const gameCache = new Map<string, { raw: Uint8Array; gz: Uint8Array | null }>();
const worldCache = new Map<string, { raw: Uint8Array; gz: Uint8Array | null }>();
const buggyCache = new Map<string, { raw: Uint8Array; gz: Uint8Array | null }>();
const bunnyCache = new Map<string, { raw: Uint8Array; gz: Uint8Array | null }>();

async function staticDistFile(
  rel: string,
  req: Request,
  baseDir: string,
  cache: Map<string, { raw: Uint8Array; gz: Uint8Array | null }>,
): Promise<Response> {
  if (rel === "") rel = "index.html";
  if (!/^[a-z0-9_.-]+(\/[a-z0-9_.-]+)*\.[a-z0-9]+$/i.test(rel) || rel.includes("..")) {
    return new Response("Not found", { status: 404 });
  }
  const ext = rel.split(".").pop()!.toLowerCase();
  const noCache = ext === "html" || ext === "js" || ext === "pck";
  const headers: Record<string, string> = {
    "content-type": GAME_TYPES[ext] || "application/octet-stream",
    "cache-control": noCache ? "no-cache, no-store, must-revalidate" : "public, max-age=3600",
    "vary": "accept-encoding",
  };
  if (ext === "apk" || ext === "wasm" || ext === "pck") {
    let f: Deno.FsFile;
    try {
      f = await Deno.open(new URL(baseDir + rel, import.meta.url));
    } catch {
      return new Response("Not found", { status: 404 });
    }
    const wantsGzip = ext === "wasm" && /\bgzip\b/.test(req.headers.get("accept-encoding") || "");
    if (wantsGzip) {
      headers["content-encoding"] = "gzip";
      return new Response(f.readable.pipeThrough(new CompressionStream("gzip")), { headers });
    }
    return new Response(f.readable, { headers });
  }
  let hit = cache.get(rel);
  if (!hit) {
    let raw: Uint8Array;
    try {
      raw = await Deno.readFile(new URL(baseDir + rel, import.meta.url));
    } catch {
      return new Response("Not found", { status: 404 });
    }
    const squeeze = ["html", "js", "css", "json", "svg", "txt", "glb"].includes(ext);
    const gz = squeeze
      ? new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer())
      : null;
    hit = { raw, gz };
    cache.set(rel, hit);
  }
  const gzip = !!hit.gz && /\bgzip\b/.test(req.headers.get("accept-encoding") || "");
  if (gzip) headers["content-encoding"] = "gzip";
  return new Response(audioBody(gzip ? hit.gz! : hit.raw), { headers });
}

function gameFile(rel: string, req: Request): Promise<Response> {
  return staticDistFile(rel, req, "../game/dist/", gameCache);
}

function worldFile(rel: string, req: Request): Promise<Response> {
  return staticDistFile(rel, req, "../bunny-world/dist/", worldCache);
}

/* Bunny World: the merged Godot game (bunny-island/), web build for phones. */
function bunnyFile(rel: string, req: Request): Promise<Response> {
  return staticDistFile(rel, req, "../bunny-island/web/", bunnyCache);
}

function buggyFile(rel: string, req: Request): Promise<Response> {
  return staticDistFile(rel, req, "../bunny-buggy/dist/", buggyCache);
}

/* ---------- Dashboard Bot ---------- */

/* In memory, per isolate. A deploy restart clears it, which is what
   "about 10 a minute" means for a family — not a durable lockout. */
const ASSISTANT_LIMIT = 10;
const ASSISTANT_WINDOW_MS = 60 * 1000;
const assistantHits = new Map<string, number[]>();

function clientIp(req: Request): string {
  const fwd = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim();
  if (fwd) return fwd;
  return (req.headers.get("cf-connecting-ip") || req.headers.get("x-real-ip") || "local").trim();
}

function assistantLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (assistantHits.get(ip) || []).filter((t) => now - t < ASSISTANT_WINDOW_MS);
  if (recent.length >= ASSISTANT_LIMIT) {
    assistantHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  assistantHits.set(ip, recent);
  if (assistantHits.size > 400) {
    for (const [key, times] of assistantHits) {
      if (times.every((t) => now - t >= ASSISTANT_WINDOW_MS)) assistantHits.delete(key);
    }
  }
  return false;
}

function publicAppUrl(req: Request): string {
  const host = ((req.headers.get("x-forwarded-host") || "").split(",")[0].trim() ||
    req.headers.get("host") || "").trim();
  const proto = ((req.headers.get("x-forwarded-proto") || "").split(",")[0].trim() ||
    new URL(req.url).protocol.replace(":", "") || "https");
  if (host) return proto + "://" + host;
  return new URL(req.url).origin;
}

async function mergeAssistant(patch: Obj) {
  const path = ["hub", "docs", "assistant"];
  const cur = await kv.get<Obj>(path);
  const prev = isObj(cur.value) ? cur.value : {};
  /* A new question replaces reply/text. Keep the previous answer on the
     history list so the sheet still shows it. The bot's own history, sent
     later, replaces this array wholesale. */
  let next = patch;
  const prevReply = typeof prev.reply === "string" ? prev.reply.trim() : "";
  if (prev.status === "done" && prevReply && prev.requestId !== patch.requestId && !patch.history) {
    const history = Array.isArray(prev.history) ? prev.history.slice() : [];
    const last = history.length ? history[history.length - 1] : null;
    const same = isObj(last) && last.text === prev.text && last.reply === prev.reply;
    if (!same) {
      history.push({
        text: typeof prev.text === "string" ? prev.text : "",
        reply: typeof prev.reply === "string" ? prev.reply : "",
        askedAt: typeof prev.askedAt === "string" ? prev.askedAt : "",
        repliedAt: typeof prev.repliedAt === "string" ? prev.repliedAt : "",
      });
    }
    next = { ...patch, history: history.slice(-20) };
  }
  await kv.set(path, merge(prev, next));
  await bumpVersion();
}

/* kind is optional. "cart" is the grocery Build cart button: the same
   webhook, plus a pending docs.cart so the list can show progress. */
function assistantKind(raw: unknown): string {
  if (typeof raw !== "string") return "";
  const kind = raw.trim().toLowerCase();
  return /^[a-z0-9_-]{1,32}$/.test(kind) ? kind : "";
}

async function mergeCart(patch: Obj) {
  const path = ["hub", "docs", "cart"];
  const cur = await kv.get<Obj>(path);
  await kv.set(path, merge(cur.value, patch));
  await bumpVersion();
}

/* {text, kind?} in, a pending question in docs.assistant, then a POST to
   Dashboard Bot. The bot writes the reply back later through the ordinary
   hub merge. No PIN — same rule as the rest of the house. */
async function assistant(req: Request): Promise<Response> {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  let body: { text?: unknown; kind?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "invalid json" }, 400);
  }
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  const kind = assistantKind(body?.kind);
  if (!text) return json({ ok: false, error: "Say something to Dashboard Bot first." }, 400);
  if (text.length > 2000) {
    return json({ ok: false, error: "That's too long for Dashboard Bot. Keep it to a few sentences." }, 400);
  }
  if (assistantLimited(clientIp(req))) {
    return json({ ok: false, error: "Too many questions. Give it a minute." }, 429);
  }

  const requestId = crypto.randomUUID();
  const askedAt = new Date().toISOString();
  const hook = (Deno.env.get("GROK_WEBHOOK_URL") || "").trim();
  const hookKey = (Deno.env.get("GROK_WEBHOOK_KEY") || "").trim();
  const hookOk = /^https?:\/\//i.test(hook);

  if (!hookOk || !hookKey) {
    const reply = !hookOk && !hookKey
      ? "Dashboard Bot isn't set up yet. GROK_WEBHOOK_URL and GROK_WEBHOOK_KEY need to be set on the server."
      : !hookOk
        ? "Dashboard Bot isn't set up yet. GROK_WEBHOOK_URL needs to be an http(s) URL on the server."
        : "Dashboard Bot isn't set up yet. GROK_WEBHOOK_KEY needs to be set on the server.";
    try {
      await mergeAssistant({
        status: "error",
        requestId,
        text,
        askedAt,
        reply,
        repliedAt: new Date().toISOString(),
      });
      if (kind === "cart") {
        await mergeCart({ status: "error", requestId, requestedAt: askedAt, summary: reply });
      }
    } catch (e) {
      console.warn("assistant error-status write failed", (e as Error)?.message);
    }
    return json({ ok: false, error: reply, requestId, status: "error" }, 503);
  }

  try {
    await mergeAssistant({
      status: "pending",
      requestId,
      text,
      askedAt,
      reply: "",
      repliedAt: "",
    });
    if (kind === "cart") {
      await mergeCart({ status: "pending", requestedAt: askedAt, requestId });
    }
  } catch (e) {
    console.warn("assistant pending write failed", (e as Error)?.message);
    return json({ ok: false, error: "Couldn't save the question. Try again." }, 500);
  }

  let failed = "";
  try {
    const res = await fetch(hook, {
      method: "POST",
      redirect: "manual",
      signal: AbortSignal.timeout(12000),
      headers: {
        "content-type": "application/json",
        authorization: "Bearer " + hookKey,
      },
      body: JSON.stringify({
        requestId,
        text,
        kind,
        askedAt,
        appUrl: publicAppUrl(req),
      }),
    });
    try { await res.body?.cancel(); } catch { /* the status is what matters */ }
    if (res.status < 200 || res.status >= 300) {
      failed = "Dashboard Bot didn't take the question. Try again in a minute.";
    }
  } catch {
    failed = "Dashboard Bot didn't get the question. Try again in a minute.";
  }

  if (failed) {
    try {
      await mergeAssistant({
        status: "error",
        requestId,
        text,
        askedAt,
        reply: failed,
        repliedAt: new Date().toISOString(),
      });
      if (kind === "cart") {
        await mergeCart({ status: "error", requestId, summary: failed });
      }
    } catch (e) {
      console.warn("assistant webhook-error write failed", (e as Error)?.message);
    }
    return json({ ok: false, error: failed, requestId, status: "error" }, 502);
  }

  return json({ ok: true, requestId, status: "pending", kind });
}

/* ---------- the page ---------- */

let pageCache: string | null = null;

async function page() {
  if (pageCache) return pageCache;
  /* HOUSE_PAGE points a local dev server at a test build. */
  const local = Deno.env.get("HOUSE_PAGE");
  pageCache = await Deno.readTextFile(local || new URL("../hub/dist/hub.html", import.meta.url));
  return pageCache;
}

const MANIFEST = {
  id: "/",
  name: "The Solanyk House",
  short_name: "The House",
  start_url: "/",
  scope: "/",
  display: "standalone",
  background_color: "#eff2f1",
  theme_color: "#2b5b87",
  icons: [
    { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
    { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
  ],
};

/* The home-screen icons and the service worker are plain files beside this
   one, read once per isolate. */
const staticCache = new Map<string, Uint8Array>();
const STATIC: Record<string, [string, string]> = {
  "/sw.js": ["./sw.js", "text/javascript; charset=utf-8"],
  "/icon-180.png": ["./icons/icon-180.png", "image/png"],
  "/apple-touch-icon.png": ["./icons/icon-180.png", "image/png"],
  "/icon-192.png": ["./icons/icon-192.png", "image/png"],
  "/icon-512.png": ["./icons/icon-512.png", "image/png"],
};

async function staticFile(p: string): Promise<Response> {
  const [rel, type] = STATIC[p];
  let bytes = staticCache.get(p);
  if (!bytes) {
    bytes = await Deno.readFile(new URL(rel, import.meta.url));
    staticCache.set(p, bytes);
  }
  return new Response(bytes as Uint8Array<ArrayBuffer>, {
    headers: {
      "content-type": type,
      /* The worker must never be stale: browsers check it on every load. */
      "cache-control": p === "/sw.js" ? "no-cache" : "public, max-age=604800",
    },
  });
}

/* ---------- routing ---------- */

async function handler(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const p = url.pathname;

  if (p === "/api/hub/version") {
    family.nudge();
    return json({ version: await readVersion() });
  }

  if (STATIC[p]) {
    try {
      return await staticFile(p);
    } catch {
      return new Response("Not found", { status: 404 });
    }
  }

  if (p.startsWith("/api/push/") || p.startsWith("/api/budget") || p.startsWith("/api/trip") || p === "/api/calendar") {
    const res = await family.handle(req, url);
    if (res) return res;
  }

  if (p === "/api/hub") {
    if (req.method === "GET") return json(await readBlob());
    if (req.method === "POST") {
      let ops: Op[];
      try {
        ops = (await req.json()).ops;
      } catch {
        return json({ ok: false, error: "invalid json" }, 400);
      }
      if (!Array.isArray(ops) || !ops.length) {
        return json({ ok: false, error: "ops must be a non-empty array" }, 400);
      }
      if (ops.length > 500) return json({ ok: false, error: "too many ops" }, 400);
      if (ops.some((op) => op && op.type === "doc" && op.key === "budget")) {
        return json({ ok: false, error: "budget is locked" }, 401);
      }
      for (const op of ops) await applyOp(op);
      return json({ ok: true, version: await bumpVersion() });
    }
    return new Response("Method not allowed", { status: 405 });
  }

  if (p === "/api/hub/weather") {
    const [live, sensor] = await Promise.all([forecast(), sensorReading()]);
    return json({
      sensor,
      current: live && live.current ? live.current : null,
      daily: live && live.daily ? live.daily : null,
      fetchedAt: new Date().toISOString(),
    });
  }

  /* The Surface posts the AcuRite reading here whenever it is awake. */
  if (p === "/api/sensor" && req.method === "POST") {
    let reading: unknown;
    try {
      reading = await req.json();
    } catch {
      return json({ ok: false, error: "invalid json" }, 400);
    }
    if (!isObj(reading)) return json({ ok: false, error: "reading must be an object" }, 400);
    await kv.set(["hub", "meta", "sensor"], { at: Date.now(), reading });
    return json({ ok: true });
  }

  if (p === "/api/prices") {
    return new Response(await prices(), {
      headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
    });
  }

  /* Dashboard Bot. No PIN. It replies later by merging docs.assistant. */
  if (p === "/api/assistant") {
    return await assistant(req);
  }

  /* A link in, a recipe out. */
  if (p === "/api/import" && req.method === "POST") {
    let body: { url?: string };
    try {
      body = await req.json();
    } catch {
      return json({ ok: false, error: "invalid json" }, 400);
    }
    if (!body || typeof body.url !== "string" || !body.url.trim()) {
      return json({ ok: false, error: "url required" }, 400);
    }
    try {
      const recipe = await importRecipe(body.url);
      return json({ ok: true, recipe });
    } catch (e) {
      return json({ ok: false, error: String((e as Error)?.message || e) }, 200);
    }
  }

  /* The read-aloud voice. See the ---- voice ---- block above. */
  if (p === "/api/say/status") {
    return json(await voiceStatus(url.searchParams.get("probe") === "1"));
  }
  if (p === "/api/say") {
    return await say(url.searchParams.get("t") || "");
  }

  if (p === "/game") {
    return Response.redirect(new URL("/game/", url), 301);
  }
  if (p.startsWith("/game/")) {
    return await gameFile(p.slice("/game/".length), req);
  }
  if (p === "/world") {
    return Response.redirect(new URL("/world/", url), 301);
  }
  if (p.startsWith("/world/")) {
    return await worldFile(p.slice("/world/".length), req);
  }
  if (p === "/bunny" || p === "/island") {
    return Response.redirect(new URL("/bunny/", url), 301);
  }
  if (p.startsWith("/bunny/")) {
    return await bunnyFile(p.slice("/bunny/".length), req);
  }
  if (p === "/buggy") {
    return Response.redirect(new URL("/buggy/", url), 301);
  }
  if (p.startsWith("/buggy/")) {
    return await buggyFile(p.slice("/buggy/".length), req);
  }

  if (p.startsWith("/vendor/")) {
    return await vendor(p.slice("/vendor/".length), req);
  }

  if (p === "/manifest.webmanifest") {
    return new Response(JSON.stringify(MANIFEST), {
      headers: { "content-type": "application/manifest+json" },
    });
  }

  if (p === "/health") {
    return json({ ok: true, version: await readVersion(), at: new Date().toISOString() });
  }

  /* Everything else is the app. /display is the same page; the client reads
     the path and switches into wall mode. */
  if (req.method === "GET") {
    try {
      return new Response(await page(), {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-store",
        },
      });
    } catch {
      return new Response("The app has not been built yet: run node hub/build.js and push.", {
        status: 500,
      });
    }
  }

  return new Response("Not found", { status: 404 });
}

/* ---------- nightly tidy ---------- */

/* The date-keyed documents (which chores got ticked, which weeks were
   planned, the day's generated note) only ever grow. This used to be the
   browser's job on every start, which meant it depended on someone opening
   the app. It runs up here now, once, at 4:20am — nobody is looking, and it
   happens whether or not a phone is awake.

   Deno Deploy runs this on one instance globally, so there is no risk of
   several copies pruning at once. */
function pruneDated(doc: Obj, keepDays: number) {
  /* Midnight, not "now" — otherwise the time of day leaks into the age and
     a 60-day window quietly keeps 59. */
  const n = new Date();
  const today = new Date(n.getFullYear(), n.getMonth(), n.getDate());
  const kept: Obj = {};
  let dropped = 0;
  for (const key of Object.keys(doc)) {
    const p = key.split("-");
    const d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    const age = (today.getTime() - d.getTime()) / 86400000;
    if (!isNaN(d.getTime()) && age <= keepDays) kept[key] = doc[key];
    else dropped++;
  }
  return { kept, dropped };
}

async function nightlyTidy() {
  const report: string[] = [];

  const checks = await kv.get<Obj>(["hub", "docs", "checks"]);
  if (checks.value) {
    const { kept, dropped } = pruneDated(checks.value, 60);
    if (dropped) {
      await kv.set(["hub", "docs", "checks"], kept);
      report.push(dropped + " days of chore ticks");
    }
  }

  const daily = await kv.get<Obj>(["hub", "docs", "daily"]);
  if (daily.value) {
    const { kept, dropped } = pruneDated(daily.value, 14);
    if (dropped) {
      await kv.set(["hub", "docs", "daily"], kept);
      report.push(dropped + " daily notes");
    }
  }

  /* Weeks are "2026-W36", so sort and keep the last eight. */
  const plan = await kv.get<Obj>(["hub", "docs", "plan"]);
  if (plan.value) {
    const weeks = Object.keys(plan.value).sort();
    if (weeks.length > 8) {
      const kept: Obj = {};
      weeks.slice(-8).forEach((w) => (kept[w] = (plan.value as Obj)[w]));
      await kv.set(["hub", "docs", "plan"], kept);
      report.push(weeks.length - 8 + " old weeks of dinners");
    }
  }

  /* The star log is capped by the client too, but a long-running family
     deserves a backstop that does not depend on which phone wrote last. */
  const rewards = await kv.get<Obj>(["hub", "docs", "rewards"]);
  if (rewards.value && Array.isArray(rewards.value.log) && rewards.value.log.length > 80) {
    const next = { ...rewards.value, log: (rewards.value.log as unknown[]).slice(0, 80) };
    await kv.set(["hub", "docs", "rewards"], next);
    report.push("trimmed the star log");
  }

  report.push(...(await family.tidy()));

  if (report.length) {
    await bumpVersion();
    console.log("nightly tidy: " + report.join(", "));
  } else {
    console.log("nightly tidy: nothing to do");
  }
}

try {
  Deno.cron("nightly tidy", "20 8 * * *", nightlyTidy);
  /* Reminders: reads only what is already due, which is usually nothing. */
  Deno.cron("reminders", "* * * * *", () => family.tick("cron"));
} catch (e) {
  /* Cron is unavailable when running locally without the flag; the app
     itself does not depend on it. */
  console.warn("cron not registered:", (e as Error)?.message);
}

Deno.serve(handler);
