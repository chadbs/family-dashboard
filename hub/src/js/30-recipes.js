/* ============================================================
   Recipes — the box, the recipe sheet, and the three-door add
   flow that replaces Kenzie's Pinterest board.

   Public surface (see CONTRACT.md): Router.on("recipes", …) and
   `const Recipes`. Everything else here is private to this file.
   ============================================================ */

const Recipes = (function () {
  const TAG_VOCAB = [
    "weeknight", "quick", "kid-friendly", "one-pan", "slow-cooker", "grill",
    "soup", "pasta", "vegetarian", "spring", "summer", "fall", "winter",
    "comfort", "make-ahead",
  ];

  const h = UI.h;

  /* ---------- data helpers ---------- */

  function byId(id) {
    if (!id) return null;
    if (typeof Store.item === "function") return Store.item("recipes", id);
    const found = Store.list("recipes").filter(function (r) { return r.id === id; })[0];
    return found || null;
  }

  function all() {
    return Store.list("recipes").slice().sort(function (a, b) {
      return String(a.name || "").localeCompare(String(b.name || ""));
    });
  }

  /* Monday of the ISO week named by a "YYYY-Www" key, so we can turn the
     plan doc's date-keyed slots into real dates for "least recently
     planned" without depending on the Meals module. */
  function weekKeyToMonday(wk) {
    const m = /^(\d{4})-W(\d{2})$/.exec(String(wk || ""));
    if (!m) return null;
    const year = Number(m[1]);
    const week = Number(m[2]);
    const jan4 = new Date(year, 0, 4);
    const jan4Day = (jan4.getDay() + 6) % 7;
    const week1Monday = new Date(year, 0, 4 - jan4Day);
    return new Date(week1Monday.getFullYear(), week1Monday.getMonth(), week1Monday.getDate() + (week - 1) * 7);
  }

  function lastPlannedMap() {
    const plan = Store.get("plan") || {};
    const map = {};
    Object.keys(plan).forEach(function (wk) {
      const monday = weekKeyToMonday(wk);
      if (!monday) return;
      const days = plan[wk] || {};
      DAY_KEYS.forEach(function (dk, i) {
        const slot = days[dk];
        if (!slot || slot.kind !== "recipe" || !slot.recipeId) return;
        const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
        const t = d.getTime();
        if (map[slot.recipeId] === undefined || t > map[slot.recipeId]) map[slot.recipeId] = t;
      });
    });
    return map;
  }

  function suggest(date, n) {
    date = date || new Date();
    n = n || 3;
    let season = null;
    try {
      season = Almanac && Almanac.season ? Almanac.season(date) : null;
    } catch (e) {
      season = null;
    }
    const lastPlanned = lastPlannedMap();
    const scored = all().map(function (r) {
      const last = lastPlanned[r.id];
      return {
        r: r,
        seasonal: season && (r.tags || []).indexOf(season) >= 0 ? 1 : 0,
        fav: r.fav ? 1 : 0,
        last: last === undefined ? -Infinity : last,
      };
    });
    scored.sort(function (a, b) {
      if (a.seasonal !== b.seasonal) return b.seasonal - a.seasonal;
      if (a.fav !== b.fav) return b.fav - a.fav;
      if (a.last !== b.last) return a.last - b.last;
      return a.r.name.localeCompare(b.r.name);
    });
    return scored.slice(0, n).map(function (s) { return s.r; });
  }

  /* ---------- small shared bits ---------- */

  function countLabel(n, singular, plural) {
    return n + " " + (n === 1 ? singular : plural);
  }

  function field(label, inputEl) {
    return h("div", { class: "field" }, h("label", { text: label }), inputEl);
  }

  function splitLines(text) {
    return String(text || "")
      .split("\n")
      .map(function (l) { return l.trim(); })
      .filter(Boolean);
  }

  /* "1 lb chicken thighs" -> {qty:"1 lb", item:"chicken thighs"}.
     A line with no leading quantity keeps the whole line as the item. */
  function parseIngredientLine(line) {
    const m = /^((?:\d+\s*\/\s*\d+|\d+(?:\.\d+)?)(?:\s+\d+\s*\/\s*\d+)?)\s*([a-zA-Z]+\.?)?\s+(.+)$/.exec(line);
    if (m) {
      const qty = (m[1].trim() + (m[2] ? " " + m[2] : "")).trim();
      return { item: m[3].trim(), qty: qty };
    }
    return { item: line, qty: "" };
  }

  function ingredientsToLines(ings) {
    return (ings || [])
      .map(function (ing) {
        const qty = String((ing && ing.qty) || "").trim();
        const item = String((ing && ing.item) || "").trim();
        return qty ? qty + " " + item : item;
      })
      .join("\n");
  }

  /* scale:start */
  /* Amount scaling for the recipe sheet and the cooking view. Kept dependency-free so the import
     tests can run this same block. */
  function firstNumber(text) {
    const m = String(text || "").match(/(\d+(?:\.\d+)?)/);
    return m ? Number(m[1]) : 0;
  }
  const UNICODE_FRAC = { "½": "1/2", "¼": "1/4", "¾": "3/4", "⅓": "1/3", "⅔": "2/3", "⅛": "1/8", "⅜": "3/8", "⅝": "5/8", "⅞": "7/8" };
  function normalizeQty(s) {
    return String(s || "")
      .replace(/[½¼¾⅓⅔⅛⅜⅝⅞]/g, function (ch) { return " " + UNICODE_FRAC[ch]; })
      .replace(/\s+/g, " ")
      .trim();
  }
  function parseAmount(token) {
    const t = String(token || "").trim();
    const mixed = /^(\d+)\s+(\d+)\s*\/\s*(\d+)$/.exec(t);
    if (mixed) return Number(mixed[1]) + Number(mixed[2]) / Number(mixed[3]);
    const frac = /^(\d+)\s*\/\s*(\d+)$/.exec(t);
    if (frac) return Number(frac[1]) / Number(frac[2]);
    const n = Number(t);
    return isFinite(n) ? n : null;
  }
  function formatAmount(n) {
    if (!isFinite(n) || n <= 0) return "";
    const fracs = [
      [0, "0"], [0.125, "1/8"], [0.25, "1/4"], [0.333, "1/3"], [0.375, "3/8"],
      [0.5, "1/2"], [0.625, "5/8"], [0.667, "2/3"], [0.75, "3/4"], [0.875, "7/8"],
    ];
    const whole = Math.floor(n + 1e-6);
    const frac = n - whole;
    if (frac > 0.96) return String(whole + 1);
    let best = null;
    let bestD = 0.045;
    for (let i = 0; i < fracs.length; i++) {
      const d = Math.abs(frac - fracs[i][0]);
      if (d < bestD) {
        bestD = d;
        best = fracs[i][1];
      }
    }
    if (best === "0" || (best === null && frac < 0.045)) return String(whole || Math.round(n * 100) / 100);
    if (best) return whole ? whole + " " + best : best;
    return String(Math.round(n * 100) / 100);
  }
  function scaleQuantity(qty, factor) {
    if (!qty || !factor || factor === 1) return qty || "";
    const norm = normalizeQty(qty);
    const m = /^(\d+\s+\d+\s*\/\s*\d+|\d+\s*\/\s*\d+|\d+(?:\.\d+)?(?:\s*-\s*\d+(?:\.\d+)?)?)/.exec(norm);
    if (!m) return qty;
    const token = m[1];
    const range = /^(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)$/.exec(token);
    let scaled;
    if (range) scaled = formatAmount(Number(range[1]) * factor) + "-" + formatAmount(Number(range[2]) * factor);
    else {
      const n = parseAmount(token);
      if (n == null) return qty;
      scaled = formatAmount(n * factor);
    }
    if (!scaled) return qty;
    return scaled + norm.slice(token.length);
  }
  /* scale:end */

  /* Photos come from other sites; only a plain https address goes into a
     style or an img. */
  function safeHttps(url) {
    const u = String(url || "").trim();
    if (!/^https:\/\//i.test(u) || /[\s"'<>()\\]/.test(u)) return "";
    return u;
  }

  function hostFrom(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch (e) {
      return "";
    }
  }

  /* ---------- Recipes screen ---------- */

  function renderRecipes(root) {
    const recipes = all();
    const favCount = recipes.filter(function (r) { return r.fav; }).length;

    root.appendChild(
      h(
        "div",
        { class: "page-head" },
        h("div", { class: "title", text: "Recipes" }),
        h("div", {
          class: "sub",
          text: countLabel(recipes.length, "recipe", "recipes") + ", " + countLabel(favCount, "favourite", "favourites"),
        })
      )
    );

    const searchInput = h("input", {
      class: "input",
      type: "search",
      placeholder: "Search recipes, tags, ingredients…",
      data: { keep: "recipe-search" },
    });
    searchInput.value = UI.state.recipeSearch || "";
    searchInput.addEventListener("input", function () {
      UI.state.recipeSearch = searchInput.value;
      Router.refresh();
    });
    root.appendChild(h("div", { class: "field" }, searchInput));

    const tagCounts = {};
    recipes.forEach(function (r) {
      (r.tags || []).forEach(function (t) {
        tagCounts[t] = (tagCounts[t] || 0) + 1;
      });
    });
    const tagsSorted = Object.keys(tagCounts).sort(function (a, b) {
      return tagCounts[b] - tagCounts[a] || a.localeCompare(b);
    });

    if (!UI.state.recipeTags) UI.state.recipeTags = [];
    const activeTags = UI.state.recipeTags;

    const chipDefs = [{ key: "__fav__", label: "Favourites" }].concat(
      tagsSorted.map(function (t) { return { key: t, label: t }; })
    );
    const scroller = h("div", { class: "scroller" });
    chipDefs.forEach(function (def) {
      const active = activeTags.indexOf(def.key) >= 0;
      const chipBtn = h(
        "button",
        { class: "fchip", type: "button", "aria-pressed": active ? "true" : "false" },
        def.label
      );
      chipBtn.addEventListener("click", function () {
        const i = activeTags.indexOf(def.key);
        if (i >= 0) activeTags.splice(i, 1);
        else activeTags.push(def.key);
        Router.refresh();
      });
      scroller.appendChild(chipBtn);
    });
    root.appendChild(scroller);

    const addBtn = h(
      "button",
      { class: "btn btn-primary btn-block", type: "button" },
      UI.icon("plus"),
      "Add a recipe"
    );
    addBtn.addEventListener("click", function () { openAdd(); });
    root.appendChild(addBtn);

    /* Pins saved as just a link, from before a link could come over whole
       (or from a page that was down that day). One tap reads them all. */
    const linkOnly = recipes.filter(needsFilling);
    if (linkOnly.length && canImport()) {
      const running = UI.state.fillingLinks;
      const fillAll = h(
        "button",
        { class: "btn btn-sm", type: "button", disabled: running ? true : null },
        running ? "Reading " + running.done + " of " + running.total + "…" : "Bring them over"
      );
      fillAll.addEventListener("click", async function () {
        if (UI.state.fillingLinks) return;
        const todo = linkOnly.slice();
        UI.state.fillingLinks = { done: 0, total: todo.length };
        Router.refresh();
        let ok = 0;
        for (let i = 0; i < todo.length; i++) {
          UI.state.fillingLinks.done = i + 1;
          Router.refresh();
          if (await fillFromLink(todo[i])) ok++;
        }
        UI.state.fillingLinks = null;
        Router.refresh();
        const missed = todo.length - ok;
        UI.toast(
          (ok ? "Brought over " + countLabel(ok, "recipe", "recipes") + "." : "None of those pages shared a recipe.") +
            (ok && missed ? " " + missed + " didn't share theirs; open those and use the original." : "")
        );
      });
      root.appendChild(
        h(
          "div",
          { class: "fill-card" },
          h("p", {
            class: "tiny",
            text: countLabel(linkOnly.length, "recipe is", "recipes are") + " only a link so far. Bring the ingredients and steps into the app?",
          }),
          fillAll
        )
      );
    }

    const search = (UI.state.recipeSearch || "").trim().toLowerCase();
    const filtered = recipes.filter(function (r) {
      if (activeTags.indexOf("__fav__") >= 0 && !r.fav) return false;
      for (let i = 0; i < activeTags.length; i++) {
        const t = activeTags[i];
        if (t === "__fav__") continue;
        if ((r.tags || []).indexOf(t) < 0) return false;
      }
      if (!search) return true;
      if (String(r.name || "").toLowerCase().indexOf(search) >= 0) return true;
      if (String(r.source || "").toLowerCase().indexOf(search) >= 0) return true;
      if ((r.tags || []).some(function (t) { return t.toLowerCase().indexOf(search) >= 0; })) return true;
      if ((r.ingredients || []).some(function (ing) {
        return String((ing && ing.item) || "").toLowerCase().indexOf(search) >= 0;
      })) return true;
      return false;
    });

    if (!filtered.length) {
      const clearBtn = h("button", { class: "btn", type: "button" }, "Clear filters");
      clearBtn.addEventListener("click", function () {
        UI.state.recipeSearch = "";
        UI.state.recipeTags = [];
        Router.refresh();
      });
      root.appendChild(UI.empty("search", "No recipes match your filters.", clearBtn));
    } else {
      const grid = h("div", { class: "recipe-grid" });
      filtered.forEach(function (r) { grid.appendChild(recipeCard(r)); });
      root.appendChild(grid);
    }
  }

  function recipeCard(r) {
    const card = h(
      "button",
      { class: "rcard", type: "button" },
      safeHttps(r.image) ? h("div", { class: "r-photo", style: { backgroundImage: "url(" + JSON.stringify(safeHttps(r.image)) + ")" } }) : null,
      h(
        "div",
        { class: "r-top" },
        h("span", { class: "r-emoji", text: r.emoji || "🍽️" }),
        r.fav ? h("span", { class: "r-fav" }, UI.icon("star")) : null
      ),
      h("div", { class: "r-name", text: r.name || "Untitled" }),
      h(
        "div",
        { class: "r-meta" },
        r.time ? h("span", { text: r.time }) : null,
        r.source ? h("span", { text: r.source }) : null
      )
    );
    card.addEventListener("click", function () { openSheet(r.id); });
    return card;
  }

  /* ---------- the recipe sheet ---------- */

  /* "From Marcella Hazan" reads right; "From Family staple" does not. */
  function sourceLabel(source) {
    const s = (source || "").trim();
    if (!s) return "One of ours";
    if (/^family staple$/i.test(s)) return "A family staple";
    return "From " + s;
  }

  function cap(s) {
    s = String(s || "");
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  }

  /* Ingredients in the order the recipe gives them, with a small heading
     wherever the recipe splits them up ("Sauce", "Buns", "Dough"). */
  function ingredientGroups(ingredients) {
    const groups = [];
    let cur = null;
    (ingredients || []).forEach(function (ing) {
      if (!ing) return;
      const g = ing.group ? String(ing.group) : "";
      if (!cur || cur.name !== g) {
        cur = { name: g, items: [] };
        groups.push(cur);
      }
      cur.items.push(ing);
    });
    return groups;
  }

  function ingredientList(ingredients, opts) {
    opts = opts || {};
    const wrap = h("div", { class: "ing-wrap" + (opts.big ? " ing-big" : "") });
    ingredientGroups(ingredients).forEach(function (g) {
      if (g.name) wrap.appendChild(h("div", { class: "ing-group", text: cap(g.name) }));
      const list = h("div", { class: "ing-list" });
      g.items.forEach(function (ing) {
        const row = h(
          "button",
          { class: "ing", type: "button", "aria-pressed": "false" },
          h("span", { class: "dot" }, UI.icon("check")),
          h("span", { class: "ing-name", text: cap(ing.item || "") }),
          h("span", { class: "ing-qty", text: scaleQuantity(ing.qty || "", opts.factor || 1) })
        );
        row.addEventListener("click", function () {
          const pressed = row.getAttribute("aria-pressed") === "true";
          row.setAttribute("aria-pressed", pressed ? "false" : "true");
        });
        list.appendChild(row);
      });
      wrap.appendChild(list);
    });
    return wrap;
  }

  /* Cooking for more or fewer than the recipe says. The choice lasts while
     the app is open and is never saved, so the recipe itself stays as written. */
  const servingScale = {};

  function servingsNow(recipe) {
    const base = firstNumber(recipe.servings);
    if (!base) return { base: 0, shown: 0, factor: 1 };
    const shown = Math.max(1, Math.min(48, Math.round(base * (servingScale[recipe.id] || 1))));
    return { base: base, shown: shown, factor: shown / base };
  }

  function scaledCopy(recipe, factor) {
    if (!factor || factor === 1) return recipe;
    return Object.assign({}, recipe, {
      ingredients: (recipe.ingredients || []).map(function (ing) {
        return Object.assign({}, ing, { qty: scaleQuantity(ing.qty || "", factor) });
      }),
    });
  }

  /* − Serves 6 + . Calls onChange after each tap. Null when the recipe
     doesn't say how many it serves. */
  function servingsStepper(recipe, onChange) {
    if (!servingsNow(recipe).base) return null;
    const minus = h("button", { class: "btn serve-step", type: "button", "aria-label": "Fewer servings" }, "−");
    const plus = h("button", { class: "btn serve-step", type: "button", "aria-label": "More servings" }, "+");
    const label = h("div", { class: "serve-n" });
    const sub = h("div", { class: "tiny muted" });
    function draw() {
      const s = servingsNow(recipe);
      label.textContent = "Serves " + s.shown;
      sub.textContent = s.shown !== s.base ? "Amounts changed from " + s.base : "";
      minus.disabled = s.shown <= 1;
      plus.disabled = s.shown >= 48;
    }
    function bump(by) {
      const s = servingsNow(recipe);
      const next = Math.max(1, Math.min(48, s.shown + by));
      servingScale[recipe.id] = next / s.base;
      draw();
      if (onChange) onChange(servingsNow(recipe).factor);
    }
    minus.addEventListener("click", function () { bump(-1); });
    plus.addEventListener("click", function () { bump(1); });
    draw();
    return h("div", { class: "serve-row" }, minus, h("div", { class: "serve-label" }, label, sub), plus);
  }

  /* What goes on the grocery list: the short shopping name, never the
     pantry things (salt, oil, spices) the house always has. */
  function shoppable(recipe) {
    const seen = {};
    const out = [];
    (recipe.ingredients || []).forEach(function (ing) {
      if (!ing || ing.pantry) return;
      const name = String(ing.shop || ing.item || "").trim();
      if (!name) return;
      const key = name.toLowerCase();
      if (seen[key]) {
        if (ing.qty && seen[key].qty.indexOf(ing.qty) < 0) seen[key].qty += " + " + ing.qty;
        return;
      }
      seen[key] = { name: name, qty: String(ing.qty || ""), store: ing.store || "" };
      out.push(seen[key]);
    });
    return out;
  }

  function addToGrocery(recipe) {
    const items = shoppable(recipe);
    if (!items.length) {
      UI.toast("Nothing to buy for this one.");
      return;
    }
    if (typeof Grocery === "undefined" || typeof Grocery.addItem !== "function") return;
    let added = 0;
    items.forEach(function (it) {
      if (Grocery.addItem(it.name, { qty: it.qty, store: it.store, quiet: true })) added++;
    });
    const already = items.length - added;
    UI.toast(
      added
        ? "Added " + countLabel(added, "thing", "things") + " for " + (recipe.name || "this recipe") + (already ? " (" + already + " already on the list)" : "")
        : "Everything for this one is already on the list."
    );
  }

  /* Only the hosted app can read another site, so only it can fill in a
     recipe that was saved as just a link. */
  function canImport() {
    return Store.mode === "server";
  }

  function needsFilling(r) {
    return !!(r && r.sourceUrl && (!(r.ingredients || []).length || !(r.steps || []).length));
  }

  /* Read the recipe at its link and fill in whatever is still empty.
     Never overwrites what the family typed. Resolves true when it added
     something. */
  async function fillFromLink(recipe, url) {
    url = url || recipe.sourceUrl;
    let out = null;
    try {
      const res = await fetch("/api/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url }),
      });
      out = await res.json();
    } catch (e) {
      out = null;
    }
    if (!out || !out.ok || !out.recipe || !out.recipe.found) return false;
    const r = out.recipe;
    const patch = {};
    if (!(recipe.ingredients || []).length && (r.ingredients || []).length) patch.ingredients = r.ingredients.map(parseIngredientLine);
    if (!(recipe.steps || []).length && (r.steps || []).length) patch.steps = r.steps;
    if (!recipe.time && r.time) patch.time = r.time;
    if (!recipe.prep && r.prepTime) patch.prep = r.prepTime;
    if (!recipe.cook && r.cookTime) patch.cook = r.cookTime;
    if (!recipe.servings && r.servings) patch.servings = r.servings;
    if (!recipe.site && r.siteName) patch.site = r.siteName;
    if (!recipe.sourceUrl && (r.sourceUrl || url)) patch.sourceUrl = r.sourceUrl || url;
    if (!recipe.image && safeHttps(r.image)) patch.image = safeHttps(r.image);
    if (!recipe.source && r.source) patch.source = r.source;
    if (!Object.keys(patch).length) return false;
    /* Arrays replace, they don't merge, so write the whole recipe. */
    const body = Object.assign({}, byId(recipe.id) || recipe, patch);
    delete body.id;
    Store.put("recipes", recipe.id, body);
    return true;
  }

  function openSheet(id, opts) {
    opts = opts || {};
    const recipe = byId(id);
    if (!recipe) {
      UI.toast("That recipe isn't in the box anymore.");
      return;
    }

    const sourceRow = h(
      "div",
      { class: "sourceline" },
      h("span", { class: "who", text: sourceLabel(recipe.source) }),
      recipe.sourceUrl
        ? h("a", { href: recipe.sourceUrl, target: "_blank", rel: "noopener noreferrer", text: "Open the original" })
        : null
    );
    const sourceRow2 = recipe.sourceUrl2
      ? h(
          "div",
          { class: "sourceline" },
          h("span", { class: "who", text: sourceLabel(recipe.source2) }),
          h("a", { href: recipe.sourceUrl2, target: "_blank", rel: "noopener noreferrer", text: "Open the original" })
        )
      : null;

    const tagChips = (recipe.tags || []).map(function (t) { return UI.chip(t); });
    const chipsRow = h(
      "div",
      { class: "inline" },
      recipe.time ? UI.chip(recipe.time) : null,
      recipe.prep ? UI.chip("Prep " + recipe.prep) : null,
      recipe.cook ? UI.chip("Cook " + recipe.cook) : null,
      recipe.servings ? UI.chip("Serves " + recipe.servings) : null,
      tagChips
    );

    const ingredients = recipe.ingredients || [];
    const steps = recipe.steps || [];

    let fillCard = null;
    if (needsFilling(recipe) && canImport()) {
      const fillBtn = h("button", { class: "btn btn-primary btn-block", type: "button" }, "Bring the full recipe over");
      fillBtn.addEventListener("click", function () {
        fillBtn.disabled = true;
        fillBtn.textContent = "Reading the recipe…";
        fillFromLink(recipe).then(function (ok) {
          if (ok) {
            UI.toast("Brought it over.");
            sheetApi.close();
            openSheet(recipe.id, opts);
          } else {
            fillBtn.disabled = false;
            fillBtn.textContent = "Bring the full recipe over";
            UI.toast("That page didn't share its recipe. Open the original, or type it in.");
          }
        });
      });
      fillCard = h(
        "div",
        { class: "fill-card" },
        h("p", { class: "tiny", text: "This one is only a link so far. Bring the ingredients and steps into the app?" }),
        fillBtn
      );
    }

    let ingredientsBody;
    if (ingredients.length) {
      const ingHolder = h("div", null, ingredientList(ingredients, { factor: servingsNow(recipe).factor }));
      ingredientsBody = h(
        "div",
        null,
        servingsStepper(recipe, function (factor) {
          ingHolder.replaceChildren(ingredientList(ingredients, { factor: factor }));
        }),
        ingHolder
      );
    } else {
      ingredientsBody = h("p", { class: "muted tiny", text: "No ingredients listed yet." });
    }
    const buyCount = shoppable(recipe).length;
    const groceryBtn = buyCount
      ? h("button", { class: "btn btn-sm", type: "button" }, UI.icon("plus"), h("span", { text: "Grocery list" }))
      : null;
    if (groceryBtn) groceryBtn.addEventListener("click", function () { addToGrocery(scaledCopy(recipe, servingsNow(recipe).factor)); });

    let stepsBody;
    if (steps.length) {
      const stepsWrap = h("div", { class: "steps" });
      steps.forEach(function (s, i) {
        stepsWrap.appendChild(
          h("div", { class: "step" }, h("div", { class: "n", text: String(i + 1) }), h("p", { text: s }))
        );
      });
      stepsBody = stepsWrap;
    } else {
      stepsBody = h("p", { class: "muted tiny", text: "No steps added yet." });
    }
    const cookAside = steps.length
      ? h("button", { class: "btn btn-sm", type: "button" }, h("span", { text: "Step by step" }))
      : null;
    if (cookAside) cookAside.addEventListener("click", function () { openCook(recipe); });

    const notesArea = h("textarea", {
      class: "textarea",
      placeholder: "What worked, what to change, who ate it.",
      text: recipe.notes || "",
    });
    notesArea.addEventListener("blur", function () {
      const val = notesArea.value;
      if (val !== (recipe.notes || "")) {
        recipe.notes = val;
        Store.patch("recipes", recipe.id, { notes: val });
      }
    });

    const favBtn = h("button", { class: "ibtn fav-btn", type: "button", "aria-label": recipe.fav ? "Favourited" : "Favourite", "aria-pressed": recipe.fav ? "true" : "false" }, UI.icon("star"));
    if (recipe.fav) favBtn.style.color = "var(--amber)";
    favBtn.addEventListener("click", function () {
      const next = !recipe.fav;
      recipe.fav = next;
      Store.patch("recipes", recipe.id, { fav: next });
      favBtn.setAttribute("aria-label", next ? "Favourited" : "Favourite");
      favBtn.setAttribute("aria-pressed", next ? "true" : "false");
      favBtn.style.color = next ? "var(--amber)" : "";
      UI.toast(next ? "Added to favourites" : "Taken out of favourites");
    });

    const cookBtn = steps.length ? h("button", { class: "btn btn-primary", type: "button" }, "Cook it") : null;
    if (cookBtn) cookBtn.addEventListener("click", function () { openCook(recipe); });

    let actionBtn;
    if (opts.onPick) {
      actionBtn = h("button", { class: "btn", type: "button" }, "Use this one");
      actionBtn.addEventListener("click", function () {
        opts.onPick(recipe);
        sheetApi.close();
      });
    } else if (opts.onChange) {
      actionBtn = h("button", { class: "btn", type: "button" }, opts.changeLabel || "Change dinner");
      actionBtn.addEventListener("click", function () {
        sheetApi.close();
        opts.onChange(recipe);
      });
    } else {
      actionBtn = h("button", { class: "btn", type: "button" }, "Add to this week");
      actionBtn.addEventListener("click", function () { openDayPicker(recipe, sheetApi); });
    }
    if (!cookBtn) actionBtn.classList.add("btn-primary");

    const moreBtn = h("button", { class: "ibtn", type: "button", "aria-label": "More options" }, "⋮");
    moreBtn.addEventListener("click", function () { openOverflow(recipe, sheetApi); });

    const sheetApi = UI.sheet({
      title: recipe.name || "Recipe",
      body: [
        safeHttps(recipe.image)
          ? h("div", { class: "r-hero", style: { backgroundImage: "url(" + JSON.stringify(safeHttps(recipe.image)) + ")" }, role: "img", "aria-label": recipe.name || "" })
          : null,
        sourceRow,
        sourceRow2,
        chipsRow,
        fillCard,
        UI.section("Ingredients", groceryBtn, ingredientsBody),
        UI.section("How to make it", cookAside, stepsBody),
        UI.section("Notes", null, notesArea),
      ],
      actions: [favBtn, actionBtn, cookBtn, moreBtn],
    });
    sheetApi.el.classList.add("recipe-sheet");
  }

  /* ---------- cooking: one step at a time, big ----------

     For the kitchen: the wall or a phone propped on the counter. One step
     fills the screen in big type, the ingredients sit beside it (or one tap
     away on a phone), and the screen stays awake while it's open. Next and
     Back are big targets for a floury thumb; swiping and the arrow keys work
     too. */
  function openCook(recipe) {
    const steps = recipe.steps || [];
    if (!steps.length) return;
    let idx = 0;
    let wake = null;

    function keepAwake() {
      try {
        if (navigator.wakeLock && navigator.wakeLock.request) {
          navigator.wakeLock.request("screen").then(function (w) { wake = w; }).catch(function () {});
        }
      } catch (e) {
        wake = null;
      }
    }
    function onVisible() {
      if (!document.hidden && !wake) keepAwake();
    }

    const counter = h("div", { class: "cook-count" });
    const stepText = h("p", { class: "cook-step", "aria-live": "polite" });
    const dots = h("div", { class: "cook-dots" });
    steps.forEach(function (_, i) {
      const d = h("button", { class: "cook-dot", type: "button", "aria-label": "Step " + (i + 1) });
      d.addEventListener("click", function () { go(i); });
      dots.appendChild(d);
    });

    const backBtn = h("button", { class: "btn cook-nav", type: "button" }, "Back");
    const nextBtn = h("button", { class: "btn btn-primary cook-nav", type: "button" }, "Next");
    backBtn.addEventListener("click", function () { go(idx - 1); });
    nextBtn.addEventListener("click", function () {
      if (idx >= steps.length - 1) close();
      else go(idx + 1);
    });

    const ingPane = h(
      "aside",
      { class: "cook-ings" },
      h("div", { class: "cook-ings-head", text: "Ingredients" }),
      (recipe.ingredients || []).length
        ? ingredientList(recipe.ingredients, { big: true, factor: servingsNow(recipe).factor })
        : h("p", { class: "muted", text: "No ingredients listed." }),
      servingsNow(recipe).shown !== servingsNow(recipe).base
        ? h("p", { class: "tiny muted", text: "Amounts for " + servingsNow(recipe).shown + " servings." })
        : null
    );
    const ingToggle = h("button", { class: "btn btn-sm cook-ing-toggle", type: "button", "aria-expanded": "false" }, "Ingredients");
    ingToggle.addEventListener("click", function () {
      const open = !root.classList.contains("show-ings");
      root.classList.toggle("show-ings", open);
      ingToggle.setAttribute("aria-expanded", open ? "true" : "false");
      ingToggle.textContent = open ? "Back to the step" : "Ingredients";
    });

    const closeBtn = h("button", { class: "ibtn", type: "button", "aria-label": "Done cooking" }, UI.icon("x"));
    closeBtn.addEventListener("click", function () { close(); });

    const stage = h("div", { class: "cook-stage" }, counter, stepText);
    stage.addEventListener("click", function (e) {
      if (e.target.closest("button")) return;
      if (idx < steps.length - 1) go(idx + 1);
    });

    const root = h(
      "div",
      { class: "cook", role: "dialog", "aria-modal": "true", "aria-label": "Cooking " + (recipe.name || "") },
      h(
        "div",
        { class: "cook-head" },
        h("span", { class: "cook-emoji", text: recipe.emoji || "🍽️" }),
        h("div", { class: "cook-title", text: recipe.name || "Recipe" }),
        ingToggle,
        closeBtn
      ),
      h("div", { class: "cook-body" }, ingPane, stage),
      h("div", { class: "cook-foot" }, backBtn, dots, nextBtn)
    );

    let startX = null;
    root.addEventListener("touchstart", function (e) {
      startX = e.touches && e.touches[0] ? e.touches[0].clientX : null;
    }, { passive: true });
    root.addEventListener("touchend", function (e) {
      if (startX === null || !e.changedTouches || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (root.classList.contains("show-ings")) return;
      if (dx < -60) go(idx + 1);
      else if (dx > 60) go(idx - 1);
    }, { passive: true });

    function onKey(e) {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        go(idx + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(idx - 1);
      } else if (e.key === "Escape") {
        e.stopPropagation();
        close();
      }
    }

    function go(i) {
      idx = Math.max(0, Math.min(steps.length - 1, i));
      counter.textContent = "Step " + (idx + 1) + " of " + steps.length;
      stepText.textContent = steps[idx];
      backBtn.disabled = idx === 0;
      nextBtn.textContent = idx === steps.length - 1 ? "Done" : "Next";
      Array.prototype.forEach.call(dots.children, function (d, j) {
        d.setAttribute("aria-current", j === idx ? "step" : "false");
        d.classList.toggle("done", j < idx);
      });
    }

    let closed = false;
    function close() {
      if (closed) return;
      closed = true;
      document.removeEventListener("keydown", onKey, true);
      document.removeEventListener("visibilitychange", onVisible);
      if (wake && wake.release) wake.release().catch(function () {});
      wake = null;
      root.remove();
      document.body.classList.remove("cooking");
    }

    document.addEventListener("keydown", onKey, true);
    document.addEventListener("visibilitychange", onVisible);
    document.body.appendChild(root);
    document.body.classList.add("cooking");
    keepAwake();
    go(0);
    nextBtn.focus();
  }

  /* ---------- bringing the box up to date ----------

     The first recipe box (September) was written at home, without sources.
     The seed file now carries the real recipes, looked up online. A recipe
     on the family's server that still matches its September fingerprint was
     never edited, so it gets the sourced version, keeping the family's
     favourite star, notes, tags and photo. Anything they changed is left
     exactly as they wrote it. Runs on every open; it's a no-op once done. */
  function recipePrint(r) {
    const s = JSON.stringify([
      r.name || "",
      r.source || "",
      r.sourceUrl || "",
      r.time || "",
      r.servings || "",
      (r.ingredients || []).map(function (i) { return [(i && i.item) || "", (i && i.qty) || ""]; }),
      (r.steps || []).map(String),
    ]);
    let hsh = 5381;
    for (let i = 0; i < s.length; i++) hsh = ((hsh * 33) ^ s.charCodeAt(i)) >>> 0;
    return hsh.toString(36) + "." + s.length.toString(36);
  }

  function upgradeSeeds() {
    if (typeof SEED_RECIPES === "undefined" || typeof SEED_RECIPE_PRINTS === "undefined") return 0;
    let n = 0;
    SEED_RECIPES.forEach(function (seed) {
      const live = byId(seed.id);
      if (!live || live.sourced) return;
      if (recipePrint(live) !== SEED_RECIPE_PRINTS[seed.id]) return;
      const body = JSON.parse(JSON.stringify(seed));
      body.fav = !!live.fav;
      body.notes = live.notes || "";
      if (Array.isArray(live.tags)) body.tags = live.tags;
      if (live.emoji) body.emoji = live.emoji;
      if (live.image) body.image = live.image;
      if (live.at) body.at = live.at;
      delete body.id;
      Store.put("recipes", seed.id, body);
      n++;
    });
    return n;
  }

  function openDayPicker(recipe, hostSheetApi) {
    if (typeof Plan === "undefined" || !Plan || typeof Plan.setSlot !== "function") {
      UI.toast("Meal planning isn't ready yet.");
      return;
    }
    const monday = Fmt.weekStart(new Date());
    const rows = h("div", { class: "rows" });
    DAY_KEYS.forEach(function (dk, i) {
      const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
      const row = h(
        "button",
        { class: "row", type: "button" },
        h(
          "div",
          { class: "row-main" },
          h("div", { class: "row-title", text: Fmt.dayName(i) }),
          h("div", { class: "row-sub", text: Fmt.shortDate(d) })
        )
      );
      row.addEventListener("click", function () {
        Plan.setSlot(d, { kind: "recipe", recipeId: recipe.id });
        pickerApi.close();
        hostSheetApi.close();
        UI.toast("Added to " + Fmt.dayName(i) + "'s dinner.");
      });
      rows.appendChild(row);
    });
    const pickerApi = UI.sheet({ title: "Add to which day?", body: rows });
  }

  function openOverflow(recipe, hostSheetApi) {
    const editBtn = h("button", { class: "btn btn-block", type: "button" }, UI.icon("pencil"), "Edit recipe");
    editBtn.addEventListener("click", function () {
      overflowApi.close();
      hostSheetApi.close();
      openEdit(recipe);
    });

    const deleteBtn = h("button", { class: "btn btn-danger btn-block", type: "button" }, UI.icon("trash"), "Delete recipe");
    deleteBtn.addEventListener("click", function () {
      UI.confirm("Delete “" + (recipe.name || "this recipe") + "” from the box? This can't be undone.", {
        danger: true,
        title: "Delete this recipe?",
        confirmText: "Delete recipe",
      }).then(function (ok) {
        if (!ok) return;
        overflowApi.close();
        hostSheetApi.close();
        Store.remove("recipes", recipe.id);
        UI.toast("Recipe deleted.");
      });
    });

    let findBtn = null;
    if (canImport() && (!(recipe.ingredients || []).length || !(recipe.steps || []).length)) {
      findBtn = h("button", { class: "btn btn-block", type: "button" }, UI.icon("search"), "Find it online");
      findBtn.addEventListener("click", function () {
        overflowApi.close();
        hostSheetApi.close();
        lookUp(recipe);
      });
    }

    const overflowApi = UI.sheet({
      title: recipe.name || "Recipe",
      body: h("div", { class: "stack" }, findBtn, editBtn, deleteBtn),
    });
  }


  /* ---------- search by name ----------

     The hosted app looks the dish up and reads the top few recipe pages, so
     each result already shows its site, time and photo. One tap brings the
     real page in. */
  function openSearchSheet(opts) {
    opts = opts || {};
    const input = h("input", {
      class: "input",
      type: "search",
      placeholder: "cashew chicken",
      value: opts.query || "",
      data: { keep: "recipe-search" },
    });
    const results = h("div", { class: "stack" });
    let sheetApi;

    function run() {
      const q = (input.value || "").trim();
      if (q.length < 2) {
        UI.toast("Type a dish name first.");
        return;
      }
      results.replaceChildren(
        h("div", { class: "thinking" }, h("div", { class: "spinner" }), h("span", { text: "Looking…" }))
      );
      fetch("/api/recipe-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q: q }),
      }).then(function (res) { return res.json(); }).then(function (out) {
        const hits = ((out && out.ok && out.results) || []).filter(function (hit) { return hit && hit.sourceUrl; });
        if (!hits.length) {
          results.replaceChildren(h("p", { class: "muted", text: (out && out.error) || "Nothing matched. Try a shorter name, or paste a link." }));
          return;
        }
        results.replaceChildren.apply(results, hits.map(function (hit) {
          const photo = safeHttps(hit.image);
          const bits = [hit.siteName || hostFrom(hit.sourceUrl), hit.time];
          if (!hit.found) bits.push("only part of it");
          const btn = h(
            "button",
            { class: "door", type: "button" },
            photo
              ? h("img", { class: "door-photo", src: photo, alt: "", referrerpolicy: "no-referrer" })
              : h("div", { class: "door-mark" }, UI.icon("book")),
            h(
              "div",
              { class: "door-main" },
              h("div", { class: "door-title", text: hit.name || hostFrom(hit.sourceUrl) || "Recipe" }),
              h("div", { class: "door-sub", text: bits.filter(Boolean).join(" · ") })
            )
          );
          btn.addEventListener("click", function () {
            if (opts.onPick) opts.onPick(hit, sheetApi);
          });
          return btn;
        }));
      }).catch(function () {
        results.replaceChildren(h("p", { class: "muted", text: "Search didn't answer. Try again in a minute." }));
      });
    }

    const go = h("button", { class: "btn btn-primary btn-block", type: "button" }, "Search");
    go.addEventListener("click", run);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        run();
      }
    });
    sheetApi = UI.sheet({
      title: opts.title || "Find a recipe",
      body: h("div", { class: "stack" }, field("Dish", input), go, results),
    });
    if (opts.auto && (opts.query || "").trim().length >= 2) run();
    else if (window.matchMedia("(min-width: 900px)").matches) input.focus();
  }

  /* A recipe saved with only its name: look it up, and fill in what's
     missing from the page they pick. What the family wrote stays. */
  function lookUp(recipe) {
    openSearchSheet({
      query: recipe.name || "",
      title: "Find " + (recipe.name || "this recipe"),
      auto: !!(recipe.name && recipe.name.trim().length >= 2),
      onPick: function (hit, sheetApi) {
        sheetApi.setBody(
          h("div", { class: "thinking" }, h("div", { class: "spinner" }), h("span", { text: "Reading the recipe…" }))
        );
        fillFromLink(byId(recipe.id) || recipe, hit.sourceUrl).then(function (ok) {
          sheetApi.close();
          if (ok) {
            UI.toast("Brought it in.");
            openSheet(recipe.id);
          } else {
            UI.toast("That page didn't share its recipe. Try another one.");
          }
        });
      },
    });
  }

  /* ---------- the recipe form (door 2, door 3, edit, and the paste review) ---------- */

  function buildRecipeForm(initial, level) {
    initial = initial || {};
    const full = level === "full";

    const nameInput = h("input", { class: "input", type: "text", placeholder: "What's it called?", value: initial.name || "" });
    const urlInput = h("input", { class: "input", type: "url", placeholder: "https://…", value: initial.sourceUrl || "" });
    const emojiInput = h("input", { class: "input", type: "text", placeholder: "🍽️", maxlength: "8", value: initial.emoji || "" });

    const imageInput = h("input", { class: "input", type: "url", placeholder: "Photo link (optional)", value: initial.image || "" });
    const rows = [field("Name", nameInput), field("Link", urlInput), field("Emoji", emojiInput)];
    if (level === "full") rows.push(field("Photo", imageInput));

    let sourceInput, timeInput, servingsInput, ingredientsArea, stepsArea;
    const selectedTags = (initial.tags || []).slice();

    if (full) {
      sourceInput = h("input", {
        class: "input",
        type: "text",
        placeholder: "Who's it from? (Ina Garten, Kenzie, Pinterest…)",
        value: initial.source || "",
      });
      timeInput = h("input", { class: "input", type: "text", placeholder: "30 min", value: initial.time || "" });
      servingsInput = h("input", { class: "input", type: "text", placeholder: "4", value: initial.servings || "" });
      ingredientsArea = h("textarea", {
        class: "textarea",
        placeholder: "One per line — “1 lb chicken thighs”",
        text: ingredientsToLines(initial.ingredients),
      });
      stepsArea = h("textarea", {
        class: "textarea",
        placeholder: "One step per line",
        text: (initial.steps || []).join("\n"),
      });

      const tagWrap = h("div", { class: "chip-row" });
      TAG_VOCAB.forEach(function (t) {
        const active = selectedTags.indexOf(t) >= 0;
        const tagBtn = h("button", { class: "fchip", type: "button", "aria-pressed": active ? "true" : "false" }, t);
        tagBtn.addEventListener("click", function () {
          const i = selectedTags.indexOf(t);
          if (i >= 0) {
            selectedTags.splice(i, 1);
            tagBtn.setAttribute("aria-pressed", "false");
          } else {
            selectedTags.push(t);
            tagBtn.setAttribute("aria-pressed", "true");
          }
        });
        tagWrap.appendChild(tagBtn);
      });

      rows.push(field("Who's it from", sourceInput));
      rows.push(field("Time", timeInput));
      rows.push(field("Servings", servingsInput));
      rows.push(field("Tags", tagWrap));
      rows.push(field("Ingredients", ingredientsArea));
      rows.push(field("How to make it", stepsArea));
    }

    const el = h("div", { class: "stack" }, rows);

    function collect() {
      const name = nameInput.value.trim();
      if (!name) return { error: "Give the recipe a name first." };
      return {
        value: {
          name: name,
          emoji: (emojiInput.value || "").trim() || "🍽️",
          image: full ? (imageInput.value || "").trim() : (initial.image || ""),
          source: full ? (sourceInput.value || "").trim() : "",
          sourceUrl: (urlInput.value || "").trim(),
          time: full ? (timeInput.value || "").trim() : "",
          servings: full ? (servingsInput.value || "").trim() : "",
          /* Not on the form, but kept: the site, prep and cook times a link brought in. */
          site: initial.site || "",
          prep: initial.prep || "",
          cook: initial.cook || "",
          tags: full ? selectedTags.slice() : [],
          ingredients: full ? splitLines(ingredientsArea.value).map(parseIngredientLine) : [],
          steps: full ? splitLines(stepsArea.value) : [],
        },
      };
    }

    return { el: el, collect: collect };
  }

  /* The edit form works in plain text, one ingredient per line, so it cannot
     carry the pantry and store flags. Those flags decide what lands on the
     grocery list and which shop it lands under, so carry them across from the
     version being edited by matching on the ingredient name. */
  function keepIngredientFlags(nextIngredients, previousIngredients) {
    const before = {};
    (previousIngredients || []).forEach(function (ing) {
      if (ing && ing.item) before[String(ing.item).trim().toLowerCase()] = ing;
    });
    return (nextIngredients || []).map(function (ing) {
      const was = before[String(ing.item || "").trim().toLowerCase()];
      if (!was) return ing;
      const out = Object.assign({}, ing);
      if (was.pantry) out.pantry = true;
      if (was.store) out.store = was.store;
      if (was.shop) out.shop = was.shop;
      if (was.group) out.group = was.group;
      return out;
    });
  }

  function saveRecipe(fields, editingRecipe) {
    if (editingRecipe) {
      const merged = Object.assign({}, editingRecipe, fields);
      merged.ingredients = keepIngredientFlags(fields.ingredients, editingRecipe.ingredients);
      delete merged.id;
      Store.put("recipes", editingRecipe.id, merged);
      UI.toast("Recipe updated.");
    } else {
      const body = Object.assign({ fav: false, notes: "", at: new Date().toISOString() }, fields);
      Store.put("recipes", null, body);
      UI.toast("Added to the box");
    }
  }

  /* ---------- Add a recipe: the three doors ---------- */

  function openAdd() {
    const cfg = Store.get("config") || {};
    let sheetApi;

    function showDoors() {
      const introChildren = [];
      if (cfg.pinterestUrl) {
        const pinRow = h(
          "a",
          { class: "row", href: cfg.pinterestUrl, target: "_blank", rel: "noopener noreferrer" },
          h("div", { class: "row-main" }, h("div", { class: "row-title", text: "Open Kenzie's Pinterest board" })),
          h("div", { class: "row-end" }, UI.icon("external"))
        );
        introChildren.push(h("div", { class: "rows" }, pinRow));
      }

      const doors = h("div", { class: "doors" });
      if (Ask.available()) {
        doors.appendChild(
          doorBtn(
            "clipboard",
            "Paste the recipe",
            "Copy the text off any blog or pin and paste it here. Claude sorts it out.",
            function () { showPasteForm("", ""); }
          )
        );
      }
      doors.appendChild(
        doorBtn(
          "link",
          "From a link",
          Store.mode === "server"
            ? "Paste the link from a pin or a blog. The recipe comes over clean, photo and all."
            : "Save the name and the link now, fill in the rest later.",
          function () { showLinkForm(""); }
        )
      );
      if (canImport()) {
        doors.appendChild(
          doorBtn("search", "Search by name", "Look up a dish online and bring the recipe in.", function () {
            openSearchSheet({
              title: "Search by name",
              onPick: function (hit, searchSheet) {
                searchSheet.close();
                handleImport(hit.sourceUrl);
              },
            });
          })
        );
      }
      doors.appendChild(
        doorBtn("type", "Type it in", "Write it out yourself.", function () { showManualForm("full"); })
      );

      sheetApi.setBody(h("div", { class: "stack" }, introChildren, doors));
    }

    function doorBtn(iconName, title, sub, onClick) {
      const btn = h(
        "button",
        { class: "door", type: "button" },
        h("div", { class: "door-mark" }, UI.icon(iconName)),
        h(
          "div",
          { class: "door-main" },
          h("div", { class: "door-title", text: title }),
          h("div", { class: "door-sub", text: sub })
        )
      );
      btn.addEventListener("click", onClick);
      return btn;
    }

    /* The Pinterest path. She opens the pin, taps the link (or copies the
       pin's own URL), pastes it here. The server reads the recipe block the
       blog publishes for Google and hands back the clean recipe. */
    function showLinkForm(prefillUrl) {
      const urlInput = h("input", {
        class: "input",
        type: "url",
        placeholder: "https://…",
        value: prefillUrl || "",
        data: { keep: "import-url" },
      });
      const canImport = Store.mode === "server";
      const goBtn = h("button", { class: "btn btn-primary btn-block", type: "button" }, canImport ? "Bring it over" : "Save the link");
      goBtn.addEventListener("click", function () {
        const u = (urlInput.value || "").trim();
        if (!u) {
          UI.toast("Paste the link first.");
          return;
        }
        if (!canImport) {
          const form = buildRecipeForm({ sourceUrl: u }, "minimal");
          showFormWithSave(form);
          return;
        }
        handleImport(u);
      });
      urlInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          goBtn.click();
        }
      });
      sheetApi.setBody(
        h(
          "div",
          { class: "stack" },
          field("The link", urlInput),
          h("p", {
            class: "tiny muted",
            text: canImport
              ? "Works with the blog the pin points to, and usually with the pin itself."
              : "",
          }),
          goBtn
        )
      );
      sheetApi.scrollTop();
      if (window.matchMedia("(min-width: 900px)").matches) urlInput.focus();
    }

    async function handleImport(url) {
      sheetApi.setBody(
        h("div", { class: "thinking" }, h("div", { class: "spinner" }), h("span", { text: "Reading the recipe…" }))
      );
      let out = null;
      try {
        const res = await fetch("/api/import", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: url }),
        });
        out = await res.json();
      } catch (e) {
        out = null;
      }
      if (!out || !out.ok || !out.recipe) {
        UI.toast("Couldn't reach that page. Saved the link; fill the rest in when you can.");
        showFormWithSave(buildRecipeForm({ sourceUrl: url }, "minimal"));
        return;
      }
      const r = out.recipe;
      const ings = (r.ingredients || []).map(parseIngredientLine);
      const parsed = {
        name: r.name || "",
        emoji: guessEmoji(r.name || "", r.keywords || ""),
        image: safeHttps(r.image),
        source: r.source || "",
        site: r.siteName || "",
        sourceUrl: r.sourceUrl || url,
        time: r.time || "",
        prep: r.prepTime || "",
        cook: r.cookTime || "",
        servings: r.servings || "",
        tags: guessTags(r),
        ingredients: ings,
        steps: r.steps || [],
      };
      if (!r.found) UI.toast(r.note || "That page didn't publish a recipe block. Fill in what's missing.");
      showReviewForm(parsed);
    }

    function showFormWithSave(form) {
      const saveBtn = h("button", { class: "btn btn-primary btn-block", type: "button" }, "Save to the box");
      saveBtn.addEventListener("click", function () {
        const res = form.collect();
        if (res.error) {
          UI.toast(res.error);
          return;
        }
        saveRecipe(res.value, null);
        sheetApi.close();
      });
      sheetApi.setBody(h("div", { class: "stack" }, form.el, saveBtn));
      sheetApi.scrollTop();
    }

    function showManualForm(level) {
      const form = buildRecipeForm(null, level);
      const saveBtn = h("button", { class: "btn btn-primary btn-block", type: "button" }, "Save to the box");
      saveBtn.addEventListener("click", function () {
        const res = form.collect();
        if (res.error) {
          UI.toast(res.error);
          return;
        }
        saveRecipe(res.value, null);
        sheetApi.close();
      });
      sheetApi.setBody(h("div", { class: "stack" }, form.el, saveBtn));
      sheetApi.scrollTop();
    }

    function showPasteForm(prefillText, prefillUrl) {
      const pasteArea = h("textarea", {
        class: "textarea",
        placeholder: "Paste the whole recipe here — ingredients, steps, all of it",
        data: { keep: "paste-recipe" },
        text: prefillText || "",
      });
      pasteArea.style.minHeight = "220px";
      const urlInput = h("input", { class: "input", type: "url", placeholder: "https://…", value: prefillUrl || "" });
      const submitBtn = h("button", { class: "btn btn-primary btn-block", type: "button" }, "Sort it out");
      submitBtn.addEventListener("click", function () {
        handlePasteSubmit(pasteArea.value, urlInput.value);
      });
      sheetApi.setBody(
        h(
          "div",
          { class: "stack" },
          field("The recipe", pasteArea),
          field("Where did it come from? (optional)", urlInput),
          submitBtn
        )
      );
      sheetApi.scrollTop();
    }

    function showThinking() {
      sheetApi.setBody(
        h("div", { class: "thinking" }, h("div", { class: "spinner" }), h("span", { text: "Claude is reading the recipe…" }))
      );
    }

    async function handlePasteSubmit(text, url) {
      const trimmed = (text || "").trim();
      if (!trimmed) {
        UI.toast("Paste the recipe text first.");
        return;
      }
      const cleanUrl = (url || "").trim();
      showThinking();

      let data;
      try {
        data = await Ask.json(buildPastePrompt(trimmed, cleanUrl), { modelTier: "quick" });
      } catch (err) {
        const msg = Ask.message(err);
        if (msg) UI.toast(msg);
        showPasteForm(trimmed, cleanUrl);
        return;
      }

      const normalized = normalizeParsed(data, cleanUrl);
      if (!normalized) {
        UI.toast("Claude's answer didn't look like a recipe. Try again, or type it in yourself.");
        showPasteForm(trimmed, cleanUrl);
        return;
      }
      showReviewForm(normalized);
    }

    function showReviewForm(parsed) {
      const form = buildRecipeForm(parsed, "full");
      const saveBtn = h("button", { class: "btn btn-primary btn-block", type: "button" }, "Save to the box");
      saveBtn.addEventListener("click", function () {
        const res = form.collect();
        if (res.error) {
          UI.toast(res.error);
          return;
        }
        saveRecipe(res.value, null);
        sheetApi.close();
      });
      sheetApi.setBody(
        h(
          "div",
          { class: "stack" },
          h("p", { class: "muted tiny", text: "Check it over before saving — fix anything that came across wrong." }),
          form.el,
          saveBtn
        )
      );
      sheetApi.scrollTop();
    }

    sheetApi = UI.sheet({ title: "Add a recipe", body: h("div", { class: "stack" }) });
    showDoors();
  }

  /* Reused by the recipe sheet's overflow menu — opens the add sheet
     straight into the full form, pre-filled, in edit mode. */
  function openEdit(recipe) {
    let sheetApi;
    const form = buildRecipeForm(recipe, "full");
    const saveBtn = h("button", { class: "btn btn-primary btn-block", type: "button" }, "Save changes");
    saveBtn.addEventListener("click", function () {
      const res = form.collect();
      if (res.error) {
        UI.toast(res.error);
        return;
      }
      saveRecipe(res.value, recipe);
      sheetApi.close();
    });
    sheetApi = UI.sheet({
      title: "Edit " + (recipe.name || "recipe"),
      body: h("div", { class: "stack" }, form.el, saveBtn),
    });
  }

  function buildPastePrompt(text, url) {
    const vocab = TAG_VOCAB.join(", ");
    let p = "A home cook pasted the text of a recipe copied from a blog or a Pinterest pin. ";
    p += "Read it and reply with ONLY a single JSON object — no other text, no markdown fence — matching exactly this shape:\n";
    p += '{"name": string, "emoji": string (one food emoji), "source": string, "time": string (e.g. "30 min"), ';
    p += '"servings": string (e.g. "4"), "tags": string[], "ingredients": [{"item": string, "qty": string, "pantry": boolean}], "steps": string[]}\n\n';
    p += "Rules:\n";
    p += '- "tags" may ONLY use values from this list, and only ones that truly fit: ' + vocab + ".\n";
    p += '- "source" should name the cook or site the text credits (e.g. "Ina Garten", "Smitten Kitchen") when the text identifies one; otherwise use an empty string.\n';
    p += '- "steps" must be REWRITTEN concisely in plain, original wording — never copied sentences from the pasted text. Use 4 to 8 short imperative sentences (e.g. "Sear the chicken until golden.").\n';
    p += '- "ingredients" should separate each ingredient\'s quantity from its name; set "pantry": true only for common staples (salt, oil, flour, sugar, spices).\n';
    p += '- Leave a field blank ("" or []) rather than guessing when the text does not say.\n\n';
    if (url) p += "The person also gave this source link: " + url + "\n\n";
    p += 'The pasted recipe text:\n"""\n' + text.slice(0, 6000) + '\n"""\n';
    return p;
  }

  /* A cheap emoji for an imported recipe, from its name. Editable anyway. */
  const EMOJI_GUESSES = [
    [/pizza/i, "🍕"], [/taco|burrito|quesadilla|enchilada/i, "🌮"], [/burger/i, "🍔"],
    [/pasta|spaghetti|penne|ziti|lasagna|linguine|gnocchi|mac and cheese|macaroni/i, "🍝"],
    [/soup|chili|stew|chowder/i, "🍲"], [/salad/i, "🥗"], [/shrimp|prawn/i, "🍤"],
    [/salmon|fish|cod|tilapia|tuna/i, "🐟"], [/chicken|turkey/i, "🍗"], [/steak|beef|roast|brisket/i, "🥩"],
    [/pork|ribs|bacon|ham/i, "🥓"], [/rice|risotto|fried rice/i, "🍚"], [/ramen|noodle|pho|stir[- ]?fry/i, "🍜"],
    [/curry/i, "🍛"], [/egg|frittata|omelet|quiche/i, "🍳"], [/pancake|waffle|french toast/i, "🥞"],
    [/bread|roll|bun|biscuit/i, "🍞"], [/cookie|brownie|cake|pie|muffin|dessert|bar/i, "🍪"],
    [/sandwich|panini|grilled cheese/i, "🥪"], [/potato/i, "🥔"], [/corn/i, "🌽"], [/broccoli|veggie|vegetable/i, "🥦"],
  ];
  function guessEmoji(name, keywords) {
    const hay = name + " " + keywords;
    for (let i = 0; i < EMOJI_GUESSES.length; i++) if (EMOJI_GUESSES[i][0].test(hay)) return EMOJI_GUESSES[i][1];
    return "🍽️";
  }

  function guessTags(r) {
    const hay = ((r.name || "") + " " + (r.keywords || "") + " " + (r.steps || []).join(" ")).toLowerCase();
    const tags = [];
    const mins = parseInt((r.time || "").replace(/\D+/g, ""), 10);
    if (/slow cooker|crock ?pot/.test(hay)) tags.push("slow-cooker");
    if (/sheet pan|one pan|one-pan|skillet/.test(hay)) tags.push("one-pan");
    if (/grill/.test(hay)) tags.push("grill");
    if (/soup|chili|stew/.test(hay)) tags.push("soup");
    if (/pasta|spaghetti|penne|noodle|lasagna/.test(hay)) tags.push("pasta");
    if (/vegetarian|meatless|vegan/.test(hay)) tags.push("vegetarian");
    if (r.time && /min/.test(r.time) && !/hr/.test(r.time) && mins && mins <= 25) tags.push("quick");
    if (r.time && !/hr/.test(r.time) && mins && mins <= 45) tags.push("weeknight");
    return tags.filter(function (t, i, a) { return TAG_VOCAB.indexOf(t) >= 0 && a.indexOf(t) === i; }).slice(0, 5);
  }

  function normalizeParsed(data, url) {
    if (!data || typeof data !== "object" || Array.isArray(data)) return null;
    const name = typeof data.name === "string" ? data.name.trim() : "";
    if (!name) return null;

    const emoji = typeof data.emoji === "string" && data.emoji.trim() ? data.emoji.trim() : "🍽️";
    const source = typeof data.source === "string" ? data.source.trim() : "";
    const time = typeof data.time === "string" ? data.time.trim() : "";
    const servings =
      typeof data.servings === "string" ? data.servings.trim() : typeof data.servings === "number" ? String(data.servings) : "";

    const tags = Array.isArray(data.tags)
      ? data.tags.filter(function (t) { return typeof t === "string" && TAG_VOCAB.indexOf(t) >= 0; })
      : [];

    const ingredients = Array.isArray(data.ingredients)
      ? data.ingredients
          .map(function (ing) {
            if (!ing || typeof ing !== "object") return null;
            const item = typeof ing.item === "string" ? ing.item.trim() : "";
            if (!item) return null;
            return { item: item, qty: typeof ing.qty === "string" ? ing.qty.trim() : "", pantry: !!ing.pantry };
          })
          .filter(Boolean)
      : [];

    const steps = Array.isArray(data.steps)
      ? data.steps.filter(function (s) { return typeof s === "string" && s.trim(); }).map(function (s) { return s.trim(); })
      : [];

    return {
      name: name,
      emoji: emoji,
      source: source,
      sourceUrl: url || "",
      time: time,
      servings: servings,
      tags: tags,
      ingredients: ingredients,
      steps: steps,
    };
  }

  Router.on("recipes", renderRecipes);

  return {
    byId: byId,
    all: all,
    suggest: suggest,
    openSheet: openSheet,
    openAdd: openAdd,
    openCook: openCook,
    upgradeSeeds: upgradeSeeds,
  };
})();
