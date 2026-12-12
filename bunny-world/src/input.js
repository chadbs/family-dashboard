/**
 * Unified input for NVIDIA Shield Android TV remote & gamepad, keyboard, and touch screens.
 * Supports window.nativeKey(code, down) from WorldActivity.java + Gamepad API + D-pad focus nav.
 */

class InputManager {
  constructor() {
    this.down = new Set();
    this.pressed = new Set();
    this.axisX = 0;
    this.axisY = 0;
    this.touchSteer = 0;
    this.touchThrottle = 0;
    this.lastDevice = 'mouse';
    this.listeners = new Set();
    this.prevPad = new Set();

    const mapKey = (e) => {
      const k = e.key || '';
      const c = e.code || '';
      if (k === 'ArrowLeft' || c === 'KeyA') return 'left';
      if (k === 'ArrowRight' || c === 'KeyD') return 'right';
      if (k === 'ArrowUp' || c === 'KeyW') return 'up';
      if (k === 'ArrowDown' || c === 'KeyS') return 'down';
      if (k === 'Enter' || k === ' ' || c === 'Space' || k === 'Select' || k === 'MediaPlayPause') return 'ok';
      if (k === 'Escape' || k === 'Backspace' || k === 'GoBack' || k === 'BrowserBack') return 'back';
      if (c === 'KeyX' || k === 'Shift' || k === 'MediaFastForward') return 'boost';
      if (c === 'KeyC' || c === 'KeyM' || k === 'ContextMenu' || k === 'MediaRewind') return 'map';
      return null;
    };

    window.addEventListener('keydown', (e) => {
      const a = mapKey(e);
      if (!a) return;
      e.preventDefault();
      this.lastDevice = 'keys';
      if (!this.down.has(a)) {
        this.down.add(a);
        this.pressed.add(a);
        this._emit(a);
      }
    });
    window.addEventListener('keyup', (e) => {
      const a = mapKey(e);
      if (a) this.down.delete(a);
    });
    window.addEventListener('blur', () => {
      this.down.clear();
      this.touchSteer = 0;
      this.touchThrottle = 0;
    });

    /* Native bridge from Android TV WorldActivity.java (accepts string actions or Android KeyEvent ints) */
    const NATIVE_INT = {
      19: 'up', 20: 'down', 21: 'left', 22: 'right',
      23: 'ok', 66: 'ok', 62: 'ok', 96: 'ok', 85: 'ok', 109: 'ok',
      4: 'back', 97: 'back', 108: 'back',
      99: 'boost', 103: 'boost', 105: 'boost', 90: 'boost',
      100: 'map', 102: 'map', 82: 'map', 89: 'map',
    };
    window.nativeKey = (code, isDown) => {
      const act = typeof code === 'number' ? NATIVE_INT[code] : code;
      if (!act) return;
      this.lastDevice = 'remote';
      if (isDown) {
        if (!this.down.has(act)) {
          this.down.add(act);
          this.pressed.add(act);
          this._emit(act);
        }
      } else {
        this.down.delete(act);
      }
    };
  }

  onPress(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  _emit(action) {
    for (const fn of this.listeners) fn(action);
  }

  trigger(action) {
    this.pressed.add(action);
    this._emit(action);
  }

  consume(action) {
    if (!this.pressed.has(action)) return false;
    this.pressed.delete(action);
    return true;
  }

  clearPressed() {
    this.pressed.clear();
  }

  poll() {
    let ax = 0;
    let ay = 0;
    const nowPad = new Set();
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const gp of pads) {
      if (!gp) continue;
      const lx = gp.axes[0] || 0;
      const ly = gp.axes[1] || 0;
      if (Math.abs(lx) > 0.22) ax = lx;
      if (Math.abs(ly) > 0.22) ay = ly;
      const btn = (i) => gp.buttons[i]?.pressed;
      if (btn(14) || lx < -0.55) nowPad.add('left');
      if (btn(15) || lx > 0.55) nowPad.add('right');
      if (btn(12) || ly < -0.55) nowPad.add('up');
      if (btn(13) || ly > 0.55) nowPad.add('down');
      if (btn(0)) nowPad.add('ok');
      if (btn(1) || btn(9)) nowPad.add('back');
      if (btn(2) || btn(5) || btn(7)) nowPad.add('boost');
      if (btn(3) || btn(4)) nowPad.add('map');
    }
    for (const a of nowPad) {
      if (!this.prevPad.has(a)) {
        this.lastDevice = 'remote';
        this.pressed.add(a);
        this._emit(a);
      }
    }
    this.prevPad = nowPad;
    this.axisX = ax;
    this.axisY = ay;
  }

  isHeld(action) {
    return this.down.has(action) || this.prevPad.has(action);
  }

  get steer() {
    if (Math.abs(this.touchSteer) > 0.05) return this.touchSteer;
    if (Math.abs(this.axisX) > 0.22) return this.axisX;
    return (this.isHeld('right') ? 1 : 0) - (this.isHeld('left') ? 1 : 0);
  }

  get throttle() {
    if (Math.abs(this.touchThrottle) > 0.05) return this.touchThrottle;
    if (Math.abs(this.axisY) > 0.22) return -this.axisY;
    return (this.isHeld('up') ? 1 : 0) - (this.isHeld('down') ? 1 : 0);
  }
}

export const input = new InputManager();

/**
 * Simple, reliable TV D-pad menu focus manager.
 */
export class MenuNav {
  constructor() {
    this.items = [];
    this.idx = 0;
    this.onBack = null;
    this.active = false;
  }

  set(elements, startIdx = 0, { onBack = null } = {}) {
    this.clear();
    this.items = elements.filter(Boolean);
    this.idx = Math.max(0, Math.min(startIdx, this.items.length - 1));
    this.onBack = onBack;
    this.active = this.items.length > 0;
    this.paint();
  }

  clear() {
    for (const el of this.items) el.classList.remove('tv-focus');
    this.items = [];
    this.onBack = null;
    this.active = false;
  }

  paint() {
    const show = input.lastDevice === 'remote' || input.lastDevice === 'keys' || document.body.classList.contains('tv');
    this.items.forEach((el, i) => {
      el.classList.toggle('tv-focus', show && i === this.idx);
    });
  }

  handle(action) {
    if (!this.active || !this.items.length) return false;
    if (action === 'left' || action === 'up') {
      this.idx = (this.idx - 1 + this.items.length) % this.items.length;
      this.paint();
      return true;
    }
    if (action === 'right' || action === 'down') {
      this.idx = (this.idx + 1) % this.items.length;
      this.paint();
      return true;
    }
    if (action === 'ok') {
      const el = this.items[this.idx];
      if (el) el.click();
      return true;
    }
    if (action === 'back' && this.onBack) {
      this.onBack();
      return true;
    }
    return false;
  }
}
