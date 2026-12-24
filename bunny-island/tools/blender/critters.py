# The animals: bunny, turtle, giraffe (the families), and sheep, cow, chick,
# sea turtle, crab. Each is sculpted from soft blobs melted together into one
# smooth skin (a signed distance field turned into a mesh), painted per point,
# and exported as ONE mesh. The game (scripts/critter.gdshader) grows the fur
# and moves heads, ears, arms and eyes, using these numbers in the mesh:
#   COLOR.rgb colour, COLOR.a baked shade    UV fur strand coordinates
#   UV2.x part (0 body 1 head 2 ear-L 3 ear-R 4 arm-R 5 eye 6 arm-L)
#   UV2.y tint mask (0 none, 1 fur colour, 2 family colour)
#   UV3.x fur length in metres (0 = bare skin)   UV3.y shine
# Run: blender -b -P critters.py -- [names]     Models face +Y.
import bpy, bmesh, math, os, sys, random
import numpy as np
from mathutils import Vector, Matrix, Euler
from mathutils.bvhtree import BVHTree
import openvdb

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")


def lin(h):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return np.array([x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c])


class Blob:
    """An ellipsoid (or a tapered limb when b is given)."""
    def __init__(s, c, r, col, part=0, mask=0, fur=.05, rot=(0, 0, 0), b=None, rb=None, shine=0, hard=False):
        s.c, s.col, s.part, s.mask, s.fur, s.shine, s.hard = np.array(c, float), lin(col), part, mask, fur, shine, hard
        s.r = np.array(r if hasattr(r, "__len__") else (r, r, r), float)
        s.R = np.array(Euler(rot).to_matrix()).T
        s.b = None if b is None else np.array(b, float)
        s.rb = rb if rb is not None else (r if not hasattr(r, "__len__") else r[0])

    def sdf(s, P):
        if s.b is not None:
            ab = s.b - s.c
            t = np.clip(((P - s.c) @ ab) / (ab @ ab), 0, 1)
            return np.linalg.norm(P - s.c - t[..., None] * ab, axis=-1) - (s.r[0] + (s.rb - s.r[0]) * t)
        q = (P - s.c) @ s.R.T
        k0 = np.linalg.norm(q / s.r, axis=-1)
        k1 = np.linalg.norm(q / (s.r * s.r), axis=-1)
        return k0 * (k0 - 1) / np.maximum(k1, 1e-6)


def smin(ds, k):
    m = np.min(ds, axis=0)
    return m - k * np.log(np.sum(np.exp(-(np.array(ds) - m) / k), axis=0))


def skin(blobs, k=.05, voxel=.03, tris=2400):
    """Melt the blobs together and return (verts, triangles)."""
    lo = np.min([np.minimum(b.c, b.c if b.b is None else b.b) - max(b.r.max(), b.rb) for b in blobs], axis=0) - .15
    hi = np.max([np.maximum(b.c, b.c if b.b is None else b.b) + max(b.r.max(), b.rb) for b in blobs], axis=0) + .15
    n = np.ceil((hi - lo) / voxel).astype(int)
    g = np.stack(np.meshgrid(*[lo[i] + np.arange(n[i]) * voxel for i in range(3)], indexing="ij"), -1)
    d = smin([b.sdf(g) for b in blobs], k)
    grid = openvdb.FloatGrid(background=1.0)
    grid.copyFromArray(d.astype(np.float32))
    pts, quads = grid.convertToQuads(0.0)
    me = bpy.data.meshes.new("skin")
    me.from_pydata((pts * voxel + lo).tolist(), [], [tuple(int(x) for x in q[::-1]) for q in quads])
    o = bpy.data.objects.new("skin", me)
    bpy.context.scene.collection.objects.link(o)
    m = o.modifiers.new("d", "DECIMATE")
    m.ratio = min(1.0, tris / (len(quads) * 2))
    dg = bpy.context.evaluated_depsgraph_get()
    me2 = bpy.data.meshes.new_from_object(o.evaluated_get(dg))
    bm = bmesh.new()
    bm.from_mesh(me2)
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bpy.data.objects.remove(o)
    V = np.array([v.co[:] for v in bm.verts])
    F = [tuple(v.index for v in f.verts) for f in bm.faces]
    bm.free()
    return V, F


