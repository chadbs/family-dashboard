# The Solanyk House — the family app

One web app for the whole household, with eight tabs: **Today, For You,
Meals, Recipes, House, Stars, Budget, Bible**. On a phone they don't all fit,
so the bar is a floating liquid-glass pill with four tabs and **More**; More
opens a glass sheet with the rest, a shortcut to the grocery list, and
"Choose the tabs in the bar", which lets each phone pick its own four (kept
in that phone's localStorage, default Today, For You, Meals, House). At
900px and up (the wall, a laptop) it is the side rail with all eight. The
glass look lives in `src/css/90-glass.css` and the bar in `src/js/99-boot.js`
(`Nav`).

**For You** (`js/62-foryou.js`): each phone says once whether it is Chad's
or Kenzie's, then gets its own reminders (one-off or repeating, for one
person or everyone) and notes from the other — both buzz the phone through
Web Push once the app is on the Home Screen with notifications on — plus
"This week": reminders, the Google calendar, trash night and birthdays.
Today shows a small "For you today" card; the wall shows everyone's.
On the grocery list, **I'm at the store** pings the other phone with the list,
and for the next two hours anything they add by hand buzzes the shopper.
**Budget** (`js/64-budget.js`) shows the monthly Household Ledger from
Chad's budget chat: the month against the plan, where the money went
against the usual, the trend, and the ledger's flags. The tab asks for a
4-digit PIN before any numbers, and remembers that phone for 30 days with
a token, not the PIN. Lock clears it. Amounts stay hidden on the wall
until someone taps (the remembered phone skips the PIN; a new one asks),
then hide again after 90 seconds. How the ledger gets here, and how to
set the PIN: `cloud/BUDGET-HANDOFF.md` and `cloud/README.md`.

