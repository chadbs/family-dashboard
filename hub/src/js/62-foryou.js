/* ============================================================
   For You — reminders that buzz your own phone, notes to each
   other, and the week ahead.

   Each phone says once who it belongs to (Chad or Kenzie); that
   lives on the device only. Reminders and notes live in the
   shared store (collections "reminders" and "notes"), so the wall
   shows them too. The hosted server (cloud/family.ts) does the
   buzzing: it schedules every reminder in Michigan time and sends
   a Web Push to the right phones. A note buzzes the moment it is
   sent.

   Globals: Me, Push, Agenda, Family, and Router.on("foryou").
   ============================================================ */

/* ---------- who is holding this phone ---------- */

const Me = (function () {
  const KEY = "house-me";
  const PEOPLE = ["Chad", "Kenzie"];
  return {
    PEOPLE: PEOPLE,
    get: function () {
      try {
        const v = localStorage.getItem(KEY);
        return PEOPLE.indexOf(v) >= 0 ? v : null;
      } catch (e) {
        return null;
      }
    },
    set: function (name) {
      try {
        if (name) localStorage.setItem(KEY, name);
        else localStorage.removeItem(KEY);
      } catch (e) {
        /* private mode: it just asks again next time */
      }
    },
  };
})();

function whoLabel(who) {
  return who === "all" || !who ? "Everyone" : who;
}

/* ---------- Web Push, from the phone's side ---------- */

const Push = (function () {
  const KEY_SEEN = "house-push-key";
  let reg = null;
  let sub = null;
  let busy = false;
  let started = false;

  function supported() {
    return (
      typeof navigator !== "undefined" &&
      "serviceWorker" in navigator &&
      typeof window !== "undefined" &&
      "PushManager" in window &&
      "Notification" in window
    );
  }

  function isIOS() {
    const ua = navigator.userAgent || "";
    return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  }

  function standalone() {
    try {
      return window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    } catch (e) {
      return false;
    }
  }

  /* What the For You card should say. */
  function status() {
    if (Store.mode !== "server") return "offline";
    if (!supported()) return isIOS() && !standalone() ? "install" : "unsupported";
    if (Notification.permission === "denied") return "denied";
    if (sub && Notification.permission === "granted") return "on";
    return "off";
  }

  function keyBytes(b64) {
    const pad = "=".repeat((4 - (b64.length % 4)) % 4);
    const bin = atob((b64 + pad).replace(/-/g, "+").replace(/_/g, "/"));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function serverKey() {
    const res = await fetch("/api/push/key", { cache: "no-store" });
    const out = await res.json();
    return out.publicKey;
  }

  async function tell(subscription) {
    const me = Me.get();
    if (!me || !subscription) return;
    await fetch("/api/push/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ person: me, subscription: subscription.toJSON() }),
    });
  }

  async function subscribe(key) {
    sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(key) });
    try {
      localStorage.setItem(KEY_SEEN, key);
    } catch (e) {
      /* fine */
    }
    await tell(sub);
  }

  /* Register the worker, find any existing subscription, and keep the
     server's record of it current (it may have been made under the other
     name, or the server's key may have changed since). */
  async function start() {
    if (started || Store.mode !== "server" || !supported()) return;
    started = true;
    try {
      reg = await navigator.serviceWorker.register("/sw.js");
      sub = await reg.pushManager.getSubscription();
      navigator.serviceWorker.addEventListener("message", function (e) {
        const url = e.data && e.data.url;
        if (e.data && e.data.type === "open" && url && url.indexOf("#") >= 0) {
          Family.open(url.split("#")[1]);
        }
      });
      if (sub && Notification.permission === "granted") {
        const key = await serverKey();
        let seen = null;
        try {
          seen = localStorage.getItem(KEY_SEEN);
        } catch (e) {
          seen = null;
        }
        if (seen && seen !== key) {
          await sub.unsubscribe();
          await subscribe(key);
        } else {
          await tell(sub);
        }
      }
    } catch (e) {
      console.warn("push setup skipped", e && e.message);
    }
    Router.refresh();
  }

  /* Must run straight from a tap: iOS only shows the permission prompt
     inside a user gesture, so the prompt comes before any network call. */
  function enable() {
    if (busy) return;
    if (!Me.get()) {
      UI.toast("Pick who you are first.");
      return;
    }
    busy = true;
    Router.refresh();
    Notification.requestPermission()
      .then(async function (perm) {
        if (perm !== "granted") throw new Error(perm === "denied" ? "blocked" : "not now");
        if (!reg) reg = await navigator.serviceWorker.register("/sw.js");
        await navigator.serviceWorker.ready;
        await subscribe(await serverKey());
        UI.toast("Notifications are on for " + Me.get() + ".");
      })
      .catch(function (err) {
        const m = err && err.message;
        UI.toast(m === "blocked" ? "Notifications are blocked for this site." : "Notifications are still off.");
      })
      .finally(function () {
        busy = false;
        Router.refresh();
      });
  }

  async function disable() {
    if (!sub) return;
    const endpoint = sub.endpoint;
    try {
      await sub.unsubscribe();
    } catch (e) {
      /* already gone */
    }
    sub = null;
    fetch("/api/push/unsubscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ endpoint: endpoint }),
    }).catch(function () {});
    UI.toast("Notifications are off on this phone.");
    Router.refresh();
  }

  async function test() {
    if (!sub) return;
    try {
      const res = await fetch("/api/push/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ person: Me.get(), endpoint: sub.endpoint }),
      });
      const out = await res.json();
      UI.toast(out.ok ? "Sent. It should buzz in a few seconds." : "That did not go through: " + (out.error || out.status));
    } catch (e) {
      UI.toast("Could not reach the house. Try again.");
    }
  }

  return {
    start: start,
    status: status,
    enable: enable,
    disable: disable,
    test: test,
    isIOS: isIOS,
    busy: function () {
      return busy;
    },
    /* A new name on this phone: move the subscription to it. */
    rename: function () {
      if (sub) tell(sub).catch(function () {});
    },
  };
})();