class Beast:
    def __init__(s, name):
        s.name, s.V, s.F, s.D = name, [], [], []     # D = per vertex (rgb, part, mask, fur, shine)

    def add(s, blobs, k=.05, voxel=.03, tris=2400, paint=None, soft=.03):
        V, F = skin(blobs, k, voxel, tris)
        ds = np.array([b.sdf(V) for b in blobs])
        w = np.exp(-(ds - ds.min(0)) / soft)
        w /= w.sum(0)
        near = ds.argmin(0)
        base = len(s.V)
        for i, p in enumerate(V):
            col = sum(w[j, i] * blobs[j].col for j in range(len(blobs)))
            fur = sum(w[j, i] * blobs[j].fur for j in range(len(blobs)))
            b = blobs[near[i]]
            d = [col, b.part, b.mask, fur, b.shine]
            if paint:
                paint(p, d)
            s.V.append(p)
            s.D.append(d)
        s.F += [tuple(base + q for q in f) for f in F]

    def eye(s, sx, c, r, iris, turn):
        """A wet, dark eye: wide pupil, coloured iris, a glint of sky."""
        base = len(s.V)
        s.ball((sx * c[0], c[1], c[2]), r, "#120904", 5, 0, 1, 20, (0, 0, -sx * turn))
        look = np.array((math.sin(sx * turn), math.cos(sx * turn), .06))
        for i in range(base, len(s.V)):
            d = (s.V[i] - np.array((sx * c[0], c[1], c[2]))) / np.array(r)
            d = d / np.linalg.norm(d)
            a = float(d @ look)
            if .45 < a < .86:
                s.D[i][0] = lin(iris)
        g = np.array((sx * c[0], c[1], c[2])) + np.array((sx * .30 + .22, .80, .50)) * np.array(r) * 1.02
        s.ball(tuple(g), r[0] * .23, "#ffffff", 5, 0, 1, 8)

    def ball(s, c, r, col, part=0, mask=0, shine=1, seg=14, rot=(0, 0, 0)):
        bm = bmesh.new()
        bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=max(6, seg // 2 + 1), radius=1)
        r = r if hasattr(r, "__len__") else (r, r, r)
        bm.transform(Matrix.Translation(c) @ Euler(rot).to_matrix().to_4x4() @ Matrix.Diagonal((*r, 1)))
        s._raw(bm, col, part, mask, shine)

    def torus(s, c, R, r, col, mask=0, rot=(0, 0, 0), squash=1, part=0, seg=22, ring=8):
        bm = bmesh.new()
        vs = [[bm.verts.new(((R + r * math.cos(q)) * math.cos(p), (R + r * math.cos(q)) * math.sin(p) * squash, r * 1.25 * math.sin(q))) for q in (math.tau * j / ring for j in range(ring))] for p in (math.tau * i / seg for i in range(seg))]
        for i in range(seg):
            for j in range(ring):
                bm.faces.new((vs[i][j], vs[(i + 1) % seg][j], vs[(i + 1) % seg][(j + 1) % ring], vs[i][(j + 1) % ring]))
        bm.transform(Matrix.Translation(c) @ Euler(rot).to_matrix().to_4x4())
        s._raw(bm, col, part, mask, 0)

    def _raw(s, bm, col, part, mask, shine):
        bmesh.ops.triangulate(bm, faces=bm.faces[:])
        bm.verts.index_update()
        base = len(s.V)
        for v in bm.verts:
            s.V.append(np.array(v.co[:]))
            s.D.append([lin(col), part, mask, 0.0, shine])
        for f in bm.faces:
            s.F.append(tuple(base + v.index for v in f.verts))
        bm.free()

    def done(s, scale=1.0):
        me = bpy.data.meshes.new(s.name)
        me.from_pydata([tuple(v * scale) for v in s.V], [], s.F)
        me.update()
        for p in me.polygons:
            p.use_smooth = True
        tree = BVHTree.FromPolygons([v.co[:] for v in me.vertices], [p.vertices[:] for p in me.polygons])
        dirs = []
        for i in range(48):
            z = math.sqrt((i + .5) / 48)
            a = i * 2.399963
            dirs.append((math.cos(a) * math.sqrt(1 - z * z), math.sin(a) * math.sqrt(1 - z * z), z))
        shade = []
        for v in me.vertices:
            n = v.normal
            t = n.orthogonal().normalized()
            b = n.cross(t)
            hit = 0
            for x, y, z in dirs:
                d = t * x + b * y + n * z
                h = tree.ray_cast(v.co + n * .012, d, .7)
                if h[0] is not None:
                    hit += 1 - h[3] / .7 * .5
                elif d.z < 0 and v.co.z < .35:
                    hit += .45 * (1 - v.co.z / .35)
            shade.append(max(.25, 1 - .95 * hit / 48))
        col = me.color_attributes.new("Color", "FLOAT_COLOR", "POINT")
        for i, d in enumerate(s.D):
            col.data[i].color = (*[float(min(1, max(0, c))) for c in d[0]], shade[i])
        me.color_attributes.active_color_index = 0
        me.color_attributes.render_color_index = 0
        u0, u1, u2 = me.uv_layers.new(name="UVMap"), me.uv_layers.new(name="UV2"), me.uv_layers.new(name="UV3")
        for p in me.polygons:
            n = p.normal
            ax = max(range(3), key=lambda k: abs(n[k]))
            for li in p.loop_indices:
                i = me.loops[li].vertex_index
                c = me.vertices[i].co
                q = [(c.y, c.z), (c.x, c.z), (c.x, c.y)][ax]
                u0.data[li].uv = (q[0] + ax * .37, q[1])
                u1.data[li].uv = (float(s.D[i][1]), 1 - float(s.D[i][2]))      # glTF flips V
                u2.data[li].uv = (float(s.D[i][3]) * scale, 1 - float(s.D[i][4]))
        o = bpy.data.objects.new(s.name, me)
        me.materials.append(bpy.data.materials.new("fur"))
        bpy.context.scene.collection.objects.link(o)
        out = os.path.join(ROOT, "models", "real", s.name + ".glb")
        bpy.ops.export_scene.gltf(filepath=out, export_format="GLB", export_yup=True, export_vertex_color="ACTIVE", export_all_vertex_colors=False, export_animations=False)
        co = np.array([v.co[:] for v in me.vertices])
        print("exported %s: %d tris, size %s .. %s" % (s.name, len(me.polygons), co.min(0).round(2), co.max(0).round(2)))


def noise(p, f, seed=0):
    from mathutils import noise as nz
    return nz.noise(Vector(p) * f + Vector((seed * 7.1, 3.3, seed)))


# ------------------------------------------------------------------ the families

def bunny():
    b = Beast("bunny")
    W, CR, PK = "#ffffff", "#fffcf6", "#f3c8bd"
    B = Blob
    body = [
        B((0, -.10, .62), (.46, .44, .56), W, 0, 1, .085),             # sitting body
        B((0, .20, .74), (.32, .26, .42), CR, 0, 0, .11),              # fluffy chest
        B((-.34, .04, .33), (.23, .38, .32), W, 0, 1, .075), B((.34, .04, .33), (.23, .38, .32), W, 0, 1, .075),
        B((-.30, .42, .09), (.13, .29, .085), CR, 0, 1, .035), B((.30, .42, .09), (.13, .29, .085), CR, 0, 1, .035),
        B((0, -.58, .42), (.19, .17, .19), CR, 0, 0, .12),             # tail
        B((-.31, .22, .94), .105, W, 4, 1, .05, b=(-.27, .50, .66), rb=.085), B((.31, .22, .94), .105, W, 6, 1, .05, b=(.27, .50, .66), rb=.085),
    ]
    arms, body = body[-2:], body[:-2]
    b.add(body, .055, .034, 2000)
    for a in arms:                                       # separate, so they can wave
        b.add([a], .03, .03, 170)
    head = [
        B((0, .12, 1.52), (.39, .40, .37), W, 1, 1, .05),
        B((-.19, .30, 1.40), (.20, .19, .17), W, 1, 1, .045), B((.19, .30, 1.40), (.20, .19, .17), W, 1, 1, .045),
        B((-.085, .49, 1.40), (.105, .085, .085), CR, 1, 0, .022), B((.085, .49, 1.40), (.105, .085, .085), CR, 1, 0, .022),
        B((0, .44, 1.31), (.085, .075, .06), CR, 1, 0, .02),
        B((0, .37, 1.56), (.10, .17, .13), W, 1, 1, .022),
    ]
    def eye_sockets(p, d):
        for sx in (-1, 1):
            q = math.dist(p, (sx * .27, .37, 1.585))
            if q < .15:
                d[3] *= max(0, (q - .09) / .06)
                d[0] = d[0] * (.45 + .55 * max(0, min(1, (q - .10) / .05)))
    b.add(head, .045, .028, 1500, eye_sockets)
    for sx, part in ((-1, 2), (1, 3)):
        ear = [B((sx * .15, .02, 1.78), .085, W, part, 1, .03, b=(sx * .205, -.05, 2.12), rb=.125), B((sx * .205, -.05, 2.12), .125, W, part, 1, .03, b=(sx * .235, -.12, 2.47), rb=.05)]
        def inner(p, d, sx=sx):
            t = (p[2] - 1.76) / .7
            cx = sx * (.15 + .09 * t)
            f = p[1] - (.02 - .15 * t)
            if f > .012 and abs(p[0] - cx) < .072 * math.sin(max(.05, min(1, t * 1.02)) * math.pi) ** .5 and .04 < t < .93:
                d[0] = lin(PK) * (.92 + .1 * noise(p, 9))
                d[2] = 0
                d[3] = .006
                p[1] -= .055 * math.sin(t * math.pi) * (1 - abs(p[0] - cx) / .085)
        n0 = len(b.V)
        b.add(ear, .03, .022, 620, inner)
        for i in range(n0, len(b.V)):                   # ears are flat, not round
            t = (b.V[i][2] - 1.76) / .7
            yc = .02 - .15 * t
            b.V[i][1] = yc + (b.V[i][1] - yc) * .55
        b.eye(sx, (.272, .368, 1.585), (.080, .088, .094), "#5a3216", .75)
    b.ball((0, .575, 1.462), (.048, .034, .034), "#c9706c", 1, 0, .6, 12)
    b.torus((0, .11, 1.14), .295, .075, "#ffffff", 2, (-.12, 0, 0), .95)
    b.ball((-.13, .42, 1.06), (.06, .05, .15), "#ffffff", 0, 2, 0, 10, (0, .25, 0))
    b.done()


def turtle():
    b = Beast("turtle")
    SK, SK2, BL = "#9db866", "#c3cc86", "#e6daa4"
    B = Blob
    def scales(p, d):
        n = noise(p, 11)
        d[0] = d[0] * (.82 + .3 * max(0, n + .4))
    legs = []
    for sx in (-1, 1):
        legs += [B((sx * .55, .50, .30), .20, SK, 4 if sx < 0 else 6, 0, 0, b=(sx * .72, .66, .11), rb=.17), B((sx * .52, -.52, .28), .20, SK, 0, 0, 0, b=(sx * .68, -.66, .11), rb=.17)]
        legs += [B((sx * .74, .74, .07), (.16, .17, .07), SK2, 4 if sx < 0 else 6, 0, 0), B((sx * .70, -.68, .07), (.16, .16, .07), SK2, 0, 0, 0)]
    b.add(legs + [B((0, -.85, .24), .07, SK, 0, 0, 0, b=(0, -1.08, .16), rb=.025), B((0, 0, .27), (.66, .80, .15), BL, 0, 0, 0)], .05, .04, 1500, scales)
    # a domed shell with raised plates
    seeds = [(0, .52), (0, 0), (0, -.52)] + [(sx * .48, y) for sx in (-1, 1) for y in (.62, .22, -.22, -.62)] + [(math.cos(a) * .98, math.sin(a) * 1.12) for a in (i * math.tau / 20 for i in range(20))]
    def plates(p, d):
        if p[2] < .30:
            d[0] = lin("#c2a65e") * .8
            return
        ds = sorted((math.dist((p[0] * 1.12, p[1]), s) for s in seeds))
        e = ds[1] - ds[0]
        g = min(1, e / .11)
        rings = .5 + .5 * math.sin(ds[0] * 62)
        d[0] = lin("#33260f") * (1 - g) + (lin("#a8823a") * (.70 + .30 * rings) + lin("#dcb35a") * max(0, .55 - ds[0] * 2.2)) * g
        p[2] += .028 * g - .012
    b.add([B((0, 0, .34), (.80, .94, .50), "#7a5c2a", 0, 0, 0, shine=.35), B((0, 0, .33), (.88, 1.02, .10), "#8a6a2c", 0, 0, 0, shine=.35)], .035, .036, 3000, plates)
    b.add([B((0, .82, .52), .155, SK, 0, 0, 0, b=(0, 1.02, .82), rb=.14)], .04, .035, 300, scales)
    head = [B((0, 1.10, .95), (.235, .27, .22), SK, 1, 0, 0), B((0, 1.30, .89), (.165, .16, .13), SK2, 1, 0, 0), B((-.13, 1.18, 1.03), .10, SK, 1, 0, 0), B((.13, 1.18, 1.03), .10, SK, 1, 0, 0)]
    def face(p, d):
        scales(p, d)
        if p[1] > 1.2:
            m = p[2] - (.845 + .5 * p[0] * p[0] + .02)
            if abs(m) < .012:
                d[0] = d[0] * .3
    b.add(head, .045, .024, 1100, face)
    for sx in (-1, 1):
        b.eye(sx, (.175, 1.245, 1.04), (.062, .07, .072), "#8a6420", .6)
        b.ball((sx * .045, 1.455, .93), .012, "#1e2410", 1, 0, 0, 6)
    b.torus((0, .98, .74), .175, .055, "#ffffff", 2, (-.55, 0, 0), 1.0)
    b.done()


def giraffe():
    b = Beast("giraffe")
    T, CR = "#e9c88c", "#f6e6c4"
    B = Blob
    rnd = random.Random(3)
    seeds = [np.array((rnd.uniform(-.6, .6), rnd.uniform(-1, 1), rnd.uniform(0, 3.2))) for _ in range(330)]
    S = np.array(seeds)
    def patches(p, d):
        if d[2] == 2:
            return
        q = np.sort(np.linalg.norm(S - p + .05 * np.array((noise(p, 5), noise(p, 5, 1), noise(p, 5, 2))), axis=1))
        e = q[1] - q[0]
        belly = max(0, min(1, (p[2] - .55) / .3)) if p[2] < 1.5 else 1
        muzzle = max(0, min(1, (.60 - p[1]) / .12)) if p[2] > 2.3 else 1
        g = min(1, max(0, (e - .035) / .025)) * belly * muzzle
        d[0] = d[0] * (1 - g) + lin("#9a5a26") * (.85 + .3 * noise(p, 3)) * g
    body = [B((0, -.12, 1.12), (.34, .56, .36), T, 0, 0, .018), B((0, .26, 1.24), (.27, .28, .34), T, 0, 0, .018)]
    for sx in (-1, 1):
        for y in (.30, -.46):
            body += [B((sx * .19, y, .95), .13, T, 0, 0, .014, b=(sx * .20, y + .01, .48), rb=.082), B((sx * .20, y + .01, .48), .082, CR, 0, 0, .012, b=(sx * .20, y, .10), rb=.07), B((sx * .20, y + .02, .055), (.10, .12, .06), "#4a3426", 0, 0, 0, shine=.3)]
    body += [B((0, .36, 1.42), .20, T, 0, 0, .018, b=(0, .62, 2.42), rb=.125), B((0, -.66, 1.20), .04, T, 0, 0, .01, b=(0, -.80, .82), rb=.025), B((0, -.81, .74), (.06, .06, .11), "#3a2818", 0, 0, .05)]
    b.add(body, .05, .036, 3200, patches, .02)
    b.add([B((0, .27 + .0, 1.62), .045, "#7a4522", 0, 0, .05, b=(0, .50, 2.50), rb=.04)], .02, .03, 200)
    head = [B((0, .66, 2.58), (.185, .23, .19), T, 1, 0, .015), B((0, .90, 2.49), (.135, .22, .125), CR, 1, 0, .012), B((0, 1.04, 2.455), (.125, .11, .10), "#e8cfa6", 1, 0, .008),
            B((-.08, .62, 2.74), .035, T, 1, 0, .012, b=(-.095, .60, 2.94), rb=.032), B((.08, .62, 2.74), .035, T, 1, 0, .012, b=(.095, .60, 2.94), rb=.032),
            B((-.095, .60, 2.965), .052, "#3a2818", 1, 0, .02), B((.095, .60, 2.965), .052, "#3a2818", 1, 0, .02)]
    def face(p, d):
        if p[1] > .85:
            if abs(p[2] - (2.435 + p[0] * p[0] * 1.2)) < .011 and p[1] > .95:
                d[0] = d[0] * .35
        elif p[2] < 2.75:
            patches(p, d)
    b.add(head, .04, .024, 1700, face, .02)
    for sx, part in ((-1, 2), (1, 3)):
        def inner(p, d):
            if p[1] > .585:
                d[0] = lin("#efc7ae")
        b.add([B((sx * .27, .58, 2.66), (.15, .035, .07), T, part, 0, .014, (0, -sx * .35, 0))], .02, .02, 220, inner)
        b.eye(sx, (.155, .775, 2.615), (.052, .062, .062), "#4a2a14", .8)
        b.ball((sx * .05, 1.135, 2.49), (.016, .012, .02), "#4a2f22", 1, 0, 0, 6)
    b.torus((0, .54, 2.10), .165, .055, "#ffffff", 2, (-.25, 0, 0), 1)
    b.done()


# ------------------------------------------------------------------ farm and beach

def sheep():
    b = Beast("sheep")
    W, F = "#f3ecdc", "#3b322c"
    B = Blob
    rnd = random.Random(2)
    wool = [B((0, -.05, .80), (.46, .66, .42), W, 0, 0, .10)]
    for i in range(46):
        a, z = rnd.uniform(0, math.tau), rnd.uniform(-.5, 1)
        r = math.sqrt(max(0, 1 - z * z))
        wool.append(B((math.cos(a) * r * .42, -.05 + math.sin(a) * r * .62, .80 + z * .38), rnd.uniform(.10, .16), W, 0, 0, .10))
    b.add(wool, .02, .042, 2200)
    legs = [B((sx * .24, y, .55), .085, F, 0, 0, .008, b=(sx * .24, y, .07), rb=.062) for sx in (-1, 1) for y in (.34, -.42)]
    for l in legs:
        b.add([l], .02, .035, 90)
    b.add([B((0, .72, 1.10), (.17, .20, .20), F, 1, 0, .012), B((0, .92, 1.00), (.115, .15, .115), "#4a4038", 1, 0, .008), B((0, .60, 1.26), (.20, .17, .13), W, 1, 0, .09)], .035, .026, 900)
    for sx, part in ((-1, 2), (1, 3)):
        b.add([B((sx * .27, .66, 1.12), (.14, .04, .06), F, part, 0, .01, (0, sx * .35, 0))], .02, .022, 130)
        b.eye(sx, (.125, .87, 1.13), (.038, .042, .044), "#9a7430", .7)
    b.done()


def cow():
    b = Beast("cow")
    W, PK = "#f4efe6", "#d9a08e"
    B = Blob
    def holstein(p, d):
        n = noise((p[0] * .9, p[1], p[2]), 2.1, 4)
        g = min(1, max(0, (n - .02) / .05))
        d[0] = d[0] * (1 - g) + lin("#1d1916") * g
    body = [B((0, -.15, 1.05), (.42, .86, .46), W, 0, 0, .014), B((0, .52, 1.14), (.34, .34, .42), W, 0, 0, .014), B((0, -.82, 1.20), (.32, .22, .28), W, 0, 0, .014)]
    for sx in (-1, 1):
        for y in (.48, -.76):
            body += [B((sx * .25, y, .85), .15, W, 0, 0, .012, b=(sx * .25, y, .42), rb=.095), B((sx * .25, y, .42), .095, W, 0, 0, .01, b=(sx * .25, y, .12), rb=.08)]
    b.add(body + [B((0, .74, 1.35), .23, W, 0, 0, .014, b=(0, .95, 1.55), rb=.19)], .06, .05, 2400, holstein, .02)
    for sx in (-1, 1):
        for y in (.48, -.76):
            b.ball((sx * .25, y + .02, .06), (.105, .125, .07), "#2a211c", 0, 0, .3, 10)
    b.add([B((0, -.42, .62), (.17, .19, .12), PK, 0, 0, 0)], .02, .04, 160)
    b.add([B((0, -1.0, 1.32), .035, W, 0, 0, .008, b=(0, -1.12, .72), rb=.022), B((0, -1.12, .62), (.05, .05, .11), "#1d1916", 0, 0, .05)], .02, .03, 220)
    head = [B((0, 1.08, 1.68), (.20, .24, .21), W, 1, 0, .012), B((0, 1.34, 1.56), (.155, .22, .15), W, 1, 0, .01), B((0, 1.50, 1.52), (.165, .11, .125), PK, 1, 0, 0, shine=.3)]
    def face(p, d):
        if abs(p[0]) > .075 and p[1] < 1.36:
            d[0] = lin("#1d1916")
    b.add(head, .04, .028, 1000, face, .02)
    for sx, part in ((-1, 2), (1, 3)):
        b.add([B((sx * .30, 1.02, 1.72), (.16, .04, .075), "#1d1916", part, 0, .012, (0, sx * .25, 0))], .02, .024, 150)
        b.add([B((sx * .13, 1.02, 1.86), .04, "#e2d3b2", 1, 0, 0, b=(sx * .22, 1.03, 2.02), rb=.014, shine=.4)], .01, .018, 90)
        b.eye(sx, (.165, 1.215, 1.71), (.046, .054, .054), "#4a2a14", .8)
        b.ball((sx * .07, 1.60, 1.55), (.024, .014, .02), "#5a332a", 1, 0, 0, 8)
    b.done()


def chick():
    b = Beast("chick")
    Y = "#fde68a"
    B = Blob
    b.add([B((0, 0, .27), (.17, .20, .17), Y, 0, 0, .045), B((0, -.17, .32), (.07, .09, .06), Y, 0, 0, .04), B((-.155, 0, .27), (.045, .13, .09), "#f8da72", 4, 0, .035), B((.155, 0, .27), (.045, .13, .09), "#f8da72", 6, 0, .035)], .025, .02, 700)
    b.add([B((0, .10, .50), (.125, .125, .12), Y, 1, 0, .035)], .02, .018, 420)
    b.add([B((0, .235, .49), .035, "#e88a24", 1, 0, 0, b=(0, .30, .475), rb=.010, shine=.4)], .01, .01, 90)
    for sx in (-1, 1):
        b.ball((sx * .078, .185, .53), .021, "#0c0705", 5, 0, 1, 8)
        b.add([B((sx * .07, .01, .13), .014, "#e88a24", 0, 0, 0, b=(sx * .07, .02, .02), rb=.014), B((sx * .07, .05, .014), (.04, .06, .014), "#e88a24", 0, 0, 0)], .008, .012, 90)
    b.done(1.25)


def seaturtle():
    b = Beast("seaturtle")
    SK = "#5d7f6a"
    B = Blob
    def spots(p, d):
        n = noise(p, 9)
        d[0] = lin("#d9d6b4") * .8 if n < -.08 else d[0]
    seeds = [(0, .5), (0, 0), (0, -.5)] + [(sx * .42, y) for sx in (-1, 1) for y in (.5, .1, -.3, -.65)] + [(math.cos(a) * .85, math.sin(a) * 1.08) for a in (i * math.tau / 18 for i in range(18))]
    def plates(p, d):
        if p[2] < .12:
            d[0] = lin("#d6cf9e")
            return
        ds = sorted((math.dist((p[0] * 1.1, p[1]), s) for s in seeds))
        g = min(1, (ds[1] - ds[0]) / .07)
        d[0] = lin("#c9b777") * (1 - g) + lin("#5b4a26") * (.8 + .5 * noise(p, 8)) * g
    b.add([B((0, 0, .15), (.66, .90, .26), "#5b4a26", 0, 0, 0, shine=.6)], .02, .04, 1500, plates)
    b.add([B((0, .92, .17), .13, SK, 1, 0, 0, b=(0, 1.12, .20), rb=.14), B((0, 1.22, .22), (.15, .19, .14), SK, 1, 0, 0)], .04, .03, 500, spots)
    for sx, part in ((-1, 4), (1, 6)):
        b.add([B((sx * .52, .52, .12), (.20, .17, .05), SK, part, 0, 0), B((sx * .92, .40, .10), (.42, .16, .035), SK, part, 0, 0, (0, 0, -sx * .5))], .04, .03, 420, spots)
        b.add([B((sx * .48, -.86, .10), (.24, .13, .035), SK, 0, 0, 0, (0, 0, sx * .8))], .03, .03, 160, spots)
        b.ball((sx * .125, 1.31, .27), .035, "#0c0705", 5, 0, 1, 10)
    b.done()


def crab():
    b = Beast("crab")
    R = "#c65a3c"
    B = Blob
    def speck(p, d):
        d[0] = d[0] * (.8 + .5 * max(0, noise(p, 14) + .3)) if p[2] > .16 else lin("#efc7a0")
    b.add([B((0, 0, .24), (.36, .26, .13), R, 0, 0, 0, shine=.5)], .02, .025, 600, speck)
    for sx, part in ((-1, 4), (1, 6)):
        for k in range(4):
            y = .14 - k * .12
            knee = (sx * .52, y * 1.7, .30)
            b.add([B((sx * .30, y, .22), .04, R, 0, 0, 0, b=knee, rb=.034, shine=.4), B(knee, .034, R, 0, 0, 0, b=(sx * .68, y * 2.0, .02), rb=.012, shine=.4)], .012, .02, 130)
        b.add([B((sx * .30, .20, .25), .05, R, part, 0, 0, b=(sx * .42, .42, .28), rb=.05, shine=.4), B((sx * .38, .56, .31), (.13, .17, .09), "#d0704c", part, 0, 0, shine=.5)], .02, .022, 380)
        b.ball((sx * .33, .74, .31), (.035, .10, .04), "#e8835a", part, 0, .5, 8, (0, 0, sx * .25))
        b.ball((sx * .43, .74, .31), (.03, .09, .035), "#e8835a", part, 0, .5, 8, (0, 0, sx * .1))
        b.add([B((sx * .11, .20, .32), .018, R, 1, 0, 0, b=(sx * .12, .23, .43), rb=.018)], .01, .012, 60)
        b.ball((sx * .12, .235, .46), .042, "#0c0705", 5, 0, 1, 10)
        b.ball((sx * .12 + .012, .272, .478), .011, "#ffffff", 5, 0, 1, 6)
    b.done()


ALL = {"bunny": bunny, "turtle": turtle, "giraffe": giraffe, "sheep": sheep, "cow": cow, "chick": chick, "seaturtle": seaturtle, "crab": crab}
args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
for n in (args or ALL):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    ALL[n]()
