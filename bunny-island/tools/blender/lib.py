# Shared model builder for the game's Blender scripts.
#
# Every prop is drawn in the game with ONE material (scripts/prop.gdshader), so
# a whole locomotive or house is a single draw call. What a surface is made of
# travels in the mesh itself:
#   COLOR.rgb  tint            COLOR.a  baked ambient shade (ray-traced here)
#   UV         metres on the surface, for the tiling texture
#   UV2.x      which texture (LAYERS); "paint" is recoloured by the game
#   UV2.y      roughness, plus 2 if it is metal
#
# Blender is Z-up; models face +Y, which becomes "forward" (-Z) in Godot.

import bpy, bmesh, math, os, random
from mathutils import Vector, Matrix, Euler
from mathutils.bvhtree import BVHTree

LAYERS = {"plain": 0, "siding": 1, "shingle": 2, "brick": 3, "stone": 4, "wood": 5, "plaster": 6, "bark": 7, "paint": 9, "glow": 10}
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


class Mat:
    def __init__(self, col, layer="plain", rough=.6, metal=False):
        self.col = rgb(col) if isinstance(col, str) else col
        self.layer = LAYERS[layer]
        self.y = rough + (2 if metal else 0)


IRON = Mat("#24262b", rough=.45, metal=True)
STEEL = Mat("#b9bdc4", rough=.28, metal=True)
BRASS = Mat("#e0ab45", rough=.24, metal=True)
COPPER = Mat("#c9794f", rough=.3, metal=True)
BLACK = Mat("#17181b", rough=.42)
RUBBER = Mat("#1c1c1e", rough=.8)
GLASS = Mat("#7fa3b8", rough=.06)
WHITE = Mat("#f2efe8", rough=.5)
WOOD = Mat("#ffffff", "wood", .65)
PAINT = Mat("#ffffff", "paint", .22)


