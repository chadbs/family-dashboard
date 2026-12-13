#!/usr/bin/env node
/* Household Ledger -> the family app's Budget tab.

   The ledger is the "Solanyk Household Ledger" artifact that Chad's
   claude.ai budget chat builds from Robinhood exports. Its numbers live in
   one `const DATA = {...}` object inside the page. This reads a saved copy
   of that page, keeps only category-level totals (no merchants, no
   transactions, no account numbers), and posts the summary to the app.

     node scripts/budget-from-ledger.js <ledger.html> [options]

       --version <v>   the artifact version, stored so reruns can skip
       --post <url>    POST to <url>/api/budget (e.g. https://solanyk-house.chadbs.deno.net)
       --pin <digits>  the 4-digit budget PIN. Prefer BUDGET_PIN in the environment
                       so the PIN is not in the shell history. Never commit it.
       --skip-same     with --post: do nothing if the app already has --version
       --out <file>    also write the JSON here

   The budget chat's own logic is untouched; this only reads what it
   publishes. The page's code is never executed: the DATA literal is turned
   into JSON and parsed, so a strange page can only fail to parse.
*/
const fs = require("fs");

function arg(name) {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : null;
}

const file = process.argv[2];
if (!file || file.startsWith("--")) {
  console.error("usage: node scripts/budget-from-ledger.js <ledger.html> [--version v] [--post url] [--pin digits] [--skip-same] [--out file]");
  process.exit(2);
}
const html = fs.readFileSync(file, "utf8");

/* ---------- pull DATA out as JSON ---------- */

function extractData(src) {
  const start = src.indexOf("const DATA = {");
  if (start < 0) throw new Error("no `const DATA = {` in the ledger page");
  let i = src.indexOf("{", start);
  let depth = 0, inStr = false, esc = false, end = -1;
  for (; i < src.length; i++) {
    const c = src[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') inStr = true;
    else if (c === "{") depth++;
    else if (c === "}") {
      depth--;
      if (depth === 0) {
        end = i;
        break;
      }
    }
  }
  if (end < 0) throw new Error("DATA object never closes");
  const lit = src.slice(src.indexOf("{", start), end + 1);
  /* The literal is JSON apart from bare keys at line starts and trailing
     commas. Quote the one, drop the other, then parse strictly. */
  const asJson = lit
    .replace(/^(\s*)([A-Za-z_][A-Za-z0-9_]*)\s*:/gm, '$1"$2":')
    .replace(/,(\s*[}\]])/g, "$1");
  return JSON.parse(asJson);
}

const ENT = { mdash: "—", ndash: "–", minus: "−", amp: "&", lt: "<", gt: ">", quot: '"', rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", times: "×", middot: "·", rarr: "→", nbsp: " ", hellip: "…" };
function text(s) {
  return String(s || "")
    .replace(/<[^>]+>/g, "")
    .replace(/&([a-z]+);/g, (m, n) => (n in ENT ? ENT[n] : m))
    .replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n))
    .replace(/\s+/g, " ")
    .trim();
}

const round = (n) => Math.round(n * 100) / 100;
const num = (s) => Number(String(s).replace(/,/g, ""));

/* ---------- build the summary ---------- */

const D = extractData(html);

/* Money in / out per complete month, from the ledger's own "saved" table;
   the partial month's spending from its stacked chart. */
const months = (D.saved || []).map(([m, inn, out]) => ({ m, in: round(inn), out: round(out) }));
if (D.partial && !months.some((x) => x.m === D.partial)) {
  const row = (D.stack || []).find((r) => r.m === D.partial);
  if (row) {
    const out = (D.series || []).reduce((a, s) => a + (Number(row[s]) || 0), 0);
    months.push({ m: D.partial, out: round(out), partial: true });
  }
}
months.sort((a, b) => a.m.localeCompare(b.m));

/* Category totals per month, summed from the ledger's transactions. The
   transactions themselves stay behind. */
