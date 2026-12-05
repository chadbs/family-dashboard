import * as THREE from 'three';

/* A painted sky: a clean, saturated gradient from a deep blue overhead to a
   bright horizon, a warm glow round the sun and a crisp sun disc. Stylised
   like a hand-made game sky rather than a hazy physical one, and much
   cheaper. The fog uses the same horizon colour, so the distance melts
   into the sky instead of into a white wall. */

export const SKY_PALETTES = {
  morning: { zenith: 0x2f7fe6, horizon: 0xb6e0ff, haze: 0xfff3d6, glow: 0xffe1a6 },
  noon: { zenith: 0x1f6fe0, horizon: 0x9fd6ff, haze: 0xeaf7ff, glow: 0xfff4d6 },
  golden: { zenith: 0x3266c4, horizon: 0xffd09a, haze: 0xffe7c4, glow: 0xffb055 },
  sunset: { zenith: 0x2c3a8a, horizon: 0xff9466, haze: 0xffc49a, glow: 0xff7032 },
};

export function makeSkyDome(time, sunDir) {
  const P = SKY_PALETTES[time] || SKY_PALETTES.noon;
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uZen: { value: new THREE.Color(P.zenith) },
      uHor: { value: new THREE.Color(P.horizon) },
      uHaze: { value: new THREE.Color(P.haze) },
      uGlow: { value: new THREE.Color(P.glow) },
      uSun: { value: sunDir.clone().normalize() },
    },
    vertexShader: `varying vec3 vDir;
      void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform vec3 uZen; uniform vec3 uHor; uniform vec3 uHaze; uniform vec3 uGlow; uniform vec3 uSun; varying vec3 vDir;
      void main(){
        vec3 d = normalize(vDir);
        float h = d.y;
        float up = pow(clamp(h, 0.0, 1.0), 0.45);
        vec3 col = mix(uHor, uZen, up);
        /* a thin bright band right on the horizon */
        col = mix(col, uHaze, exp(-abs(h) * 22.0) * 0.55);
        /* below the horizon: hold the horizon colour, a touch deeper */
        if (h < 0.0) col = mix(uHor, uHor * 0.82, clamp(-h * 4.0, 0.0, 1.0));
        float s = max(dot(d, uSun), 0.0);
        col += uGlow * (pow(s, 6.0) * 0.35 + pow(s, 64.0) * 0.6);
        col += vec3(1.0, 0.97, 0.9) * smoothstep(0.9993, 0.9997, s) * 6.0;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), mat);
  m.scale.setScalar(40000);
  m.frustumCulled = false;
  m.renderOrder = -10;
  m.userData.palette = P;
  return m;
}

/* A soft map of where the track runs, over the near ground: red = the
   ballast bed, green = a wider worn-dirt shoulder that blends into the
   grass. The ground shader uses it to seat the track in the landscape. */
export function trackMask(area, paths, halfW) {
  const S = 1024;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  const k = S / area.size;
  const px = (x) => (x - area.minX) * k, pz = (z) => (z - area.minZ) * k;
  const o = {};
  const stroke = (w, style, blur) => {
    g.filter = blur ? `blur(${blur}px)` : 'none';
    g.strokeStyle = style;
    g.lineWidth = Math.max(1, w * k);
    g.lineCap = g.lineJoin = 'round';
    for (const p of paths) {
      g.beginPath();
      for (let s = 0; s <= p.L; s += 4) {
        p.at(s, o);
        if (s === 0) g.moveTo(px(o.x), pz(o.z));
        else g.lineTo(px(o.x), pz(o.z));
      }
      if (p.closed) g.closePath();
      g.stroke();
    }
  };
  g.fillStyle = '#000';
  g.fillRect(0, 0, S, S);
  g.globalCompositeOperation = 'lighter';
  stroke((halfW + 9) * 2, 'rgb(0,255,0)', 3);
  stroke((halfW + 1.5) * 2, 'rgb(255,0,0)', 1.5);
  g.filter = 'none';
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace;
  t.flipY = false;
  return { tex: t, rect: new THREE.Vector3(area.minX, area.minZ, area.size) };
}
