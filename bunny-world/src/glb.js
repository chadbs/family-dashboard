import * as THREE from 'three';

/**
 * Ultra-fast, zero-dependency glTF 2.0 (.glb) loader for Blender 4.0 models.
 * Parses binary GLB chunks directly into Three.js MeshStandard/Physical materials
 * with smooth normals, PBR roughness/metallic/emissive, and cached cloning.
 */

const COMP_TYPE = {
  5120: Int8Array,
  5121: Uint8Array,
  5122: Int16Array,
  5123: Uint16Array,
  5125: Uint32Array,
  5126: Float32Array,
};
const TYPE_LEN = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };

const cache = new Map();

function readAccessor(json, bin, idx) {
  const acc = json.accessors[idx];
  const bv = json.bufferViews[acc.bufferView];
  const Ctor = COMP_TYPE[acc.componentType];
  const itemSize = TYPE_LEN[acc.type];
  const byteOffset = (bv.byteOffset || 0) + (acc.byteOffset || 0);
  const count = acc.count * itemSize;
  const arr = new Ctor(bin.buffer, bin.byteOffset + byteOffset, count);
  return { arr, itemSize, normalized: !!acc.normalized };
}

function buildMaterial(def) {
  const pbr = def?.pbrMetallicRoughness || {};
  const col = pbr.baseColorFactor || [1, 1, 1, 1];
  const alpha = col[3] ?? 1;
  const emissive = def?.emissiveFactor || [0, 0, 0];
  const emStrength = def?.extensions?.KHR_materials_emissive_strength?.emissiveStrength ?? 1;
  const isTransparent = def?.alphaMode === 'BLEND' || alpha < 0.99;

  const opts = {
    name: def?.name || '',
    color: new THREE.Color(col[0], col[1], col[2]),
    roughness: pbr.roughnessFactor ?? 0.5,
    metalness: pbr.metallicFactor ?? 0.0,
    emissive: new THREE.Color(emissive[0], emissive[1], emissive[2]),
    emissiveIntensity: emStrength,
    transparent: isTransparent,
    opacity: alpha,
    side: def?.doubleSided ? THREE.DoubleSide : THREE.FrontSide,
  };
  return new THREE.MeshStandardMaterial(opts);
}

export function parseGLB(buffer) {
  const dv = new DataView(buffer);
  const magic = dv.getUint32(0, true);
  if (magic !== 0x46546c67) throw new Error('Invalid GLB header');

  let offset = 12;
  let json = null;
  let bin = null;
  while (offset < buffer.byteLength) {
    const chunkLen = dv.getUint32(offset, true);
    const chunkType = dv.getUint32(offset + 4, true);
    offset += 8;
    if (chunkType === 0x4e4f534a) {
      const txt = new TextDecoder().decode(new Uint8Array(buffer, offset, chunkLen));
      json = JSON.parse(txt);
    } else if (chunkType === 0x004e4942) {
      bin = new Uint8Array(buffer, offset, chunkLen);
    }
    offset += chunkLen;
  }
  if (!json || !bin) throw new Error('Incomplete GLB chunks');

  const materials = (json.materials || []).map(buildMaterial);
  const defaultMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55 });

  const buildMesh = (meshIdx) => {
    const mdef = json.meshes[meshIdx];
    const grp = new THREE.Group();
    grp.name = mdef.name || `mesh_${meshIdx}`;
    for (const prim of mdef.primitives) {
      const geo = new THREE.BufferGeometry();
      const pos = readAccessor(json, bin, prim.attributes.POSITION);
      geo.setAttribute('position', new THREE.BufferAttribute(pos.arr, pos.itemSize, pos.normalized));
      if (prim.attributes.NORMAL !== undefined) {
        const nor = readAccessor(json, bin, prim.attributes.NORMAL);
        geo.setAttribute('normal', new THREE.BufferAttribute(nor.arr, nor.itemSize, nor.normalized));
      }
      if (prim.attributes.TEXCOORD_0 !== undefined) {
        const uv = readAccessor(json, bin, prim.attributes.TEXCOORD_0);
        geo.setAttribute('uv', new THREE.BufferAttribute(uv.arr, uv.itemSize, uv.normalized));
      }
      if (prim.indices !== undefined) {
        const ix = readAccessor(json, bin, prim.indices);
        geo.setIndex(new THREE.BufferAttribute(ix.arr, 1));
      }
      if (prim.attributes.NORMAL === undefined) geo.computeVertexNormals();
      const mat = prim.material !== undefined ? materials[prim.material] : defaultMat;
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = !mat.transparent;
      mesh.receiveShadow = true;
      grp.add(mesh);
    }
    return grp;
  };

  const nodes = (json.nodes || []).map((ndef, i) => {
    const obj = ndef.mesh !== undefined ? buildMesh(ndef.mesh) : new THREE.Group();
    obj.name = ndef.name || `node_${i}`;
    if (ndef.matrix) {
      const m = new THREE.Matrix4().fromArray(ndef.matrix);
      m.decompose(obj.position, obj.quaternion, obj.scale);
    } else {
      if (ndef.translation) obj.position.fromArray(ndef.translation);
      if (ndef.rotation) obj.quaternion.fromArray(ndef.rotation);
      if (ndef.scale) obj.scale.fromArray(ndef.scale);
    }
    return obj;
  });

  (json.nodes || []).forEach((ndef, i) => {
    if (ndef.children) {
      for (const c of ndef.children) nodes[i].add(nodes[c]);
    }
  });

  const root = new THREE.Group();
  const sceneIdx = json.scene ?? 0;
  const sceneNodes = json.scenes?.[sceneIdx]?.nodes || [];
  for (const ni of sceneNodes) root.add(nodes[ni]);
  return root;
}

export async function loadGLB(url) {
  let prom = cache.get(url);
  if (!prom) {
    prom = fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status} for ${url}`);
        return r.arrayBuffer();
      })
      .then((buf) => parseGLB(buf));
    cache.set(url, prom);
  }
  const tpl = await prom;
  return tpl.clone(true);
}

export async function preloadModels(names, base = './assets/models/') {
  await Promise.all(names.map((n) => loadGLB(`${base}${n}.glb`)));
}

export function getModel(name, base = './assets/models/') {
  return loadGLB(`${base}${name}.glb`);
}