Stars holds the kids' chore chart (tap a chore,
earn a star, streak bonus every third day) and the reward shop, carried over
from the wall. Recipes reads a link (or a search by name) on the server and keeps the recipe in the app, with the original page credited. The grocery list prices
every item at Meijer and ALDI, files it under the cheaper store, and can order
the carts filled. Today opens with the morning word: one KJV verse a day,
following the church year (Advent, Christmas, Holy Week, Easter, Thanksgiving,
the Lord's Day), with a Reformed quote, a hymn or a Shorter Catechism question
under it and a weekly children's-catechism question for the girls
(`data/scripture.js`, `data/scripture-more.js`, `js/15-word.js`), chosen by
arithmetic on the date so every screen agrees. Bible is play-and-learn
for the girls: four full-screen touch games on the Phaser 4 game engine —
Two by Two (Noah's ark, the flood, the rainbow), Join the Dots, Mazes and
Jigsaws. `js/55-bible.js` is the tab and the shared kit, `56-engine.js` the
game shell, sound and effects, `57`–`59` the games. The art is hand-drawn SVG
(`data/pictures.js` — eleven Bible pictures; `data/zoo.js` — the animals,
shepherd and ark). Every game ends on a picture with its KJV verse, a truth
said aloud, and a catechism question for Addison. Each child simply has her
own version (`config.gameLevel`); no stars, no score.
On the wall Surface in the kitchen it opens at `/display` and becomes the
always-on display: the same app with a clock-and-weather bar. Kenzie's
morning note pops on whichever screen she is looking at.

**It is hosted.** The data and the page live on Deno Deploy (see
[`../cloud/README.md`](../cloud/README.md)), so nothing depends on the Surface
being on. Phones on cellular, the wall, and Chad's PC all read and write the
same copy. There is no sign-in, on purpose.

## The three ways this one page can run

`src/js/00-core.js`'s `Store` picks the first that works:

| Mode | When | Data lives in |
|---|---|---|
| `server` | the page was served by something answering `/api/hub` — **the hosted app** (normal), or `server.js` on the Surface at `/hub` (LAN fallback, redirects to the hosted app once `cloud/endpoint.json` is filled in) | Deno KV, or `data/hub.json` |
| `cloud` | the page is the claude.ai artifact | the artifact's own database |
| `local` | anything else (a file on disk) | that device only |

Same code, same screens. Only the hosted app can show the backyard sensor,
because only it receives the Surface's pushes.

## Build

```bash
node hub/build.js        # src -> dist/hub.html + dist/artifact.html
```

`dist/hub.html` is a **complete HTML document** — doctype, charset, and the
viewport meta. That matters: the server hands the file straight to a browser,
and without those a phone renders the page at ~980px and shrinks everything,
which is exactly what it did until it was fixed. It is committed because the
hosted app serves it from the repo with no build step, and the Surface's
server does the same. The auto-push task ships it; Deno Deploy redeploys on
every push.

`dist/artifact.html` is the same content with the document tags stripped,
because the Artifact tool wraps its own skeleton around whatever it
publishes. Publish that one, never `hub.html`.

## Sizes

Everything is sized in `rem`, so one root font-size moves the whole app:
16px on phones, 18px from 900px, 19px from 1400px, and 19-22px on the wall
(`html.display-root`). Change those four numbers to rescale the app rather
than touching component sizes.

## Source layout

```
hub/
  SPEC.md        what it is and what each screen does
  CONTRACT.md    the globals the view modules share
  build.js       src -> dist/hub.html
  src/
    index.html   the shell, with {{STYLES}} {{DATA}} {{APP}} markers
    styles.css   the whole design system
    css/*.css    module-local additions, appended in name order
    data/        almanac, love (generated from public/config.js), pictures
                 and zoo (the Bible tab's art), recipes, scripture (KJV
                 verses + Reformed quotes), seed
    js/          00-core, 05-weather, 10-today, 15-word, 20-meals, 30-recipes,
                 40-house, 45-chores, 50-rewards, 55-bible, 56-engine,
                 57-ark, 58-dots, 59-jigsaw, 59-maze, 60-display, 70-love,
                 99-boot
  vendor/        phaser-<version>.min.js — served by the app at /vendor/,
                 gzipped, cached a year, loaded only when a game opens
```

Files are concatenated in name order into one script scope. **No modules, no
npm, no bundler.** The number prefixes are the load order.

`data/love.js` is **generated** from `public/config.js` (`loveMessages`,
`loveNow`, `loveTo`, `loveHour`) so the words stay Chad's, byte for byte. Edit
them in `config.js`, then regenerate with the one-liner in the file header.

## The artifact copy (a spare)

`dist/hub.html` is also published as a claude.ai artifact with
`capabilities: { db: {}, sample: {} }`. It works, but it cannot make network
calls (so no sensor), it needs a claude.ai sign-in, and its data is a separate
copy. The hosted app is the real one. `sample` is what turns pasted recipe text
into a recipe; where unavailable that door is not shown.

## Server API (identical on Deno and on `server.js`)

| Endpoint | What |
|---|---|
| `GET /` (Deno) · `GET /hub` (Surface) | the page |
| `GET /display` | the page, wall mode |
| `GET /api/hub` | the whole state blob |
| `POST /api/hub` | `{ops:[…]}` applied onto current state, per field |
| `GET /api/hub/version` | change token, so phones poll cheaply |
| `GET /api/hub/weather` | the AcuRite sensor (if fresh) plus the forecast |
| `POST /api/sensor` (Deno) | the Surface's reading |

Writes are **ops, not whole-blob saves**, so two phones editing different
things never clobber each other.

## Source layout

```
hub/
  SPEC.md        what it is and what each screen does
  CONTRACT.md    the globals the view modules share
  build.js       src -> dist/hub.html
  src/
    index.html   the shell, with {{STYLES}} {{DATA}} {{APP}} markers
    styles.css   the whole design system
    css/*.css    small module-local additions, appended in name order
    data/        almanac.js, recipes.js, seed.js  (the starting content)
    js/          00-core, 10-today, 20-meals, 30-recipes, 40-house, 99-boot
```

Files are concatenated in name order into one script scope. **No modules, no
npm, no bundler** — the same zero-dependency rule as the rest of this repo.
The number prefixes are the load order, so leave room between them.

## The data store

One document store per artifact, shared by everyone who can open it.

| Path | Kind | Holds |
|---|---|---|
| `config/app` | doc | Pinterest board link, trash day |
| `routine/days` | doc | the weekly cleaning routine, keyed `mon`…`sun` |
| `checks/recent` | doc | which cleaning tasks got done, keyed by date, kept 60 days |
| `recipes/<id>` | collection | the recipe box |
| `plan/current` | doc | dinners, keyed by ISO week then weekday, kept 8 weeks |
| `grocery/<id>` | collection | the shopping list |
| `jobs/<id>` | collection | Chad's list |
| `projects/<id>` | collection | the big list |
| `daily/notes` | doc | the day's generated suggestion, kept 14 days |

**Anything that grows per day is a field in one document, never a document per
day.** The store caps at 5,000 documents and `99-boot.js` prunes the
date-keyed ones on every start.

Writes are last-writer-wins with no transactions, so the date-keyed documents
are written with `Store.mergeDoc`, which merges recursively — two phones
ticking different boxes both stick.

The first device to open a fresh artifact seeds it from `src/data/`, holding a
short lease so two phones opening at once do not both write.

## Conventions

1. Zero dependencies. Plain DOM. No frameworks, no CDN scripts — with one
   deliberate exception: the Bible games run on Phaser 4, vendored in
   `hub/vendor` (so it works without a CDN) and loaded only when a game
   opens, so nothing else pays for it. Under Phaser 4, never start a Text or
   Shape at scale or alpha 0 and tween it up — it stays undrawn; pop its
   parent container instead (Images are fine). To upgrade Phaser, add the new
   file, update `VENDOR` in `cloud/main.ts` and `PHASER` in `56-engine.js`.
2. To try a build locally without touching `hub/dist` (which the auto-push
   ships), `node hub/build.js "%TEMP%/house-test"` and run the `hub-test`
   launch config.
3. Every colour comes from a token in `styles.css`. Never a hex literal in a
   component, or one of the two themes breaks.
4. Never `innerHTML` with stored or pasted content. Build nodes, set `text`.
5. Render functions never write to the store. Handlers write; the store emits;
   the router repaints.
6. A text input that must survive a repaint carries `data-keep="<id>"`.
7. Recipes are attributed and linked, never reproduced. Steps are written in
   our own words. This matches the rule the wall dashboard already follows.
8. `node --check` every file, then `node build.js`, before publishing.
