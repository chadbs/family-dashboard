import * as THREE from 'three';

/* Post-processing, kept cheap enough for a Shield TV:
   - the scene renders into an HDR (half-float), multisampled target;
   - bright parts are blurred at quarter, eighth and sixteenth size
     (a "dual filter" bloom: 3 small downsamples + 3 upsamples);
   - one final pass adds the glow, a soft vignette and a gentle colour
     grade, then applies the usual tone mapping and sRGB output.
   About 8 full-screen-ish passes, most at 1/16 of the pixels or less. */

const VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';

export class Post {
  constructor(renderer, { samples = 4 } = {}) {
    this.R = renderer;
    this.on = true;
    this.bloom = true; /* the glow can be dropped alone, keeping the colour grade */
    this.strength = 0.55;
    this.threshold = 0.82;
    this.vignette = 0.28;
    const hf = { type: THREE.HalfFloatType, depthBuffer: false, stencilBuffer: false };
    this.samples = samples;
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples, depthBuffer: true, stencilBuffer: false });
    this.mips = [0, 1, 2].map(() => new THREE.WebGLRenderTarget(4, 4, hf));
    this.ups = [0, 1].map(() => new THREE.WebGLRenderTarget(4, 4, hf));
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    this.quad.frustumCulled = false;
    this.scene = new THREE.Scene();
    this.scene.add(this.quad);

    this.bright = new THREE.ShaderMaterial({
      uniforms: { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() }, uThr: { value: 1 }, uExp: { value: 1 } },
      vertexShader: VERT,
      fragmentShader: `uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uThr; uniform float uExp; varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb
                 + texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
          c = min(c * 0.25 * uExp, vec3(16.0));
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          float k = smoothstep(uThr, uThr * 1.6, l);
          gl_FragColor = vec4(c * k, 1.0);
        }`,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    this.down = new THREE.ShaderMaterial({
      uniforms: { tSrc: { value: null }, uTexel: { value: new THREE.Vector2() } },
      vertexShader: VERT,
      fragmentShader: `uniform sampler2D tSrc; uniform vec2 uTexel; varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
          c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, -1.0)).rgb;
          c += texture2D(tSrc, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tSrc, vUv + uTexel * vec2(1.0, 1.0)).rgb;
          gl_FragColor = vec4(c / 8.0, 1.0);
        }`,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    this.up = new THREE.ShaderMaterial({
      uniforms: { tSrc: { value: null }, tAdd: { value: null }, uTexel: { value: new THREE.Vector2() } },
      vertexShader: VERT,
      fragmentShader: `uniform sampler2D tSrc; uniform sampler2D tAdd; uniform vec2 uTexel; varying vec2 vUv;
        void main(){
          vec2 t = uTexel;
          vec3 c = texture2D(tSrc, vUv + vec2(-2.0, 0.0) * t).rgb + texture2D(tSrc, vUv + vec2(2.0, 0.0) * t).rgb
                 + texture2D(tSrc, vUv + vec2(0.0, -2.0) * t).rgb + texture2D(tSrc, vUv + vec2(0.0, 2.0) * t).rgb;
          c += (texture2D(tSrc, vUv + vec2(-1.0, -1.0) * t).rgb + texture2D(tSrc, vUv + vec2(1.0, -1.0) * t).rgb
              + texture2D(tSrc, vUv + vec2(-1.0, 1.0) * t).rgb + texture2D(tSrc, vUv + vec2(1.0, 1.0) * t).rgb) * 2.0;
          gl_FragColor = vec4(c / 12.0 + texture2D(tAdd, vUv).rgb, 1.0);
        }`,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    this.final = new THREE.ShaderMaterial({
      uniforms: {
        tScene: { value: null }, tBloom: { value: null },
        uStrength: { value: 0.5 }, uVig: { value: 0.3 }, uSat: { value: 1.08 }, uAspect: { value: 1 },
        uTexel: { value: new THREE.Vector2() }, uSharp: { value: 0.45 }, uPop: { value: 1.0 },
      },
      vertexShader: VERT,
      fragmentShader: `uniform sampler2D tScene; uniform sampler2D tBloom; uniform float uStrength; uniform float uVig; uniform float uSat; uniform float uAspect;
        uniform vec2 uTexel; uniform float uSharp; uniform float uPop;
        varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tScene, vUv).rgb;
          /* contrast-adaptive sharpening: crisp edges and ground detail,
             gentler where there is already strong contrast (no halos) */
          vec3 n = texture2D(tScene, vUv + vec2(0.0, uTexel.y)).rgb, s2 = texture2D(tScene, vUv - vec2(0.0, uTexel.y)).rgb;
          vec3 e = texture2D(tScene, vUv + vec2(uTexel.x, 0.0)).rgb, w = texture2D(tScene, vUv - vec2(uTexel.x, 0.0)).rgb;
          vec3 mn = min(c, min(min(n, s2), min(e, w))), mx = max(c, max(max(n, s2), max(e, w)));
          vec3 amp = clamp(min(mn, 2.0 - mx) / max(mx, 1e-3), 0.0, 1.0);
          vec3 wgt = -uSharp * 0.2 * sqrt(amp);
          c = max((c + (n + s2 + e + w) * wgt) / (1.0 + 4.0 * wgt), 0.0);
          vec3 b = texture2D(tBloom, vUv).rgb;
          c += b * uStrength;
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          c = max(mix(vec3(l), c, uSat), 0.0);
          vec2 d = (vUv - 0.5) * vec2(uAspect, 1.0);
          float v = smoothstep(0.35, 1.05, length(d));
          c *= 1.0 - uVig * v;
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          {
            /* "pop": a gentle S-curve and richer colour after tone mapping,
               so bright days look sunny rather than washed out */
            vec3 g = sqrt(clamp(gl_FragColor.rgb, 0.0, 1.0));
            float lg = dot(g, vec3(0.2126, 0.7152, 0.0722));
            g = mix(vec3(lg), g, 1.0 + 0.12 * uPop);
            g = clamp(g, 0.0, 1.0);
            g = mix(g, g * g * (3.0 - 2.0 * g), 0.5 * uPop);
            /* split tone: cool, clean shadows and warm sunlit highlights */
            float lt = dot(g, vec3(0.2126, 0.7152, 0.0722));
            g += uPop * (vec3(-0.025, 0.005, 0.045) * (1.0 - smoothstep(0.05, 0.5, lt)) + vec3(0.035, 0.018, -0.03) * smoothstep(0.45, 0.95, lt));
            g = clamp(g, 0.0, 1.0);
            gl_FragColor.rgb = g * g;
          }
          #include <colorspace_fragment>
        }`,
      depthTest: false,
      depthWrite: false,
    });
  }

  setSize(w, h) {
    w = Math.max(4, Math.floor(w));
    h = Math.max(4, Math.floor(h));
    this.w = w;
    this.h = h;
    this.rt.setSize(w, h);
    let mw = w, mh = h;
    for (let i = 0; i < 3; i++) {
      mw = Math.max(2, Math.floor(mw / (i === 0 ? 4 : 2)));
      mh = Math.max(2, Math.floor(mh / (i === 0 ? 4 : 2)));
      this.mips[i].setSize(mw, mh);
      if (i < 2) this.ups[i].setSize(mw, mh);
    }
    this.final.uniforms.uAspect.value = w / h;
    this.final.uniforms.uTexel.value.set(1 / w, 1 / h);
  }

  /* fewer anti-aliasing samples: a cheaper step than lowering resolution */
  setSamples(n) {
    if (n === this.samples) return;
    this.samples = n;
    const w = this.rt.width, h = this.rt.height;
    this.rt.dispose();
    this.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: n, depthBuffer: true, stencilBuffer: false });
  }

  pass(mat, target) {
    this.quad.material = mat;
    this.R.setRenderTarget(target);
    this.R.render(this.scene, this.cam);
  }

  render(scene, camera) {
    const R = this.R;
    const size = R.getDrawingBufferSize(_s);
    if (size.x !== this.w || size.y !== this.h) this.setSize(size.x, size.y);
    const prevAuto = R.autoClear;
    R.setRenderTarget(this.rt);
    R.render(scene, camera);
    const F = this.final.uniforms;
    if (!this.bloom) {
      F.tScene.value = this.rt.texture;
      F.tBloom.value = this.mips[0].texture;
      F.uStrength.value = 0;
      F.uVig.value = this.vignette;
      this.pass(this.final, null);
      R.autoClear = prevAuto;
      return;
    }
    /* bloom */
    const B = this.bright.uniforms;
    B.tSrc.value = this.rt.texture;
    B.uTexel.value.set(1 / this.w, 1 / this.h);
    B.uThr.value = this.threshold;
    B.uExp.value = R.toneMappingExposure;
    this.pass(this.bright, this.mips[0]);
    for (let i = 1; i < 3; i++) {
      const src = this.mips[i - 1];
      this.down.uniforms.tSrc.value = src.texture;
      this.down.uniforms.uTexel.value.set(1 / src.width, 1 / src.height);
      this.pass(this.down, this.mips[i]);
    }
    /* up: mip2 → (add mip1) → ups[1]; ups[1] → (add mip0) → ups[0] */
    this.up.uniforms.tSrc.value = this.mips[2].texture;
    this.up.uniforms.tAdd.value = this.mips[1].texture;
    this.up.uniforms.uTexel.value.set(1 / this.mips[2].width, 1 / this.mips[2].height);
    this.pass(this.up, this.ups[1]);
    this.up.uniforms.tSrc.value = this.ups[1].texture;
    this.up.uniforms.tAdd.value = this.mips[0].texture;
    this.up.uniforms.uTexel.value.set(1 / this.ups[1].width, 1 / this.ups[1].height);
    this.pass(this.up, this.ups[0]);
    /* final */
    F.tScene.value = this.rt.texture;
    F.tBloom.value = this.ups[0].texture;
    F.uStrength.value = this.strength;
    F.uVig.value = this.vignette;
    this.pass(this.final, null);
    R.autoClear = prevAuto;
  }

  dispose() {
    for (const t of [this.rt, ...this.mips, ...this.ups]) t.dispose();
  }
}
const _s = new THREE.Vector2();
