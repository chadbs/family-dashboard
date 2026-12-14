/* ============================================================
   Boot — tab bar, housekeeping, start.
   Runs last; every view module has registered itself by now.
   ============================================================ */

const TABS = [
  { route: "today", label: "Today", icon: "sun", hint: "The day at a glance", tone: "delft" },
  { route: "foryou", label: "For You", icon: "bell", hint: "Reminders, notes and the week", tone: "tulip" },
  { route: "meals", label: "Meals", icon: "pot", hint: "Dinners and the grocery list", tone: "leaf" },
  { route: "recipes", label: "Recipes", icon: "book", hint: "Every recipe we keep", tone: "amber" },
  { route: "house", label: "House", icon: "home", hint: "Cleaning, jobs and projects", tone: "delft" },
  { route: "rewards", label: "Stars", icon: "star", hint: "The girls' chores and the shop", tone: "amber" },
  { route: "budget", label: "Budget", icon: "wallet", hint: "This month against the plan", tone: "leaf" },
  { route: "bible", label: "Bible", icon: "cross", hint: "Games and pictures for the girls", tone: "tulip" },
];

/* ============================================================
   Nav — the tab bar.

   Eight tabs never fit across a phone. On a phone the bar is a floating
   glass pill with four tabs and More; More opens a glass sheet with the
   rest, plus a way to choose which four ride in the bar on this phone.
   At 900px and up (the wall, a laptop) it is the side rail with every
   tab, exactly as before. Every tab button is always in the DOM, so the
   rail, Family.open and the For You dot need no special cases; CSS hides
   the ones that live under More on a phone.

   The choice of four is per phone and kept in localStorage, never in the
   shared store: Chad's bar and Kenzie's bar can differ.
   ============================================================ */

