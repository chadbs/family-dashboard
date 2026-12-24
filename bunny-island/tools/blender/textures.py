# Renders the game's natural textures in Blender Cycles from real geometry
# (thousands of grass blades, pebbles, leaves), so they look photographed.
# Everything tiles: whatever crosses an edge is repeated on the other side.
#
#   cd %LOCALAPPDATA%\AndroidBuild
#   ./blender/blender.exe -b --factory-startup -P .../tools/blender/textures.py -- grass
#
# Parts: grass, gravel, sand, rock, bark, needle, leaf, tuft, frond, blossom,
#        poppies, daisies, build (siding/shingles/brick/planks), then: atlas, detail

import bpy, math, os, random, sys
import numpy as np
from mathutils import Matrix, Vector, Euler

PART = sys.argv[sys.argv.index("--") + 1]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out")               # raw renders
FINAL = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "textures", "real")   # what the game loads
os.makedirs(OUT, exist_ok=True)
random.seed(11)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"
sc.cycles.device = "CPU"
sc.cycles.samples = 40
sc.cycles.use_denoising = True
sc.cycles.max_bounces = 5
sc.view_settings.view_transform = "Standard"
sc.render.image_settings.file_format = "PNG"
sc.render.threads_mode = "FIXED"
sc.render.threads = 6          # leave the PC usable


def lin(h):
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x + .055) / 1.055) ** 2.4 if x > .04045 else x / 12.92 for x in c)


