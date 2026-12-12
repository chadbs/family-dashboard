import { audio } from './audio.js';
import { input } from './input.js';
import { addPhoto } from './save.js';

/**
 * Satellite Spyglass ("Sky Scanner") Mission Finder!
 * Uses real Esri World Imagery satellite tiles over Michigan, Florida, Arizona,
 * or Earth Orbit (with instant artistic painted fallback if offline).
 * Kids glide the spyglass to spot the glowing hidden bunny, turtle, giraffe,
 * or golden prize crate, snap a keepsake Satellite Photo, then zoom into 3D!
 */

function lonLatToTile(lon, lat, z) {
  const n = Math.pow(2, z);
  const x = ((lon + 180) / 360) * n;
  const rad = (lat * Math.PI) / 180;
  const y = ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * n;
  return { x: Math.floor(x), y: Math.floor(y) };
}

export class Spyglass {
  constructor(overlayEl, canvasEl, { onLock }) {
    this.el = overlayEl;
    this.cv = canvasEl;
    this.ctx = canvasEl.getContext('2d');
    this.onLock = onLock;
    this.active = false;
    this.raf = null;
    this.satCanvas = document.createElement('canvas');
    this.satCanvas.width = 768;
    this.satCanvas.height = 768;
    this.satReady = false;
    this.cx = 0.5;
    this.cy = 0.5;
    this.tx = 0.65;
    this.ty = 0.38;
    this.t = 0;
    this.locked = false;
    this.lockT = 0;
    this.world = null;
    this.mission = null;
    this.sophie = false;

    /* Pointer / touch drag directly moves the spyglass */
    let dragging = false;
    const moveTo = (clientX, clientY) => {
      const r = this.cv.getBoundingClientRect();
      this.cx = Math.max(0.12, Math.min(0.88, (clientX - r.left) / r.width));
      this.cy = Math.max(0.12, Math.min(0.88, (clientY - r.top) / r.height));
    };
    this.cv.addEventListener('pointerdown', (e) => {
      if (!this.active || this.locked) return;
      dragging = true;
      moveTo(e.clientX, e.clientY);
      if (this.distToTarget() < 0.16 || this.sophie) this.snap();
    });
    this.cv.addEventListener('pointermove', (e) => {
      if (!this.active || !dragging || this.locked) return;
      moveTo(e.clientX, e.clientY);
    });
    window.addEventListener('pointerup', () => { dragging = false; });
  }

  open(world, mission, { sophie = false } = {}) {
    this.world = world;
    this.mission = mission;
    this.sophie = sophie;
    this.active = true;
    this.locked = false;
    this.lockT = 0;
    this.t = 0;
    this.cx = 0.5;
    this.cy = 0.5;
    /* Place target in an engaging spot not dead-center */
    const ang = (mission.seed || 1.3) * 2.3;
    const rad = sophie ? 0.18 : 0.25;
    this.tx = 0.5 + Math.cos(ang) * rad;
    this.ty = 0.5 + Math.sin(ang) * rad;

    this.paintFallback(world);
    this.loadRealSatellite(world);

    this.el.classList.add('on');
    const titleEl = this.el.querySelector('#spyTitle');
    const subEl = this.el.querySelector('#spySub');
    if (titleEl) titleEl.textContent = `🛰️ Satellite Spyglass — ${world.name}`;
    if (subEl) {
      subEl.textContent = sophie
        ? `Tap or press OK to spot ${mission.targetLabel}!`
        : `Move the spyglass to find ${mission.targetLabel}, then press OK!`;
    }
    audio.say(`Look through the satellite spyglass! Let's find ${mission.targetLabel} in ${world.name}!`);

    const loop = (now) => {
      if (!this.active) return;
      this.update(1 / 60);
      this.draw();
      this.raf = requestAnimationFrame(loop);
    };
    cancelAnimationFrame(this.raf);
    this.raf = requestAnimationFrame(loop);
  }

  close() {
    this.active = false;
    cancelAnimationFrame(this.raf);
    this.el.classList.remove('on');
  }

  paintFallback(world) {
    const c = this.satCanvas.getContext('2d');
    const W = 768;
    const g = c.createRadialGradient(W * 0.5, W * 0.5, 40, W * 0.5, W * 0.5, W * 0.65);
    const pal = world.spyPalette || ['#2a7a48', '#1b4f72'];
    g.addColorStop(0, pal[0]);
    g.addColorStop(1, pal[1]);
    c.fillStyle = g;
    c.fillRect(0, 0, W, W);
    /* Decorative satellite grid + soft terrain patches */
    c.fillStyle = 'rgba(255,255,255,0.08)';
    for (let i = 0; i < 24; i++) {
      c.beginPath();
      c.arc(((i * 197) % W), ((i * 313) % W), 30 + (i % 5) * 24, 0, Math.PI * 2);
      c.fill();
    }
    this.satReady = true;
  }

