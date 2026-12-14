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

  /* scale:start */
  /* Amount scaling for the cook view. Kept dependency-free so the import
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

  /* ---------- Recipes screen ---------- */

  function renderRecipes(root) {
    if (UI.state.recipeOpen) {
      renderCook(root, UI.state.recipeOpen);
      return;
    }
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
    const linked = recipes.filter(function (r) { return r.sourceUrl; }).length;
    if (linked && Store.mode === "server") {
      const updateBtn = h(
        "button",
        { class: "btn btn-block", type: "button" },
        "Update from their links"
      );
      updateBtn.addEventListener("click", function () { importAll(); });
      root.appendChild(updateBtn);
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
    const photo = safeHttps(r.image);
    const card = h(
      "button",
      { class: "rcard", type: "button" },
      photo ? h("img", {
        class: "r-photo",
        src: photo,
        alt: "",
        referrerpolicy: "no-referrer",
        on: { error: function (e) { e.currentTarget.remove(); } },
      }) : null,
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
        r.source ? h("span", { text: r.source }) : null,
        r.importState === "failed" || r.importState === "partial"
          ? h("span", { text: "Needs a look" })
          : null
      )
    );
    card.addEventListener("click", function () { openSheet(r.id); });
    return card;
  }

  /* ---------- cook view ---------- */

  function safeHttps(url) {
    const u = String(url || "").trim();
    if (!/^https:\/\//i.test(u) || /[\s"'<>]/.test(u)) return "";
    return u;
  }

  function hostFrom(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch (e) {
      return "";
    }
  }

  const cookTicks = {};
  const cookScale = {};
  let wakeLock = null;
  let wakeWanted = false;
  let holdCook = false;

  function tickKey(id, kind, i) {
    return id + ":" + kind + ":" + i;
  }
  function isTicked(id, kind, i) {
    return !!cookTicks[tickKey(id, kind, i)];
  }
  function toggleTick(id, kind, i) {
    const k = tickKey(id, kind, i);
    if (cookTicks[k]) delete cookTicks[k];
    else cookTicks[k] = true;
  }
  function clearTicks(id) {
    Object.keys(cookTicks).forEach(function (k) {
      if (k.indexOf(id + ":") === 0) delete cookTicks[k];
    });
  }

  function setWake(on, quiet) {
    wakeWanted = !!on;
    if (!wakeWanted) {
      const cur = wakeLock;
      wakeLock = null;
      if (cur) cur.release().catch(function () {});
      return Promise.resolve(false);
    }
    if (!navigator.wakeLock || typeof navigator.wakeLock.request !== "function") {
      wakeWanted = false;
      if (!quiet) UI.toast("This browser can't keep the screen awake.");
      return Promise.resolve(false);
    }
    return navigator.wakeLock.request("screen").then(function (lock) {
      wakeLock = lock;
      lock.addEventListener("release", function () {
        wakeLock = null;
        if (wakeWanted && document.visibilityState === "visible") setWake(true, true);
      });
      return true;
    }).catch(function () {
      wakeWanted = false;
      wakeLock = null;
      if (!quiet) UI.toast("Couldn't keep the screen on.");
      return false;
    });
  }
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && wakeWanted && !wakeLock) setWake(true, true);
  });

  function closeCook() {
    UI.state.recipeOpen = null;
    UI.state.recipePick = null;
    setWake(false);
    window.scrollTo(0, 0);
    Router.refresh();
  }

  function shownServings(recipe) {
    const base = firstNumber(recipe.servings);
    if (!base) return { base: 0, shown: 0, factor: 1 };
    const factor = cookScale[recipe.id] || 1;
    const shown = Math.max(1, Math.min(48, Math.round(base * factor)));
    return { base: base, shown: shown, factor: shown / base };
  }

  function creditOf(recipe) {
    const site = String(recipe.siteName || hostFrom(recipe.sourceUrl) || "").trim();
    let who = String(recipe.source || "").trim();
    if (/^family staple$/i.test(who)) who = "";
    if (!who && !site && !recipe.sourceUrl) return { label: "One of ours", site: "" };
    if (!who) return { label: site || "The original", site: site };
    return { label: who, site: site };
  }

  function timeLine(recipe) {
    const bits = [];
    if (recipe.prepTime) bits.push("Prep " + recipe.prepTime);
    if (recipe.cookTime) bits.push("Cook " + recipe.cookTime);
    if (recipe.time && (recipe.prepTime || recipe.cookTime)) bits.push("Total " + recipe.time);
    else if (recipe.time) bits.push(recipe.time);
    return bits.join(" · ");
  }

  function openSheet(id, opts) {
    opts = opts || {};
    const recipe = byId(id);
    if (!recipe) {
      UI.toast("That recipe isn't in the box anymore.");
      return;
    }
    holdCook = true;
    UI.state.recipeOpen = id;
    UI.state.recipePick = opts.onPick || null;
    if (Router.current() !== "recipes") Router.go("recipes");
    else {
      window.scrollTo(0, 0);
      Router.refresh();
    }
    holdCook = false;
  }

  function onRoute(name) {
    if (name !== "recipes") {
      setWake(false);
      return;
    }
    if (!holdCook && UI.state.recipeOpen) {
      UI.state.recipeOpen = null;
      UI.state.recipePick = null;
      setWake(false);
    }
  }

  function renderCook(root, id) {
    const recipe = byId(id);
    if (!recipe) {
      const back = h("button", { class: "btn", type: "button" }, "Back to recipes");
      back.addEventListener("click", closeCook);
      root.appendChild(UI.empty("search", "That recipe isn't in the box anymore.", back));
      return;
    }

    const credit = creditOf(recipe);
    const servings = shownServings(recipe);
    const photo = safeHttps(recipe.image);
    const original = safeHttps(recipe.sourceUrl) || (/^https?:\/\//i.test(recipe.sourceUrl || "") ? recipe.sourceUrl : "");

    const backBtn = h("button", { class: "btn btn-sm cook-back", type: "button" }, "‹ Recipes");
    backBtn.addEventListener("click", closeCook);

    const wakeLabel = h("span", { text: wakeWanted ? "Screen stays on" : "Keep screen on" });
    const wakeBtn = h(
      "button",
      { class: "btn btn-sm", type: "button", "aria-pressed": wakeWanted ? "true" : "false" },
      UI.icon("sun"),
      wakeLabel
    );
    wakeBtn.addEventListener("click", function () {
      setWake(!wakeWanted).then(function () {
        wakeBtn.setAttribute("aria-pressed", wakeWanted ? "true" : "false");
        wakeLabel.textContent = wakeWanted ? "Screen stays on" : "Keep screen on";
      });
    });

    const favLabel = h("span", { text: recipe.fav ? "Favourited" : "Favourite" });
    const favBtn = h("button", { class: "btn btn-sm", type: "button" }, UI.icon("star"), favLabel);
    if (recipe.fav) favBtn.style.color = "var(--amber)";
    favBtn.addEventListener("click", function () {
      const next = !recipe.fav;
      Store.patch("recipes", recipe.id, { fav: next });
    });

    const bar = h(
      "div",
      { class: "cook-bar" },
      backBtn,
      h("div", { class: "cook-bar-actions" }, wakeBtn, favBtn)
    );

    const titleBlock = h(
      "div",
      { class: "cook-title" },
      h("h1", { class: "cook-name", text: recipe.name || "Recipe" }),
      h(
        "div",
        { class: "sourceline" },
        h("span", { class: "who", text: credit.site && credit.label !== credit.site ? "From " + credit.label + " · " + credit.site : "From " + credit.label }),
        original
          ? h("a", { href: original, target: "_blank", rel: "noopener noreferrer", text: "Original" })
          : null
      )
    );
    if (credit.label === "One of ours") {
      titleBlock.replaceChildren(
        h("h1", { class: "cook-name", text: recipe.name || "Recipe" }),
        h("div", { class: "sourceline" }, h("span", { class: "who", text: "One of ours" }))
      );
    }

    const times = timeLine(recipe);
    const meta = h(
      "div",
      { class: "cook-meta" },
      times ? h("p", { class: "cook-times", text: times }) : null,
      (recipe.tags || []).length
        ? h("div", { class: "inline" }, (recipe.tags || []).map(function (t) { return UI.chip(t); }))
        : null
    );

    const minus = h("button", { class: "btn cook-stepper", type: "button", "aria-label": "Fewer servings" }, "−");
    const plus = h("button", { class: "btn cook-stepper", type: "button", "aria-label": "More servings" }, "+");
    const serveLabel = servings.base
      ? "Serves " + servings.shown
      : (recipe.servings ? "Serves " + recipe.servings : "Servings not listed");
    const serveSub = servings.base && servings.shown !== servings.base ? "Saved recipe serves " + recipe.servings : "";
    const serveBlock = h(
      "div",
      { class: "cook-serve-label" },
      h("div", { class: "cook-serve-n", text: serveLabel }),
      serveSub ? h("div", { class: "tiny muted", text: serveSub }) : null
    );
    if (!servings.base) {
      minus.disabled = true;
      plus.disabled = true;
    }
    minus.addEventListener("click", function () {
      if (!servings.base || servings.shown <= 1) return;
      cookScale[recipe.id] = (servings.shown - 1) / servings.base;
      Router.refresh();
    });
    plus.addEventListener("click", function () {
      if (!servings.base || servings.shown >= 48) return;
      cookScale[recipe.id] = (servings.shown + 1) / servings.base;
      Router.refresh();
    });
    const serveRow = h("div", { class: "cook-servings" }, minus, serveBlock, plus);

    const heroKids = [];
    if (photo) {
      heroKids.push(h("img", {
        class: "cook-photo",
        src: photo,
        alt: "",
        referrerpolicy: "no-referrer",
        on: { error: function (e) { e.currentTarget.remove(); } },
      }));
    }
    heroKids.push(h("div", { class: "cook-intro" }, titleBlock, meta, serveRow));

    const ingredients = recipe.ingredients || [];
    let ingredientsBody;
    if (ingredients.length) {
      const ingList = h("div", { class: "ing-list" });
      ingredients.forEach(function (ing, i) {
        const pressed = isTicked(recipe.id, "i", i);
        const qty = scaleQuantity((ing && ing.qty) || "", servings.factor);
        const row = h(
          "button",
          { class: "ing", type: "button", "aria-pressed": pressed ? "true" : "false" },
          h("span", { class: "dot" }, UI.icon("check")),
          qty ? h("span", { class: "ing-qty", text: qty }) : null,
          h("span", { class: "ing-name", text: (ing && ing.item) || "" }),
          ing && ing.pantry ? UI.chip("have it") : null
        );
        row.addEventListener("click", function () {
          toggleTick(recipe.id, "i", i);
          const on = isTicked(recipe.id, "i", i);
          row.setAttribute("aria-pressed", on ? "true" : "false");
        });
        ingList.appendChild(row);
      });
      ingredientsBody = ingList;
    } else {
      ingredientsBody = h("p", { class: "muted cook-empty", text: "No ingredients yet." });
    }

    const steps = recipe.steps || [];
    let stepsBody;
    if (steps.length) {
      const stepsWrap = h("div", { class: "steps" });
      steps.forEach(function (s, i) {
        const pressed = isTicked(recipe.id, "s", i);
        const row = h(
          "button",
          { class: "step step-btn", type: "button", "aria-pressed": pressed ? "true" : "false" },
          h("div", { class: "n", text: String(i + 1) }),
          h("p", { class: "step-text", text: s })
        );
        row.addEventListener("click", function () {
          toggleTick(recipe.id, "s", i);
          const on = isTicked(recipe.id, "s", i);
          row.setAttribute("aria-pressed", on ? "true" : "false");
        });
        stepsWrap.appendChild(row);
      });
      stepsBody = stepsWrap;
    } else {
      stepsBody = h("p", { class: "muted cook-empty", text: "No steps yet." });
    }

    const clearChecks = h("button", { class: "btn btn-sm", type: "button" }, "Clear checks");
    clearChecks.addEventListener("click", function () {
      clearTicks(recipe.id);
      Router.refresh();
    });

    const grocBtn = h("button", { class: "btn btn-sm", type: "button" }, "Add to grocery list");
    grocBtn.addEventListener("click", function () {
      if (typeof Grocery === "undefined" || !Grocery.addRecipe) {
        UI.toast("The grocery list isn't ready yet.");
        return;
      }
      const factor = shownServings(recipe).factor;
      Grocery.addRecipe({
        name: recipe.name,
        ingredients: (recipe.ingredients || []).map(function (ing) {
          return {
            item: ing && ing.item,
            qty: scaleQuantity((ing && ing.qty) || "", factor),
            pantry: ing && ing.pantry,
            store: ing && ing.store,
          };
        }),
      });
    });

    const notesArea = h("textarea", {
      class: "textarea",
      placeholder: "What worked, what to change, who ate it.",
      "data-keep": "recipe-notes",
      text: recipe.notes || "",
    });
    notesArea.dataset.keep = "recipe-notes";
    notesArea.addEventListener("blur", function () {
      const val = notesArea.value;
      if (val !== (recipe.notes || "")) Store.patch("recipes", recipe.id, { notes: val });
    });

    let actionBtn;
    if (UI.state.recipePick) {
      actionBtn = h("button", { class: "btn btn-primary", type: "button" }, "Use this one");
      actionBtn.addEventListener("click", function () {
        const pick = UI.state.recipePick;
        const current = byId(recipe.id) || recipe;
        closeCook();
        if (pick) pick(current);
      });
    } else {
      actionBtn = h("button", { class: "btn btn-primary", type: "button" }, "Add to this week");
      actionBtn.addEventListener("click", function () { openDayPicker(recipe, null); });
    }
    const moreBtn = h("button", { class: "ibtn", type: "button", "aria-label": "More options" }, "⋮");
    moreBtn.addEventListener("click", function () { openOverflow(recipe); });

    const banners = [];
    if (recipe.importState === "failed" || recipe.importState === "partial") {
      banners.push(h(
        "div",
        { class: "cook-note" },
        h("p", { text: recipe.importNote || "We only got part of this recipe. The link is still here." }),
        recipe.sourceUrl && Store.mode === "server"
          ? h("button", { class: "btn btn-sm", type: "button", on: { click: function () { refreshOne(recipe); } } }, "Try the link again")
          : null
      ));
    } else if (!recipe.sourceUrl && Store.mode === "server") {
      banners.push(h(
        "div",
        { class: "cook-note" },
        h("p", { text: "This one was written here. You can look up a published version and bring it in." }),
        h("button", { class: "btn btn-sm", type: "button", on: { click: function () { lookupExisting(recipe); } } }, "Look it up")
      ));
    }

    root.appendChild(h(
      "div",
      { class: "cook" },
      bar,
      h("div", { class: "cook-top" }, heroKids),
      banners,
      h(
        "div",
        { class: "cook-grid" },
        h("div", { class: "card cook-panel" }, UI.section("Ingredients", grocBtn, ingredientsBody)),
        h("div", { class: "card cook-panel" }, UI.section("Steps", steps.length ? clearChecks : null, stepsBody))
      ),
      UI.section("Notes", null, notesArea),
      h("div", { class: "btn-row" }, actionBtn, moreBtn)
    ));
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
        if (hostSheetApi && hostSheetApi.close) hostSheetApi.close();
        UI.toast("Added to " + Fmt.dayName(i) + "'s dinner.");
      });
      rows.appendChild(row);
    });
    const pickerApi = UI.sheet({ title: "Add to which day?", body: rows });
  }

  function openOverflow(recipe) {
    const editBtn = h("button", { class: "btn btn-block", type: "button" }, UI.icon("pencil"), "Edit recipe");
    editBtn.addEventListener("click", function () {
      overflowApi.close();
      openEdit(recipe);
    });

    const updateBtn = recipe.sourceUrl && Store.mode === "server"
      ? h("button", { class: "btn btn-block", type: "button" }, "Update from the link")
      : null;
    if (updateBtn) {
      updateBtn.addEventListener("click", function () {
        overflowApi.close();
        refreshOne(recipe);
      });
    }
    const lookupBtn = !recipe.sourceUrl && Store.mode === "server"
      ? h("button", { class: "btn btn-block", type: "button" }, "Look this up online")
      : null;
    if (lookupBtn) {
      lookupBtn.addEventListener("click", function () {
        overflowApi.close();
        lookupExisting(recipe);
      });
    }

    const deleteBtn = h("button", { class: "btn btn-danger btn-block", type: "button" }, UI.icon("trash"), "Delete recipe");
    deleteBtn.addEventListener("click", function () {
      UI.confirm("Delete “" + (recipe.name || "this recipe") + "” from the box? This can't be undone.", {
        danger: true,
        title: "Delete this recipe?",
        confirmText: "Delete recipe",
      }).then(function (ok) {
        if (!ok) return;
        overflowApi.close();
        closeCook();
        Store.remove("recipes", recipe.id);
        UI.toast("Recipe deleted.");
      });
    });

    const overflowApi = UI.sheet({
      title: recipe.name || "Recipe",
      body: h("div", { class: "stack" }, editBtn, updateBtn, lookupBtn, deleteBtn),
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

    let sourceInput, timeInput, prepInput, cookInput, servingsInput, ingredientsArea, stepsArea;
    const selectedTags = (initial.tags || []).slice();

    if (full) {
      sourceInput = h("input", {
        class: "input",
        type: "text",
        placeholder: "Who's it from? (Ina Garten, Kenzie, Pinterest…)",
        value: initial.source || "",
      });
      timeInput = h("input", { class: "input", type: "text", placeholder: "45 min", value: initial.time || "" });
      prepInput = h("input", { class: "input", type: "text", placeholder: "15 min", value: initial.prepTime || "" });
      cookInput = h("input", { class: "input", type: "text", placeholder: "30 min", value: initial.cookTime || "" });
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
      rows.push(field("Prep", prepInput));
      rows.push(field("Cook", cookInput));
      rows.push(field("Total time", timeInput));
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
          image: safeHttps(full ? imageInput.value : initial.image),
          source: full ? (sourceInput.value || "").trim() : (initial.source || ""),
          siteName: initial.siteName || "",
          sourceUrl: (urlInput.value || "").trim(),
          time: full ? (timeInput.value || "").trim() : (initial.time || ""),
          prepTime: full ? (prepInput.value || "").trim() : (initial.prepTime || ""),
          cookTime: full ? (cookInput.value || "").trim() : (initial.cookTime || ""),
          servings: full ? (servingsInput.value || "").trim() : (initial.servings || ""),
          tags: full ? selectedTags.slice() : (initial.tags || []).slice(),
          ingredients: full ? splitLines(ingredientsArea.value).map(parseIngredientLine) : (initial.ingredients || []),
          steps: full ? splitLines(stepsArea.value) : (initial.steps || []).slice(),
          importState: initial.importState || "",
          importNote: initial.importNote || "",
          importedAt: initial.importedAt || "",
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

  /* What the server hands back, shaped for the form and for Store.put. */
  function draftFields(r, fallbackUrl) {
    const ingredients = (r.ingredients || [])
      .map(parseIngredientLine)
      .filter(function (ing) { return ing && ing.item; });
    const steps = (r.steps || []).filter(function (s) { return String(s || "").trim(); }).map(function (s) { return String(s).trim(); });
    const found = !!(r.found || (ingredients.length && steps.length));
    const partial = !found && !!(r.name || r.image || ingredients.length || steps.length);
    return {
      name: r.name || "",
      emoji: guessEmoji(r.name || "", r.keywords || ""),
      image: safeHttps(r.image),
      source: r.source || "",
      siteName: r.siteName || "",
      sourceUrl: r.sourceUrl || fallbackUrl || "",
      time: r.time || "",
      prepTime: r.prepTime || "",
      cookTime: r.cookTime || "",
      servings: r.servings || "",
      tags: guessTags(r),
      ingredients: ingredients,
      steps: steps,
      importState: found ? "full" : partial ? "partial" : "failed",
      importNote: r.note || "",
      importedAt: new Date().toISOString(),
    };
  }

  /* Keep the family's name, notes, and favourite. Replace the cookable parts. */
  function mergeImported(existing, fields) {
    const merged = Object.assign({}, existing);
    if (fields.image) merged.image = fields.image;
    if (fields.time) merged.time = fields.time;
    if (fields.prepTime) merged.prepTime = fields.prepTime;
    if (fields.cookTime) merged.cookTime = fields.cookTime;
    if (fields.servings) merged.servings = fields.servings;
    if (fields.source && !/^family staple$/i.test(fields.source)) merged.source = fields.source;
    if (fields.siteName) merged.siteName = fields.siteName;
    if (fields.sourceUrl) merged.sourceUrl = fields.sourceUrl;
    if (fields.ingredients && fields.ingredients.length) {
      merged.ingredients = keepIngredientFlags(fields.ingredients, existing.ingredients);
    }
    if (fields.steps && fields.steps.length) merged.steps = fields.steps;
    const tags = (existing.tags || []).slice();
    (fields.tags || []).forEach(function (t) {
      if (tags.indexOf(t) < 0 && tags.length < 6) tags.push(t);
    });
    merged.tags = tags;
    if (!merged.emoji || merged.emoji === "🍽️") merged.emoji = fields.emoji || merged.emoji;
    merged.importState = fields.importState || "";
    merged.importNote = fields.importNote || "";
    merged.importedAt = fields.importedAt || new Date().toISOString();
    delete merged.id;
    Store.put("recipes", existing.id, merged);
  }

  function markFailed(existing, note) {
    const merged = Object.assign({}, existing, {
      importState: "failed",
      importNote: note || "Couldn't read that page. What's already saved is still here.",
    });
    delete merged.id;
    Store.put("recipes", existing.id, merged);
  }

  function fetchImport(url) {
    return fetch("/api/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: url }),
    }).then(function (res) { return res.json(); }).then(function (out) {
      if (!out || !out.ok || !out.recipe) {
        throw new Error((out && out.error) || "Couldn't read that page.");
      }
      return out.recipe;
    });
  }

  function refreshOne(recipe) {
    if (!recipe || !recipe.sourceUrl) return;
    UI.toast("Reading the recipe…");
    fetchImport(recipe.sourceUrl).then(function (r) {
      const fields = draftFields(r, recipe.sourceUrl);
      if (fields.importState === "failed") {
        markFailed(recipe, fields.importNote);
        UI.toast(fields.importNote || "Couldn't update it. What's already saved is still here.");
        return;
      }
      mergeImported(recipe, fields);
      UI.toast(fields.importState === "full" ? "Updated from the link." : "Updated what we could read. Fill in the rest if you need to.");
    }).catch(function () {
      markFailed(recipe, "Couldn't reach that page. What's already saved is still here.");
      UI.toast("Couldn't reach that page. What's already saved is still here.");
    });
  }

  function importAll() {
    const list = all().filter(function (r) { return r.sourceUrl; });
    if (!list.length) {
      UI.toast("None of the recipes have a link yet.");
      return;
    }
    UI.confirm(
      "Read " + list.length + (list.length === 1 ? " linked recipe" : " linked recipes") + " and fill in the photo, ingredients, and steps? Names, notes, and favourites stay. Anything that can't be read keeps what is already saved.",
      { title: "Update from their links", confirmText: "Update them" }
    ).then(function (ok) {
      if (!ok) return;
      runImportAll(list);
    });
  }

  function runImportAll(list) {
    let i = 0;
    const counts = { full: 0, partial: 0, failed: 0 };
    let sheetApi;
    const status = h("p", { class: "muted", text: "Starting…" });
    sheetApi = UI.sheet({
      title: "Updating recipes",
      body: h("div", { class: "stack" }, h("div", { class: "thinking" }, h("div", { class: "spinner" }), status)),
    });
    function next() {
      if (i >= list.length) {
        sheetApi.setBody(h(
          "div",
          { class: "stack" },
          h("p", { text: counts.full + " came in whole, " + counts.partial + " only partly, " + counts.failed + " couldn't be read." }),
          h("p", { class: "tiny muted", text: "Anything that failed kept the recipe already saved here." })
        ));
        return;
      }
      const recipe = byId(list[i].id) || list[i];
      status.textContent = (i + 1) + " of " + list.length + " — " + (recipe.name || "Untitled");
      fetchImport(recipe.sourceUrl).then(function (r) {
        const fields = draftFields(r, recipe.sourceUrl);
        if (fields.importState === "failed") {
          counts.failed++;
          markFailed(recipe, fields.importNote);
        } else {
          if (fields.importState === "partial") counts.partial++;
          else counts.full++;
          mergeImported(recipe, fields);
        }
      }).catch(function () {
        counts.failed++;
        markFailed(recipe, "Couldn't reach that page. What's already saved is still here.");
      }).then(function () {
        i++;
        next();
      });
    }
    next();
  }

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
        const hits = (out && out.ok && out.results) || [];
        if (!hits.length) {
          results.replaceChildren(h("p", { class: "muted", text: (out && out.error) || "Nothing matched. Try a shorter name, or paste a link." }));
          return;
        }
        const buttons = hits.map(function (hit) {
          const photo = safeHttps(hit.image);
          const bits = [hit.siteName || hostFrom(hit.sourceUrl), hit.time];
          if (!hit.found) bits.push("partial");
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
        });
        results.replaceChildren.apply(results, buttons);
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

  function lookupExisting(recipe) {
    openSearchSheet({
      query: recipe.name || "",
      title: "Look up " + (recipe.name || "this recipe"),
      auto: !!(recipe.name && recipe.name.trim().length >= 2),
      onPick: function (hit, sheetApi) {
        const staple = !recipe.sourceUrl && (recipe.ingredients || []).length;
        function bring() {
          sheetApi.setBody(
            h("div", { class: "thinking" }, h("div", { class: "spinner" }), h("span", { text: "Reading the recipe…" }))
          );
          fetchImport(hit.sourceUrl).then(function (r) {
            const fields = draftFields(r, hit.sourceUrl);
            if (fields.importState === "failed") {
              UI.toast(fields.importNote || "That page didn't publish a recipe we could read.");
              sheetApi.close();
              return;
            }
            mergeImported(recipe, fields);
            sheetApi.close();
            UI.toast(fields.importState === "full" ? "Brought it in." : "Brought in what we could read.");
          }).catch(function () {
            UI.toast("Couldn't read that page.");
            sheetApi.close();
          });
        }
        if (!staple) {
          bring();
          return;
        }
        UI.confirm(
          "Replace the ingredients and steps of “" + (recipe.name || "this recipe") + "” with the published version? The name, notes, and favourite stay.",
          { title: "Replace what's written here?", confirmText: "Replace it", danger: true }
        ).then(function (ok) { if (ok) bring(); });
      },
    });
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
      if (Store.mode === "server") {
        doors.appendChild(
          doorBtn("search", "Search by name", "Look up a dish and bring the recipe in.", function () {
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
      const parsed = draftFields(out.recipe, url);
      if (parsed.importState === "failed") UI.toast(parsed.importNote || "That page didn't publish a recipe we could read. The link is saved.");
      else if (parsed.importState === "partial") UI.toast("We only got part of it. Fill in what's missing.");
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
      const warn = parsed.importNote && parsed.importState && parsed.importState !== "full"
        ? h("div", { class: "cook-note" }, h("p", { text: parsed.importNote }))
        : null;
      sheetApi.setBody(
        h(
          "div",
          { class: "stack" },
          warn,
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
    onRoute: onRoute,
  };
})();