/* ---------- the week ahead ---------- */

const Agenda = (function () {
  let events = [];
  let loadedAt = 0;
  let loading = false;

  /* Google calendar events from the server, refreshed at most every half
     hour. Only the hosted copy can reach the calendar. */
  function load() {
    if (Store.mode !== "server" || loading) return;
    if (Date.now() - loadedAt < 30 * 60 * 1000) return;
    loading = true;
    fetch("/api/calendar", { cache: "no-store" })
      .then(function (r) {
        return r.json();
      })
      .then(function (out) {
        events = Array.isArray(out.events) ? out.events : [];
        loadedAt = Date.now();
        Router.refresh();
      })
      .catch(function () {})
      .finally(function () {
        loading = false;
      });
  }

  function parseStart(r) {
    const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(r.date || ""));
    if (!d) return null;
    const t = /^(\d{1,2}):(\d{2})$/.exec(String(r.time || "8:00")) || ["", "8", "00"];
    return { y: +d[1], m: +d[2], d: +d[3], hh: +t[1], mi: +t[2] };
  }

  function daysIn(y, m) {
    return new Date(y, m, 0).getDate();
  }

  /* Every time a reminder fires between two instants. Mirrors
     nextOccurrence() in cloud/family.ts; the phone is in Michigan too. */
  function occurrences(r, fromMs, toMs, max) {
    const s = parseStart(r);
    if (!s) return [];
    const repeat = r.repeat || "none";
    const out = [];
    if (repeat === "none") {
      const t = new Date(s.y, s.m - 1, s.d, s.hh, s.mi).getTime();
      return t >= fromMs && t <= toMs ? [t] : [];
    }
    const first = new Date(s.y, s.m - 1, s.d);
    const from = new Date(fromMs);
    let day = new Date(from.getFullYear(), from.getMonth(), from.getDate() - 1);
    if (day < first) day = first;
    const startDow = first.getDay();
    for (let i = 0; i < 400 && out.length < (max || 50); i++) {
      const y = day.getFullYear(), m = day.getMonth() + 1, d = day.getDate(), dow = day.getDay();
      let hit = false;
      if (repeat === "daily") hit = true;
      else if (repeat === "weekdays") hit = dow >= 1 && dow <= 5;
      else if (repeat === "weekly") hit = dow === startDow;
      else if (repeat === "monthly") hit = d === Math.min(s.d, daysIn(y, m));
      else if (repeat === "yearly") hit = m === s.m && d === Math.min(s.d, daysIn(y, m));
      if (hit) {
        const t = new Date(y, m - 1, d, s.hh, s.mi).getTime();
        if (t > toMs) break;
        if (t >= fromMs) out.push(t);
      }
      day = new Date(y, m - 1, d + 1);
    }
    return out;
  }

  function next(r, afterMs) {
    if (r.done) return null;
    const list = occurrences(r, afterMs + 1, afterMs + 400 * 86400000, 1);
    return list.length ? list[0] : null;
  }

  function forPerson(who, person) {
    if (!person) return true;
    return who === "all" || !who || who === person;
  }

  /* Everything happening between now and `days` days out, for one person
     or (person null) for the whole house. */
  function items(days, person) {
    const now = new Date();
    const from = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const to = from + days * 86400000 - 1;
    const out = [];

    Store.list("reminders").forEach(function (r) {
      if (r.done || !forPerson(r.who, person)) return;
      occurrences(r, from, to, 20).forEach(function (t) {
        out.push({ kind: "reminder", at: t, allDay: false, title: r.text, who: r.who, id: r.id });
      });
    });

    events.forEach(function (e) {
      const at = Number(e.at) || 0;
      if (at < from || at > to) return;
      out.push({ kind: "event", at: at, allDay: !e.time, title: e.title });
    });

    /* Trash goes out the night before pickup. */
    const config = Store.get("config") || {};
    if (typeof config.trashDay === "number") {
      for (let i = 0; i < days; i++) {
        const d = new Date(from + i * 86400000 + 3600000);
        const tomorrow = (d.getDay() + 1) % 7;
        if (tomorrow === config.trashDay) {
          const at = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 19, 0).getTime();
          out.push({ kind: "trash", at: at, allDay: true, title: "Trash goes out tonight" });
        }
      }
    }

    if (typeof ALMANAC_BIRTHDAYS !== "undefined") {
      ALMANAC_BIRTHDAYS.forEach(function (b) {
        for (let y = now.getFullYear(); y <= now.getFullYear() + 1; y++) {
          const at = new Date(y, b.born.m - 1, b.born.d).getTime();
          if (at >= from && at <= to) {
            out.push({ kind: "birthday", at: at, allDay: true, title: b.name + " turns " + (y - b.born.y) + "!" });
          }
        }
      });
    }

    return out.sort(function (a, b) {
      if (a.at !== b.at) return a.at - b.at;
      return (a.allDay ? 0 : 1) - (b.allDay ? 0 : 1);
    });
  }

  return { load: load, occurrences: occurrences, next: next, items: items, forPerson: forPerson };
})();

