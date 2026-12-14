# The hosted family app (`cloud/`)

This is the always-on copy of The Solanyk House. It holds the family's data
and serves the app to every screen: phones anywhere, and the wall Surface,
which opens `/display` and becomes the always-on kitchen display.

The Surface is **no longer the source of truth for anything**. It loses power
and sleeps at night; the app lives here instead, and the Surface is just one
more client that also happens to push the backyard sensor reading up when it
is awake.

```
                   ┌──────────────────────────────┐
  Kenzie's phone ─►│  Deno Deploy                 │◄─ Chad's phone
  (cell or wifi)   │  cloud/main.ts + Deno KV     │
                   │  https://<name>.deno.dev     │
                   └──────────────┬───────────────┘
                        /display  │  ▲ POST /api/sensor every 5 min
                                  ▼  │
                   ┌──────────────────────────────┐
                   │  Surface (wall, kiosk)        │
                   │  rtl_433 → weather-bridge     │
                   │  → data/weather.json          │
                   └──────────────────────────────┘
```

## Deploy it (one time, about two minutes)

The one step I could not do for you is the sign-in. Everything else is ready.

1. Go to **https://dash.deno.com** and click **Sign in with GitHub**. Use the
   same GitHub account that owns `chadbs/family-dashboard`.
2. **New Project** → **Deploy from GitHub repository**.
3. Pick **`chadbs/family-dashboard`** (it is public — the GitHub app will ask
   to be installed on it; allow that one repo). Do not put secrets, the
   budget PIN, or family state in the repo.
4. Branch **`main`**. Entry point **`cloud/main.ts`**. Leave the build step
   empty — there is nothing to build; the app is already built into
   `hub/dist/hub.html` and checked in.
5. Give the project a name. That name is the address, so pick a nice one:
   `solanyk-house` gives **https://solanyk-house.deno.dev**.
6. Click **Deploy**.

That is it. From then on **every push to `main` redeploys automatically** —
and this repo already pushes itself every 10 minutes from Chad's PC, so
editing the app and shipping it are the same act.

## After the first deploy

1. Open the address. The app seeds itself with the starting recipes, routine,
   jobs, projects and stars on the first visit.
2. Put the address in **`cloud/endpoint.json`** on Chad's PC and let it push:
   ```json
   { "url": "https://solanyk-house.deno.dev" }
   ```
   That one file tells the Surface where to push the sensor and where to
   point the wall. `server.js` also starts redirecting its old `/hub` there,
   so there is only ever one copy of the data.
3. On the **Surface**, once, as the wall user:
   ```powershell
   powershell -ExecutionPolicy Bypass -File scripts\setup-sensor-push.ps1
   ```
   It sends one reading as a test, then registers a task to send one every
   five minutes. The watchdog will relaunch the kiosk browser pointed at
   `<address>/display` the next time it restarts it.
4. On Kenzie's iPhone: open the address in Safari, tap Share, then **Add to
   Home Screen**. It installs like an app — its own icon, full screen, no
   browser bars — and opens straight to Today.

## What the server does

