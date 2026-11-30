/* ============================================================
   Ask Pantry — a floating button on every screen.

   The sheet posts {text} to /api/assistant. Pantry (an outside
   agent) answers later by merging docs.assistant, and this sheet
   picks that up from the store poll that is already running.
   The mic uses the browser's speech recognition and stays hidden
   where the browser doesn't have it.
   ============================================================ */

const Assistant = (function () {
  let mounted = false;
  let openSheet = null;

  function speechCtor() {
    try {
      return window.SpeechRecognition || window.webkitSpeechRecognition || null;
    } catch (e) {
      return null;
    }
  }

  function when(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  }

  function mount() {
    if (mounted || document.querySelector(".ask-pantry")) return;
    mounted = true;
    document.body.appendChild(
      UI.h(
        "button",
        { class: "ask-pantry", type: "button", on: { click: open } },
        "Ask Pantry"
      )
    );
  }

  function open() {
    if (openSheet) return;

    const box = UI.h("textarea", {
      class: "textarea",
      rows: "3",
      maxlength: "2000",
      placeholder: "The cheese wasn't our usual — next time get Tillamook sharp cheddar",
    });
    const statusHost = UI.h("div", { class: "ask-status", "aria-live": "polite" });
    const historyHost = UI.h("div", { class: "ask-history" });
    let localView = null;
    let rec = null;
    let off = function () {};

    const sendBtn = UI.h(
      "button",
      { class: "btn btn-primary", type: "button", on: { click: send } },
      "Send"
    );

    let micBtn = null;
    if (speechCtor()) {
      micBtn = UI.h(
        "button",
        {
          class: "btn ask-mic",
          type: "button",
          "aria-pressed": "false",
          "aria-label": "Speak your question",
          on: { click: toggleMic },
        },
        "Mic"
      );
    }

    function stopMic() {
      if (!rec) return;
      try { rec.onresult = null; rec.onerror = null; rec.onend = null; rec.stop(); } catch (e) { /* already stopped */ }
      rec = null;
      if (micBtn) {
        micBtn.setAttribute("aria-pressed", "false");
        micBtn.textContent = "Mic";
      }
    }

    function toggleMic() {
      const Ctor = speechCtor();
      if (!Ctor || !micBtn) return;
      if (rec) { stopMic(); return; }
      const startVal = box.value;
      rec = new Ctor();
      rec.lang = "en-US";
      rec.interimResults = true;
      rec.continuous = false;
      rec.onresult = function (ev) {
        let said = "";
        const results = ev.results || [];
        for (let i = 0; i < results.length; i++) {
          const piece = results[i][0] ? results[i][0].transcript : "";
          said += piece;
        }
        said = said.trim();
        const base = startVal.replace(/\s+$/, "");
        box.value = said ? (base ? base + " " + said : said) : startVal;
      };
      rec.onerror = function () {
        stopMic();
        UI.toast("The mic didn't catch that. Try again.");
      };
      rec.onend = function () { stopMic(); };
      try {
        rec.start();
        micBtn.setAttribute("aria-pressed", "true");
        micBtn.textContent = "Listening";
      } catch (e) {
        rec = null;
        UI.toast("The mic didn't start. Try again.");
      }
    }

    function current() {
      const stored = Store.get("assistant") || {};
      if (localView && localView.requestId && stored.requestId === localView.requestId) localView = null;
      if (localView && localView.requestId && stored.requestId !== localView.requestId) return localView;
      return stored;
    }

    function paint() {
      const live = current();
      const stored = Store.get("assistant") || {};
      statusHost.textContent = "";
      historyHost.textContent = "";

      if (live.status === "pending") {
        statusHost.appendChild(
          UI.h(
            "div",
            { class: "ask-now", "data-state": "pending" },
            UI.h("div", { class: "ask-line" }, UI.h("span", { class: "spinner" }), UI.h("span", { text: "Pantry is working on it..." })),
            live.text ? UI.h("div", { class: "ask-q", text: live.text }) : null
          )
        );
      } else if (live.status === "done" || live.status === "error") {
        statusHost.appendChild(
          UI.h(
            "div",
            { class: "ask-now", "data-state": live.status },
            live.text ? UI.h("div", { class: "ask-q", text: live.text }) : null,
            UI.h("div", { class: "ask-a", text: live.reply || (live.status === "error" ? "Pantry couldn't answer that." : "") })
          )
        );
      }

      const turns = [];
      const history = Array.isArray(stored.history) ? stored.history : [];
      history.forEach(function (h) {
        if (!h || typeof h !== "object") return;
        if (!h.text && !h.reply) return;
        turns.push(h);
      });
      /* The previous answer stays visible while a new question is in flight,
         even if Pantry hasn't copied it into history yet. */
      if (stored.status === "done" && stored.reply && stored.requestId !== live.requestId) {
        const already = turns.some(function (h) { return h.text === stored.text && h.reply === stored.reply; });
        if (!already) turns.push({ text: stored.text, reply: stored.reply, askedAt: stored.askedAt, repliedAt: stored.repliedAt });
      }
      const recent = turns.slice(-20).reverse().filter(function (h) {
        return !(live.status === "done" && h.text === live.text && h.reply === live.reply);
      });
      if (!recent.length) return;
      historyHost.appendChild(UI.h("div", { class: "tiny muted", text: "Recent" }));
      recent.forEach(function (h) {
        const stamp = when(h.repliedAt || h.askedAt);
        historyHost.appendChild(
          UI.h(
            "div",
            { class: "ask-turn" },
            h.text ? UI.h("div", { class: "ask-q", text: h.text }) : null,
            h.reply ? UI.h("div", { class: "ask-a", text: h.reply }) : null,
            stamp ? UI.h("div", { class: "tiny muted", text: stamp }) : null
          )
        );
      });
    }

    async function send() {
      const text = box.value.trim();
      if (!text) {
        UI.toast("Say something to Pantry first.");
        return;
      }
      stopMic();
      sendBtn.disabled = true;
      try {
        const res = await fetch("/api/assistant", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: text }),
        });
        let data = {};
        try { data = await res.json(); } catch (e) { data = {}; }
        if (!res.ok || !data || data.ok !== true) {
          const message = (data && data.error) || "Pantry couldn't take that.";
          if (data && data.requestId) {
            localView = { status: data.status || "error", requestId: data.requestId, text: text, reply: message };
            paint();
          } else {
            UI.toast(message);
          }
        } else {
          box.value = "";
          localView = { status: "pending", requestId: data.requestId, text: text, reply: "" };
          paint();
        }
        if (Store.sync) Store.sync();
      } catch (e) {
        UI.toast("Couldn't reach Pantry. Try again.");
      }
      sendBtn.disabled = false;
    }

    paint();
    off = Store.on(paint);

    openSheet = UI.sheet({
      title: "Ask Pantry",
      body: UI.h(
        "div",
        { class: "stack" },
        UI.h("p", { class: "tiny muted", text: "Change a usual, name the exact product, or ask anything else about the kitchen." }),
        box,
        UI.h("div", { class: "btn-row" }, micBtn, sendBtn),
        statusHost,
        historyHost
      ),
      onClose: function () {
        openSheet = null;
        stopMic();
        off();
      },
    });
  }

  return { mount: mount, open: open };
})();
