# Nightly price sweep — from Chad's own Chrome

The grocery list routes each item to the cheaper store using
`public/prices.json`. That file used to be refreshed by a claude.ai cloud
routine, but from a cloud server meijer.com answers 403 and aldi.us fills its
prices in with JavaScript, so it found nothing after 2026-09-14. Since
2026-11-28 the sweep runs on Chad's main PC through Claude-in-Chrome, reading
the same pages a shopper sees. Both sites work signed out.

Runs as a Claude desktop scheduled task (`grocery-price-sweep`). It needs the
PC on, the Claude app open and Chrome with the extension connected; a missed
run happens the next time the app opens.

## Rules

- Read prices only. Never add to a cart, sign in, type a password, or check
  out. If a site shows a CAPTCHA or "verify you are human", stop and report
  it — never try to get around it.
- Never invent a number. No credible match → `null` for that store.
- Touch only `public/prices.json`. Never anything under `data/`.
- Work in your own new Chrome tab and close it at the end.
- When `docs.picks` has a product for an item at Meijer or ALDI, price that
  picked product. Fall back to the generic basis below only when there is
  no pick, or the picked product is missing or out of stock.

## Stores

- **Meijer**: the header must read **Pickup at Hudsonville** (4075 32nd Ave,
  49426). If it shows another store, open the store picker, search 49426,
  choose Hudsonville, confirm. Search URL:
  `https://www.meijer.com/shopping/search.html?text=<query>`
- **ALDI**: online store, signed out. Search URL:
  `https://www.aldi.us/store/aldi/s?k=<query>` (the old `/results?q=` URL
  404s). Online ALDI prices can run a little above the shelf price.

## Reading a results page

Navigate, then run the matching reader with the javascript tool. Each waits
up to 15 s for prices to render and returns the first five products as
`price | name | size-or-$/lb | sale info`. To save typing, store the reader
once per site in `sessionStorage` (it lasts for the tab) and call
`await eval(sessionStorage.px)` / `await eval(sessionStorage.ax)` after each
navigation.

Meijer (`px`):

```js
sessionStorage.px = String.raw`(async()=>{const L=()=>document.body.innerText.split('\n').map(s=>s.trim()).filter(Boolean);for(let n=0;n<30&&!L().some(s=>/^\$\d+\.\d\d/.test(s));n++)await new Promise(r=>setTimeout(r,500));const t=L();const o=[];for(let i=0;i<t.length&&o.length<5;i++){if(/^\$\d+\.\d\d/.test(t[i])&&!/off| - |\/lb/.test(t[i])){let j=i-1;while(j>0&&/stars|^\(\d+\)$|reviews|^Original|^\$/.test(t[j]))j--;let x=t.slice(i+1,i+5).filter(s=>/^Save|^Original|off|Sale|\/lb|Approx/.test(s)).join(' ');o.push(t[i]+' | '+t[j].slice(0,70)+(x?' | '+x:''))}}return decodeURIComponent(location.pathname.split('/').pop())+':\n'+(o.join('\n')||'NONE:'+t.length)})()`; await eval(sessionStorage.px)
```

ALDI (`ax`):