/* ---------- For You: the screen, plus a card for Today ---------- */

const Family = (function () {
  const h = UI.h;
  const REPEATS = [
    ["none", "Just once"],
    ["daily", "Every day"],
    ["weekdays", "Weekdays"],
    ["weekly", "Every week"],
    ["monthly", "Every month"],
    ["yearly", "Every year"],
  ];

  function onDisplay() {
    return document.body.classList.contains("display-mode");
  }

  /* On a phone it is the phone's owner; on the wall, whoever is picked in
     the filter (null = everyone). */
  function viewer() {
    if (onDisplay()) return UI.state.foryouWho || null;
    return Me.get();
  }

  function repeatLabel(r) {
    const s = String(r.date || "");
    const d = s ? Fmt.fromDayKey(s) : new Date();
    switch (r.repeat) {
      case "daily":
        return "Every day";
      case "weekdays":
        return "Weekdays";
      case "weekly":
        return "Every " + Fmt.dayName(Fmt.dayIdx(d));
      case "monthly":
        return "Monthly on the " + ordinal(d.getDate());
      case "yearly":
        return "Every " + d.toLocaleDateString(undefined, { month: "long", day: "numeric" });
      default:
        return "";
    }
  }

  function ordinal(n) {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  }

  function whenLabel(ms) {
    const d = new Date(ms);
    const key = Fmt.dayKey(d);
    const rel = Fmt.relDay(key);
    const day = rel === "today" || rel === "tomorrow" ? rel[0].toUpperCase() + rel.slice(1) : Fmt.dayAbbr(Fmt.dayIdx(d)) + " " + Fmt.shortDate(d);
    return day + ", " + Fmt.time(d);
  }

  function unseenNotes(person) {
    if (!person) return [];
    return Store.list("notes").filter(function (n) {
      return n.from !== person && Agenda.forPerson(n.to, person) && !(n.seen && n.seen[person]);
    });
  }

  /* ----- the reminder editor ----- */

  function editReminder(existing) {
    const r = existing || {};
    const me = Me.get();
    const now = new Date();
    const later = new Date(now.getTime() + 60 * 60 * 1000);

    const text = h("input", { class: "input", type: "text", value: r.text || "", placeholder: "Call the dentist" });
    const date = h("input", { class: "input", type: "date", value: r.date || Fmt.dayKey(now) });
    const time = h("input", {
      class: "input",
      type: "time",
      value: r.time || String(later.getHours()).padStart(2, "0") + ":00",
    });
    const repeat = h("select", { class: "select" });
    REPEATS.forEach(function (p) {
      const o = h("option", { value: p[0], text: p[1] });
      if ((r.repeat || "none") === p[0]) o.selected = true;
      repeat.appendChild(o);
    });

    let who = r.who || me || "all";
    const seg = h("div", { class: "segmented", role: "group", "aria-label": "Who it is for" });
    function paintSeg() {
      seg.textContent = "";
      Me.PEOPLE.concat(["all"]).forEach(function (p) {
        seg.appendChild(
          h(
            "button",
            {
              type: "button",
              "aria-pressed": who === p ? "true" : "false",
              on: {
                click: function () {
                  who = p;
                  paintSeg();
                },
              },
            },
            whoLabel(p)
          )
        );
      });
    }
    paintSeg();

    const field = function (label, control) {
      return h("div", { class: "field" }, h("label", { text: label }), control);
    };

    const actions = [];
    if (existing) {
      actions.push(
        h(
          "button",
          {
            class: "btn btn-danger",
            type: "button",
            on: {
              click: function () {
                Store.remove("reminders", existing.id);
                s.close();
                UI.toast("Reminder deleted.");
              },
            },
          },
          "Delete"
        )
      );
    }
    actions.push(
      h(
        "button",
        {
          class: "btn btn-primary",
          type: "button",
          on: {
            click: function () {
              const t = text.value.trim();
              if (!t) {
                text.focus();
                return;
              }
              if (!date.value) {
                date.focus();
                return;
              }
              const body = {
                text: t.slice(0, 200),
                who: who,
                date: date.value,
                time: time.value || "08:00",
                repeat: repeat.value,
                by: (existing && existing.by) || me || "the wall",
                createdAt: (existing && existing.createdAt) || Date.now(),
                done: false,
              };
              Store.put("reminders", existing ? existing.id : null, body);
              s.close();
              const nx = Agenda.next(body, Date.now());
              UI.toast(nx ? "Reminder set for " + whenLabel(nx) + "." : "Saved — that time has already passed.");
            },
          },
        },
        existing ? "Save" : "Add reminder"
      )
    );

    const s = UI.sheet({
      title: existing ? "Edit reminder" : "New reminder",
      body: h(
        "div",
        { class: "stack" },
        field("What", text),
        field("For", seg),
        h("div", { class: "fy-when" }, field("Day", date), field("Time", time)),
        field("Repeat", repeat)
      ),
      actions: actions,
    });
    if (!existing) setTimeout(function () { text.focus(); }, 60);
  }

  /* ----- pieces of the screen ----- */

  function pickMe() {
    return h(
      "div",
      { class: "card card-pad fy-pick" },
      h("div", { class: "fy-pick-title", text: "Who's using this phone?" }),
      h("p", { class: "muted", text: "Reminders and notes for you will show here and buzz this phone. It is only remembered on this device." }),
      h(
        "div",
        { class: "btn-row" },
        Me.PEOPLE.map(function (p) {
          return h(
            "button",
            {
              class: "btn btn-primary",
              type: "button",
              on: {
                click: function () {
                  Me.set(p);
                  Push.rename();
                  Router.refresh();
                },
              },
            },
            "I'm " + p
          );
        })
      )
    );
  }

  function pushCard() {
    const st = Push.status();
    if (st === "offline") return null;
    const iOS = Push.isIOS();
    let line, action = null, tone = "";

    if (st === "install") {
      line = "To get reminders on this iPhone: tap the Share button, choose “Add to Home Screen”, then open The House from your home screen and come back here.";
      tone = "amber";
    } else if (st === "unsupported") {
      line = "This browser can't show notifications. Open the app in Safari (iPhone) or Chrome (Android) instead.";
      tone = "amber";
    } else if (st === "denied") {
      line = iOS
        ? "Notifications are blocked. Turn them on in Settings → Notifications → The House."
        : "Notifications are blocked for this site. Allow them in the browser's site settings.";
      tone = "amber";
    } else if (st === "off") {
      line = "Turn on notifications and your reminders and notes will buzz this phone.";
      action = h(
        "button",
        { class: "btn btn-primary", type: "button", disabled: Push.busy(), on: { click: Push.enable } },
        UI.icon("bell"),
        Push.busy() ? "Turning on..." : "Turn on notifications"
      );
    } else {
      line = "Notifications are on for this phone.";
      tone = "leaf";
      action = h(
        "div",
        { class: "btn-row" },
        h("button", { class: "btn btn-sm", type: "button", on: { click: Push.test } }, "Send me a test"),
        h("button", { class: "btn btn-sm", type: "button", on: { click: Push.disable } }, "Turn off")
      );
    }

    return h(
      "div",
      { class: "card card-pad fy-push" + (tone ? " fy-push-" + tone : "") },
      h("div", { class: "fy-push-line" }, UI.icon(st === "on" ? "check" : "bell"), h("span", { text: line })),
      action
    );
  }

  function reminderRow(r, nowMs) {
    const next = Agenda.next(r, nowMs - 60000);
    const repeating = r.repeat && r.repeat !== "none";
    const past = !repeating && !next;
    const subBits = [];
    if (next) subBits.push(whenLabel(next));
    else if (past) {
      const s = Agenda.occurrences(r, 0, nowMs + 1, 1);
      subBits.push(s.length ? "Was " + whenLabel(s[0]) : "Past");
    }
    if (repeating) subBits.push(repeatLabel(r));
    subBits.push(whoLabel(r.who));

    const box = repeating
      ? h("span", { class: "fy-rep", "aria-hidden": "true" }, UI.icon("refresh"))
      : h(
          "button",
          {
            class: "fy-tick",
            type: "button",
            "aria-label": "Mark done",
            on: {
              click: function (e) {
                e.stopPropagation();
                Store.patch("reminders", r.id, { done: true, doneAt: Date.now() });
                UI.toast("Done.");
              },
            },
          },
          UI.icon("check")
        );

    return h(
      "div",
      { class: "row fy-row" + (past ? " fy-past" : "") },
      box,
      h(
        "button",
        {
          class: "row-main fy-open",
          type: "button",
          on: {
            click: function () {
              editReminder(r);
            },
          },
        },
        h("span", { class: "row-title", text: r.text || "Reminder" }),
        h("span", { class: "row-sub", text: subBits.join(" · ") })
      )
    );
  }

  function remindersSection(person) {
    const now = Date.now();
    const list = Store.list("reminders")
      .filter(function (r) {
        return !r.done && Agenda.forPerson(r.who, person);
      })
      .map(function (r) {
        return { r: r, next: Agenda.next(r, now - 60000) };
      })
      .sort(function (a, b) {
        /* Missed one-offs first (they need a tick), then soonest. */
        const an = a.next === null ? -1 : a.next;
        const bn = b.next === null ? -1 : b.next;
        return an - bn;
      });

    const add = h(
      "button",
      { class: "btn btn-sm btn-primary", type: "button", on: { click: function () { editReminder(null); } } },
      UI.icon("plus"),
      "Add"
    );

    const body = list.length
      ? h("div", { class: "card" }, h("div", { class: "rows" }, list.map(function (x) { return reminderRow(x.r, now); })))
      : h(
          "div",
          { class: "card" },
          UI.empty("bell", person ? "Nothing to remind you about yet." : "No reminders set.", null)
        );

    return UI.section(person ? "Your reminders" : "Reminders", add, body);
  }

  function noteRow(n, person) {
    const unseen = person && n.from !== person && !(n.seen && n.seen[person]);
    const toWho = n.to === "all" ? "everyone" : n.to;
    const meta = (n.from === person ? "You → " + toWho : (n.from || "Someone") + " → " + (n.to === person ? "you" : toWho)) +
      " · " + whenLabel(Number(n.at) || Date.now());
    return h(
      "div",
      { class: "row row-static fy-note" + (unseen ? " fy-unseen" : "") },
      h("span", { class: "fy-dot", "aria-hidden": "true" }),
      h(
        "div",
        { class: "row-main" },
        h("span", { class: "row-title", text: n.text }),
        h("span", { class: "row-sub", text: meta })
      ),
      h(
        "div",
        { class: "row-end" },
        unseen
          ? h(
              "button",
              {
                class: "btn btn-sm",
                type: "button",
                on: {
                  click: function () {
                    const seen = {};
                    seen[person] = Date.now();
                    Store.patch("notes", n.id, { seen: seen });
                  },
                },
              },
              "Got it"
            )
          : h(
              "button",
              {
                class: "ibtn",
                type: "button",
                "aria-label": "Clear note",
                on: {
                  click: function () {
                    Store.remove("notes", n.id);
                  },
                },
              },
              UI.icon("x")
            )
      )
    );
  }

  function notesSection(person) {
    const notes = Store.list("notes")
      .filter(function (n) {
        if (!person) return true;
        return n.from === person || Agenda.forPerson(n.to, person);
      })
      .sort(function (a, b) {
        return (Number(b.at) || 0) - (Number(a.at) || 0);
      })
      .slice(0, 12);

    /* On the wall, the note is from whoever is picked in the filter. */
    const from = onDisplay() ? UI.state.foryouWho || null : Me.get();

    let to = UI.state.noteTo || (from === "Chad" ? "Kenzie" : from === "Kenzie" ? "Chad" : "all");
    if (to === from) to = "all";
    const toSel = h("select", { class: "select fy-to", "aria-label": "Send to" });
    Me.PEOPLE.concat(["all"]).forEach(function (p) {
      if (p === from) return;
      const o = h("option", { value: p, text: p === "all" ? "Everyone" : p });
      if (p === to) o.selected = true;
      toSel.appendChild(o);
    });
    toSel.addEventListener("change", function () {
      UI.state.noteTo = toSel.value;
    });

    const input = h("input", {
      class: "input",
      type: "text",
      placeholder: "Picked up milk · Running late · Love you",
      "data-keep": "fy-note",
      maxlength: "240",
    });
    function send() {
      const t = input.value.trim();
      if (!t) return;
      Store.put("notes", null, {
        text: t,
        from: from || "The wall",
        to: toSel.value,
        at: Date.now(),
        seen: {},
      });
      input.value = "";
      UI.toast("Sent to " + (toSel.value === "all" ? "everyone" : toSel.value) + ".");
    }
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") send();
    });

    const compose = h(
      "div",
      { class: "fy-compose" },
      h("div", { class: "quickadd" }, input, h("button", { class: "btn btn-primary", type: "button", on: { click: send } }, "Send")),
      h("div", { class: "fy-to-row" }, h("span", { class: "muted tiny", text: "To" }), toSel)
    );

    const list = notes.length
      ? h("div", { class: "rows" }, notes.map(function (n) { return noteRow(n, person); }))
      : h("p", { class: "muted fy-none", text: "No notes yet. A note buzzes their phone right away." });

    return UI.section("Notes", null, h("div", { class: "card" }, h("div", { class: "card-pad" }, compose), list));
  }

  function agendaSection(person) {
    Agenda.load();
    const items = Agenda.items(7, null);
    const byDay = {};
    const order = [];
    items.forEach(function (it) {
      const key = Fmt.dayKey(new Date(it.at));
      if (!byDay[key]) {
        byDay[key] = [];
        order.push(key);
      }
      byDay[key].push(it);
    });

    const ICON = { reminder: "bell", event: "calendar", trash: "trash", birthday: "gift" };
    const blocks = order.map(function (key) {
      const d = Fmt.fromDayKey(key);
      const rel = Fmt.relDay(key);
      const label = rel === "today" ? "Today" : rel === "tomorrow" ? "Tomorrow" : Fmt.dayName(Fmt.dayIdx(d));
      return h(
        "div",
        { class: "fy-day" },
        h("div", { class: "fy-day-head" }, h("span", { text: label }), h("span", { class: "muted", text: Fmt.shortDate(d) })),
        byDay[key].map(function (it) {
          const mine = it.kind === "reminder" && person && Agenda.forPerson(it.who, person);
          return h(
            "div",
            { class: "fy-item fy-" + it.kind + (mine ? " fy-mine" : "") },
            h("span", { class: "fy-item-ic" }, UI.icon(ICON[it.kind] || "info")),
            h("span", { class: "fy-item-time nums", text: it.allDay ? "" : Fmt.time(new Date(it.at)) }),
            h("span", { class: "fy-item-title", text: it.title }),
            it.kind === "reminder" ? h("span", { class: "chip", text: whoLabel(it.who) }) : null
          );
        })
      );
    });

    return UI.section(
      "This week",
      null,
      h(
        "div",
        { class: "card card-pad fy-week" },
        blocks.length ? blocks : h("p", { class: "muted", text: "A quiet week. Add a reminder and it shows up here." })
      )
    );
  }

  /* ----- the screen ----- */

  function render(root) {
    const display = onDisplay();
    const me = Me.get();
    const person = viewer();
    const now = new Date();

    root.appendChild(
      h(
        "div",
        { class: "page-head" },
        h("div", { class: "eyebrow", text: display ? "The house" : Fmt.greeting(now) }),
        h("div", { class: "title", text: display ? "For everyone" : me ? "For you, " + me : "For you" }),
        h("div", { class: "sub", text: "Reminders, notes, and the week ahead" })
      )
    );

    if (display) {
      const seg = h("div", { class: "segmented fy-filter", role: "group", "aria-label": "Whose" });
      [null].concat(Me.PEOPLE).forEach(function (p) {
        seg.appendChild(
          h(
            "button",
            {
              type: "button",
              "aria-pressed": (UI.state.foryouWho || null) === p ? "true" : "false",
              on: {
                click: function () {
                  UI.state.foryouWho = p;
                  Router.refresh();
                },
              },
            },
            p || "Everyone"
          )
        );
      });
      root.appendChild(seg);
    } else if (!me) {
      root.appendChild(pickMe());
      root.appendChild(agendaSection(null));
      return;
    } else {
      const card = pushCard();
      if (card) root.appendChild(card);
    }

    const left = h("div", {}, remindersSection(person), agendaSection(person));
    const right = h("div", {}, notesSection(person));
    root.appendChild(h("div", { class: "two-col" }, left, right));

    setTimeout(badge, 0);

    if (!display) {
      root.appendChild(
        h(
          "p",
          { class: "muted tiny fy-switch" },
          "This phone is " + me + "'s. ",
          h(
            "button",
            {
              class: "linkish",
              type: "button",
              on: {
                click: function () {
                  Me.set(Me.PEOPLE.filter(function (p) { return p !== me; })[0]);
                  Push.rename();
                  Router.refresh();
                },
              },
            },
            "Switch to " + Me.PEOPLE.filter(function (p) { return p !== me; })[0]
          )
        )
      );
    }
  }

  /* ----- a small card on Today ----- */

  function todayCard() {
    const person = onDisplay() ? null : Me.get();
    const now = new Date();
    const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime();
    Agenda.load();
    const items = Agenda.items(2, person).filter(function (it) {
      return it.kind !== "trash" && it.kind !== "birthday" && it.at <= end && (it.allDay || it.at >= now.getTime() - 3600000);
    });
    const notes = unseenNotes(person);
    const trip = activeTrip();
    if (!items.length && !notes.length && !trip) return null;

    const rows = [];
    if (trip) {
      rows.push(
        h(
          "button",
          { class: "fy-item fy-trip-mini", type: "button", on: { click: function () { open("grocery"); } } },
          h("span", { class: "fy-item-ic" }, UI.icon("cart")),
          h("span", { class: "fy-item-time", text: "Now" }),
          h("span", { class: "fy-item-title", text: (trip.by === person ? "You're" : trip.by + " is") + " at " + trip.store + " — add to the list" })
        )
      );
    }
    notes.slice(0, 2).forEach(function (n) {
      rows.push(
        h(
          "div",
          { class: "fy-item fy-note-mini" },
          h("span", { class: "fy-item-ic" }, UI.icon("message")),
          h("span", { class: "fy-item-time", text: n.from || "" }),
          h("span", { class: "fy-item-title", text: n.text })
        )
      );
    });
    items.slice(0, 4).forEach(function (it) {
      rows.push(
        h(
          "div",
          { class: "fy-item fy-" + it.kind },
          h("span", { class: "fy-item-ic" }, UI.icon(it.kind === "event" ? "calendar" : "bell")),
          h("span", { class: "fy-item-time nums", text: it.allDay ? "" : Fmt.time(new Date(it.at)) }),
          h("span", { class: "fy-item-title", text: it.title }),
          it.kind === "reminder" && !person ? h("span", { class: "chip", text: whoLabel(it.who) }) : null
        )
      );
    });

    return UI.section(
      person ? "For you today" : "Today in the house",
      h("button", { class: "btn btn-sm", type: "button", on: { click: function () { Router.go("foryou"); } } }, "Open"),
      h("div", { class: "card card-pad fy-week" }, rows)
    );
  }

  /* ----- "I'm at the store" -----
     docs.trip = {by, store, at, until}. The server sends the pings
     (cloud/family.ts); this is the button and the banner. */

  function activeTrip() {
    const t = Store.get("trip") || {};
    return t.by && Number(t.until) > Date.now() ? t : null;
  }

  function post(path, body) {
    return fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body || {}),
    }).then(function (r) {
      return r.json();
    });
  }

  function startTrip(store) {
    const me = Me.get();
    post("/api/trip", { person: me, store: store })
      .then(function (out) {
        if (!out.ok) throw new Error(out.error || "failed");
        const other = Me.PEOPLE.filter(function (p) { return p !== me; })[0];
        UI.toast(out.sent ? other + " got a ping." : "Saved. " + other + " has no phone set up for notifications yet.");
        Store.sync();
      })
      .catch(function () {
        UI.toast("Could not reach the house. Try again.");
      });
  }

  function chooseStore() {
    if (!Me.get()) {
      UI.toast("Pick who you are on the For You tab first.");
      Router.go("foryou");
      return;
    }
    const s = UI.sheet({
      title: "Which store?",
      body: h(
        "div",
        { class: "stack" },
        h("p", { class: "muted", text: "The other phone gets a ping with the list. Anything added while you are there buzzes yours." }),
        h(
          "div",
          { class: "fy-stores" },
          ["Meijer", "ALDI", "Costco", "the store"].map(function (name) {
            return h(
              "button",
              {
                class: "btn" + (name === "Meijer" ? " btn-primary" : ""),
                type: "button",
                on: {
                  click: function () {
                    s.close();
                    startTrip(name);
                  },
                },
              },
              name === "the store" ? "Somewhere else" : name
            );
          })
        )
      ),
    });
  }

  function tripBar() {
    const trip = activeTrip();
    const me = onDisplay() ? null : Me.get();
    if (trip) {
      const mine = trip.by === me;
      const since = Fmt.time(new Date(Number(trip.at)));
      const other = Me.PEOPLE.filter(function (p) { return p !== trip.by; })[0];
      return h(
        "div",
        { class: "card card-pad fy-trip is-on" },
        h(
          "div",
          { class: "fy-trip-line" },
          UI.icon("cart"),
          h(
            "div",
            {},
            h("div", { class: "fy-trip-title", text: (mine ? "You're" : trip.by + " is") + " at " + trip.store }),
            h("div", {
              class: "muted tiny",
              text: "Since " + since + " · " + (mine ? "anything " + other + " adds buzzes your phone" : "anything you add buzzes " + trip.by + "'s phone"),
            })
          )
        ),
        mine || onDisplay()
          ? h(
              "button",
              {
                class: "btn btn-sm",
                type: "button",
                on: {
                  click: function () {
                    post("/api/trip/end").then(function () { Store.sync(); });
                    UI.toast("Done shopping.");
                  },
                },
              },
              "Done shopping"
            )
          : null
      );
    }
    /* The wall is never at the store; a phone in the hosted app can be. */
    if (onDisplay() || Store.mode !== "server") return null;
    return h(
      "button",
      { class: "btn btn-block fy-trip-start", type: "button", on: { click: chooseStore } },
      UI.icon("cart"),
      "I'm at the store"
    );
  }

  /* Open a screen by name: any tab, or "grocery" (the Meals grocery list),
     which is where a store ping points. Returns false for unknown names. */
  function open(name) {
    if (name === "grocery") {
      UI.state.mealsTab = "grocery";
      Router.go("meals");
      return true;
    }
    if (typeof TABS !== "undefined" && TABS.some(function (t) { return t.route === name; })) {
      Router.go(name);
      return true;
    }
    return false;
  }

  /* A dot on the For You tab when a note is waiting. Cheap; runs on every
     store change. */
  function badge() {
    const btn = document.querySelector('.tabbar button[data-route="foryou"]');
    if (!btn) return;
    const n = unseenNotes(onDisplay() ? null : Me.get()).length;
    btn.classList.toggle("has-badge", n > 0);
    /* On a phone where For You lives under More, the dot rides on More. */
    const more = document.querySelector(".tabbar button[data-more]");
    if (more) {
      const hidden = typeof Nav !== "undefined" && !Nav.inBar("foryou");
      more.classList.toggle("has-badge", n > 0 && hidden);
    }
  }

  return { render: render, todayCard: todayCard, badge: badge, editReminder: editReminder, tripBar: tripBar, open: open, activeTrip: activeTrip };
})();

Router.on("foryou", Family.render);