const Nav = (function () {
  const KEY = "solanyk.nav.pins";
  const MAX = 4;
  const DEFAULT = ["today", "foryou", "meals", "house"];
  let lens = null;
  let moreBtn = null;
  let current = null;
  let sheet = null;

  function known(route) {
    return TABS.some(function (t) {
      return t.route === route;
    });
  }

  function tab(route) {
    return TABS.find(function (t) {
      return t.route === route;
    });
  }

  /* Pinned tabs, always in TABS order so the bar never shuffles. */
  function pins() {
    let list = null;
    try {
      list = JSON.parse(localStorage.getItem(KEY) || "null");
    } catch (e) {
      list = null;
    }
    if (!Array.isArray(list)) list = DEFAULT;
    list = list.filter(known);
    if (!list.length) list = DEFAULT;
    return TABS.map(function (t) {
      return t.route;
    })
      .filter(function (r) {
        return list.indexOf(r) >= 0;
      })
      .slice(0, MAX);
  }

  function savePins(list) {
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch (e) {
      /* private mode: the choice lasts for this visit only */
    }
    build();
    sync(current);
    if (typeof Family !== "undefined" && Family.badge) Family.badge();
  }

  function inBar(route) {
    return pins().indexOf(route) >= 0;
  }

  function overflow() {
    const p = pins();
    return TABS.filter(function (t) {
      return p.indexOf(t.route) < 0;
    });
  }

  function go(route) {
    if (sheet) sheet.close();
    Router.go(route);
  }

  function build() {
    const bar = document.getElementById("tabbar");
    if (!bar) return;
    const p = pins();
    bar.textContent = "";
    bar.classList.remove("lens-on");
    bar.appendChild(UI.h("div", { class: "brand", text: "The Solanyk House" }));
    lens = UI.h("div", { class: "tab-lens", "aria-hidden": "true" });
    bar.appendChild(lens);
    TABS.forEach(function (t) {
      bar.appendChild(
        UI.h(
          "button",
          {
            type: "button",
            class: p.indexOf(t.route) >= 0 ? "tab" : "tab tab-extra",
            data: { route: t.route },
            on: {
              click: function () {
                go(t.route);
              },
            },
          },
          UI.icon(t.icon),
          UI.h("span", { text: t.label })
        )
      );
    });
    moreBtn = UI.h(
      "button",
      {
        type: "button",
        class: "tab tab-more",
        data: { more: "1" },
        "aria-haspopup": "dialog",
        "aria-expanded": "false",
        on: { click: openMore },
      },
      UI.icon("grid"),
      UI.h("span", { text: "More" })
    );
    bar.appendChild(moreBtn);
  }

  function phone() {
    return !window.matchMedia || window.matchMedia("(max-width: 899px)").matches;
  }

  /* Light the right button and slide the lens under it. A tab that lives
     under More lights More, which borrows that tab's icon and name so the
     bar always says where you are. */
  function sync(route) {
    if (route) current = route;
    const bar = document.getElementById("tabbar");
    if (!bar || !moreBtn) return;
    const t = tab(current);
    const under = !!t && !inBar(current);
    moreBtn.replaceChildren(
      UI.icon(under ? t.icon : "grid"),
      UI.h("span", { text: under ? t.label : "More" })
    );
    if (under) moreBtn.setAttribute("aria-current", "page");
    else moreBtn.removeAttribute("aria-current");
    moreBtn.setAttribute("aria-label", under ? t.label + ", more tabs" : "More tabs");

    if (!lens || !phone()) return;
    const target = under ? moreBtn : bar.querySelector('.tab[data-route="' + current + '"]');
    if (!target || !target.offsetWidth) return;
    bar.style.setProperty("--lens-x", target.offsetLeft + "px");
    bar.style.setProperty("--lens-w", target.offsetWidth + "px");
    /* The first placement jumps; every one after it glides. */
    if (!bar.classList.contains("lens-on")) {
      requestAnimationFrame(function () {
        bar.classList.add("lens-on");
      });
    }
  }

  function tile(t) {
    const here = t.route === current;
    const badge = t.route === "foryou" && moreBtn && moreBtn.classList.contains("has-badge");
    return UI.h(
      "button",
      {
        type: "button",
        class: "more-tile tone-" + t.tone + (badge ? " has-badge" : ""),
        "aria-current": here ? "page" : null,
        on: {
          click: function () {
            go(t.route);
          },
        },
      },
      UI.h("span", { class: "more-orb" }, UI.icon(t.icon)),
      UI.h("span", { class: "more-name", text: t.label }),
      UI.h("span", { class: "more-hint", text: t.hint })
    );
  }

  function moreBody() {
    const rest = overflow();
    const grid = UI.h("div", { class: "more-grid" });
    rest.forEach(function (t) {
      grid.appendChild(tile(t));
    });
    const list = [grid];
    /* The grocery list is the thing most often opened in a hurry. */
    list.push(
        UI.h(
          "button",
          {
            type: "button",
            class: "more-row",
            on: {
              click: function () {
                if (sheet) sheet.close();
                if (typeof Family !== "undefined" && Family.open) Family.open("grocery");
                else Router.go("meals");
              },
            },
          },
          UI.icon("cart"),
          UI.h("span", { class: "more-row-text", text: "Grocery list" }),
          UI.icon("chevron")
        )
    );
    list.push(
      UI.h(
        "button",
        { type: "button", class: "more-row", on: { click: showEditor } },
        UI.icon("sliders"),
        UI.h("span", { class: "more-row-text", text: "Choose the tabs in the bar" }),
        UI.icon("chevron")
      )
    );
    return UI.h("div", { class: "more-body" }, ...list);
  }

  function editorBody() {
    const p = pins();
    const rows = UI.h("div", { class: "card rows pin-list" });
    TABS.forEach(function (t) {
      const on = p.indexOf(t.route) >= 0;
      const full = !on && p.length >= MAX;
      rows.appendChild(
        UI.h(
          "button",
          {
            type: "button",
            class: "check pin-row" + (full ? " pin-full" : ""),
            "aria-pressed": on ? "true" : "false",
            on: {
              click: function () {
                let next = pins();
                if (next.indexOf(t.route) >= 0) {
                  if (next.length <= 1) {
                    UI.toast("Keep at least one tab in the bar");
                    return;
                  }
                  next = next.filter(function (r) {
                    return r !== t.route;
                  });
                } else {
                  if (next.length >= MAX) {
                    UI.toast("Four fit in the bar. Take one out first.");
                    return;
                  }
                  next = next.concat([t.route]);
                }
                savePins(next);
                if (sheet) sheet.setBody(editorBody());
              },
            },
          },
          UI.h("span", { class: "box" }, UI.icon("check")),
          UI.h("span", { class: "pin-icon tone-" + t.tone }, UI.icon(t.icon)),
          UI.h("span", { class: "check-text", text: t.label })
        )
      );
    });
    return UI.h(
      "div",
      { class: "more-body" },
      UI.h("p", {
        class: "muted tiny",
        text: "Pick up to four for the bar on this phone. The rest wait under More. Other phones keep their own.",
      }),
      rows,
      UI.h(
        "div",
        { class: "btn-row" },
        UI.h(
          "button",
          {
            type: "button",
            class: "btn",
            on: {
              click: function () {
                savePins(DEFAULT.slice());
                if (sheet) sheet.setBody(editorBody());
              },
            },
          },
          "Reset"
        ),
        UI.h(
          "button",
          {
            type: "button",
            class: "btn btn-primary",
            on: {
              click: function () {
                if (!sheet) return;
                retitle("More");
                sheet.setBody(moreBody());
              },
            },
          },
          "Done"
        )
      )
    );
  }

  function retitle(text) {
    const h2 = sheet && sheet.el && sheet.el.querySelector(".sheet-head h2");
    if (h2) h2.textContent = text;
  }

  function showEditor() {
    if (!sheet) return;
    retitle("Tabs in the bar");
    sheet.setBody(editorBody());
  }

  function openMore() {
    if (sheet) return;
    sheet = UI.sheet({
      title: "More",
      body: moreBody(),
      onClose: function () {
        sheet = null;
        if (moreBtn) {
          moreBtn.classList.remove("is-open");
          moreBtn.setAttribute("aria-expanded", "false");
        }
      },
    });
    if (sheet && sheet.el) sheet.el.classList.add("sheet-more");
    if (sheet && moreBtn) {
      moreBtn.classList.add("is-open");
      moreBtn.setAttribute("aria-expanded", "true");
    }
  }

  function start() {
    build();
    let t = null;
    window.addEventListener("resize", function () {
      clearTimeout(t);
      t = setTimeout(function () {
        sync(current);
      }, 80);
    });
    /* The bar can change width without the window resizing (a rotated
       phone settling, the keyboard); keep the lens under its tab. */
    const bar = document.getElementById("tabbar");
    if (bar && window.ResizeObserver) {
      new ResizeObserver(function () {
        sync(current);
      }).observe(bar);
    }
    /* Web fonts change the label widths after first paint. */
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        sync(current);
      });
    }
  }

  return { start: start, sync: sync, inBar: inBar, pins: pins };
})();

