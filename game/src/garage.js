import * as THREE from 'three';
import { Train, ENGINE_COLORS } from './train.js';
import { canvas, canvasTexture, softDot } from './util.js';

/* The train shed: the train on a turntable under studio lights. */

export const SHOP = [
  { cat: 'engine', label: 'Engine', items: Object.keys(ENGINE_COLORS).map((k, i) => ({ v: k, cost: i < 2 ? 0 : k === 'gold' ? 120 : 25 + i * 5, swatch: ENGINE_COLORS[k] })) },
  { cat: 'cars', label: 'Cars', items: Object.keys(ENGINE_COLORS).map((k, i) => ({ v: k, cost: k === 'blue' || k === 'red' ? 0 : k === 'gold' ? 100 : 20 + i * 4, swatch: ENGINE_COLORS[k] })) },
  { cat: 'chimney', label: 'Chimney', items: [{ v: 'classic', cost: 0, icon: '🎩' }, { v: 'funnel', cost: 30, icon: '🍦' }, { v: 'tall', cost: 30, icon: '🕯️' }, { v: 'star', cost: 80, icon: '⭐' }, { v: 'gold', cost: 60, icon: '👑' }] },
  { cat: 'count', label: 'Cars', items: [{ v: 1, cost: 0, icon: '1️⃣' }, { v: 2, cost: 0, icon: '2️⃣' }, { v: 3, cost: 60, icon: '3️⃣' }, { v: 4, cost: 150, icon: '4️⃣' }] },
  { cat: 'steam', label: 'Steam', items: [{ v: 'white', cost: 0, icon: '☁️' }, { v: 'pink', cost: 40, icon: '🩷' }, { v: 'blue', cost: 40, icon: '💙' }, { v: 'rainbow', cost: 120, icon: '🌈' }] },
  { cat: 'face', label: 'Face', items: [{ v: true, cost: 0, icon: '😊' }, { v: false, cost: 0, icon: '⚙️' }] },
  { cat: 'driver', label: 'Driver', items: [{ v: 'white', cost: 0, icon: '🐰' }, { v: 'brown', cost: 20, icon: '🤎' }, { v: 'grey', cost: 20, icon: '🩶' }, { v: 'pink', cost: 30, icon: '🌸' }, { v: 'choc', cost: 30, icon: '🍫' }] },
];

export class Garage {
  constructor() {
    this.scene = new THREE.Scene();
    const c = canvas(4, 256);
    const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, '#8fd3ff');
    gr.addColorStop(0.6, '#d7f0ff');
    gr.addColorStop(1, '#fff4e0');
    g.fillStyle = gr;
    g.fillRect(0, 0, 4, 256);
    this.scene.background = canvasTexture(c);
    this.camera = new THREE.PerspectiveCamera(36, 1, 1, 2000);
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0xb0c4de, 1.2));
    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(40, 60, 30);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    const sc = key.shadow.camera;
    sc.left = sc.bottom = -40;
    sc.right = sc.top = 40;
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0xffd9f0, 1.2);
    rim.position.set(-40, 20, -40);
    this.scene.add(rim);
    this.table = new THREE.Group();
    const top = new THREE.Mesh(new THREE.CylinderGeometry(34, 35, 2, 64), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 }));
    top.position.y = -1;
    top.receiveShadow = true;
    this.table.add(top);
    const stripe = new THREE.Mesh(new THREE.TorusGeometry(34.2, 0.6, 8, 64), new THREE.MeshStandardMaterial({ color: 0xff7ac3, emissive: 0xff7ac3, emissiveIntensity: 0.3 }));
    stripe.rotation.x = Math.PI / 2;
    stripe.position.y = -0.4;
    this.table.add(stripe);
    const railM = new THREE.MeshStandardMaterial({ color: 0xc9ced6, metalness: 0.8, roughness: 0.3 });
    for (const x of [-1.5, 1.5]) {
      const r = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.5, 66), railM);
      r.position.set(x, 0.5, 0);
      this.table.add(r);
    }
    for (let z = -32; z <= 32; z += 1.8) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.36, 0.9), new THREE.MeshStandardMaterial({ color: 0x7a4a2a }));
      s.position.set(0, 0.18, z);
      this.table.add(s);
    }
    this.scene.add(this.table);
    this.sparkles = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ map: softDot(), size: 3, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xfff2a8 }));
    const p = new Float32Array(120 * 3);
    for (let i = 0; i < 120; i++) p.set([(Math.random() - 0.5) * 120, Math.random() * 50, (Math.random() - 0.5) * 120 - 20], i * 3);
    this.sparkles.geometry.setAttribute('position', new THREE.BufferAttribute(p, 3));
    this.scene.add(this.sparkles);
    this.t = 0;
    this.pop = 1;
  }

  setLook(look) {
    if (this.train) {
      this.table.remove(this.train.group);
      this.train.dispose();
    }
    this.train = new Train(look);
    const offs = this.train.offsets();
    const total = offs[offs.length - 1] + this.train.vehicles[this.train.vehicles.length - 1].userData.len / 2;
    this.train.vehicles.forEach((v, i) => {
      v.position.set(0, 0.75, total / 2 - offs[i]);
    });
    this.table.add(this.train.group);
    this.pop = 0;
  }

  update(dt) {
    this.t += dt;
    this.table.rotation.y += dt * 0.35;
    this.pop = Math.min(1, this.pop + dt * 3);
    const s = 1 + Math.sin(this.pop * Math.PI) * 0.06;
    if (this.train) {
      this.train.group.scale.set(s, s, s);
      this.train.animate(dt, 4, this.t);
    }
    this.sparkles.rotation.y += dt * 0.05;
    this.camera.position.set(-18, 28, 78);
    this.camera.lookAt(-14, 4, 0);
  }

  setSize(w, h) {
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }
}
