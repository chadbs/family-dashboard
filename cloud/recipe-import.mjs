/**
 * Pull a recipe off a blog or a Pinterest pin.
 *
 * Recipe pages usually publish a schema.org Recipe block (JSON-LD) for Google.
 * That is the first place we look. If it is missing or thin, we try microdata,
 * the WordPress Recipe Maker markup a lot of food blogs use, then the
 * ingredients and steps lists under those headings.
 *
 * A Pinterest pin is not the recipe. We follow its outbound link to the blog
 * when the page (or Pinterest's pin API, for a classic numeric pin) tells us
 * where that is.
 *
 * Nothing here is cached. The app stores what comes back. Fetches time out,
 * stop at a size cap, and will not call a private or local address.
 */

const IPHONE_UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";
const DESKTOP_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36";

const FETCH_MS = 12000;
const MAX_BYTES = 1500000;
const MAX_REDIRECTS = 5;
const MAX_SEARCH_PAGES = 4;

export function emptyRecipe(pageUrl) {
  return {
    found: false,
    name: "",
    image: "",
    source: "",
    siteName: "",
    sourceUrl: pageUrl || "",
    ingredients: [],
    steps: [],
    time: "",
    prepTime: "",
    cookTime: "",
    servings: "",
    keywords: "",
    note: "",
  };
}

export function assertPublicHttp(raw) {
  let url;
  try {
    url = new URL(String(raw || "").trim());
  } catch {
    throw new Error("That link doesn't look right.");
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("Only a web link can be imported.");
  }
  const host = url.hostname.replace(/^\[|\]$/g, "").toLowerCase();
  if (
    !host ||
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host.endsWith(".home.arpa")
  ) {
    throw new Error("That link isn't a public web page.");
  }
  if (isPrivateIp(host)) throw new Error("That link isn't a public web page.");
  return url.href;
}

function isPrivateIp(host) {
  if (/^\d+$/.test(host)) return true;
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
  if (!m) {
    if (host.includes(":")) {
      const h = host.toLowerCase();
      if (h === "::1" || h === "::") return true;
      if (h.startsWith("fe80") || h.startsWith("fc") || h.startsWith("fd")) return true;
      if (h.startsWith("::ffff:")) return isPrivateIp(h.slice(7));
    }
    return false;
  }
  const parts = m.slice(1).map(Number);
  if (parts.some((n) => n > 255)) return true;
  const a = parts[0];
  const b = parts[1];
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  return false;
}

function hostname(pageUrl) {
  try {
    return new URL(pageUrl).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

async function readCapped(res) {
  const reader = res.body && res.body.getReader ? res.body.getReader() : null;
  if (!reader) {
    const buf = new Uint8Array(await res.arrayBuffer());
    if (buf.length > MAX_BYTES) throw new Error("That page is too large to read.");
    return new TextDecoder("utf-8", { fatal: false }).decode(buf);
  }
  const chunks = [];
  let total = 0;
  while (true) {
    const step = await reader.read();
    if (step.done) break;
    total += step.value.length;
    if (total > MAX_BYTES) {
      try {
        await reader.cancel();
      } catch {
        /* already over the cap */
      }
      throw new Error("That page is too large to read.");
    }
    chunks.push(step.value);
  }
  const out = new Uint8Array(total);
  let at = 0;
  for (const c of chunks) {
    out.set(c, at);
    at += c.length;
  }
  return new TextDecoder("utf-8", { fatal: false }).decode(out);
}

async function fetchHtml(rawUrl, ua) {
  let current = assertPublicHttp(rawUrl);
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    const res = await fetch(current, {
      redirect: "manual",
      signal: AbortSignal.timeout(FETCH_MS),
      headers: {
        "user-agent": ua || IPHONE_UA,
        accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
        "accept-language": "en-US,en;q=0.9",
      },
    });
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get("location");
      try {
        await res.body?.cancel();
      } catch {
        /* ignore */
      }
      if (!loc) throw new Error("That page redirected nowhere.");
      current = assertPublicHttp(new URL(loc, current).href);
      continue;
    }
    if (!res.ok) {
      try {
        await res.body?.cancel();
      } catch {
        /* ignore */
      }
      throw new Error("page " + res.status);
    }
    const type = (res.headers.get("content-type") || "").toLowerCase();
    if (type && !/html|xml|text\/plain|json/.test(type)) {
      try {
        await res.body?.cancel();
      } catch {
        /* ignore */
      }
      throw new Error("That link isn't a recipe page.");
    }
    const html = await readCapped(res);
    return { html, finalUrl: current };
  }
  throw new Error("That page redirected too many times.");
}