/* Date-keyed documents are fields, not documents, so they only grow. Trim
   them once per session to keep the store small and the app quick. */
function prune() {
  const today = Fmt.fromDayKey(Fmt.dayKey());

  function daysOld(key) {
    const d = Fmt.fromDayKey(key);
    if (isNaN(d)) return 1e6;
    return Math.round((today - d) / 86400000);
  }

  const checks = Store.get("checks");
  const keptChecks = {};
  let droppedChecks = 0;
  Object.keys(checks).forEach(function (k) {
    if (daysOld(k) <= 60) keptChecks[k] = checks[k];
    else droppedChecks++;
  });
  if (droppedChecks) Store.setDoc("checks", keptChecks);

  const daily = Store.get("daily");
  const keptDaily = {};
  let droppedDaily = 0;
  Object.keys(daily).forEach(function (k) {
    if (daysOld(k) <= 14) keptDaily[k] = daily[k];
    else droppedDaily++;
  });
  if (droppedDaily) Store.setDoc("daily", keptDaily);

  const plan = Store.get("plan");
  const weeks = Object.keys(plan).sort();
  if (weeks.length > 8) {
    const kept = {};
    weeks.slice(-8).forEach(function (w) {
      kept[w] = plan[w];
    });
    Store.setDoc("plan", kept);
  }
}

/* The app is left open on a phone overnight. When the date rolls over,
   Today has to become today. */
function watchMidnight() {
  let seen = Fmt.dayKey();
  setInterval(function () {
    const now = Fmt.dayKey();
    if (now !== seen) {
      seen = now;
      Router.refresh();
    }
  }, 30000);
}

async function boot() {
  Nav.start();
  /* Dashboard Bot sits on every screen. The sheet reads docs.assistant,
     which the existing poll already refreshes. */
  if (typeof Assistant !== "undefined") Assistant.mount();
  Router.mount(document.getElementById("main"));
  Store.on(Router.refresh);
  /* The dot on For You when a note is waiting. */
  if (typeof Family !== "undefined") Store.on(Family.badge);

  /* The wall opens /display and gets the always-on view; everything else
     gets the phone app. Same page, same data. */
  const wall = typeof Display !== "undefined" && Display.active();
  if (wall) {
    document.body.classList.add("display-mode");
    document.documentElement.classList.add("display-root");
    Display.start();
  } else {
    /* A tapped notification opens /#foryou; any tab name works. */
    const asked = (location.hash || "").replace(/^#/, "");
    if (asked && typeof Family !== "undefined" && Family.open(asked)) {
      history.replaceState(null, "", location.pathname + location.search);
    } else {
      Router.go("today");
    }
  }
  window.addEventListener("hashchange", function () {
    const r = (location.hash || "").replace(/^#/, "");
    if (r && typeof Family !== "undefined") Family.open(r);
  });

  watchMidnight();

  /* Kenzie's morning note, on whichever screen she is looking at. */
  if (typeof Love !== "undefined") Love.watch();

  Ask.init().then(function () {
    Router.refresh();
  });

  await Store.connect();
  await Store.ready;
  /* On the hosted app a nightly cron does the pruning, so a phone opening
     the app never has to spend its first seconds on housekeeping. Offline
     and artifact copies still tidy after themselves. */
  if (Store.mode !== "server") prune();
  Router.refresh();

  /* The recipe box's September seeds become the sourced recipes, for any
     the family never edited. Again a little later, for the artifact copy,
     whose recipes arrive after the first paint. */
  if (typeof Recipes !== "undefined" && Recipes.upgradeSeeds) {
    Recipes.upgradeSeeds();
    setTimeout(function () { Recipes.upgradeSeeds(); }, 8000);
  }

  /* Notifications: register the worker and refresh this phone's
     subscription. Only the hosted app can push. */
  if (typeof Push !== "undefined") Push.start();

  /* The backyard sensor, once we know whether this copy of the page can
     reach it. Refreshed while the app is open, paused when it is not. */
  if (await Weather.refresh()) Router.refresh();
  /* The server caches the forecast for ten minutes anyway, and the backyard
     sensor only reports every five, so asking more often than this just
     spends requests. */
  setInterval(function () {
    if (document.hidden) return;
    Weather.refresh().then(function (ok) {
      if (ok && Router.current() === "today") Router.refresh();
    });
  }, 15 * 60 * 1000);
}

boot();