```js
sessionStorage.ax = String.raw`(async()=>{const L=()=>document.body.innerText.split('\n').map(s=>s.trim()).filter(Boolean);for(let n=0;n<30&&!L().some(s=>/^Current price: /.test(s));n++)await new Promise(r=>setTimeout(r,500));const t=L();const o=[];for(let i=0;i<t.length&&o.length<5;i++){if(/^Current price: /.test(t[i])){let j=i+1;while(j<t.length&&/^\$|^Original|^\d+$|^\/pkg|^each \(est|% off$/i.test(t[j]))j++;const orig=t.slice(i+1,j).find(s=>/^Original/i.test(s));o.push(t[i].slice(15)+' | '+t[j].slice(0,60)+' | '+(t[j+1]||'').slice(0,40)+(orig?' | '+orig:''))}}return document.title.replace(/ Delivery.*/,'')+':\n'+(o.join('\n')||'NONE:'+t.length)})()`; await eval(sessionStorage.ax)
```

Reading the output:
- Meijer sale items appear twice: the first line (with `Original price:`) is
  the current sale price, the second is the regular price.
- Meat is priced **per lb** at both stores (Meijer `$x /lb`, ALDI `$x / lb`
  on the line after the name). Use the family-pack price per lb.

## Saved product picks

Before pricing, `GET https://solanyk-house.chadbs.deno.net/api/hub` and read
`docs.picks`. The key is the item name lowercased, with any parenthetical
removed, then with the spaces collapsed — `whole milk` stays `whole milk`,
and `Shredded Cheddar (8 oz)` is `shredded cheddar`. Match a prices.json key
the same way.

When that pick has `meijer.name` or `aldi.name`, search and price **that
product** at that store instead of the generic store-brand basis in the
table. Open `url` when it is `http` or `https`. Compare the same size you
actually found. If the picked product is missing or out of stock, fall back
to the table's basis. `null` is only for when that fallback also has no
credible match.

Costco picks (`costco`) are not part of this Meijer/ALDI sweep.

When Kenzie asks Pantry via the assistant to change a usual, Pantry writes
`docs.picks`. Price whatever is saved at the time of the sweep.

## What to price, and on what basis

Compare the same size at both stores. The key is the `public/prices.json`
key; pick the store-brand match for the basis given, unless a saved pick
names a specific product (see above).

| key | search | basis |
|---|---|---|
| whole milk | whole milk gallon | 1 gal |
| greek yogurt | plain greek yogurt 32 oz | 32 oz plain store brand |
| chicken breast | boneless skinless chicken breast | $/lb family pack |
| chicken thighs | boneless skinless chicken thighs | $/lb family pack |
| ground beef | 80/20 ground beef | $/lb family pack |
| pork | pork chops | $/lb assorted bone-in chops |
| italian sausage | italian sausage | 19 oz links |
| shrimp | frozen raw shrimp | 12 oz bag |
| flank steak | flank steak | $/lb |
| eggs | large eggs dozen | 12 large cage-free |
| broccoli | broccoli crowns | 1 crown (each) |
| bell pepper | green bell pepper | 1 pepper (ALDI 3 ct ÷ 3) |
| potatoes | russet potatoes 5 lb | 5 lb bag |
| corn | frozen sweet corn | 12 oz frozen |
| lettuce | romaine hearts | 3 ct |
| tomato | roma tomato | $/lb (ALDI: vine tomatoes 24 oz → $/lb) |
| onion | yellow onions 3 lb | 3 lb bag |
| green onion | green onions | 1 bunch |
| mushrooms | white mushrooms 8 oz | 8 oz |
| lemons | lemons | 2 lb bag |
| garlic | garlic | 3 ct sleeve |
| cherry tomatoes | cherry / grape tomatoes | 1 pint / 10 oz |
| avocado | avocados | 1 large |
| lime | limes | $/lb |
| baby spinach | baby spinach | 8–9 oz bag |
| cheese slices | american cheese slices | 12 oz singles |
| heavy cream | heavy whipping cream | 1 quart |
| butter | salted butter | 1 lb |
| fresh mozzarella | fresh mozzarella | 8 oz |
| feta | feta crumbles | 4 oz (ALDI 8 oz ÷ 2) |
| cashews | cashews | 16 oz roasted |
| ramen noodles | ramen noodles | 12 ct Maruchan |
| canned whole tomatoes | whole peeled tomatoes | 14.5 oz |
| corn tortillas | corn tortillas | 30 ct |
| shelf-stable gnocchi | gnocchi | ~17.6 oz |
| baby potatoes | baby gold potatoes | 24 oz |
| basil | fresh basil | small clamshell |
| cilantro | cilantro | 1 bunch |
| fresh thyme | fresh thyme | 0.5 oz fresh (ALDI's is dried → null) |
| fresh rosemary | fresh rosemary | 0.5 oz fresh (ALDI's is dried → null) |
| cotija or feta | cotija cheese (ALDI: feta 8 oz) | 8 oz |
| frozen peas & carrots | frozen peas and carrots | 12 oz |
| puff pastry | puff pastry sheets | 2-sheet box |

If `public/config.js` meals gain new non-pantry ingredients, add them too
(same rules) and add a row here.

## Writing the file

Merge into `public/prices.json` (lowercase keys):
`{"meijer": 3.48, "aldi": 3.69, "deal": "Meijer sale: ... " | null, "at": "<ISO now>"}`.
`deal` (under 40 chars) only for a real current sale or coupon you saw on
the page. If one store has no match, keep that store's existing value. Then
validate with
`node -e "JSON.parse(require('fs').readFileSync('public/prices.json','utf8'))"`,
`git pull --rebase`, commit only `public/prices.json` with
`prices: nightly Meijer/ALDI sweep (browser)`, and push to `main`.
