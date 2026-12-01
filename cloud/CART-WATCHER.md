# The cart watcher — filling Meijer and ALDI carts from the family app

The family app has two ways to ask for carts.

**Build cart**, near the top of the grocery list, is the live trigger.
After a confirm ("Rebuild the store carts from this list?"), the app
POSTs to `https://solanyk-house.chadbs.deno.net/api/assistant`:

```json
{
  "text": "Build the grocery carts now from the current grocery list, following cloud/CART-WATCHER.md (use docs.picks usuals first). Do not check out.",
  "kind": "cart"
}
```

The same per-IP rate limit as any other Dashboard Bot question applies.
The server forwards `kind` on the webhook body
`{requestId, text, kind, askedAt, appUrl}` and merges `docs.cart` to
`{status: "pending", requestedAt, requestId}`. The button then says
"Building cart..." until you merge `status: "building"` and, when finished,
`status: "done"` with `summary` and `links` (or `status: "error"` with a
one-line `summary`). It does not check out.

If `docs.cart.items` is missing or empty, build from `colls.grocery`:
skip anything with `done` or `skip`, and still read `docs.picks` first.

**Build my carts**, lower on the same list, writes the item list straight
into `docs.cart` for the 7:12am and 5:12pm run. Something with a real
browser signed in as Kenzie has to turn either request into filled carts —
that is this watcher, a Claude session on Chad's main PC using
Claude-in-Chrome, exactly as the old wall pipeline worked. The only thing
that moved is *where the request lives*: the hosted app instead of the
Surface.

Run this from a Claude session on the main PC (a session cron at 7:12am and
5:12pm is the usual rhythm). It is session-scoped: re-create it in each new
session.

## The request

`GET https://solanyk-house.chadbs.deno.net/api/hub` → `docs.cart`:

```json
{
  "status": "pending",            // pending | building | done | error
  "requestedAt": "2026-09-02T…",
  "week": "2026-W36",
  "items": [ { "name": "Chicken thighs", "qty": "2 lb", "store": "Meijer", "pref": "" } ],
  "dinners": [ "BBQ chicken", "Chili" ],
  "summary": "",                  // set by the watcher
  "links": { "meijer": "", "aldi": "" }   // set by the watcher when done
}
```

Update it with an op:

```
POST https://solanyk-house.chadbs.deno.net/api/hub
{ "ops": [ { "type": "doc", "key": "cart", "mode": "merge",
             "body": { "status": "building", "startedAt": "<now>" } } ] }
```

## Saved product picks come first

`docs.picks` is the family's exact product for an item. Read it at the start
of the run (it may have changed since the cart request was written). The key
is the item name lowercased, with any parenthetical removed, then with the
spaces collapsed — `Shredded Cheddar (8 oz)` and `shredded cheddar` are both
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

For the store you are filling, buy that store's saved product (`meijer`,
`aldi`, or `costco` — use `.name`, and open `.url` when it is an `http` or
`https` link). The pick wins over the item's `pref` text and over the
cheapest match. Fall back to `pref`, then the cheapest suitable product,
only when that store has no pick or the picked product is out of stock.

This watcher still fills Meijer and ALDI only. A Costco pick is what she
buys on a Costco trip; it is not a reason to skip the Meijer or ALDI item.
If the only pick is at the other store, fall back to the cheapest at the
store you are filling.

When Kenzie asks Dashboard Bot (`docs.assistant`) to change a usual, the
bot writes `docs.picks` with a merge. A store set to `null`
clears that store. An item key set to `null` forgets the usual. Read picks
fresh so a change she just made is the one you buy.

## Precondition: the carts must be Kenzie's

The whole point is that the finished carts are sitting in **her** Meijer and
ALDI accounts, so she opens a link on her phone and checks out. That only
happens if Chrome on the main PC is signed in as her.

**Claude never types the password.** Kenzie (or Chad) signs in by hand, once,
in that Chrome profile; the session persists and every later run rides on it.
Nobody has to do it again unless the site logs her out.

**Before adding a single item, verify it.** On meijer.com the header shows her
name instead of "Sign in"; on new.aldi.us the header shows an account menu
instead of "Sign In / Register". If either is signed out:

- do **not** start filling that store's cart — a guest cart is worse than
  nothing, because it looks like it worked and she cannot reach it;
- merge `status: "error"` with a summary naming which store needs a sign-in,
  e.g. `"Meijer is signed out - Kenzie needs to sign in once on the main PC"`;
- stop.

Also confirm Meijer is set to **Hudsonville pickup** and ALDI to the right
store/pickup before adding, since ALDI defaults to a delivery ZIP.

## The prompt (paste into the session cron)

> Check `https://solanyk-house.chadbs.deno.net/api/hub`. If `docs.cart.status`
> is not `"pending"`, stop. Otherwise merge `status: "building"` into
> `docs.cart`.
>
> **First check both stores are signed in as Kenzie** (meijer.com shows her
> name, not "Sign in"; new.aldi.us shows an account menu, not "Sign In /
> Register"). If either is signed out, merge `status: "error"` naming that
> store and stop — never build a guest cart. Never type a password; a human
> signs in once and the session persists.
>
> **Build cart** (kind `"cart"`) may have left `items` empty. If so, take
> the list from `colls.grocery` and skip anything `done` or `skip`. Do not
> check out.
>
> Then read `docs.picks` before you search. The key is the item name
> lowercased, parentheticals removed, spaces collapsed (`shredded cheddar`).
> For the store you are filling, buy that store's saved product
> (`meijer.name` / `aldi.name`, or open `url` when it is http or https).
> The pick wins over `pref` and over the cheapest match. Fall back to
> `pref`, then the cheapest suitable product, only when that store has no
> pick or the picked product is out of stock. A Costco-only pick does not
> skip the Meijer or ALDI item — fall back to the cheapest there. When
> Kenzie asks Dashboard Bot to change a usual, the bot writes
> `docs.picks`; read it fresh at the start so you buy what she just said.
>
> Fill the carts with Claude-in-Chrome:
>
> **Meijer** (meijer.com, Hudsonville pickup): for each item with
> `store: "Meijer"`, search the picked product when there is one, otherwise
> the store-brand or the family's `pref`, and **verify the cart badge
> incremented after every add** — on meijer.com ref-based clicks do not
> register, click by coordinate. Set quantities above 1 on the cart page
> stepper.
>
> **ALDI** (new.aldi.us, works signed-out: reject cookies, confirm the
> shop-method dialog): same for items with `store: "Aldi"`.
>
> Never check out. Never touch passwords, payment, or addresses. Carts only;
> checkout is always a human.
>
> When done, merge into `docs.cart`: `status: "done"`, `summary` like
> "16 Meijer items ≈ $74, 3 ALDI ≈ $9", and `links: {meijer: "<cart url>",
> aldi: "<cart url>"}`. The app shows the links on Kenzie's phone. On a
> failure, merge `status: "error"` with a one-line `summary` and stop.

## Notes carried over from the old pipeline

- Kenzie's one-time sign-ins on the main PC's Chrome (meijer.com and
  aldi.us) are what make the links open *her* cart on her phone. Until then
  they are guest carts.
- Prices and deals come from the nightly sweep in `public/prices.json`; the
  app already files each item under the cheaper store.
