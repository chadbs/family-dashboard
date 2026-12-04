/* One input layer for every device: the Shield remote and controller (as
   keys, or forwarded by the Android app), any gamepad, a keyboard, and the
   on-screen touch buttons. Everything becomes a small set of actions. */

const KEYMAP = {
  ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
  w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right',
  Enter: 'ok', ' ': 'ok', NumpadEnter: 'ok', z: 'ok', Z: 'ok',
  t: 'turbo', T: 'turbo', x: 'turbo', X: 'turbo', Shift: 'turbo',
  c: 'camera', C: 'camera', y: 'camera', Y: 'camera',
  Escape: 'back', Backspace: 'back', BrowserBack: 'back', GoBack: 'back', p: 'back', P: 'back',
};

/* Android KeyEvent codes, forwarded by the app (see BunnyActivity.java). */
const ANDROID = {
  19: 'up', 20: 'down', 21: 'left', 22: 'right',
  23: 'ok', 66: 'ok', 160: 'ok', 96: 'ok', /* DPAD_CENTER, ENTER, NUMPAD_ENTER, BUTTON_A */
  4: 'back', 97: 'back', 111: 'back', 108: 'back', /* BACK, BUTTON_B, ESCAPE, START */
  99: 'turbo', 103: 'turbo', 105: 'turbo', 90: 'turbo', /* BUTTON_X, R1, R2, FAST_FORWARD */
  100: 'camera', 102: 'camera', 104: 'camera', 89: 'camera', 82: 'camera', 109: 'camera', /* BUTTON_Y, L1, L2, REWIND, MENU, SELECT */
  106: 'ok', 107: 'ok', /* clicking either stick toots too */
  85: 'ok', 126: 'ok', 127: 'ok', /* media play/pause buttons on the remote */
};

class Input {
  constructor() {
    this.down = new Set();
    this.listeners = [];
    this.lastDevice = 'touch';
    this.pads = {};
    window.addEventListener('keydown', (e) => {
      const a = KEYMAP[e.key];
      if (!a) return;
      e.preventDefault();
      this.lastDevice = 'keys';
      if (e.repeat) return;
      this.press(a);
    });
    window.addEventListener('keyup', (e) => {
      const a = KEYMAP[e.key];
      if (a) this.release(a);
    });
    window.nativeKey = (code, isDown) => {
      const a = ANDROID[code];
      if (!a) return false;
      this.lastDevice = 'remote';
      if (isDown) this.press(a);
      else this.release(a);
      return true;
    };
    window.addEventListener('pointerdown', () => {
      this.lastDevice = 'touch';
    }, { capture: true, passive: true });
  }

  press(a) {
    if (this.down.has(a)) return;
    this.down.add(a);
    for (const l of this.listeners) l(a);
  }
  /* A one-off action (a swipe): no key to hold. */
  emit(a) {
    this.lastDevice = 'touch';
    for (const l of this.listeners) l(a);
  }
  release(a) {
    this.down.delete(a);
  }
  held(a) {
    return this.down.has(a);
  }
  on(fn) {
    this.listeners.push(fn);
    return () => (this.listeners = this.listeners.filter((x) => x !== fn));
  }

  /* Poll gamepads (browsers only; the Shield app sends keys instead). */
  poll() {
    const gps = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const gp of gps) {
      if (!gp) continue;
      const st = this.pads[gp.index] || (this.pads[gp.index] = {});
      const b = (i) => gp.buttons[i] && gp.buttons[i].pressed;
      const ax = gp.axes || [];
      const now = {
        ok: b(0),
        back: b(1) || b(9),
        turbo: b(2) || b(5) || b(7),
        camera: b(3) || b(4) || b(6),
        up: b(12) || ax[1] < -0.6,
        down: b(13) || ax[1] > 0.6,
        left: b(14) || ax[0] < -0.6,
        right: b(15) || ax[0] > 0.6,
      };
      for (const k in now) {
        if (now[k] && !st[k]) {
          this.lastDevice = 'pad';
          this.press(k);
        }
        if (!now[k] && st[k]) this.release(k);
        st[k] = now[k];
      }
    }
  }

  /* Wire an element so touching it acts like a button. */
  bind(el, action) {
    const on = (e) => {
      e.preventDefault();
      this.lastDevice = 'touch';
      this.press(action);
      el.classList.add('pressed');
    };
    const off = (e) => {
      e.preventDefault();
      this.release(action);
      el.classList.remove('pressed');
    };
    el.addEventListener('pointerdown', on);
    el.addEventListener('pointerup', off);
    el.addEventListener('pointercancel', off);
    el.addEventListener('pointerleave', off);
  }
}

export const input = new Input();
