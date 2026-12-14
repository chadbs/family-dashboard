/* ============================================================
   Boot — tab bar, housekeeping, start.
   Runs last; every view module has registered itself by now.
   ============================================================ */

/* Phone bar stays short: the four things a day actually opens.
   Today is the morning page, For You is that phone's reminders,
   Meals is dinner and the grocery list, Stars is the kids' chart.
   Recipes, House, Budget, and Bible stay one tap away under More.
   A wide screen has the room, so the rail keeps every section, in
   this order. primary:false is what More holds. */
const TABS = [
  { route: "today", label: "Today", icon: "sun", primary: true },
  { route: "foryou", label: "For You", icon: "bell", primary: true },
  { route: "meals", label: "Meals", icon: "pot", primary: true },
  { route: "recipes", label: "Recipes", icon: "book", blurb: "The recipe box" },
  { route: "house", label: "House", icon: "home", blurb: "Cleaning, jobs, and projects" },
  { route: "rewards", label: "Stars", icon: "star", primary: true },
  { route: "budget", label: "Budget", icon: "wallet", blurb: "The ledger, behind a PIN" },
  { route: "bible", label: "Bible", icon: "cross", blurb: "Games for the girls" },
];

let moreOpen = false;
let moreScrim = null;
let navRoute = null;
let lensPlaced = false;
let syncingNav = false;

function tabByRoute(route) {
  for (let i = 0; i < TABS.length; i++) {
    if (TABS[i].route === route) return TABS[i];
  }
  return null;
}

function isWideNav() {
  return window.matchMedia("(min-width: 900px)").matches;
}

function closeMore(opts) {
  if (!moreOpen || !moreScrim) return;
  moreOpen = false;
  moreScrim.hidden = true;
  document.body.classList.remove("more-open");
  if (!document.querySelector(".scrim")) document.body.style.overflow = "";
  if (!syncingNav) syncNavChrome();
  if (opts && opts.focus) {
    const more = document.querySelector(".tab-more");
    if (more) more.focus();
  }
}

function openMore() {
  if (!moreScrim || isWideNav()) return;
  if (moreOpen) {
    closeMore({ focus: true });
    return;
  }
  moreOpen = true;
  moreScrim.hidden = false;
  document.body.classList.add("more-open");
  document.body.style.overflow = "hidden";
  syncNavChrome();
  const route = Router.current();
  const btn =
    moreScrim.querySelector('.more-row[data-route="' + route + '"]') ||
    moreScrim.querySelector(".more-row");
  if (btn) btn.focus();
}

function lensTarget(bar) {
  const route = Router.current();
  const direct = bar.querySelector('button[data-route="' + route + '"]');
  if (direct && direct.offsetWidth > 0 && direct.offsetHeight > 0) return direct;
  const more = bar.querySelector(".tab-more");
  if (more && more.offsetWidth > 0 && more.offsetHeight > 0) return more;
  return null;
}

function placeLens(instant) {
  const bar = document.getElementById("tabbar");
  const lens = bar && bar.querySelector(".tab-lens");
  if (!lens) return;
  const target = lensTarget(bar);
  const snap = instant || !lensPlaced;
  if (snap) lens.style.transition = "none";
  if (!target) {
    lens.style.opacity = "0";
  } else {
    lens.style.opacity = "1";
    lens.style.left = target.offsetLeft + "px";
    lens.style.top = target.offsetTop + "px";
    lens.style.width = target.offsetWidth + "px";
    lens.style.height = target.offsetHeight + "px";
  }
  if (snap) {
    void lens.offsetWidth;
    lens.style.transition = "";
  }
  lensPlaced = true;
}

/* Called at the end of every route paint. Keeps the glass lens, the More
   button, and the overflow sheet on the route that is actually showing. */
