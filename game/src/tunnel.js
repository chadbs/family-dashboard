import * as THREE from 'three';
import { canvas, canvasTexture } from './util.js';

/* The rainbow tunnel: a shortcut for long trips. Seven glowing arches over
   all three tracks with a swirl in the middle; the train drives in and
   pops out of a matching one near the station. */
export function makeTunnel(exit = false) {
  const g = new THREE.Group();
  const cols = [0xff4d5e, 0xff9a1f, 0xffd23f, 0x4fd36b, 0x3fb6ff, 0x5b6bff, 0xa66bff];
  cols.forEach((c, i) => {
    const r = 13 - i * 0.62;
    const arch = new THREE.Mesh(new THREE.TorusGeometry(r, 0.34, 8, 40, Math.PI), new THREE.MeshBasicMaterial({ color: c, fog: false }));
    arch.position.z = (i - 3) * 0.05;
    g.add(arch);
  });
  for (const x of [-13.2, 13.2]) {
    const cloud = new THREE.Mesh(new THREE.SphereGeometry(2.6, 14, 10), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 }));
    cloud.position.set(x, 0.8, 0);
    cloud.scale.set(1.3, 0.8, 1);
    g.add(cloud);
  }
  const c = canvas(256);
  const x = c.getContext('2d');
  for (let a = 0; a < 360; a += 3) {
    x.strokeStyle = `hsla(${a * 2},95%,62%,0.9)`;
    x.lineWidth = 9;
    x.beginPath();
    x.arc(128, 128, 20 + a * 0.29, (a * Math.PI) / 180, ((a + 14) * Math.PI) / 180);
    x.stroke();
  }
  const swirlMat = new THREE.MeshBasicMaterial({ map: canvasTexture(c), transparent: true, opacity: exit ? 0.35 : 0.7, side: THREE.DoubleSide, depthWrite: false, fog: false });
  const swirl = new THREE.Mesh(new THREE.CircleGeometry(10.6, 48, 0, Math.PI), swirlMat);
  swirl.renderOrder = 2;
  g.add(swirl);
  g.userData.spin = (t) => {
    swirlMat.map.rotation = t * (exit ? -1.5 : 2);
    swirlMat.map.center.set(0.5, 0.5);
  };
  return g;
}