def material(name, a, b=None, rough=.8, trans=0.0, seed_attr=True):
    """Colour varies per object between a and b; `trans` lets light through (leaves)."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    p = nt.nodes["Principled BSDF"]
    p.inputs["Roughness"].default_value = rough
    if b is None:
        p.inputs["Base Color"].default_value = (*lin(a), 1)
    else:
        info = nt.nodes.new("ShaderNodeObjectInfo")
        ramp = nt.nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].color = (*lin(a), 1)
        ramp.color_ramp.elements[1].color = (*lin(b), 1)
        nt.links.new(info.outputs["Random"], ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], p.inputs["Base Color"])
        if trans > 0:
            t = nt.nodes.new("ShaderNodeBsdfTranslucent")
            mix = nt.nodes.new("ShaderNodeMixShader")
            mix.inputs[0].default_value = trans
            nt.links.new(ramp.outputs["Color"], t.inputs["Color"])
            nt.links.new(p.outputs[0], mix.inputs[1])
            nt.links.new(t.outputs[0], mix.inputs[2])
            nt.links.new(mix.outputs[0], nt.nodes["Material Output"].inputs["Surface"])
    return m


def light(sun=2.2, sky=1.0, angle=35, soft=12):
    w = bpy.data.worlds.new("w")
    sc.world = w
    w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = (.82, .9, 1, 1)
    w.node_tree.nodes["Background"].inputs[1].default_value = sky
    l = bpy.data.lights.new("sun", "SUN")
    l.energy = sun
    l.angle = math.radians(soft)
    l.color = (1, .95, .86)
    o = bpy.data.objects.new("sun", l)
    o.rotation_euler = (math.radians(angle), 0, math.radians(38))
    sc.collection.objects.link(o)


def camera(size, z=5.0, res=1024, transparent=False, front=False):
    c = bpy.data.cameras.new("c")
    c.type = "ORTHO"
    c.ortho_scale = size
    c.clip_end = 100
    o = bpy.data.objects.new("c", c)
    if front:
        o.location = (0, -10, z)
        o.rotation_euler = (math.radians(90), 0, 0)
    else:
        o.location = (size / 2, size / 2, z)
    sc.collection.objects.link(o)
    sc.camera = o
    sc.render.resolution_x = sc.render.resolution_y = res
    sc.render.film_transparent = transparent
    if transparent:
        sc.render.image_settings.color_mode = "RGBA"


def mesh_obj(name, verts, faces, mat, smooth=True, link=True):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    if smooth:
        for p in me.polygons:
            p.use_smooth = True
    me.materials.append(mat)
    o = bpy.data.objects.new(name, me)
    if link:
        sc.collection.objects.link(o)
    return o


def place(src, loc, rot, scale):
    o = bpy.data.objects.new(src.name, src.data)
    o.location = loc
    o.rotation_euler = rot
    o.scale = scale if hasattr(scale, "__len__") else (scale,) * 3
    sc.collection.objects.link(o)
    return o


def scatter(srcs, n, size, reach, zf, sf, tilt=0.0):
    """n instances over a size x size tile; repeats any that cross an edge.
    Uses face instancing (one little quad per copy), so tens of thousands are cheap."""
    quads = {id(s): ([], []) for s in srcs}
    for i in range(n):
        x, y = random.random() * size, random.random() * size
        m = Euler((random.uniform(-tilt, tilt), random.uniform(-tilt, tilt), random.random() * math.tau)).to_matrix()
        s = sf()
        s = s[0] if hasattr(s, "__len__") else s
        src = random.choice(srcs)
        z = zf(x, y)
        for dx in (-size, 0, size):
            for dy in (-size, 0, size):
                if -reach < x + dx < size + reach and -reach < y + dy < size + reach:
                    v, f = quads[id(src)]
                    b = len(v)
                    h = s / 2           # instance scale = sqrt(face area)
                    for q in ((-h, -h, 0), (h, -h, 0), (h, h, 0), (-h, h, 0)):
                        v.append(m @ Vector(q) + Vector((x + dx, y + dy, z)))
                    f.append((b, b + 1, b + 2, b + 3))
    for src in srcs:
        v, f = quads[id(src)]
        me = bpy.data.meshes.new("inst")
        me.from_pydata(v, [], f)
        o = bpy.data.objects.new("inst", me)
        sc.collection.objects.link(o)
        o.instance_type = "FACES"
        o.use_instance_faces_scale = True
        o.show_instancer_for_render = False
        c = bpy.data.objects.new("src", src.data)
        sc.collection.objects.link(c)
        c.parent = o


# --- periodic noise with numpy ---------------------------------------------
def fbm(n, octaves=6, base=4, seed=0, gain=.5, ridged=False):
    rng = np.random.default_rng(seed)
    out = np.zeros((n, n))
    amp = 1.0
    tot = 0.0
    u = np.arange(n) / n
    for o in range(octaves):
        f = base * 2 ** o
        if f > n // 2:
            break
        g = rng.random((f, f)) * 2 - 1
        x = u * f
        i = np.floor(x).astype(int)
        t = x - i
        t = t * t * t * (t * (t * 6 - 15) + 10)
        i1 = (i + 1) % f
        a = g[np.ix_(i, i)]; b = g[np.ix_(i, i1)]; c = g[np.ix_(i1, i)]; d = g[np.ix_(i1, i1)]
        tx, ty = t[None, :], t[:, None]
        v = (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty
        if ridged:
            v = 1 - np.abs(v) * 2
        out += v * amp
        tot += amp
        amp *= gain
    return out / tot


def shade(h, strength, az=2.3, alt=.8):
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * strength
    gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * strength
    nz = 1 / np.sqrt(gx * gx + gy * gy + 1)
    l = (math.cos(az) * math.cos(alt), math.sin(az) * math.cos(alt), math.sin(alt))
    return np.clip((-gx * l[0] - gy * l[1] + l[2]) * nz, 0, 1.4), np.dstack([-gx * nz, -gy * nz, nz])


def save(name, rgb):
    n = rgb.shape[0]
    a = np.ones((n, rgb.shape[1], 4), np.float32)
    a[..., :rgb.shape[2]] = np.clip(rgb, 0, 1)
    im = bpy.data.images.new(name, rgb.shape[1], n, alpha=rgb.shape[2] == 4)
    im.colorspace_settings.name = "Non-Color"
    im.pixels.foreach_set(a[::-1].ravel())
    im.filepath_raw = os.path.join(FINAL if name in ("plants", "surfaces", "detail", "ripple") else OUT, name + ".png")
    im.file_format = "PNG"
    im.save()
    print("wrote", name)


def mix(a, b, t):
    return a + (b - a) * t[..., None]


def hexv(h):
    h = h.lstrip("#")
    return np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)])


def render(name):
    sc.render.filepath = os.path.join(OUT, name + ".png")
    bpy.ops.render.render(write_still=True)
    print("wrote", name)


# --- one blade / tuft of grass ----------------------------------------------
def blades(count, spread, hmin, hmax, lean, width, mat, name):
    v, f = [], []
    for _ in range(count):
        a, r = random.random() * math.tau, spread * math.sqrt(random.random())
        x, y = math.cos(a) * r, math.sin(a) * r
        d = random.random() * math.tau
        h = random.uniform(hmin, hmax)
        w = width * random.uniform(.7, 1.3)
        bend = random.uniform(.2, 1) * lean
        side = Vector((-math.sin(d), math.cos(d), 0)) * w
        out = Vector((math.cos(d), math.sin(d), 0))
        b0 = len(v)
        for k in range(5):
            t = k / 4
            c = Vector((x, y, 0)) + out * (bend * h * t * t) + Vector((0, 0, h * (t - .35 * bend * t * t)))
            ww = side * (1 - t ** 1.6)
            v += [c - ww, c + ww]
        for k in range(4):
            q = b0 + k * 2
            f.append((q, q + 1, q + 3, q + 2))
    return mesh_obj(name, v, f, mat, link=False)


def leaf_mesh(mat, L=1.0, W=.5, fold=.12, droop=.15, name="leaf"):
    v, f = [], []
    n = 7
    for k in range(n + 1):
        t = k / n
        w = W * .5 * math.sin(math.pi * min(1, t * 1.02) ** .8) * (1 - .25 * t)
        z = -droop * t * t * L
        v += [(-w, t * L, z + fold * w * 2), (0, t * L, z), (w, t * L, z + fold * w * 2)]
    for k in range(n):
        q = k * 3
        f += [(q, q + 1, q + 4, q + 3), (q + 1, q + 2, q + 5, q + 4)]
    return mesh_obj(name, v, f, mat, link=False)


if PART == "grass":
    # 2.4 m of real lawn, seen from above
    sc.cycles.samples = 14
    sc.cycles.max_bounces = 2
    S = 2.4
    mats = [material("g1", "#3f6b22", "#7d9a3c", .55), material("g2", "#56802b", "#93a64a", .55), material("dry", "#8f8a4c", "#b5a868", .7)]
    tufts = [blades(34, .055, .05, .13, 1.0, .0022, mats[i % 2], "t%d" % i) for i in range(6)] + [blades(14, .05, .04, .1, 1.3, .002, mats[2], "td")]
    clover = []
    cm = material("cl", "#3d6f2c", "#5e8f3e", .5, .3)
    for k in range(2):
        v, f = [], []
        for j in range(3):
            a = j * math.tau / 3
            b0 = len(v)
            v.append((0, 0, .035))
            for q in range(9):
                t = q / 8 * math.tau
                v.append((math.cos(a) * .011 + math.cos(t) * .0095, math.sin(a) * .011 + math.sin(t) * .0095, .037 + .002 * math.cos(t)))
            f += [(b0, b0 + q + 1, b0 + q + 2) for q in range(8)]
        clover.append(mesh_obj("clover", v, f, cm, link=False))
    soil = material("soil", "#4a3b26", rough=1)
    mesh_obj("soil", [(-1, -1, 0), (S + 1, -1, 0), (S + 1, S + 1, 0), (-1, S + 1, 0)], [(0, 1, 2, 3)], soil)
    scatter(tufts, 7000, S, .2, lambda x, y: 0, lambda: random.uniform(.7, 1.35), .15)
    scatter(clover, 1500, S, .05, lambda x, y: random.uniform(.0, .02), lambda: random.uniform(.8, 1.6), .3)
    light(2.6, .9)
    camera(S, res=1024)
    render("grass")

elif PART == "gravel":
    S = 1.6
    mats = [material("p1", "#6f665a", "#a59a89", .85), material("p2", "#8a7f70", "#c1b6a4", .85), material("p3", "#57514a", "#7f766c", .85)]
    stones = []
    for i in range(9):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=1)
        o = bpy.context.object
        rs = random.Random(i)
        ks = [Vector((rs.uniform(-1, 1), rs.uniform(-1, 1), rs.uniform(-1, 1))).normalized() for _ in range(7)]
        for v in o.data.vertices:
            d = v.co.normalized()
            r = min(1.0, min(.78 / max(.01, d.dot(k)) for k in ks))
            v.co = d * r
        o.data.materials.append(mats[i % 3])
        for p in o.data.polygons:
            p.use_smooth = True
        sc.collection.objects.unlink(o)
        stones.append(o)
    dirt = material("dirt", "#7a6a52", rough=1)
    mesh_obj("d", [(-1, -1, 0), (S + 1, -1, 0), (S + 1, S + 1, 0), (-1, S + 1, 0)], [(0, 1, 2, 3)], dirt)
    scatter(stones, 9500, S, .08, lambda x, y: random.uniform(-.004, .006), lambda: (lambda s: (s, s * random.uniform(.7, 1), s * .6))(random.choice([.007, .009, .012, .012, .016, .022])), .5)
    light(2.8, .8)
    camera(S, res=1024)
    render("gravel")

elif PART == "sand":
    n = 1024
    big = fbm(n, 5, 2, 1)
    u = np.arange(n) / n
    yy = u[:, None] * np.ones((1, n))
    rip = np.sin((yy * 14 + big * 1.7) * math.tau) * .5 + .5
    grain = np.random.default_rng(3).random((n, n))
    fine = fbm(n, 5, 32, 5)
    h = rip ** 1.4 * 1.0 + big * .6 + fine * .25 + grain * .05
    s, _ = shade(h, 5.0)
    col = mix(hexv("#d9c193"), hexv("#f0dfb8"), np.clip(rip * .6 + fine * .4 + .2, 0, 1))
    col = col * (.62 + .48 * s)[..., None] * (.96 + .08 * grain)[..., None]
    save("sand", col)

elif PART == "rock":
    n = 1024
    a = fbm(n, 8, 3, 21, .55, True)
    b = fbm(n, 8, 5, 22, .55)
    crack = np.clip(fbm(n, 5, 4, 23, .6, True) - .55, 0, 1) * 3
    h = a * 1.2 + b * .8 - crack * .5
    s, _ = shade(h, 9.0)
    tone = np.clip(b * .9 + .5, 0, 1)
    col = mix(hexv("#6d675f"), hexv("#a89f92"), tone)
    lichen = np.clip(fbm(n, 6, 6, 29) * 3 - .9, 0, 1)
    col = mix(col, hexv("#8d9468"), lichen * .5)
    col *= (.45 + .7 * s)[..., None] * (1 - .35 * np.clip(crack, 0, 1))[..., None]
    save("rock", col)

elif PART == "bark":
    n = 512
    u = np.arange(n) / n
    xx, yy = np.meshgrid(u, u)
    warp = fbm(n, 5, 3, 41) * .06
    g = fbm(n, 6, 4, 42, .6, True)
    cols = np.zeros((n, n))
    for k, f in enumerate((9, 17)):
        cols += np.abs(np.sin((xx + warp * (1 + k)) * math.pi * f)) ** .6 / (k + 1)
    plates = np.clip(np.abs(np.sin((yy * 7 + fbm(n, 4, 4, 44) * 1.6) * math.pi)) * 1.3, 0, 1) ** .4
    h = cols * .7 * plates + g * .35
    s, nrm = shade(h, 6.0)
    col = mix(hexv("#3b2f26"), hexv("#8c7863"), np.clip(h * .8, 0, 1)) * (.45 + .7 * s)[..., None]
    save("bark", col)

elif PART in ("leaf", "needle"):
    # a leafy twig (or pine bough) photographed on nothing: the card trees are made of
    if PART == "leaf":
        mats = [material("l1", "#2f5a1c", "#6c9434", .42, .45), material("l2", "#3e6d22", "#86a53d", .42, .45)]
        leaves = [leaf_mesh(mats[i % 2], .13, .085, .1 + .05 * i, .2) for i in range(4)]
        wood = material("w", "#5b4632", rough=.9)
        stems = [((0, 0, -.5), (0, 0, .1))]
        for i in range(26):
            z = -.44 + i * .036
            a = i * 2.4
            L = .42 * math.sin(math.pi * min(1, (z + .62) / 1.12)) + .1
            stems.append(((0, 0, z), (math.cos(a) * L, math.sin(a) * L * .7, z + L * .5)))
        for (p, q) in stems:
            p, q = Vector(p), Vector(q)
            d = q - p
            bpy.ops.mesh.primitive_cone_add(vertices=6, radius1=.006, radius2=.002, depth=d.length, location=(p + q) / 2, rotation=d.to_track_quat("Z", "Y").to_euler())
            bpy.context.object.data.materials.append(wood)
            for k in range(17):
                t = random.uniform(.12, 1.05)
                c = p + d * t
                r = Euler((random.uniform(-1.2, .6), random.uniform(-.7, .7), random.random() * math.tau))
                place(random.choice(leaves), c, r, random.uniform(.75, 1.25))
        light(3.0, 1.1, 30, 8)
        camera(1.16, z=.05, res=512, transparent=True, front=True)
        render("leaf")
    else:
        m = [material("n1", "#1f3d22", "#3f6a3a", .5, .2), material("n2", "#2b4c28", "#557a42", .5, .2)]
        wood = material("w", "#4d3b2b", rough=.9)
        # a flat bough: the tip points right (+x), needles all round every twig
        twigs = [((-.5, 0, 0), (.5, 0, -.04))]
        for i in range(17):
            x = -.44 + i * .054
            L = .36 * (1 - ((x + .42) / .95)) + .07
            for s in (-1, 1):
                twigs.append(((x, 0, -.01), (x + L * .75, random.uniform(-.05, .05), s * L)))
        for (p, q) in twigs:
            p, q = Vector(p), Vector(q)
            d = q - p
            bpy.ops.mesh.primitive_cone_add(vertices=5, radius1=.007, radius2=.002, depth=d.length, location=(p + q) / 2, rotation=d.to_track_quat("Z", "Y").to_euler())
            bpy.context.object.data.materials.append(wood)
            v, f = [], []
            for k in range(int(d.length * 1500)):
                c = p + d * random.random()
                dirn = (d.normalized() * .8 + Vector((random.gauss(0, 1), random.gauss(0, 1), random.gauss(0, 1))).normalized()).normalized()
                n = dirn * random.uniform(.035, .06)
                side = dirn.cross(Vector((0, 1, 0)))
                if side.length < .01:
                    continue
                side = side.normalized() * .0028
                b0 = len(v)
                v += [c - side, c + side, c + n]
                f.append((b0, b0 + 1, b0 + 2))
            mesh_obj("nd", v, f, random.choice(m), smooth=False)
        light(3.0, 1.1, 30, 8)
        camera(1.1, z=0, res=512, transparent=True, front=True)
        render("needle")

elif PART == "tuft":
    # a clump of meadow grass with seed heads, side on, for the swaying plants
    m = material("g", "#466f24", "#94a84a", .5, .45)
    src = blades(95, .19, .45, .95, .75, .006, m, "a")
    place(src, (0, 0, -.5), (0, 0, 0), 1)
    src = blades(60, .22, .25, .6, 1.1, .006, material("g2", "#5d8430", "#b0b563", .5, .45), "b")
    place(src, (0, 0, -.5), (0, 0, 0), 1)
    light(3.0, 1.2, 30, 8)
    camera(1.04, z=.0, res=512, transparent=True, front=True)
    render("tuft")

elif PART == "frond":
    # one palm leaf: a spine with drooping leaflets, tip to the right
    m = material("f", "#3f7326", "#8aa544", .4, .4)
    stem = material("s", "#a3a05a", rough=.6)
    v, f = [], []
    n = 62
    for i in range(n):
        t = i / (n - 1)
        x = -1 + 2 * t
        L = .47 * math.sin(math.pi * min(1, t * .86 + .12)) ** .7
        for s in (-1, 1):
            a = random.uniform(-.05, .05) + .75 - .35 * t
            d = Vector((math.cos(a), random.uniform(-.05, .05), s * math.sin(a)))
            sd = Vector((-d.z, 0, d.x)) * .013
            b0 = len(v)
            c = Vector((x, 0, 0))
            for k in range(5):
                q = k / 4
                e = c + d * L * q + Vector((0, 0, -.05 * q * q))
                w = sd * math.sin(math.pi * min(1, q * .8 + .2))
                v += [e - w, e + w]
            f += [(b0 + k * 2, b0 + k * 2 + 1, b0 + k * 2 + 3, b0 + k * 2 + 2) for k in range(4)]
    mesh_obj("fr", v, f, m)
    bpy.ops.mesh.primitive_cone_add(vertices=6, radius1=.02, radius2=.004, depth=2, location=(0, 0, 0), rotation=(0, math.radians(90), 0))
    bpy.context.object.data.materials.append(stem)
    light(3.0, 1.1, 30, 8)
    camera(2.04, z=0, res=512, transparent=True, front=True)
    sc.render.resolution_y = 256
    render("frond")

elif PART == "blossom":
    mats = [material("b1", "#f6c3d4", "#fff0f4", .5, .4), material("b2", "#ee9fbd", "#fbd9e4", .5, .4)]
    v, f = [], []
    for k in range(5):
        a = k * math.tau / 5
        b0 = len(v)
        v.append((0, 0, 0))
        for q in range(7):
            t = -1 + q / 3
            v.append((math.cos(a + t * .5) * .032 * (1.15 - .25 * t * t), math.sin(a + t * .5) * .032 * (1.15 - .25 * t * t), .008))
        f += [(b0, b0 + q + 1, b0 + q + 2) for q in range(6)]
    fl = [mesh_obj("fl", v, f, mm, link=False) for mm in mats]
    wood = material("w", "#4b362d", rough=.9)
    for i in range(24):
        a = i * 2.4
        z = -.44 + i * .038
        L = .44 * math.sin(math.pi * min(1, (z + .62) / 1.12)) + .08
        p, q = Vector((0, 0, z)), Vector((math.cos(a) * L, math.sin(a) * L * .7, z + L * .4))
        d = q - p
        bpy.ops.mesh.primitive_cone_add(vertices=5, radius1=.006, radius2=.002, depth=d.length, location=(p + q) / 2, rotation=d.to_track_quat("Z", "Y").to_euler())
        bpy.context.object.data.materials.append(wood)
        for k in range(34):
            c = p + d * random.uniform(.12, 1.04) + Vector((random.gauss(0, .025), random.gauss(0, .025), random.gauss(0, .025)))
            place(random.choice(fl), c, (random.uniform(.6, 2.2), random.uniform(-.8, .8), random.random() * 6.28), random.uniform(.8, 1.35))
    light(3.0, 1.2, 30, 8)
    camera(1.12, z=.05, res=512, transparent=True, front=True)
    render("blossom")

elif PART in ("poppies", "daisies"):
    g = material("g", "#466f24", "#8fa548", .5, .45)
    place(blades(60, .2, .25, .55, .8, .006, g, "a"), (0, 0, -.5), (0, 0, 0), 1)
    stemm = material("s", "#5c7a34", rough=.7)
    if PART == "poppies":
        pm = [material("p1", "#d8341f", "#f0603a", .5, .4), material("p2", "#8c62c9", "#b58be6", .5, .4)]
        eye = material("e", "#2a1b1b", rough=.8)
        np_, rad, cup = 5, .062, .55
    else:
        pm = [material("p1", "#ffffff", "#f3f0e4", .5, .35), material("p2", "#ffd84a", "#f7c21e", .5, .35)]
        eye = material("e", "#e8a81c", rough=.8)
        np_, rad, cup = 13, .055, .12
    for i in range(15):
        a, r = random.random() * 6.28, .3 * math.sqrt(random.random())
        x, y, h = math.cos(a) * r, math.sin(a) * r, random.uniform(.45, .93)
        top = Vector((x * 1.25, y, h - .5))
        base = Vector((x * .5, y * .5, -.5))
        d = top - base
        bpy.ops.mesh.primitive_cone_add(vertices=5, radius1=.005, radius2=.004, depth=d.length, location=(top + base) / 2, rotation=d.to_track_quat("Z", "Y").to_euler())
        bpy.context.object.data.materials.append(stemm)
        v, f = [], []
        for k in range(np_):
            b = k * math.tau / np_
            wd = (.72 if np_ == 5 else .2)
            b0 = len(v)
            for q in range(5):
                t = q / 4
                ww = wd * math.sin(math.pi * min(1, .15 + t * .8))
                for s in (-1, 1):
                    v.append((math.cos(b + s * ww) * rad * t, math.sin(b + s * ww) * rad * t, cup * rad * t * t))
            f += [(b0 + q * 2, b0 + q * 2 + 1, b0 + q * 2 + 3, b0 + q * 2 + 2) for q in range(4)]
        o = mesh_obj("pt", v, f, pm[0 if i % 5 else 1])
        o.location = top
        o.rotation_euler = (random.uniform(.5, 1.3), random.uniform(-.5, .5), random.uniform(-.6, .6))
        o.scale = (random.uniform(.9, 1.3),) * 3
        bpy.ops.mesh.primitive_uv_sphere_add(segments=10, ring_count=6, radius=rad * .28, location=top)
        bpy.context.object.data.materials.append(eye)
    light(3.0, 1.2, 30, 8)
    camera(1.04, z=.0, res=512, transparent=True, front=True)
    render(PART)

elif PART == "build":
    # building surfaces, neutral grey-white so the game can tint them; 2 m tiles
    n = 512
    u = np.arange(n) / n
    xx, yy = np.meshgrid(u, u)
    grain = fbm(n, 6, 4, 61, .6)
    streak = np.repeat(fbm(n, 6, 8, 62)[:, :1], n, 1) * 0
    # clapboard: 10 overlapping boards, each a little lipped at the bottom
    t = (yy * 10) % 1
    hh = t * .8
    lip = np.clip((t - .93) / .05, 0, 1)
    wood = fbm(n, 5, 4, 63)[:, np.arange(n) // 6 % n]
    board = np.random.default_rng(1).random(10)[(yy * 10).astype(int) % 10]
    c = (.94 + .05 * wood + .035 * (board - .5)) * (1 - .55 * lip) * (.93 + .07 * (1 - t))
    save("b_siding", np.repeat(np.clip(c, 0, 1)[..., None], 3, 2))
    # shingles: 12 courses, staggered, each its own shade
    r = (yy * 12).astype(int)
    xs = xx * 9 + (r % 2) * .5 + np.random.default_rng(2).random(12)[r % 12] * .25
    col_i = xs.astype(int) % 9
    tone = np.random.default_rng(3).random((12, 9))[r % 12, col_i]
    ty, tx = (yy * 12) % 1, xs % 1
    gap = np.clip(1 - np.minimum(tx, 1 - tx) / .035, 0, 1)
    lip = np.clip((ty - .86) / .12, 0, 1)
    c = (.62 + .3 * tone + .12 * grain) * (1 - .6 * gap) * (1 - .55 * lip) * (.86 + .14 * (1 - ty))
    save("b_shingle", np.repeat(np.clip(c, 0, 1)[..., None], 3, 2))
    # brick: 16 courses
    r = (yy * 16).astype(int)
    xs = xx * 8 + (r % 2) * .5
    tone = np.random.default_rng(4).random((16, 8))[r % 16, xs.astype(int) % 8]
    ty, tx = (yy * 16) % 1, xs % 1
    mort = np.maximum(np.clip(1 - np.minimum(tx, 1 - tx) / .04, 0, 1), np.clip(1 - np.minimum(ty, 1 - ty) / .09, 0, 1))
    c = mix(hexv("#8e4a37"), hexv("#b9705a"), tone) * (.9 + .25 * grain)[..., None]
    save("b_brick", mix(c, hexv("#b7ab9c"), mort))
    # rubble stone wall
    rng = np.random.default_rng(6)
    pts = rng.random((60, 2))
    d1 = np.full((n, n), 9.0); d2 = np.full((n, n), 9.0); idx = np.zeros((n, n), int)
    for i, (a, b) in enumerate(pts):
        dx = np.abs(xx - a); dx = np.minimum(dx, 1 - dx)
        dy = np.abs(yy - b) * 1.5; dy = np.minimum(dy, 1.5 - dy)
        d = np.sqrt(dx * dx + dy * dy)
        m = d < d1
        d2 = np.where(m, d1, np.minimum(d2, d)); idx = np.where(m, i, idx); d1 = np.minimum(d1, d)
    e = np.clip((d2 - d1) / .022, 0, 1)
    c = mix(hexv("#8d8578"), hexv("#c7bfb0"), rng.random(60)[idx]) * (.8 + .35 * grain)[..., None] * (.8 + .2 * np.clip((d2 - d1) / .06, 0, 1))[..., None]
    save("b_stone", mix(hexv("#6f6759") * np.ones((n, n, 1)), c, e))
    # planks: 8 boards with long grain
    r = (yy * 8).astype(int)
    g1 = np.stack([np.roll(fbm(n, 6, 2, 70 + k, .6)[k * 13 % n], k * 97) for k in range(n // 4)]).repeat(4, 0)
    fine = fbm(n, 4, 64, 71)[:, np.arange(n) // 10]
    tone = np.random.default_rng(8).random(8)[r % 8]
    ty = (yy * 8) % 1
    gap = np.clip(1 - np.minimum(ty, 1 - ty) / .045, 0, 1)
    c = (.74 + .2 * tone + .14 * fine + .06 * g1) * (1 - .72 * gap)
    save("b_wood", np.clip(c, 0, 1)[..., None] * np.array([1, .94, .86]))
    c = .93 + .07 * fbm(n, 6, 6, 80)
    save("b_plaster", np.repeat(np.clip(c, 0, 1)[..., None], 3, 2))

elif PART == "atlas":
    # every plant on one 2048 sheet, edges bled outward so mipmaps stay clean
    A = np.zeros((2048, 2048, 4), np.float32)
    def put(name, x, y, w, h, crop=None):
        im = bpy.data.images.load(os.path.join(OUT, name + ".png"))
        im.colorspace_settings.name = "Non-Color"
        W, H = im.size
        px = np.empty(W * H * 4, np.float32)
        im.pixels.foreach_get(px)
        px = px.reshape(H, W, 4)[::-1]
        if (W, H) != (w, h):
            im.scale(w, h)
            px = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(px); px = px.reshape(h, w, 4)[::-1]
        a = px[..., 3:4]
        c = px[..., :3].copy()
        k = a[..., 0] > .5
        if name != "bark":
            fill = c * k[..., None]; wt = k.astype(np.float32)
            for _ in range(48):
                s = fill.copy(); q = wt.copy()
                for ax, sh in ((0, 1), (0, -1), (1, 1), (1, -1)):
                    s += np.roll(fill, sh, ax); q += np.roll(wt, sh, ax)
                nw = np.clip(q, 1e-6, None)
                avg = s / nw[..., None]
                new = (wt == 0) & (q > 0)
                fill[new] = avg[new]; wt[new] = 1
            mean = c[k].mean(0) if k.any() else np.zeros(3)
            c = np.where(wt[..., None] > 0, fill, mean)
        A[y:y + h, x:x + w, :3] = c
        A[y:y + h, x:x + w, 3:4] = a if name != "bark" else 1
    put("leaf", 0, 0, 1024, 1024)
    put("needle", 1024, 0, 512, 512)
    put("blossom", 1536, 0, 512, 512)
    put("frond", 1024, 512, 1024, 512)
    put("bark", 0, 1024, 512, 512)
    put("tuft", 512, 1024, 512, 512)
    put("poppies", 1024, 1024, 512, 512)
    put("daisies", 1536, 1024, 512, 512)
    save("plants", A[:1536])

elif PART == "detail":
    # close-up detail for the ground, one kind per channel, centred on grey
    chans = []
    for name in ("sand", "rock", "gravel", "grass"):
        im = bpy.data.images.load(os.path.join(OUT, name + ".png"))
        im.colorspace_settings.name = "Non-Color"
        W, H = im.size
        px = np.empty(W * H * 4, np.float32); im.pixels.foreach_get(px)
        g = px.reshape(H, W, 4)[::-1, :, :3].mean(2)
        low = np.real(np.fft.ifft2(np.fft.fft2(g) * np.exp(-((np.fft.fftfreq(H)[:, None] ** 2 + np.fft.fftfreq(W)[None] ** 2) * (W / 7) ** 2))))
        d = g / np.maximum(low, .05)
        chans.append(np.clip((d - 1) / d.std() * .19 + .5, 0, 1))
        print(name, "mean", px.reshape(-1, 4)[:, :3].mean(0))
    save("detail", np.dstack(chans))

elif PART == "ripple":
    # wind ripples on water, as a normal map
    n = 512
    h = fbm(n, 6, 6, 91, .55) + .5 * fbm(n, 5, 10, 92, .5, True)
    _, nrm = shade(h, 7.0)
    save("ripple", nrm * .5 + .5)

elif PART == "surfaces":
    # every building surface in one strip, loaded by the game as a texture array
    S = 512
    out = np.ones((S * 9, S, 3), np.float32)
    for k, name in enumerate((None, "b_siding", "b_shingle", "b_brick", "b_stone", "b_wood", "b_plaster", "bark", "gravel")):
        if name is None:
            continue
        im = bpy.data.images.load(os.path.join(OUT, name + ".png"))
        im.colorspace_settings.name = "Non-Color"
        if im.size[0] != S:
            im.scale(S, S)
        px = np.empty(S * S * 4, np.float32); im.pixels.foreach_get(px)
        out[k * S:(k + 1) * S] = px.reshape(S, S, 4)[::-1, :, :3]
    save("surfaces", out)