function syncNavChrome() {
  if (syncingNav) return;
  syncingNav = true;
  try {
    const bar = document.getElementById("tabbar");
    if (!bar || typeof Router === "undefined") return;
    const route = Router.current();
    const tab = tabByRoute(route);
    const changed = navRoute !== null && navRoute !== route;
    navRoute = route;
    if (changed && moreOpen) closeMore();
    const mobileOverflow = !isWideNav() && tab && !tab.primary;
    const more = bar.querySelector(".tab-more");
    if (more) {
      more.classList.toggle("is-open", moreOpen);
      more.setAttribute("aria-expanded", moreOpen ? "true" : "false");
      if (mobileOverflow) {
        more.setAttribute("aria-current", "page");
        more.setAttribute("aria-label", "More, " + tab.label);
      } else {
        more.removeAttribute("aria-current");
        more.removeAttribute("aria-label");
      }
    }
    if (moreScrim) {
      moreScrim.querySelectorAll(".more-row").forEach(function (b) {
        if (b.dataset.route === route) b.setAttribute("aria-current", "page");
        else b.removeAttribute("aria-current");
      });
    }
    placeLens(false);
  } finally {
    syncingNav = false;
  }
}

function tabButton(t) {
  return UI.h(
    "button",
    {
      type: "button",
      class: t.primary ? "tab-link" : "tab-link tab-extra",
      data: { route: t.route },
      on: {
        click: function () {
          Router.go(t.route);
          closeMore();
        },
      },
    },
    UI.icon(t.icon),
    UI.h("span", { text: t.label })
  );
}

function buildMoreSheet() {
  const rows = TABS.filter(function (t) { return !t.primary; }).map(function (t) {
    return UI.h(
      "button",
      {
        type: "button",
        class: "more-row",
        data: { route: t.route },
        on: {
          click: function () {
            Router.go(t.route);
            closeMore();
          },
        },
      },
      UI.h("span", { class: "more-ico", "aria-hidden": "true" }, UI.icon(t.icon)),
      UI.h(
        "span",
        { class: "more-copy" },
        UI.h("span", { class: "more-label", text: t.label }),
        UI.h("span", { class: "more-blurb", text: t.blurb })
      ),
      UI.icon("chevron", 18)
    );
  });
  const panel = UI.h(
    "div",
    {
      class: "more-sheet",
      id: "more-sheet",
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "more-title",
    },
    UI.h("div", { class: "more-grip", "aria-hidden": "true" }),
    UI.h(
      "div",
      { class: "more-head" },
      UI.h(
        "div",
        {},
        UI.h("h2", { id: "more-title", text: "More" }),
        UI.h("p", { text: "The rest of the house" })
      ),
      UI.h(
        "button",
        {
          class: "ibtn",
          type: "button",
          "aria-label": "Close",
          on: { click: function () { closeMore({ focus: true }); } },
        },
        UI.icon("x")
      )
    ),
    UI.h("div", { class: "more-list" }, rows)
  );
  const scrim = UI.h(
    "div",
    {
      class: "more-scrim",
      hidden: true,
      on: {
        click: function (e) {
          if (e.target === scrim) closeMore({ focus: true });
        },
      },
    },
    panel
  );
  document.body.appendChild(scrim);
  moreScrim = scrim;
}

function buildTabBar() {
  const bar = document.getElementById("tabbar");
  bar.textContent = "";
  bar.appendChild(UI.h("div", { class: "tab-lens", "aria-hidden": "true" }));
  bar.appendChild(UI.h("div", { class: "brand", text: "The Solanyk House" }));
  TABS.forEach(function (t) { bar.appendChild(tabButton(t)); });
  bar.appendChild(
    UI.h(
      "button",
      {
        type: "button",
        class: "tab-link tab-more",
        "aria-haspopup": "dialog",
        "aria-expanded": "false",
        "aria-controls": "more-sheet",
        on: { click: openMore },
      },
      UI.icon("grid"),
      UI.h("span", { text: "More" })
    )
  );
  buildMoreSheet();
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && moreOpen) closeMore({ focus: true });
  });
  window.addEventListener("resize", function () {
    if (isWideNav() && moreOpen) closeMore();
    placeLens(true);
  });
  if (window.ResizeObserver) {
    new ResizeObserver(function () { placeLens(true); }).observe(bar);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { placeLens(true); });
  }
}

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
  buildTabBar();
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
