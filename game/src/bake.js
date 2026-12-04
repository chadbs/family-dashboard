import * as THREE from 'three';

/* Draw-call diet. Every toy here is built from lots of small parts (a bunny
   is ~20 meshes, the train ~170), and each part costs a draw call, twice
   with shadows. The Shield's GPU is happiest under a few hundred calls.

   bake(root) merges parts that move together into one mesh per material.
   "Move together" means: parts under the same animated node. Animated nodes
   are found automatically: anything referenced from any userData in the
   tree (rig.head, rig.ears[], station.ring, ...), anything with a rig of its
   own, plus `extra` (e.g. the train's wheels). Those keep their own
   transforms; their static children are merged into them.

   Only call it on a freshly built object, before anything else holds
   references to its parts. */

const _m = new THREE.Matrix4(), _inv = new THREE.Matrix4();

function collectRefs(v, out, depth = 0) {
  if (!v || depth > 3) return;
  if (v.isObject3D) {
    out.add(v);
    return;
  }
  if (Array.isArray(v)) {
    for (const x of v) collectRefs(x, out, depth + 1);
    return;
  }
  if (typeof v === 'object' && v.constructor === Object) for (const k in v) collectRefs(v[k], out, depth + 1);
}

function mergeable(o) {
  return o.isMesh && o.children.length === 0 && !o.isInstancedMesh && !o.isSkinnedMesh && !Array.isArray(o.material) && o.visible && o.geometry && o.geometry.attributes.position && !o.userData.noBake;
}

export function bake(root, extra = [], minShadow = 0.45) {
  const dyn = new Set(extra.filter(Boolean));
  root.traverse((o) => {
    for (const k in o.userData) collectRefs(o.userData[k], dyn);
    if (o.userData.rig || o.userData.spin || o.userData.flop || o.userData.dyn) dyn.add(o);
  });
  dyn.add(root);
  /* group mergeable static meshes by their nearest animated ancestor */
  const buckets = new Map();
  root.updateMatrixWorld(true);
  root.traverse((o) => {
    if (o === root || dyn.has(o) || !mergeable(o)) return;
    let a = o.parent;
    while (a && !dyn.has(a)) a = a.parent;
    if (!a) return;
    if (!buckets.has(a)) buckets.set(a, []);
    buckets.get(a).push(o);
  });
  let removed = 0;
  for (const [anchor, list] of buckets) {
    const byMat = new Map();
    for (const m of list) {
      const key = m.material.uuid + '|' + (m.castShadow ? 1 : 0) + '|' + (m.receiveShadow ? 1 : 0) + '|' + m.renderOrder;
      if (!byMat.has(key)) byMat.set(key, []);
      byMat.get(key).push(m);
    }
    _inv.copy(anchor.matrixWorld).invert();
    for (const group of byMat.values()) {
      if (group.length < 2) continue;
      const geos = group.map((m) => {
        _m.multiplyMatrices(_inv, m.matrixWorld);
        let g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
        for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal' && name !== 'uv') g.deleteAttribute(name);
        if (!g.attributes.normal) g.computeVertexNormals();
        g.applyMatrix4(_m);
        if (_m.determinant() < 0) flipWinding(g);
        return g;
      });
      const merged = new THREE.Mesh(mergeFlat(geos), group[0].material);
      merged.castShadow = group[0].castShadow;
      merged.receiveShadow = group[0].receiveShadow;
      merged.renderOrder = group[0].renderOrder;
      merged.userData.baked = true;
      anchor.add(merged);
      for (const m of group) {
        m.parent.remove(m);
        removed++;
      }
      geos.forEach((g) => g.dispose());
    }
  }
  /* shadows from tiny parts (eyes, noses, buttons) are invisible but cost
     a draw call each */
  root.updateMatrixWorld(true);
  const sc = new THREE.Vector3();
  root.traverse((o) => {
    if (!o.isMesh || !o.castShadow || !o.geometry) return;
    if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
    o.matrixWorld.decompose(_p, _q, sc);
    const r = o.geometry.boundingSphere.radius * Math.max(sc.x, sc.y, sc.z);
    if (r < minShadow) o.castShadow = false;
  });
  return removed;
}
const _p = new THREE.Vector3(), _q = new THREE.Quaternion();

function flipWinding(g) {
  for (const name of ['position', 'normal', 'uv']) {
    const a = g.attributes[name];
    if (!a) continue;
    const s = a.itemSize, arr = a.array;
    for (let t = 0; t + 3 * s <= arr.length; t += 3 * s) {
      for (let k = 0; k < s; k++) {
        const tmp = arr[t + s + k];
        arr[t + s + k] = arr[t + 2 * s + k];
        arr[t + 2 * s + k] = tmp;
      }
    }
  }
}

function mergeFlat(list) {
  let n = 0;
  for (const g of list) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
  let o = 0;
  for (const g of list) {
    const c = g.attributes.position.count;
    pos.set(g.attributes.position.array, o * 3);
    nor.set(g.attributes.normal.array, o * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2);
    o += c;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.computeBoundingSphere();
  return out;
}