| Route | What |
|---|---|
| `GET /` | the app |
| `GET /display` | the app, in always-on wall mode |
| `GET /api/hub` | the whole state |
| `POST /api/hub` | `{ops:[…]}` applied onto current state, per field |
| `GET /api/hub/version` | change token, so phones poll cheaply |
| `GET /api/hub/weather` | backyard sensor (if fresh) + Open-Meteo forecast (cached 10 min) |
| `POST /api/sensor` | the Surface's AcuRite reading |
| `POST /api/assistant` | `{text, kind?}` asks Dashboard Bot. About 10 a minute per IP, no PIN. `kind: "cart"` also starts a cart build. Needs `GROK_WEBHOOK_URL` and `GROK_WEBHOOK_KEY` |
| `GET /api/prices` | Meijer vs ALDI prices from `public/prices.json` (the nightly sweep; every push carries the latest) |
| `POST /api/import` | `{url}` → the recipe on that page (schema.org Recipe first, then common blog markup): name, photo, ingredients, steps, prep/cook/total time, servings, author and site. Follows a Pinterest pin to its blog when the pin says where. Times out, caps the page size, and refuses local addresses. | 
| `POST /api/recipe-search` | `{q}` → up to four recipes found for that name, each summarized (title, photo, site, time, counts) so one tap can import the real page. |
| `GET /manifest.webmanifest` | so phones install it as an app |
| `GET /sw.js`, `/icon-*.png` | the service worker (shows notifications, caches nothing) and home-screen icons |
| `GET /api/push/key` · `POST /api/push/subscribe` · `POST /api/push/unsubscribe` | a phone signs up for notifications as Chad or Kenzie |
| `POST /api/push/test` · `GET /api/push/status` | a test buzz; devices per person and the last scheduler tick |
| `GET /api/budget/pin` · `POST /api/budget/pin` | whether the budget PIN is set, and setting or changing it. The PIN is never in the repo. See **Budget PIN** below |
| `POST /api/budget/unlock` · `POST /api/budget/lock` | exchange the PIN for a 30-day device token, or forget that token |
| `GET /api/budget` · `POST /api/budget` · `GET /api/budget/meta` · `POST /api/budget/plan` | read or replace the Household Ledger, or the in-app plan. Header `X-Budget-PIN` or `X-Budget-Token`. See `BUDGET-HANDOFF.md` |
| `GET /api/calendar` | the next three weeks of the family Google calendar (cached 30 min) |
| `POST /api/trip` · `POST /api/trip/end` | "I'm at the store": pings the other phone; for two hours, items added to the grocery list by hand ping the shopper |

## Reminders, notes and notifications (`family.ts`)

Reminders (`colls.reminders`) and notes (`colls.notes`) are ordinary hub
items, so every screen shows them. What `family.ts` adds is the buzz:

- Each phone picks who it is (For You tab, stored on the phone) and, once
  added to the Home Screen, turns on notifications. That makes a Web Push
  subscription the server keeps under `["push","subs",…]`.
- Every reminder's next time is worked out in **America/Detroit** (DST
  included) and kept in a KV index `["push","due",ms,id]`. A Deno cron every
  minute reads only what is already due. The wall's 20-second polling also
  nudges a tick, so reminders still go out if cron is unavailable.
- A new note pushes to its recipient(s) immediately.
- Push is plain WebCrypto (`webpush.ts`: VAPID + RFC 8291 aes128gcm),
  checked byte for byte against the RFC's worked example
  (`deno test -A --unstable-kv cloud/`).
- **VAPID keys**: with no env vars set, the server makes a key pair once and
  keeps it in KV — nothing to configure. To pin your own instead, set
  `VAPID_PUBLIC_KEY` and `VAPID_PRIVATE_KEY` (base64url) in Deno Deploy;
  phones notice the new key and re-subscribe by themselves. Never commit
  keys.
- iPhone: push only reaches a page **added to the Home Screen** (iOS 16.4+).

## Getting Kenzie's Pinterest recipes in

Recipes → **Add a recipe** → **From a link**. Paste the blog link a pin points
to (or the pin's own link; the server follows it to the blog when Pinterest
lets it). The recipe comes back clean — photo, ingredients, steps, time — into
a review form, and one tap saves it. No ads, no scrolling, and the original is
always one tap away from the recipe. A whole board is just that, one pin at a
time, at her pace.

## The cart order

Grocery list → **Build cart** (near the top) asks Dashboard Bot to fill
the store carts now. That posts `{text, kind: "cart"}` to `/api/assistant`,
which merges `docs.cart` to `{status: "pending", requestedAt, requestId}`
and sends `kind` on the webhook. The button says "Building cart..." while
that is pending or building, then shows the summary and store links, or
the error. The builder reads `docs.picks` first and buys the saved
product, falling back to the cheapest only when there is no pick or it is
out of stock. A scheduled run may still find `docs.cart.items` from an
older request and should use that list. Never checks out. See
`CART-WATCHER.md`.