class Builder:
    def __init__(self, name):
        self.name = name
        self.bm = bmesh.new()
        self.col = self.bm.loops.layers.color.new("Color")
        self.uv = self.bm.loops.layers.uv.new("UVMap")
        self.uv2 = self.bm.loops.layers.uv.new("UV2")
        self.xf = Matrix.Identity(4)

    def _finish(self, faces, mat, smooth=True, vary=0.0):
        s = 1 + random.uniform(-vary, vary)
        for f in faces:
            f.smooth = smooth
            f.normal_update()
            n = f.normal
            if abs(n.z) < .95:
                u = Vector((0, 0, 1)).cross(n).normalized()
                v = n.cross(u)
            else:
                u, v = Vector((1, 0, 0)), Vector((0, 1, 0))
            for l in f.loops:
                l[self.col] = (min(1, mat.col[0] * s), min(1, mat.col[1] * s), min(1, mat.col[2] * s), 1)
                l[self.uv].uv = (l.vert.co.dot(u), l.vert.co.dot(v))
                l[self.uv2].uv = (mat.layer, 1 - mat.y)      # glTF flips V

    def _take(self, tmp, m, mat, smooth, vary=0.0):
        """Copy a temporary bmesh in, moved by m."""
        tmp.transform(self.xf @ m)
        if (self.xf @ m).determinant() < 0:
            bmesh.ops.reverse_faces(tmp, faces=tmp.faces[:])
        vs = {v: self.bm.verts.new(v.co) for v in tmp.verts}
        fs = []
        for f in tmp.faces:
            try:
                fs.append(self.bm.faces.new([vs[v] for v in f.verts]))
            except ValueError:
                pass
        tmp.free()
        self._finish(fs, mat, smooth, vary)
        return fs

    def box(self, c, size, mat, rot=(0, 0, 0), bevel=.02, seg=1, vary=0.0):
        t = bmesh.new()
        bmesh.ops.create_cube(t, size=1)
        t.transform(Matrix.Diagonal((*size, 1)))
        b = min(bevel, min(size) * .45)
        if b > 0:
            bmesh.ops.bevel(t, geom=t.edges[:] + t.verts[:], offset=b, segments=seg, affect="EDGES", profile=.5)
        return self._take(t, Matrix.Translation(c) @ Euler(rot).to_matrix().to_4x4(), mat, seg > 1, vary)

    def lathe(self, profile, mat, c=(0, 0, 0), rot=(0, 0, 0), seg=24, cap=True):
        """Spin [(radius, height), ...] round Z."""
        t = bmesh.new()
        rings = []
        for r, z in profile:
            if r < 1e-5:
                rings.append([t.verts.new((0, 0, z))])
            else:
                rings.append([t.verts.new((math.cos(a) * r, math.sin(a) * r, z)) for a in (math.tau * i / seg for i in range(seg))])
        for a, b in zip(rings, rings[1:]):
            for i in range(seg):
                j = (i + 1) % seg
                if len(a) == 1 and len(b) == 1:
                    continue
                if len(a) == 1:
                    t.faces.new((a[0], b[j], b[i])) if profile[0][1] > profile[-1][1] else t.faces.new((a[0], b[j], b[i]))
                elif len(b) == 1:
                    t.faces.new((a[i], a[j], b[0]))
                else:
                    t.faces.new((a[i], a[j], b[j], b[i]))
        if cap:
            if len(rings[0]) > 1:
                t.faces.new(list(reversed(rings[0])))
            if len(rings[-1]) > 1:
                t.faces.new(rings[-1])
        bmesh.ops.recalc_face_normals(t, faces=t.faces[:])
        return self._take(t, Matrix.Translation(c) @ Euler(rot).to_matrix().to_4x4(), mat, True)

    def cyl(self, a, b, r, mat, r2=None, seg=12):
        a, b = Vector(a), Vector(b)
        d = b - a
        r2 = r if r2 is None else r2
        q = d.to_track_quat("Z", "Y").to_euler()
        return self.lathe([(r, 0), (r2, d.length)], mat, a, q, seg)

    def pipe(self, pts, r, mat, seg=6):
        for p, q in zip(pts, pts[1:]):
            self.cyl(p, q, r, mat, seg=seg)
        for p in pts[1:-1]:
            self.ball(p, (r, r, r), mat, seg)

    def ball(self, c, size, mat, seg=12, rot=(0, 0, 0)):
        t = bmesh.new()
        bmesh.ops.create_uvsphere(t, u_segments=seg, v_segments=max(4, seg // 2), radius=1)
        t.transform(Matrix.Diagonal((*size, 1)))
        return self._take(t, Matrix.Translation(c) @ Euler(rot).to_matrix().to_4x4(), mat, True)

    def torus(self, c, R, r, mat, rot=(0, 0, 0), seg=24, ring=6):
        t = bmesh.new()
        vs = [[t.verts.new(((R + r * math.cos(q)) * math.cos(p), (R + r * math.cos(q)) * math.sin(p), r * math.sin(q))) for q in (math.tau * j / ring for j in range(ring))] for p in (math.tau * i / seg for i in range(seg))]
        for i in range(seg):
            for j in range(ring):
                t.faces.new((vs[i][j], vs[(i + 1) % seg][j], vs[(i + 1) % seg][(j + 1) % ring], vs[i][(j + 1) % ring]))
        return self._take(t, Matrix.Translation(c) @ Euler(rot).to_matrix().to_4x4(), mat, True)

    def poly(self, pts, mat, thick=0.0, axis=None, vary=0.0):
        """A flat polygon, extruded by `thick` along its normal."""
        t = bmesh.new()
        f = t.faces.new([t.verts.new(p) for p in pts])
        f.normal_update()
        if thick:
            r = bmesh.ops.extrude_face_region(t, geom=[f])
            vs = [e for e in r["geom"] if isinstance(e, bmesh.types.BMVert)]
            bmesh.ops.translate(t, verts=vs, vec=f.normal * thick)
            bmesh.ops.recalc_face_normals(t, faces=t.faces[:])
        return self._take(t, Matrix.Identity(4), mat, False, vary)

    def finish(self, angle=38, ao=True, dist=1.2, floor=None, rays=28, shade=.85, origin=None):
        """Make the object: split sharp edges, ray-trace the ambient shade."""
        me = bpy.data.meshes.new(self.name)
        if origin:
            self.bm.transform(Matrix.Translation(-Vector(origin)))
        self.bm.normal_update()
        if ao:
            self._split_big()
            self._ao(dist, floor, rays, shade)
        bmesh.ops.triangulate(self.bm, faces=self.bm.faces[:])
        self.bm.to_mesh(me)
        n = len(me.polygons)
        self.bm.free()
        me.set_sharp_from_angle(angle=math.radians(angle))
        me.color_attributes.active_color_index = 0
        me.color_attributes.render_color_index = 0
        m = bpy.data.materials.get("prop") or bpy.data.materials.new("prop")
        me.materials.append(m)
        o = bpy.data.objects.new(self.name, me)
        if origin:
            o.location = origin
        bpy.context.scene.collection.objects.link(o)
        print("  %s: %d triangles" % (self.name, n))
        return o

    def _split_big(self):
        """Give big flat faces a rim, so a wall whose corners hide behind trim
        is only shaded at its edges and not all over."""
        for f in [f for f in self.bm.faces if len(f.verts) == 4 and not f.smooth and f.calc_area() > .8]:
            t = min(.3, min(e.calc_length() for e in f.edges) * .3)
            bmesh.ops.inset_individual(self.bm, faces=[f], thickness=t, use_even_offset=True, use_interpolate=True)
        self.bm.normal_update()

    def _ao(self, dist, floor, rays, strength):
        tree = BVHTree.FromBMesh(self.bm)
        rnd = random.Random(5)
        dirs = []
        for i in range(rays):
            z = math.sqrt((i + .5) / rays)
            a = i * 2.399963
            r = math.sqrt(1 - z * z)
            dirs.append((math.cos(a) * r, math.sin(a) * r, z))
        cache = {}
        for f in self.bm.faces:
            for l in f.loops:
                n = l.vert.normal if f.smooth else f.normal
                key = (l.vert.index, round(n.x, 1), round(n.y, 1), round(n.z, 1), round(l.vert.co.x, 3), round(l.vert.co.y, 3), round(l.vert.co.z, 3))
                if key not in cache:
                    # sample just inside the face, so corners shade smoothly
                    p = l.vert.co.lerp(f.calc_center_median(), .06) + n * .006
                    t = n.orthogonal().normalized()
                    b = n.cross(t)
                    hit = 0.0
                    for x, y, z in dirs:
                        d = t * x + b * y + n * z
                        h = tree.ray_cast(p, d, dist)
                        if h[0] is not None:
                            hit += 1 - h[3] / dist * .6
                        elif floor is not None and d.z < 0 and p.z - floor < dist * 2:
                            hit += .55
                    cache[key] = max(.22, 1 - strength * hit / rays)
                c = l[self.col]
                l[self.col] = (c[0], c[1], c[2], cache[key])


def export(name, folder="real"):
    out = os.path.join(ROOT, "models", folder)
    os.makedirs(out, exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=os.path.join(out, name + ".glb"), export_format="GLB", export_apply=True, export_yup=True,
                              export_vertex_color="ACTIVE", export_all_vertex_colors=False, export_materials="EXPORT", export_animations=False)
    print("exported", name)