  loadRealSatellite(world) {
    const { lat, lon, zoom } = world.sat;
    const center = lonLatToTile(lon, lat, zoom);
    const ctx = this.satCanvas.getContext('2d');
    const offsets = [-1, 0, 1];
    for (const dy of offsets) {
      for (const dx of offsets) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        const tx = center.x + dx;
        const ty = center.y + dy;
        img.onload = () => {
          if (!this.active) return;
          ctx.drawImage(img, (dx + 1) * 256, (dy + 1) * 256, 256, 256);
        };
        img.src = `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${zoom}/${ty}/${tx}`;
      }
    }
  }

  distToTarget() {
    return Math.hypot(this.cx - this.tx, this.cy - this.ty);
  }

  snap() {
    if (this.locked) return;
    /* Snap onto target when close OR always in Sophie mode */
    if (this.distToTarget() > 0.17 && !this.sophie) {
      /* Gently nudge toward target so a 4-year-old never feels stuck! */
      this.cx += (this.tx - this.cx) * 0.45;
      this.cy += (this.ty - this.cy) * 0.45;
      audio.click();
      return;
    }
    this.cx = this.tx;
    this.cy = this.ty;
    this.locked = true;
    this.lockT = 0;
    audio.shutter();
    audio.fanfare();
    audio.say(`Found ${this.mission.targetLabel}! Zooming in!`, true);

    /* Save a real keepsake snapshot to the Photo Album! */
    try {
      this.draw();
      const thumb = document.createElement('canvas');
      thumb.width = 256;
      thumb.height = 256;
      const tctx = thumb.getContext('2d');
      tctx.drawImage(this.cv, 0, 0, this.cv.width, this.cv.height, 0, 0, 256, 256);
      addPhoto({
        img: thumb.toDataURL('image/jpeg', 0.78),
        label: `${this.mission.emoji} ${this.mission.targetLabel}`,
        world: this.world.name,
        time: Date.now(),
      });
    } catch {}

    setTimeout(() => {
      if (!this.active) return;
      const m = this.mission;
      this.close();
      if (this.onLock) this.onLock(m);
    }, 1050);
  }

  update(dt) {
    this.t += dt;
    if (this.locked) {
      this.lockT += dt;
      return;
    }
    if (this.sophie) {
      /* Gentle magnet glide straight onto the target for Sophie (age 2) */
      this.cx += (this.tx - this.cx) * Math.min(1, dt * 1.4);
      this.cy += (this.ty - this.cy) * Math.min(1, dt * 1.4);
    } else {
      const sp = 0.42 * dt;
      this.cx = Math.max(0.12, Math.min(0.88, this.cx + input.steer * sp));
      this.cy = Math.max(0.12, Math.min(0.88, this.cy - input.throttle * sp));
      /* Soft magnetic assist when nearly over the target */
      if (this.distToTarget() < 0.14) {
        this.cx += (this.tx - this.cx) * dt * 2.5;
        this.cy += (this.ty - this.cy) * dt * 2.5;
      }
    }
  }

  draw() {
    const cv = this.cv;
    const ctx = this.ctx;
    const W = cv.width;
    const H = cv.height;
    ctx.clearRect(0, 0, W, H);

    /* Circular viewport clip */
    ctx.save();
    ctx.beginPath();
    ctx.arc(W / 2, H / 2, W * 0.47, 0, Math.PI * 2);
    ctx.clip();

    /* Draw real satellite photo slightly zoomed when locked */
    const zoom = this.locked ? 1 + this.lockT * 0.55 : 1.0;
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(zoom, zoom);
    ctx.translate(-W / 2, -H / 2);
    ctx.drawImage(this.satCanvas, 0, 0, W, H);
    ctx.restore();

    /* Subtle coordinates grid */
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo((W * i) / 6, 0);
      ctx.lineTo((W * i) / 6, H);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, (H * i) / 6);
      ctx.lineTo(W, (H * i) / 6);
      ctx.stroke();
    }

    /* Glowing hidden target beacon */
    const tx = this.tx * W;
    const ty = this.ty * H;
    const d = this.distToTarget();
    const hot = d < 0.16 || this.locked;
    const pulse = (this.t * (hot ? 3.4 : 1.8)) % 1;

    ctx.strokeStyle = hot ? `rgba(255,220,70,${1 - pulse})` : `rgba(120,240,255,${0.8 - pulse * 0.8})`;
    ctx.lineWidth = hot ? 5 : 3;
    ctx.beginPath();
    ctx.arc(tx, ty, 18 + pulse * 42, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = hot ? 'rgba(255,225,80,0.92)' : 'rgba(255,255,255,0.82)';
    ctx.beginPath();
    ctx.arc(tx, ty, hot ? 26 : 20, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = `${hot ? 30 : 24}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.mission?.emoji || '🐰', tx, ty + 2);

    /* Spyglass reticle cursor */
    const cx = this.cx * W;
    const cy = this.cy * H;
    ctx.strokeStyle = hot ? '#ffe055' : '#ffffff';
    ctx.lineWidth = hot ? 5 : 3.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx.stroke();

    /* Crosshair ticks */
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      ctx.beginPath();
      ctx.moveTo(cx + dx * 32, cy + dy * 32);
      ctx.lineTo(cx + dx * 54, cy + dy * 54);
      ctx.stroke();
    }

    /* Shutter flash on lock */
    if (this.locked && this.lockT < 0.35) {
      ctx.fillStyle = `rgba(255,255,255,${(1 - this.lockT / 0.35) * 0.85})`;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();

    /* Outer brass spyglass ring */
    ctx.strokeStyle = '#f2c14e';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(W / 2, H / 2, W * 0.47, 0, Math.PI * 2);
    ctx.stroke();
  }
}