const byMonth = {};
for (const t of D.txns || []) {
  const [date, , amount, , cat] = t;
  const m = String(date).slice(0, 7);
  if (!cat || cat === "Uncategorized") continue;
  byMonth[m] = byMonth[m] || {};
  byMonth[m][cat] = (byMonth[m][cat] || 0) + Number(amount);
}
/* Where the ledger's month total and the sum of its charges disagree (it
   books a refund against the month of the purchase it reverses), show the
   difference as its own line so the categories add up to the total. */
for (const row of months) {
  const cats = byMonth[row.m] || {};
  const sum = Object.values(cats).reduce((a, b) => a + b, 0);
  const diff = round(row.out - sum);
  if (Math.abs(diff) >= 1) cats["Refunds & adjustments"] = diff;
  for (const k of Object.keys(cats)) cats[k] = round(cats[k]);
  byMonth[row.m] = cats;
}
for (const m of Object.keys(byMonth)) if (!months.some((x) => x.m === m)) delete byMonth[m];

const categories = (D.cats || []).map(([name, avg, total]) => ({ name, avg: round(avg), total: round(total) }));
const flags = (D.flags || []).map(([kind, title, body, amount]) => ({
  kind,
  title: text(title),
  text: text(body),
  amount: text(amount),
}));

/* The ledger's suggested goal, read from its prose and goal table. */
const plan = {};
const save = /\$([\d,]+) a month from paychecks/.exec(html);
if (save) plan.save = num(save[1]);
const same = /Same as this year[\s\S]*?<td class="num">\$([\d,]+)<\/td>/.exec(html);
if (same) plan.spend = num(same[1]);

const built = /Updated <b>([^<]+)<\/b>/.exec(html);

const summary = {
  source: "Solanyk Household Ledger",
  sourceVersion: arg("--version") || null,
  updatedAt: built ? built[1] : null,
  syncedAt: new Date().toISOString(),
  months,
  categories,
  byMonth,
  flags,
  plan,
};

const body = JSON.stringify(summary);
if (arg("--out")) fs.writeFileSync(arg("--out"), JSON.stringify(summary, null, 2));
console.log(
  "ledger: " + months.length + " months (" + months[0].m + " … " + months[months.length - 1].m + "), " +
  categories.length + " categories, " + flags.length + " flags, plan " + JSON.stringify(plan) + ", " +
  Math.round(body.length / 1024) + " KiB",
);

function budgetPin() {
  return arg("--pin") || process.env.BUDGET_PIN || "";
}

const post = arg("--post");
if (post) {
  (async () => {
    const pin = String(budgetPin());
    if (!/^\d{4}$/.test(pin)) {
      console.error("refusing to post: set BUDGET_PIN (or pass --pin) to the 4-digit budget PIN");
      process.exit(1);
    }
    const base = post.replace(/\/+$/, "");
    const headers = { "content-type": "application/json", "X-Budget-PIN": pin };
    if (process.argv.includes("--skip-same") && summary.sourceVersion) {
      const metaRes = await fetch(base + "/api/budget/meta", { headers: { "X-Budget-PIN": pin } });
      const meta = await metaRes.json().catch(() => ({}));
      if (!metaRes.ok) {
        console.error("budget meta rejected: " + metaRes.status + " " + (meta.error || ""));
        process.exit(1);
      }
      if (meta.sourceVersion === summary.sourceVersion) {
        console.log("app already has ledger version " + summary.sourceVersion + "; nothing to do");
        return;
      }
    }
    const res = await fetch(base + "/api/budget", {
      method: "POST",
      headers,
      body,
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok || !out.ok) {
      console.error("post failed: " + res.status + " " + JSON.stringify(out));
      process.exit(1);
    }
    console.log("posted to " + base + ": " + out.months + " months");
  })().catch((e) => {
    console.error("post failed: " + (e && e.message ? e.message : e));
    process.exit(1);
  });
}