## Dashboard Bot

A floating **Dashboard Bot** button on every screen posts `{ "text": "..." }`
to `POST /api/assistant`. There is no PIN. An optional `kind` (such as
`"cart"` from **Build cart**) is forwarded with the question.

The server keeps an in-memory limit of about 10 requests a minute per IP
(429 after that). It merges `docs.assistant` to:

```json
{ "status": "pending", "requestId": "…", "text": "…", "askedAt": "…" }
```

and then POSTs `{ "requestId", "text", "kind", "askedAt", "appUrl" }` to
`GROK_WEBHOOK_URL` with header `Authorization: Bearer <GROK_WEBHOOK_KEY>`.
`kind` is `""` unless the caller sent one. `appUrl` is this app's public
address, so Dashboard Bot knows where to write back.

When `kind` is `"cart"`, the route also merges `docs.cart` to
`{ "status": "pending", "requestedAt", "requestId" }`. If the webhook
cannot be sent, that cart status is `"error"` and `summary` says why.

Dashboard Bot answers later by merging `docs.assistant` (the ordinary
`POST /api/hub` op, no PIN):

```json
{
  "status": "done",
  "requestId": "…",
  "reply": "…",
  "repliedAt": "…",
  "history": [ { "text": "…", "reply": "…", "askedAt": "…", "repliedAt": "…" } ]
}
```

`status` is `"done"` or `"error"`. `history` is the last 20 turns and
**replaces the whole array** (merges do not append arrays), so send the
whole list each time. When someone asks a new question, the server also
keeps the previous done reply on that list so it stays visible until
Dashboard Bot writes the next one. The phone already polls, so the sheet
switches from "Dashboard Bot is working on it..." to the reply on its own,
and shows that recent history underneath.

If either env var is missing, the route returns 503 with a clear message
and merges `status: "error"` plus a short `reply`. A webhook that does not
answer turns the same question into `status: "error"` as well.

### Env vars

Set these in the Deno Deploy project settings. They do not belong in the
repo.

| Name | What |
|---|---|
| `GROK_WEBHOOK_URL` | Where `/api/assistant` POSTs `{requestId, text, kind, askedAt, appUrl}`. Must be `http` or `https`. |
| `GROK_WEBHOOK_KEY` | Sent as `Authorization: Bearer <key>`. |
| `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` | Optional. Web Push keys; without them the server keeps its own pair in KV. |
| `VAPID_SUBJECT` | Optional. Contact for push services; defaults to the app's URL. |
| `CALENDAR_ICAL_URL` | Optional. Overrides the calendar link read from `public/config.js`. |

## Our usuals (`docs.picks`)

Kenzie taps **usual** on a grocery row (or opens **Our usuals** from the
grocery list) and types the exact product she buys at Meijer, ALDI, and
Costco, plus an optional link and a note. The cart builder and the price
sweep both read this before they guess. When she asks Dashboard Bot to
change a usual, the bot writes this doc.

The key is the item name lowercased, with the text in parentheses removed,
then with the spaces collapsed. `Shredded Cheddar (8 oz)` is
`shredded cheddar`.

```json
{
  "shredded cheddar": {
    "label": "Shredded cheddar",
    "meijer": { "name": "Tillamook sharp cheddar 8 oz", "url": "https://www.meijer.com/..." },
    "aldi": { "name": "Happy Farms sharp cheddar" },
    "costco": { "name": "Tillamook sharp cheddar, 2 lb" },
    "note": "the sharp one, not mild",
    "updatedAt": "2026-11-30T18:00:00.000Z"
  }
}
```

A store object needs a `name`; `url` is optional and only useful when it is
`http` or `https`. Merge a store to `null` to clear it, or merge the item
key to `null` to forget the usual. The cart buys the saved product at the
store it is filling, and falls back to the cheapest only when that store
has no pick or the picked product is out of stock. The nightly price sweep
prices the picked Meijer or ALDI product when one exists.

