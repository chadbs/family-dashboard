/* ============================================================
   Budget — the monthly Household Ledger, in the family app.

   The ledger itself is built in Chad's claude.ai budget chat (the
   "Solanyk Household Ledger" artifact, from Robinhood exports). A
   scheduled task on Chad's PC reads that artifact and posts a
   summary here (scripts/budget-from-ledger.js → POST /api/budget),
   so this screen only ever reads docs.budget, and only after a
   4-digit PIN. The PIN is not stored on the device; a token is,
   for 30 days. On the wall the numbers stay masked until a tap,
   then hide again after 90 seconds.

     months      [{m:"2026-10", out, in, partial?}]
     categories  [{name, avg, total}]       ranked by monthly average
     byMonth     {"2026-10": {"Groceries": 865.62, ...}}
     flags       [{kind, title, text, amount}]
     plan        {spend, save}               from the ledger's goal
     planOverride{spend, save}               set here, wins over plan

   Category totals only — no merchants, no transactions, no
   account numbers ever reach this app.

   Globals: Router.on("budget").
   ============================================================ */

(function () {
  const h = UI.h;
  const SVGNS = "http://www.w3.org/2000/svg";
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  function money(n, cents) {
    const v = Math.abs(Number(n) || 0);
    return (
      (n < 0 ? "−" : "") +
      "$" +
      v.toLocaleString("en-US", { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 })
    );
  }

  function monthName(m, short) {
    const p = String(m).split("-");
    const name = MONTHS[+p[1] - 1] || m;
    return short ? name.slice(0, 3) + " '" + p[0].slice(2) : name + " " + p[0];
  }

  function plan(doc) {
    const p = Object.assign({}, doc.plan || {}, doc.planOverride || {});
    return { spend: Number(p.spend) || 0, save: Number(p.save) || 0 };
  }

  /* Amounts stay hidden on the kitchen wall until someone taps — guests
     stand in that kitchen too. */
  function hidden() {
    return document.body.classList.contains("display-mode") && !UI.state.budgetShown;
  }
  function amt(n, cents) {
    return hidden() ? "$•••" : money(n, cents);
  }

  /* ----- the lock -----
     The public hub blob never carries the ledger. This screen asks for
     the PIN, then keeps the server's token in localStorage. */

  const TOKEN_KEY = "solanyk-budget-token";
  let hideTimer = 0;
  let pull = null;

  function readToken() {
    try {
      const raw = localStorage.getItem(TOKEN_KEY);
      if (!raw) return "";
      const o = JSON.parse(raw);
      if (!o || typeof o.token !== "string" || !o.expiresAt) return "";
      if (Date.parse(o.expiresAt) < Date.now()) {
        localStorage.removeItem(TOKEN_KEY);
        return "";
      }
      return o.token;
    } catch (e) {
      return "";
    }
  }

  function tokenHeaders() {
    const t = readToken();
    return t ? { "X-Budget-Token": t } : {};
  }

  function clearToken() {
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch (e) {
      /* private window */
    }
  }

  function armHide() {
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      hideTimer = 0;
      UI.state.budgetShown = false;
      Router.refresh();
    }, 90 * 1000);
  }

  function revealForWall() {
    UI.state.budgetShown = true;
    armHide();
    Router.refresh();
  }

  function lockBudget() {
    const token = readToken();
    clearToken();
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = 0;
    UI.state.budgetShown = false;
    UI.state.budgetAsk = false;
    UI.state.budgetPin = "";
    UI.state.budgetPinMsg = "";
    UI.state.budgetBusy = false;
    Store.setDoc("budget", {});
    if (token) {
      fetch("/api/budget/lock", { method: "POST", headers: { "X-Budget-Token": token } }).catch(function () {});
    }
  }

  function pinMessage(status, error) {
    if (status === 429 || error === "too many tries") return "Too many tries. Wait a few minutes and try again.";
    if (error === "no pin set") return "The budget PIN isn't set on the house yet.";
    if (!status) return "Couldn't reach the house. Try again in a moment.";
    return "That PIN didn't match.";
  }

  function pullBudget() {
    if (pull) return pull;
    const token = readToken();
    if (!token) return Promise.resolve(false);
    pull = fetch("/api/budget", { cache: "no-store", headers: { "X-Budget-Token": token } })
      .then(function (res) {
        return res.json().then(function (body) {
          return { res: res, body: body };
        }).catch(function () {
          return { res: res, body: {} };
        });
      })
      .then(function (out) {
        if (out.res.status === 401 || out.res.status === 403) {
          clearToken();
          Store.setDoc("budget", {});
          return false;
        }
        if (!out.res.ok || !out.body || out.body.ok === false) return false;
        Store.setDoc("budget", out.body);
        return true;
      })
      .catch(function () {
        return false;
      })
      .finally(function () {
        pull = null;
      });
    return pull;
  }

  function submitPin(pin) {
    UI.state.budgetBusy = true;
    fetch("/api/budget/unlock", {
      method: "POST",
      headers: { "X-Budget-PIN": pin },
    })
      .then(function (res) {
        return res.json().then(function (body) {
          return { res: res, body: body || {} };
        }).catch(function () {
          return { res: res, body: {} };
        });
      })
      .then(function (out) {
        UI.state.budgetBusy = false;
        UI.state.budgetPin = "";
        if (!out.res.ok || !out.body.ok || !out.body.token) {
          UI.state.budgetPinMsg = pinMessage(out.res.status, out.body.error);
          Router.refresh();
          return;
        }
        try {
          localStorage.setItem(TOKEN_KEY, JSON.stringify({ token: out.body.token, expiresAt: out.body.expiresAt }));
        } catch (e) {
          /* the numbers still show for this visit */
        }
        UI.state.budgetPinMsg = "";
        UI.state.budgetChecking = false;
        if (document.body.classList.contains("display-mode")) {
          UI.state.budgetShown = true;
          armHide();
        }
        if (out.body.budget && typeof out.body.budget === "object") Store.setDoc("budget", out.body.budget);
        else Router.refresh();
      })
      .catch(function () {
        UI.state.budgetBusy = false;
        UI.state.budgetPin = "";
        UI.state.budgetPinMsg = pinMessage(0, "");
        Router.refresh();
      });
  }

  function pressPin(ch) {
    if (UI.state.budgetBusy) return;
    const cur = String(UI.state.budgetPin || "");
    let next = cur;
    if (ch === "del") next = cur.slice(0, -1);
    else if (cur.length < 4) next = cur + ch;
    UI.state.budgetPin = next;
    if (ch !== "del") UI.state.budgetPinMsg = "";
    if (next.length === 4) {
      UI.state.budgetBusy = true;
      Router.refresh();
      submitPin(next);
      return;
    }
    Router.refresh();
  }

  function lockButton() {
    if (!readToken()) return null;
    return h("button", {
      class: "btn btn-sm bd-lock-btn",
      type: "button",
      on: { click: lockBudget },
    }, "Lock");
  }

  function pageHead(title, sub) {
    return h(
      "div",
      { class: "page-head" },
      h(
        "div",
        { class: "bd-head-row" },
        h("div", { class: "eyebrow", text: "Family budget" }),
        lockButton()
      ),
      h("div", { class: "title", text: title }),
      sub ? h("div", { class: "sub", text: sub }) : null
    );
  }

  function renderLock(root) {
    const entered = String(UI.state.budgetPin || "");
    const msg = UI.state.budgetPinMsg || "";
    const dots = [];
    for (let i = 0; i < 4; i++) {
      dots.push(h("span", { class: "bd-dot" + (i < entered.length ? " on" : ""), "aria-hidden": "true" }));
    }
    const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"];
    root.appendChild(pageHead("Budget", "A 4-digit PIN keeps these numbers off other phones."));
    root.appendChild(
      h(
        "div",
        { class: "card card-pad bd-gate" },
        h("div", { class: "bd-dots", "aria-label": entered.length ? entered.length + " of 4 digits" : "No digits yet" }, dots),
        h("p", { class: "bd-pin-msg" + (msg ? " is-err" : ""), role: "status", text: msg || (UI.state.budgetBusy ? "Checking…" : " ") }),
        h(
          "div",
          { class: "bd-pad", role: "group", "aria-label": "Budget PIN" },
          keys.map(function (k) {
            if (!k) return h("span", { class: "bd-pad-gap", "aria-hidden": "true" });
            const del = k === "del";
            return h(
              "button",
              {
                class: "btn bd-key",
                type: "button",
                disabled: UI.state.budgetBusy ? true : null,
                "aria-label": del ? "Delete" : k,
                on: {
                  click: function () {
                    pressPin(k);
                  },
                },
              },
              del ? "Del" : k
            );
          })
        )
      )
    );
  }

  globalThis.BudgetGate = {
    onHub: function () {
      if (!readToken()) return;
      pullBudget();
    },
  };

  if (readToken()) {
    UI.state.budgetChecking = true;
    pullBudget().finally(function () {
      UI.state.budgetChecking = false;
      Router.refresh();
    });
  }

  /* ----- the trend chart: one series (money out), one reference line ----- */

  function svg(tag, attrs) {
    const el = document.createElementNS(SVGNS, tag);
    Object.keys(attrs || {}).forEach(function (k) {
      el.setAttribute(k, String(attrs[k]));
    });
    return el;
  }

  function trendChart(doc, selected) {
    const months = doc.months || [];
    const p = plan(doc);
    /* Drawn at roughly the size it shows, so text stays readable on a phone. */
    const narrow = window.innerWidth < 600;
    const W = narrow ? 360 : 640, H = narrow ? 210 : 220, ML = narrow ? 36 : 44, MR = 8, MT = 16, MB = 28;
    const PW = W - ML - MR, PH = H - MT - MB;
    const maxV = Math.max(p.spend, ...months.map(function (x) { return Number(x.out) || 0; }), 1);
    const step = maxV > 12000 ? 4000 : maxV > 6000 ? 2000 : 1000;
    const top = Math.ceil(maxV / step) * step;
    const y = function (v) { return MT + PH - (v / top) * PH; };

    const root = svg("svg", { viewBox: "0 0 " + W + " " + H, class: "bd-chart", role: "img", "aria-label": "Money out each month" });

    for (let t = 0; t <= top; t += step) {
      root.appendChild(svg("line", { x1: ML, x2: W - MR, y1: y(t), y2: y(t), class: t === 0 ? "bd-axis" : "bd-grid" }));
      const lab = svg("text", { x: ML - 8, y: y(t) + 4, class: "bd-tick", "text-anchor": "end" });
      lab.textContent = hidden() ? "" : t === 0 ? "0" : "$" + t / 1000 + "k";
      root.appendChild(lab);
    }

    const n = months.length || 1;
    const slot = PW / n;
    const bw = Math.min(30, slot * 0.64);
    const tip = h("div", { class: "bd-tip", role: "status" });

    months.forEach(function (row, i) {
      const v = Number(row.out) || 0;
      const cx = ML + slot * i + slot / 2;
      const y1 = y(v);
      const hgt = Math.max(1, MT + PH - y1);
      /* Rounded data-end, square baseline. */
      const r = Math.min(4, bw / 2, hgt);
      const x0 = cx - bw / 2, x1 = cx + bw / 2, yb = MT + PH;
      const d = "M" + x0 + "," + yb + "V" + (y1 + r) + "Q" + x0 + "," + y1 + " " + (x0 + r) + "," + y1 +
        "H" + (x1 - r) + "Q" + x1 + "," + y1 + " " + x1 + "," + (y1 + r) + "V" + yb + "Z";
      const cls = "bd-bar" + (row.m === selected ? " is-sel" : "") + (row.partial ? " is-partial" : "");
      root.appendChild(svg("path", { d: d, class: cls }));
      const lab = svg("text", { x: cx, y: H - MB + 18, class: "bd-tick" + (row.m === selected ? " is-sel" : ""), "text-anchor": "middle" });
      lab.textContent = monthName(row.m, true).slice(0, 3);
      root.appendChild(lab);

      /* The hit target is the whole column, wider than the bar. */
      const hit = svg("rect", { x: cx - slot / 2, y: MT, width: slot, height: PH + MB, class: "bd-hit" });
      hit.addEventListener("click", function () {
        UI.state.budgetMonth = row.m;
        Router.refresh();
      });
      hit.addEventListener("pointerenter", function () {
        tip.textContent = "";
        tip.appendChild(h("b", { text: monthName(row.m) + (row.partial ? " (so far)" : "") }));
        tip.appendChild(h("span", { text: "Out " + amt(row.out) }));
        if (row.in) tip.appendChild(h("span", { text: "In " + amt(row.in) }));
        if (row.in) tip.appendChild(h("span", { text: "Saved " + amt(row.in - row.out) }));
        tip.style.left = Math.min(78, Math.max(4, ((cx / W) * 100) - 10)) + "%";
        tip.classList.add("on");
      });
      hit.addEventListener("pointerleave", function () {
        tip.classList.remove("on");
      });
      root.appendChild(hit);
    });

    if (p.spend) {
      root.appendChild(svg("line", { x1: ML, x2: W - MR, y1: y(p.spend), y2: y(p.spend), class: "bd-plan" }));
      const pl = svg("text", { x: W - MR, y: y(p.spend) - 6, class: "bd-plan-label", "text-anchor": "end" });
      pl.textContent = "plan " + amt(p.spend);
      root.appendChild(pl);
    }

    return h("div", { class: "bd-chart-wrap" }, root, tip);
  }

  /* ----- pieces ----- */

  function stat(label, value, sub, tone) {
    return h(
      "div",
      { class: "bd-stat" },
      h("div", { class: "bd-stat-k", text: label }),
      h("div", { class: "bd-stat-v nums", text: value }),
      sub ? h("div", { class: "bd-stat-sub" + (tone ? " tone-" + tone : ""), text: sub }) : null
    );
  }

  function headline(doc, row) {
    const p = plan(doc);
    const out = Number(row.out) || 0;
    const inn = Number(row.in) || 0;
    const tiles = [];

    let spentSub = null, spentTone = "";
    if (p.spend && !row.partial) {
      const diff = out - p.spend;
      spentSub = diff > 0 ? amt(diff) + " over the " + amt(p.spend) + " plan" : amt(-diff) + " under the " + amt(p.spend) + " plan";
      spentTone = diff > 0 ? "over" : "under";
    } else if (row.partial) {
      spentSub = "so far this month";
    }
    tiles.push(stat("Money out", amt(out), spentSub, spentTone));

    if (inn) {
      tiles.push(stat("Money in", amt(inn), null));
      const saved = inn - out;
      let sub = null, tone = "";
      if (p.save && !row.partial) {
        sub = saved >= p.save ? "met the " + amt(p.save) + " goal" : amt(p.save - saved) + " short of the " + amt(p.save) + " goal";
        tone = saved >= p.save ? "under" : "over";
      }
      tiles.push(stat("Saved", (hidden() ? "" : saved < 0 ? "−" : "+") + amt(Math.abs(saved)), sub, tone));
    }

    const meter = p.spend
      ? h(
          "div",
          { class: "bd-meter", role: "img", "aria-label": "Spent " + Math.round((out / p.spend) * 100) + "% of plan" },
          h("div", {
            class: "bd-meter-fill" + (out > p.spend ? " is-over" : ""),
            style: { width: Math.min(100, (out / p.spend) * 100) + "%" },
          }),
          h("div", { class: "bd-meter-label nums", text: hidden() ? "" : Math.round((out / p.spend) * 100) + "% of plan" })
        )
      : null;

    return h("div", { class: "card card-pad bd-head" }, h("div", { class: "bd-stats" }, tiles), meter);
  }

  function categoriesCard(doc, month) {
    const spent = (doc.byMonth && doc.byMonth[month]) || {};
    const usual = {};
    (doc.categories || []).forEach(function (c) {
      usual[c.name] = Number(c.avg) || 0;
    });
    const rows = Object.keys(spent)
      .map(function (name) {
        return { name: name, v: Number(spent[name]) || 0, avg: usual[name] || 0 };
      })
      .filter(function (r) {
        return Math.abs(r.v) >= 0.5;
      })
      .sort(function (a, b) {
        return b.v - a.v;
      });
    if (!rows.length) return h("div", { class: "card" }, UI.empty("wallet", "No categories for this month.", null));

    const showAll = !!UI.state.budgetAllCats;
    const shown = showAll ? rows : rows.slice(0, 10);
    const max = Math.max.apply(null, rows.map(function (r) { return Math.max(r.v, r.avg); }).concat([1]));

    const list = h(
      "div",
      { class: "rows" },
      shown.map(function (r) {
        const diff = r.v - r.avg;
        const big = r.avg > 0 && Math.abs(diff) >= Math.max(40, r.avg * 0.25);
        const sub = r.avg
          ? "usual " + amt(r.avg) + (big ? (diff > 0 ? " · " + amt(diff) + " more" : " · " + amt(-diff) + " less") : "")
          : "not a usual expense";
        return h(
          "div",
          { class: "row row-static bd-cat" },
          h(
            "div",
            { class: "row-main" },
            h("div", { class: "bd-cat-top" }, h("span", { class: "row-title", text: r.name }), h("span", { class: "bd-cat-v nums", text: amt(r.v) })),
            h(
              "div",
              { class: "bd-track" },
              h("div", { class: "bd-fill" + (big && diff > 0 ? " is-high" : ""), style: { width: Math.max(1, (Math.max(0, r.v) / max) * 100) + "%" } }),
              r.avg ? h("div", { class: "bd-usual", style: { left: (r.avg / max) * 100 + "%" }, title: "usual" }) : null
            ),
            h("span", { class: "row-sub" + (big && diff > 0 ? " tone-over" : ""), text: sub })
          )
        );
      })
    );

    const more =
      rows.length > 10
        ? h(
            "button",
            {
              class: "btn btn-sm bd-more",
              type: "button",
              on: {
                click: function () {
                  UI.state.budgetAllCats = !showAll;
                  Router.refresh();
                },
              },
            },
            showAll ? "Show fewer" : "Show all " + rows.length
          )
        : null;

    return h("div", { class: "card" }, list, more ? h("div", { class: "card-pad" }, more) : null);
  }

  function monthTable(doc) {
    const rows = (doc.months || []).slice().reverse();
    return h(
      "div",
      { class: "card bd-table-wrap" },
      h(
        "table",
        { class: "bd-table" },
        h("thead", {}, h("tr", {}, h("th", { text: "Month" }), h("th", { class: "num bd-col-in", text: "In" }), h("th", { class: "num", text: "Out" }), h("th", { class: "num", text: "Saved" }))),
        h(
          "tbody",
          {},
          rows.map(function (r) {
            const saved = (Number(r.in) || 0) - (Number(r.out) || 0);
            return h(
              "tr",
              {
                class: r.m === UI.state.budgetMonth ? "is-sel" : "",
                on: {
                  click: function () {
                    UI.state.budgetMonth = r.m;
                    Router.refresh();
                    window.scrollTo(0, 0);
                  },
                },
              },
              h("td", { text: monthName(r.m, true) + (r.partial ? " *" : "") }),
              h("td", { class: "num nums bd-col-in", text: r.in ? amt(r.in) : "—" }),
              h("td", { class: "num nums", text: amt(r.out) }),
              h("td", { class: "num nums" + (r.in ? (saved < 0 ? " tone-over" : " tone-under") : ""), text: r.in ? (hidden() ? "" : saved < 0 ? "−" : "+") + amt(Math.abs(saved)) : "—" })
            );
          })
        )
      )
    );
  }

  function flagsCard(doc) {
    const flags = doc.flags || [];
    if (!flags.length) return null;
    const LBL = { ask: ["Ask", "amber"], look: ["Look", "delft"], ok: ["Settled", "leaf"], new: ["New", "tulip"] };
    return UI.section(
      "Worth a look",
      "from the ledger",
      h(
        "div",
        { class: "card" },
        h(
          "div",
          { class: "rows" },
          flags.map(function (f) {
            const l = LBL[f.kind] || ["Note", ""];
            return h(
              "div",
              { class: "row row-static bd-flag" },
              h(
                "div",
                { class: "row-main" },
                h("div", { class: "bd-flag-top" }, UI.chip(l[0], l[1]), h("span", { class: "row-title", text: f.title })),
                h("span", { class: "row-sub", text: f.text })
              )
            );
          })
        )
      )
    );
  }

  function savePlan(override) {
    return fetch("/api/budget/plan", {
      method: "POST",
      headers: Object.assign({ "Content-Type": "application/json" }, tokenHeaders()),
      body: JSON.stringify({ planOverride: override }),
    })
      .then(function (res) {
        if (res.status === 401 || res.status === 403) {
          lockBudget();
          return false;
        }
        return res.ok;
      })
      .catch(function () {
        return false;
      });
  }

  function editPlan(doc) {
    const p = plan(doc);
    const spend = h("input", { class: "input", type: "number", inputmode: "numeric", value: p.spend || "", min: "0", step: "50" });
    const save = h("input", { class: "input", type: "number", inputmode: "numeric", value: p.save || "", min: "0", step: "50" });
    const s = UI.sheet({
      title: "The monthly plan",
      body: h(
        "div",
        { class: "stack" },
        h("p", { class: "muted", text: "The ledger suggests these. Change them here and the app keeps your numbers, even after the next refresh." }),
        h("div", { class: "field" }, h("label", { text: "Spend each month" }), spend),
        h("div", { class: "field" }, h("label", { text: "Save each month" }), save)
      ),
      actions: [
        doc.planOverride
          ? h(
              "button",
              {
                class: "btn",
                type: "button",
                on: {
                  click: function () {
                    savePlan(null).then(function (ok) {
                      if (!ok) {
                        UI.toast("Couldn't save the plan.");
                        return;
                      }
                      const next = Object.assign({}, Store.get("budget"));
                      delete next.planOverride;
                      Store.setDoc("budget", next);
                      s.close();
                    });
                  },
                },
              },
              "Use the ledger's"
            )
          : null,
        h(
          "button",
          {
            class: "btn btn-primary",
            type: "button",
            on: {
              click: function () {
                const override = { spend: Math.max(0, Number(spend.value) || 0), save: Math.max(0, Number(save.value) || 0) };
                savePlan(override).then(function (ok) {
                  if (!ok) {
                    UI.toast("Couldn't save the plan.");
                    return;
                  }
                  Store.mergeDoc("budget", { planOverride: override });
                  s.close();
                });
              },
            },
          },
          "Save plan"
        ),
      ],
    });
  }

  /* ----- the screen ----- */

  function render(root) {
    if (!readToken()) {
      /* On the wall, the tap is what asks. A phone shows the pad straight away. */
      if (document.body.classList.contains("display-mode") && !UI.state.budgetAsk) {
        root.appendChild(pageHead("Budget", "Household Ledger"));
        root.appendChild(
          h("button", {
            class: "btn btn-block bd-reveal",
            type: "button",
            on: {
              click: function () {
                UI.state.budgetAsk = true;
                Router.refresh();
              },
            },
          }, "Tap to show the numbers")
        );
        return;
      }
      renderLock(root);
      return;
    }

    const doc = Store.get("budget") || {};
    const months = doc.months || [];

    if (UI.state.budgetChecking && !months.length) {
      root.appendChild(pageHead("Budget", "Opening the budget…"));
      return;
    }

    if (!months.length) {
      root.appendChild(pageHead("Budget", null));
      root.appendChild(
        h(
          "div",
          { class: "card" },
          UI.empty(
            "wallet",
            "The monthly budget has not reached the app yet. It arrives from the Household Ledger each time the ledger is refreshed.",
            null
          )
        )
      );
      return;
    }

    /* Default to the last complete month; the current one is partial. */
    const complete = months.filter(function (m) { return !m.partial; });
    let month = UI.state.budgetMonth;
    if (!months.some(function (m) { return m.m === month; })) {
      month = (complete[complete.length - 1] || months[months.length - 1]).m;
      UI.state.budgetMonth = month;
    }
    const row = months.filter(function (m) { return m.m === month; })[0];

    const updated = doc.updatedAt ? "Updated " + doc.updatedAt : "";
    root.appendChild(
      pageHead(monthName(month) + (row.partial ? " so far" : ""), ["Household Ledger", updated].filter(Boolean).join(" · "))
    );

    if (hidden()) {
      root.appendChild(
        h(
          "button",
          {
            class: "btn btn-block bd-reveal",
            type: "button",
            on: {
              click: revealForWall,
            },
          },
          "Tap to show the numbers"
        )
      );
    }

    /* Month chips, newest last, scrolled to the end. */
    const chips = h(
      "div",
      { class: "scroller bd-months" },
      months.map(function (m) {
        return h(
          "button",
          {
            class: "fchip",
            type: "button",
            "aria-pressed": m.m === month ? "true" : "false",
            on: {
              click: function () {
                UI.state.budgetMonth = m.m;
                Router.refresh();
              },
            },
          },
          monthName(m.m, true) + (m.partial ? " *" : "")
        );
      })
    );
    root.appendChild(chips);
    requestAnimationFrame(function () {
      const sel = chips.querySelector('[aria-pressed="true"]');
      if (sel && sel.scrollIntoView) sel.scrollIntoView({ block: "nearest", inline: "center" });
    });

    root.appendChild(headline(doc, row));

    const p = plan(doc);
    /* The trend gets the full width: it is the one chart, and a side
       column is too narrow for twelve months of labels on the wall. */
    root.appendChild(
      UI.section(
        "Month by month",
        hidden()
          ? null
          : h(
              "button",
              { class: "btn btn-sm", type: "button", on: { click: function () { editPlan(doc); } } },
              p.spend ? "Plan " + amt(p.spend) : "Set a plan"
            ),
        h("div", { class: "card card-pad" }, trendChart(doc, month))
      )
    );
    const left = h(
      "div",
      {},
      UI.section(
        "Where it went",
        h("span", { class: "aside", text: "bar = this month · tick = usual" }),
        categoriesCard(doc, month)
      )
    );
    const right = h("div", {}, UI.section("In, out and saved", null, monthTable(doc)), flagsCard(doc));
    root.appendChild(h("div", { class: "two-col" }, left, right));

    root.appendChild(
      h("p", {
        class: "muted tiny",
        text:
          "Category totals from the Household Ledger (Robinhood accounts). Card payments and transfers between your own accounts are left out. " +
          (row.partial ? "* This month is still in progress." : ""),
      })
    );
  }

  Router.on("budget", render);
})();