function decodeEntities(s) {
  return String(s)
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)));
}

function stripTags(s) {
  return decodeEntities(String(s).replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

function isPinterestHost(pageUrl) {
  try {
    return /pinterest\./i.test(new URL(pageUrl).hostname);
  } catch {
    return false;
  }
}

/** The blog a pin points at, when the pin page actually includes it. */
export function pinterestOutbound(html) {
  const text = String(html || "");
  const patterns = [
    /"link"\s*:\s*"(https?:\\\/\\\/[^"]+)"/,
    /"link"\s*:\s*"(https?:\/\/[^"]+)"/,
    /property=["']og:see_also["']\s+content=["'](https?:[^"']+)["']/,
    /content=["'](https?:[^"']+)["']\s+property=["']og:see_also["']/,
    /"(?:sourceUrl|clickthrough_link|tracked_link|canonical_url)"\s*:\s*"(https?:\\?\/\\?\/[^"]+)"/,
  ];
  for (const re of patterns) {
    const m = text.match(re);
    if (!m) continue;
    const u = m[1].replace(/\\\//g, "/");
    if (!/^https?:\/\//i.test(u)) continue;
    if (/pinterest\.|pinimg\./i.test(u)) continue;
    try {
      return assertPublicHttp(u);
    } catch {
      continue;
    }
  }
  return "";
}

function cookieHeader(res) {
  const list = typeof res.headers.getSetCookie === "function" ? res.headers.getSetCookie() : [];
  if (list.length) {
    return list
      .map((c) => String(c).split(";")[0])
      .filter(Boolean)
      .join("; ");
  }
  const one = res.headers.get("set-cookie");
  return one ? one.split(";")[0] : "";
}

/** Classic numeric pins still answer Pinterest's pin resource. Newer pins often don't. */
async function pinterestApiLink(pinUrl) {
  const id = (String(pinUrl).match(/\/pin\/(\d{5,})/) || [])[1];
  if (!id) return "";
  let home;
  try {
    home = await fetch("https://www.pinterest.com/", {
      redirect: "manual",
      signal: AbortSignal.timeout(FETCH_MS),
      headers: { "user-agent": IPHONE_UA, accept: "text/html" },
    });
  } catch {
    return "";
  }
  const cookies = cookieHeader(home);
  try {
    await home.body?.cancel();
  } catch {
    /* ignore */
  }
  const csrf = (cookies.match(/(?:^|;\s*)csrftoken=([^;]+)/) || [])[1];
  if (!csrf) return "";
  const data = JSON.stringify({ options: { id, field_set_key: "detailed" }, context: {} });
  const api =
    "https://www.pinterest.com/resource/PinResource/get/?source_url=" +
    encodeURIComponent("/pin/" + id + "/") +
    "&data=" +
    encodeURIComponent(data);
  let res;
  try {
    res = await fetch(api, {
      signal: AbortSignal.timeout(FETCH_MS),
      headers: {
        "user-agent": IPHONE_UA,
        accept: "application/json",
        "x-requested-with": "XMLHttpRequest",
        "x-csrftoken": csrf,
        cookie: cookies,
        referer: "https://www.pinterest.com/",
      },
    });
  } catch {
    return "";
  }
  if (!res.ok) {
    try {
      await res.body?.cancel();
    } catch {
      /* ignore */
    }
    return "";
  }
  let json;
  try {
    json = await res.json();
  } catch {
    return "";
  }
  const link = json && json.resource_response && json.resource_response.data && json.resource_response.data.link;
  if (typeof link !== "string" || !/^https?:\/\//i.test(link) || /pinterest\./i.test(link)) return "";
  try {
    return assertPublicHttp(link);
  } catch {
    return "";
  }
}

/** Pinterest's public widget feed (what embedded pins use) also names the page
    a pin points at, and often answers when the pin page shows a sign-in wall.
    Best effort: any failure just means no link. */
async function pinterestWidgetLink(pinUrl) {
  const id = (String(pinUrl).match(/\/pin\/(?:[^/?#]*--)?(\d{5,})/) || [])[1];
  if (!id) return "";
  try {
    const res = await fetch("https://widgets.pinterest.com/v3/pidgets/pins/info/?pin_ids=" + id, {
      signal: AbortSignal.timeout(FETCH_MS),
      headers: { "user-agent": IPHONE_UA, accept: "application/json" },
    });
    if (!res.ok) {
      try { await res.body?.cancel(); } catch { /* ignore */ }
      return "";
    }
    const j = await res.json();
    const pin = j && Array.isArray(j.data) ? j.data[0] : null;
    const link = pin && typeof pin.link === "string" ? pin.link : "";
    if (!/^https?:\/\//i.test(link) || /pinterest\./i.test(link)) return "";
    return assertPublicHttp(link);
  } catch {
    return "";
  }
}

export function isoDuration(v) {
  if (typeof v !== "string") return "";
  const s = v.trim();
  if (!/^P/i.test(s)) return "";
  const m = /^P(?:(\d+(?:\.\d+)?)Y)?(?:(\d+(?:\.\d+)?)M)?(?:(\d+(?:\.\d+)?)W)?(?:(\d+(?:\.\d+)?)D)?(?:T(?:(\d+(?:\.\d+)?)H)?(?:(\d+(?:\.\d+)?)M)?(?:(\d+(?:\.\d+)?)S)?)?$/i.exec(
    s
  );
  if (!m) return "";
  const days = Number(m[3] || 0) * 7 + Number(m[4] || 0);
  const mins = Math.round((days * 24 + Number(m[5] || 0)) * 60 + Number(m[6] || 0) + Number(m[7] || 0) / 60);
  if (!mins) return "";
  if (mins < 60) return mins + " min";
  const h = Math.floor(mins / 60);
  const r = mins % 60;
  return r ? h + " hr " + r + " min" : h + " hr";
}

function firstString(v) {
  if (typeof v === "string") return v.trim();
  if (typeof v === "number" && isFinite(v)) return String(v);
  if (Array.isArray(v)) {
    for (const x of v) {
      const s = firstString(x);
      if (s) return s;
    }
    return "";
  }
  if (v && typeof v === "object") return firstString(v.url || v.contentUrl || v.name || v.text || v["@id"]);
  return "";
}

function authorName(v) {
  if (typeof v === "string") return /^https?:\/\//i.test(v) ? "" : v.trim();
  if (Array.isArray(v)) {
    for (const x of v) {
      const n = authorName(x);
      if (n) return n;
    }
    return "";
  }
  if (v && typeof v === "object") {
    const n = v.name;
    return typeof n === "string" && !/^https?:\/\//i.test(n) ? n.trim() : "";
  }
  return "";
}

function pushSteps(text, out) {
  stripTags(String(text).replace(/<\/?(?:li|p|br|div|h\d)[^>]*>/gi, "\n"))
    .split(/\n+|(?<=[.!?])\s*(?=\d{1,2}\.\s*[A-Z])/)
    .map((s) => s.replace(/^\s*(?:step\s*)?\d+[.):]\s*/i, "").trim())
    .filter((s) => s.length > 3 && s.length < 2000)
    .forEach((s) => {
      if (out.length < 40 && out[out.length - 1] !== s) out.push(s);
    });
}

function stepsFrom(v, out = []) {
  if (!v || out.length >= 40) return out;
  if (typeof v === "string") {
    pushSteps(v, out);
    return out;
  }
  if (Array.isArray(v)) {
    v.forEach((x) => stepsFrom(x, out));
    return out;
  }
  if (typeof v === "object") {
    if (v.itemListElement) return stepsFrom(v.itemListElement, out);
    const text = firstString(v.text) || "";
    if (text) pushSteps(text, out);
    else if (v.name) pushSteps(firstString(v.name), out);
  }
  return out;
}

function isRecipeType(node) {
  const t = node["@type"];
  const types = Array.isArray(t) ? t : [t];
  return types.some((x) => typeof x === "string" && /(^|\/)recipe$/i.test(x.replace(/^https?:\/\/schema\.org\//i, "")));
}

function collectRecipes(node, out, depth) {
  if (!node || depth > 8 || out.length > 12) return;
  if (Array.isArray(node)) {
    node.forEach((n) => collectRecipes(n, out, depth + 1));
    return;
  }
  if (typeof node !== "object") return;
  if (isRecipeType(node)) out.push(node);
  for (const key of ["@graph", "mainEntity", "hasPart"]) {
    if (node[key]) collectRecipes(node[key], out, depth + 1);
  }
}

function recipeScore(node) {
  const ings = []
    .concat(node.recipeIngredient || node.ingredients || [])
    .filter((x) => x != null && String(x).trim()).length;
  const steps = node.recipeInstructions ? 2 : 0;
  return ings + steps;
}

function servingsFrom(yieldV) {
  const raw = Array.isArray(yieldV) ? firstString(yieldV) : yieldV && typeof yieldV === "object" ? firstString(yieldV.value || yieldV.name) : yieldV ? String(yieldV) : "";
  const text = stripTags(raw);
  if (!text) return "";
  const range = text.match(/(\d+)\s*(?:to|-|–)\s*(\d+)/i);
  if (range) return range[1] + " to " + range[2];
  const n = text.match(/(\d+)/);
  return n ? n[1] : text.slice(0, 24);
}

function absHttp(u, base) {
  if (!u) return "";
  try {
    const abs = new URL(u, base).href;
    if (!/^https?:\/\//i.test(abs)) return "";
    return abs;
  } catch {
    return "";
  }
}

function og(html, prop) {
  const m =
    html.match(new RegExp('<meta[^>]+property=["\']og:' + prop + '["\'][^>]+content=["\']([^"\']+)', "i")) ||
    html.match(new RegExp('<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:' + prop + '["\']', "i")) ||
    html.match(new RegExp('<meta[^>]+name=["\']og:' + prop + '["\'][^>]+content=["\']([^"\']+)', "i"));
  return m ? decodeEntities(m[1]) : "";
}

function parseJsonLd(raw) {
  const text = String(raw || "").trim().replace(/^\s*<!--|-->\s*$/g, "");
  try {
    return JSON.parse(text);
  } catch {
    try {
      return JSON.parse(decodeEntities(text));
    } catch {
      return null;
    }
  }
}

function fromJsonLd(html, pageUrl) {
  const blocks = html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
  const found = [];
  for (const b of blocks) {
    const data = parseJsonLd(b[1]);
    if (data) collectRecipes(data, found, 0);
  }
  if (!found.length) return null;
  found.sort((a, b) => recipeScore(b) - recipeScore(a));
  const node = found[0];
  const ingredients = []
    .concat(node.recipeIngredient || node.ingredients || [])
    .map((x) => stripTags(String(x)).replace(/\s*\(\s*\$[^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .slice(0, 60);
  const steps = stepsFrom(node.recipeInstructions);
  const author = authorName(node.author);
  const site = authorName(node.publisher) || authorName(node.sourceOrganization) || "";
  return {
    name: stripTags(firstString(node.name)),
    image: absHttp(firstString(node.image), pageUrl),
    source: author,
    siteName: site,
    ingredients,
    steps,
    time: isoDuration(node.totalTime) || isoDuration(node.cookTime) || isoDuration(node.prepTime) || "",
    prepTime: isoDuration(node.prepTime),
    cookTime: isoDuration(node.cookTime),
    servings: servingsFrom(node.recipeYield),
    keywords: stripTags(firstString(node.keywords)),
  };
}

function itempropValues(html, prop) {
  const out = [];
  const re = new RegExp("<([a-z0-9]+)([^>]*\\bitemprop=[\"']" + prop + "[\"'][^>]*)>([\\s\\S]*?)<\\/\\1>", "gi");
  let m;
  while ((m = re.exec(html)) && out.length < 60) {
    const content = /\bcontent=["']([^"']+)["']/i.exec(m[2]);
    const text = content ? decodeEntities(content[1]) : stripTags(m[3]);
    if (text) out.push(text);
  }
  const meta = new RegExp("<meta\\b[^>]*\\bitemprop=[\"']" + prop + "[\"'][^>]*>", "gi");
  while ((m = meta.exec(html)) && out.length < 60) {
    const content = /\bcontent=["']([^"']+)["']/i.exec(m[0]);
    if (content) out.push(decodeEntities(content[1]));
  }
  return out;
}

function fromMicrodata(html, pageUrl) {
  if (!/schema\.org\/Recipe/i.test(html) && !/itemtype=["'][^"']*Recipe["']/i.test(html)) return null;
  const ingredients = itempropValues(html, "recipeIngredient");
  const steps = [];
  itempropValues(html, "recipeInstructions").forEach((s) => pushSteps(s, steps));
  if (!ingredients.length && !steps.length) return null;
  const name = itempropValues(html, "name")[0] || "";
  const image = absHttp(itempropValues(html, "image")[0] || "", pageUrl);
  return {
    name: name.slice(0, 180),
    image,
    source: itempropValues(html, "author")[0] || "",
    ingredients,
    steps,
    servings: servingsFrom(itempropValues(html, "recipeYield")[0] || ""),
  };
}

function classText(html, cls) {
  const re = new RegExp('<[^>]*class=["\'][^"\']*\\b' + cls + '\\b[^"\']*["\'][^>]*>([\\s\\S]*?)</', "i");
  const m = html.match(re);
  return m ? stripTags(m[1]) : "";
}

function fromWprm(html, pageUrl) {
  if (!/wprm-recipe-ingredient/i.test(html)) return null;
  const ingredients = [];
  const lis = html.match(/<li\b[^>]*class=["'][^"']*wprm-recipe-ingredient\b[^"']*["'][^>]*>[\s\S]*?<\/li>/gi) || [];
  for (const li of lis) {
    const amount = classText(li, "wprm-recipe-ingredient-amount");
    const unit = classText(li, "wprm-recipe-ingredient-unit");
    const name = classText(li, "wprm-recipe-ingredient-name");
    const notes = classText(li, "wprm-recipe-ingredient-notes");
    const line = [amount, unit, name].filter(Boolean).join(" ");
    const full = notes ? line + " (" + notes + ")" : line;
    if (full.trim()) ingredients.push(full.trim());
    if (ingredients.length >= 60) break;
  }
  const steps = [];
  const stepEls =
    html.match(/<(?:div|li|p)\b[^>]*class=["'][^"']*wprm-recipe-instruction-text[^"']*["'][^>]*>[\s\S]*?<\/(?:div|li|p)>/gi) ||
    [];
  stepEls.forEach((el) => pushSteps(el, steps));
  if (!ingredients.length && !steps.length) return null;
  const name = classText(html, "wprm-recipe-name");
  const imgTag = html.match(/<img\b[^>]*class=["'][^"']*wprm-recipe-image[^"']*["'][^>]*>/i);
  const imgSrc = imgTag ? (imgTag[0].match(/\bsrc=["']([^"']+)["']/i) || [])[1] : "";
  return {
    name,
    image: absHttp(imgSrc, pageUrl),
    ingredients,
    steps,
    prepTime: classText(html, "wprm-recipe-prep_time") || classText(html, "wprm-recipe-prep-time"),
    cookTime: classText(html, "wprm-recipe-cook_time") || classText(html, "wprm-recipe-cook-time"),
    time: classText(html, "wprm-recipe-total_time") || classText(html, "wprm-recipe-total-time"),
    servings: servingsFrom(classText(html, "wprm-recipe-servings") || classText(html, "wprm-recipe-details-servings")),
  };
}

function fromTasty(html) {
  if (!/tasty-recipe/i.test(html)) return null;
  const ingredients = [];
  const ingBlock = html.match(/<div[^>]*class=["'][^"']*tasty-recipes-ingredients[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
  if (ingBlock) {
    const lis = ingBlock[1].match(/<li\b[^>]*>[\s\S]*?<\/li>/gi) || [];
    lis.forEach((li) => {
      const t = stripTags(li);
      if (t) ingredients.push(t);
    });
  }
  const steps = [];
  const stepBlock = html.match(/<div[^>]*class=["'][^"']*tasty-recipes-instructions[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
  if (stepBlock) {
    const lis = stepBlock[1].match(/<li\b[^>]*>[\s\S]*?<\/li>/gi) || [];
    lis.forEach((li) => pushSteps(li, steps));
  }
  if (!ingredients.length && !steps.length) return null;
  return { ingredients, steps, name: classText(html, "tasty-recipes-title") };
}

function fromHeadings(html) {
  const clean = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ");
  const tokens = clean.match(/<h[1-4]\b[^>]*>[\s\S]*?<\/h[1-4]>|<li\b[^>]*>[\s\S]*?<\/li>|<p\b[^>]*>[\s\S]*?<\/p>/gi) || [];
  let mode = "";
  const ingredients = [];
  const steps = [];
  for (const t of tokens) {
    if (/^<h/i.test(t)) {
      const text = stripTags(t).toLowerCase();
      if (text.length > 40) {
        mode = "";
        continue;
      }
      if (/ingredient/.test(text)) mode = "ing";
      else if (/instruction|direction|method|preparation|^steps$/.test(text)) mode = "step";
      else mode = "";
      continue;
    }
    if (mode === "ing" && /^<li/i.test(t)) {
      const line = stripTags(t);
      if (line && ingredients.length < 60) ingredients.push(line);
    } else if (mode === "step" && (/^<li/i.test(t) || /^<p/i.test(t))) {
      pushSteps(t, steps);
    }
  }
  if (ingredients.length < 2 && steps.length < 2) return null;
  return { ingredients, steps };
}

function fillGaps(base, extra) {
  if (!extra) return;
  if (!base.name && extra.name) base.name = extra.name;
  if (!base.image && extra.image) base.image = extra.image;
  if (!base.source && extra.source) base.source = extra.source;
  if (!base.siteName && extra.siteName) base.siteName = extra.siteName;
  if (!base.ingredients.length && extra.ingredients) base.ingredients = extra.ingredients.slice(0, 60);
  if (!base.steps.length && extra.steps) base.steps = extra.steps.slice(0, 40);
  if (!base.time && extra.time) base.time = extra.time;
  if (!base.prepTime && extra.prepTime) base.prepTime = extra.prepTime;
  if (!base.cookTime && extra.cookTime) base.cookTime = extra.cookTime;
  if (!base.servings && extra.servings) base.servings = extra.servings;
  if (!base.keywords && extra.keywords) base.keywords = extra.keywords;
}

export function extractRecipe(html, pageUrl) {
  const out = emptyRecipe(pageUrl);
  const ld = fromJsonLd(String(html || ""), pageUrl);
  if (ld) fillGaps(out, ld);
  if (!out.ingredients.length || !out.steps.length) fillGaps(out, fromMicrodata(html, pageUrl));
  if (!out.ingredients.length || !out.steps.length) fillGaps(out, fromWprm(html, pageUrl));
  if (!out.ingredients.length || !out.steps.length) fillGaps(out, fromTasty(html));
  if (!out.ingredients.length || !out.steps.length) fillGaps(out, fromHeadings(html));

  if (!out.name) out.name = stripTags(og(html, "title")).slice(0, 180);
  if (!out.image) out.image = absHttp(og(html, "image"), pageUrl);
  if (!out.siteName) out.siteName = stripTags(og(html, "site_name")) || hostname(pageUrl);
  if (!out.source) out.source = out.siteName || hostname(pageUrl);

  out.found = out.ingredients.length > 0 && out.steps.length > 0;
  if (!out.found) {
    if (out.ingredients.length && !out.steps.length) {
      out.note = "We found some of the recipe, but not the steps. Paste or type the rest.";
    } else if (out.steps.length && !out.ingredients.length) {
      out.note = "We found the steps, but not the ingredient list. Paste or type the rest.";
    } else if (out.name || out.image) {
      out.note = "That page didn't publish a recipe we could read. The title and the link are saved — paste the recipe or type it in.";
    } else {
      out.note = "That page didn't publish a recipe we could read. The link is saved — paste the recipe or type it in.";
    }
  }
  return out;
}

export async function importRecipe(rawUrl) {
  const start = assertPublicHttp(String(rawUrl || "").trim());
  let page;
  try {
    page = await fetchHtml(start, IPHONE_UA);
  } catch (e) {
    const msg = String(e && e.name === "TimeoutError" ? "That page took too long." : e && e.message ? e.message : e);
    if (/^page \d+/.test(msg) || /too large|isn't a recipe|redirected|doesn't look|isn't a public|Only a web/.test(msg)) {
      throw new Error(msg === "page 403" || msg === "page 401" ? "That site wouldn't let us read the page." : msg);
    }
    throw new Error("Couldn't reach that page.");
  }
  if (isPinterestHost(page.finalUrl)) {
    let src = pinterestOutbound(page.html);
    if (!src) src = await pinterestApiLink(page.finalUrl);
    if (!src) src = await pinterestWidgetLink(page.finalUrl);
    if (src) {
      try {
        page = await fetchHtml(src, IPHONE_UA);
      } catch (e) {
        const draft = emptyRecipe(start);
        draft.name = "";
        draft.siteName = "Pinterest";
        draft.source = "Pinterest";
        draft.note =
          "The pin points at a page we couldn't read (" +
          String((e && e.message) || "unavailable") +
          "). Paste that blog link, or paste the recipe.";
        draft.sourceUrl = src;
        return draft;
      }
    }
  }
  const recipe = extractRecipe(page.html, page.finalUrl);
  if (isPinterestHost(page.finalUrl) && !recipe.found) {
    recipe.siteName = "Pinterest";
    recipe.source = recipe.source || "Pinterest";
    recipe.note =
      "Pinterest didn't include the recipe or the link to the blog. Open the pin, copy the link out to the recipe, and paste that.";
    recipe.sourceUrl = page.finalUrl;
  }
  return recipe;
}

function b64url(s) {
  let t = String(s).replace(/-/g, "+").replace(/_/g, "/");
  t += "=".repeat((4 - (t.length % 4)) % 4);
  const bin = atob(t);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function parseBing(html) {
  const parts = String(html || "").split('<li class="b_algo"').slice(1);
  const urls = [];
  for (const part of parts) {
    const chunk = part.slice(0, 14000).replace(/&amp;/g, "&").replace(/&#58;/g, ":");
    let url = "";
    const coded = chunk.match(/[?&]u=a1([A-Za-z0-9_-]+)/);
    if (coded) {
      try {
        const decoded = b64url(coded[1]);
        if (/^https?:\/\//i.test(decoded)) url = decoded;
      } catch {
        url = "";
      }
    }
    if (!url) {
      const cite = chunk.match(/<cite[^>]*>([\s\S]*?)<\/cite>/i);
      if (cite) {
        const text = cite[1]
          .replace(/<[^>]+>/g, "")
          .replace(/\s*[›»]\s*/g, "/")
          .replace(/\s+/g, "")
          .trim();
        if (text) url = /^https?:\/\//i.test(text) ? text : "https://" + text;
      }
    }
    url = url.replace(/&amp;/g, "&");
    try {
      url = assertPublicHttp(url);
    } catch {
      continue;
    }
    if (urls.indexOf(url) < 0) urls.push(url);
    if (urls.length >= 8) break;
  }
  return urls;
}

function searchCandidate(url) {
  let host = "";
  try {
    host = new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return false;
  }
  if (
    /(^|\.)bing\.com$|(^|\.)microsoft\.com$|(^|\.)youtube\.com$|(^|\.)youtu\.be$|(^|\.)facebook\.com$|(^|\.)instagram\.com$|(^|\.)tiktok\.com$|(^|\.)wikipedia\.org$|(^|\.)amazon\.com$|(^|\.)google\.com$|(^|\.)reddit\.com$/.test(
      host
    )
  ) {
    return false;
  }
  if (/pinterest\./i.test(host) && !/\/pin\//.test(url)) return false;
  return true;
}

function summarize(recipe) {
  return {
    name: recipe.name,
    image: /^https:\/\//i.test(recipe.image) ? recipe.image : "",
    source: recipe.source,
    siteName: recipe.siteName,
    sourceUrl: recipe.sourceUrl,
    time: recipe.time,
    servings: recipe.servings,
    ingredientCount: (recipe.ingredients || []).length,
    stepCount: (recipe.steps || []).length,
    found: !!recipe.found,
    note: recipe.note || "",
  };
}

export async function searchRecipes(query) {
  const q = String(query || "")
    .replace(/[\u0000-\u001f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 120);
  if (q.length < 2) throw new Error("Type a little more of the name.");
  const searchQ = /recipe/i.test(q) ? q : q + " recipe";
  let page;
  try {
    page = await fetchHtml(
      "https://www.bing.com/search?q=" + encodeURIComponent(searchQ) + "&count=10&setlang=en-US",
      DESKTOP_UA
    );
  } catch {
    throw new Error("Search didn't answer. Paste a link instead.");
  }
  const links = parseBing(page.html).filter(searchCandidate).slice(0, MAX_SEARCH_PAGES);
  if (!links.length) return [];
  const drafts = await Promise.all(
    links.map(async (url) => {
      try {
        return await importRecipe(url);
      } catch {
        return null;
      }
    })
  );
  return drafts.filter((d) => d && (d.found || d.name)).map(summarize);
}
