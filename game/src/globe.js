import * as THREE from 'three';
import { loadEarth } from './geo.js';
import { canvas, canvasTexture, noise2, fbm, softDot, rng, damp } from './util.js';
import { Train } from './train.js';

/* The real Earth, from satellite tiles, spinning in space. The places are
   pins on it; a toy train circles it on a ring of track. */

export function llToVec(lat, lon, r = 1) {
  const a = THREE.MathUtils.degToRad(lat), b = THREE.MathUtils.degToRad(lon);
  return new THREE.Vector3(Math.cos(a) * Math.sin(b) * r, Math.sin(a) * r, Math.cos(a) * Math.cos(b) * r);
}

export class Globe {
  constructor(renderer) {
    this.renderer = renderer;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x050818);
    this.camera = new THREE.PerspectiveCamera(40, 1, 1, 50000);
    this.camera.position.set(0, 0, 330);
    this.earth = new THREE.Group();
    this.scene.add(this.earth);
    this.q = new THREE.Quaternion();
    this.qWant = new THREE.Quaternion();
    this.spin = 0;
    this.camDist = 330;
    this.camWant = 330;
    this.offsetX = 0;
    this.offsetXWant = 0;
    this.t = 0;

    const sunDir = new THREE.Vector3(-0.5, 0.45, 0.75).normalize();
    this.mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: null }, uSun: { value: sunDir }, uHas: { value: 0 } },
      vertexShader: `varying vec3 vN; varying vec3 vObj; varying vec3 vView;
        void main(){ vObj = normalize(position); vN = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(position,1.0); vView = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform sampler2D map; uniform vec3 uSun; uniform float uHas;
        varying vec3 vN; varying vec3 vObj; varying vec3 vView;
        const float PI = 3.14159265;
        void main(){
          float lat = asin(clamp(vObj.y, -1.0, 1.0));
          float lon = atan(vObj.x, vObj.z);
          float u = lon / (2.0 * PI) + 0.5;
          float la = clamp(lat, -1.484, 1.484);
          float my = 0.5 - log(tan(PI * 0.25 + la * 0.5)) / (2.0 * PI);
          vec3 col = texture2D(map, vec2(u, 1.0 - my)).rgb;
          if (uHas < 0.5) col = vec3(0.1, 0.3, 0.6);
          float pole = smoothstep(1.40, 1.484, abs(lat));
          col = mix(col, vec3(0.93, 0.96, 1.0), pole);
          col = pow(col, vec3(0.9)) * 1.12;
          float d = dot(normalize(vN), uSun);
          float light = smoothstep(-0.25, 0.6, d) * 0.95 + 0.12;
          vec3 c = col * light;
          float water = smoothstep(0.05, 0.2, col.b - col.r);
          vec3 h = normalize(uSun + vView);
          c += vec3(1.0, 0.95, 0.85) * pow(max(dot(normalize(vN), h), 0.0), 60.0) * water * 0.6;
          float rim = pow(1.0 - max(dot(normalize(vN), vView), 0.0), 3.0);
          c += vec3(0.35, 0.6, 1.0) * rim * 0.9;
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`,
    });
    this.sphere = new THREE.Mesh(new THREE.SphereGeometry(100, 96, 64), this.mat);
    this.earth.add(this.sphere);

    /* clouds */
    const cc = canvas(1024, 512);
    const g = cc.getContext('2d');
    const img = g.createImageData(1024, 512);
    const n = noise2(5);
    for (let y = 0; y < 512; y++)
      for (let x = 0; x < 1024; x++) {
        const v = fbm(n, x / 70, y / 50, 5);
        const k = (y * 1024 + x) * 4;
        const a = Math.max(0, Math.min(1, (v - 0.04) * 3.2));
        img.data[k] = img.data[k + 1] = img.data[k + 2] = 255;
        img.data[k + 3] = a * 200;
      }
    g.putImageData(img, 0, 0);
    this.clouds = new THREE.Mesh(
      new THREE.SphereGeometry(101.6, 64, 48),
      new THREE.MeshLambertMaterial({ map: canvasTexture(cc), transparent: true, depthWrite: false, opacity: 0.85 })
    );
    this.earth.add(this.clouds);
    const amb = new THREE.AmbientLight(0xffffff, 0.6);
    const dl = new THREE.DirectionalLight(0xffffff, 2.2);
    dl.position.copy(sunDir).multiplyScalar(500);
    this.scene.add(amb, dl);

    /* atmosphere glow */
    const atm = new THREE.Mesh(
      new THREE.SphereGeometry(112, 64, 48),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
        fragmentShader: `varying vec3 vN; varying vec3 vV; void main(){ float i = pow(max(0.0, 0.72 - dot(vN, vV)), 2.2) * 2.6; gl_FragColor = vec4(vec3(0.3,0.6,1.0)*i, i); }`,
      })
    );
    this.scene.add(atm);

    /* stars */
    const sp = new Float32Array(3000 * 3);
    const r = rng(3);
    for (let i = 0; i < 3000; i++) {
      const v = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize().multiplyScalar(8000 + r() * 4000);
      sp.set([v.x, v.y, v.z], i * 3);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    this.scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ map: softDot(), size: 2.2, sizeAttenuation: false, transparent: true, depthWrite: false })));

    /* the orbiting train */
    this.ringGroup = new THREE.Group();
    this.ringGroup.rotation.set(0.35, 0, 0.18);
    this.scene.add(this.ringGroup);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(132, 0.5, 8, 200), new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0xffa000, emissiveIntensity: 0.5, metalness: 0.6, roughness: 0.3 }));
    ring.rotation.x = Math.PI / 2;
    this.ringGroup.add(ring);
    this.pins = [];
    this.pinGroup = new THREE.Group();
    this.earth.add(this.pinGroup);
    this.setLook({});

    loadEarth().then((c) => {
      const t = canvasTexture(c, { aniso: 8 });
      t.generateMipmaps = true;
      this.mat.uniforms.map.value = t;
      this.mat.uniforms.uHas.value = 1;
    });
  }

  setLook(look) {
    if (this.orbitTrain) {
      this.ringGroup.remove(this.orbitTrain.group);
      this.orbitTrain.dispose();
    }
    const tr = new Train({ ...look, count: Math.min(2, look.count || 2) });
    tr.group.scale.setScalar(0.42);
    this.ringGroup.add(tr.group);
    this.orbitTrain = tr;
  }

  setPins(levels, state) {
    this.pinGroup.clear();
    this.pins = levels.map((L, i) => {
      const g = new THREE.Group();
      const p = llToVec(L.lat, L.lon, 100);
      g.position.copy(p);
      g.lookAt(p.clone().multiplyScalar(2));
      const st = state[i];
      const col = st.locked ? 0x8a93a6 : st.stars ? 0xffc928 : 0xff5fa8;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 6, 8).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xffffff }));
      stem.position.z = 3;
      const head = new THREE.Mesh(new THREE.SphereGeometry(1.8, 20, 14), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.6, roughness: 0.3 }));
      head.position.z = 6.5;
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot(), color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      halo.scale.set(9, 9, 1);
      halo.position.z = 6.5;
      const ring = new THREE.Mesh(new THREE.RingGeometry(2.4, 3.0, 32), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false }));
      ring.position.z = 0.3;
      g.add(stem, head, halo, ring);
      g.userData = { head, ring, halo, i };
      this.pinGroup.add(g);
      return g;
    });
  }

  focus(lat, lon, { offsetX = 0, dist = 330 } = {}) {
    const a = THREE.MathUtils.degToRad(lat), b = THREE.MathUtils.degToRad(lon);
    const qy = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -b);
    const qx = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), a);
    this.qWant.copy(qx).multiply(qy);
    this.camWant = dist;
    this.offsetXWant = offsetX;
    this.idle = false;
  }

  idleSpin() {
    this.idle = true;
    this.camWant = 380;
    this.offsetXWant = 0;
  }

  update(dt, selected = -1) {
    this.t += dt;
    if (this.idle) {
      this.spin += dt * 0.12;
      this.qWant.setFromEuler(new THREE.Euler(0.35, this.spin, 0));
    }
    this.q.slerp(this.qWant, 1 - Math.exp(-dt * 3.2));
    this.earth.quaternion.copy(this.q);
    this.clouds.rotation.y += dt * 0.01;
    this.camDist = damp(this.camDist, this.camWant, 2.6, dt);
    this.offsetX = damp(this.offsetX, this.offsetXWant, 3, dt);
    this.camera.position.set(this.offsetX, 0, this.camDist);
    this.camera.lookAt(this.offsetX, 0, 0);
    this.pins.forEach((p, i) => {
      const sel = i === selected;
      const s = sel ? 1.6 + Math.sin(this.t * 5) * 0.15 : 1;
      p.scale.setScalar(damp(p.scale.x, s, 8, dt));
      p.userData.head.position.z = 6.5 + (sel ? Math.abs(Math.sin(this.t * 4)) * 2.5 : 0);
      p.userData.halo.position.z = p.userData.head.position.z;
      p.userData.ring.scale.setScalar(1 + ((this.t * 0.8 + i * 0.3) % 1) * 1.5);
      p.userData.ring.material.opacity = 0.8 * (1 - ((this.t * 0.8 + i * 0.3) % 1));
    });
    /* train on the ring */
    const tr = this.orbitTrain;
    if (tr) {
      const a = this.t * 0.18;
      const R = 132;
      const offs = tr.offsets();
      tr.vehicles.forEach((v, i) => {
        const b = a - (offs[i] * 0.42) / R;
        v.position.set(Math.cos(b) * R, 0.5 / 0.42, -Math.sin(b) * R).divideScalar(0.42);
        const b2 = b + 0.01;
        v.lookAt(new THREE.Vector3(Math.cos(b2) * R, 0.5 / 0.42, -Math.sin(b2) * R).divideScalar(0.42));
      });
      tr.animate(dt, 12, this.t);
    }
  }

  setSize(w, h) {
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  /* World position of a pin, for the zoom-in. */
  pinWorld(i) {
    return this.pins[i].userData.head.getWorldPosition(new THREE.Vector3());
  }
}