## Storage

Deno KV holds one key per document and per item. It is strongly
consistent, so an edit on one phone is visible to the other on its next poll
(every 5 seconds, plus immediately when a phone wakes up).

A sensor reading counts as "now" for 90 minutes. After that the card falls
back to the forecast and says "Hudsonville" instead of "Backyard", so the
Surface being asleep never shows yesterday's temperature as today's.

## There is no login

Anyone with the address can read and change everything except the budget.
That is the family's explicit choice, made so Kenzie never fights a sign-in.
Do not put anything secret in this app, and do not post the address anywhere public.

The budget is the exception. `GET /api/hub` always returns `docs.budget` as
`{}`, and a hub write that names `budget` is rejected. Reading or replacing
the ledger takes the family PIN, or a device token the PIN pad receives.
Five wrong PINs from one IP lock that IP out for five minutes. Only a salted
hash of the PIN is stored, in Deno KV, never in this repo.

## Budget PIN

Chad sets the PIN once, from his own machine, after a deploy that has no PIN
yet. It is exactly four digits. Replace `NNNN` below with the digits. Do not
write them into a file in this repo.

Check, and set the first PIN (only works while none is set):

```bash
curl -sS https://solanyk-house.chadbs.deno.net/api/budget/pin
curl -sS -X POST https://solanyk-house.chadbs.deno.net/api/budget/pin \
  -H 'content-type: application/json' \
  -d '{"pin":"NNNN"}'
```

`GET` answers `{"set":false}` or `{"set":true}`. A successful set answers
`{"ok":true,"set":true}`. Setting again without the current PIN answers
`{"ok":false,"error":"current pin required"}`.

Change it (this also signs every phone out):

```bash
curl -sS -X POST https://solanyk-house.chadbs.deno.net/api/budget/pin \
  -H 'content-type: application/json' \
  -d '{"pin":"MMMM","currentPin":"NNNN"}'
```

Read the ledger, and post a new summary (the same body `scripts/budget-from-ledger.js` sends). `planOverride` already stored is kept:

```bash
curl -sS https://solanyk-house.chadbs.deno.net/api/budget \
  -H 'X-Budget-PIN: NNNN'
curl -sS -X POST https://solanyk-house.chadbs.deno.net/api/budget \
  -H 'content-type: application/json' \
  -H 'X-Budget-PIN: NNNN' \
  -d @summary.json
```

A correct read is the budget document itself. A missing or wrong PIN is
`401 {"ok":false,"error":"pin required"}` or `"wrong pin"`. After five wrong
tries, `429 {"ok":false,"error":"too many tries"}` for five minutes, even if
the next guess is right. `GET /api/budget/meta` takes the same header and
returns `{"sourceVersion","updatedAt"}` only.

The phone pad calls `POST /api/budget/unlock` with `X-Budget-PIN` and stores
the returned `token` (30 days, `X-Budget-Token` on later reads). Lock calls
`POST /api/budget/lock` with that header. The plan sheet posts
`{"planOverride":{"spend":7000,"save":3000}}` or `{"planOverride":null}` to
`POST /api/budget/plan`.

The morning sync should put the PIN in the environment, not in the command:

```bash
BUDGET_PIN=NNNN node scripts/budget-from-ledger.js ledger.html \
  --version "<V>" --post https://solanyk-house.chadbs.deno.net --skip-same
```

## Data safety

Deno KV is durable and replicated; there is no file to lose. If you ever want
a copy on disk, `GET /api/hub` returns the whole state as JSON — save it
anywhere. To restore, POST it back as ops (a small script; ask Claude).

## Running it locally (for development)

```
HOUSE_KV_PATH=/tmp/house.kv deno run -A --unstable-kv cloud/main.ts   # http://localhost:8000
```

`HOUSE_KV_PATH` points the database at a throwaway file; without it Deno
uses its own default local store. Deno is installed on Chad's PC via winget.
The server caches `hub/dist/hub.html` in memory — restart it after
`node hub/build.js`.
