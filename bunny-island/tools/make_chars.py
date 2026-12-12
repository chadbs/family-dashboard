# Blender script: builds the bunny, turtle and giraffe characters as smooth,
# soft "toy" models (metaballs melted together, then smoothed) and exports one
# GLB each into models/chars/. Run headless:
#   blender -b --factory-startup -P tools/make_chars.py
#
# Each GLB has separately named parts so the game can animate them:
#   Body, Head, EarL, EarR (bunny), Tail, Scarf.
# Materials are named Fur, Belly, Inner, Eye, Shine, Nose, Shell, Spot, Scarf
# so the game can recolour them per family.
# Blender is Z-up; characters face +Y (which becomes -Z, "forward", in Godot).

import bpy, bmesh, math, os
from mathutils import Vector, Euler

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "models", "chars")
os.makedirs(OUT, exist_ok=True)

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)

MATS = {}
def mat(name, rgb, rough=0.55, spec=0.4, emit=None):
    key = name
    if key in MATS:
        return MATS[key]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*rgb, 1.0)
    b.inputs["Roughness"].default_value = rough
    if "Specular IOR Level" in b.inputs:
        b.inputs["Specular IOR Level"].default_value = spec
    MATS[key] = m
    return m

def srgb(h):
    # hex "#rrggbb" -> linear rgb tuple
    h = h.lstrip("#")
    c = [int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]
    return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c)

def blob(name, elements, material, resolution=0.035, decimate=0.5, parent=None, origin=(0, 0, 0)):
    """elements: list of (type, co, radius, size_xyz, rot_euler_deg, stiffness)."""
    mb = bpy.data.metaballs.new(name + "_mb")
    mb.resolution = resolution
    mb.render_resolution = resolution
    mb.threshold = 0.6
    for (t, co, r, size, rot, stiff) in elements:
        e = mb.elements.new()
        e.type = t
        e.co = Vector(co)
        e.radius = r
        e.stiffness = stiff
        if t in ("ELLIPSOID", "CAPSULE", "CUBE"):
            e.size_x, e.size_y, e.size_z = size
        e.rotation = Euler([math.radians(a) for a in rot]).to_quaternion()
    ob = bpy.data.objects.new(name + "_mbobj", mb)
    bpy.context.scene.collection.objects.link(ob)
    bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    bpy.data.objects.remove(ob)
    out = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(out)
    me.materials.append(material)
    for p in me.polygons:
        p.use_smooth = True
    if decimate < 1.0:
        d = out.modifiers.new("dec", "DECIMATE")
        d.ratio = decimate
    # move origin
    if origin != (0, 0, 0):
        me.transform(__import__("mathutils").Matrix.Translation(-Vector(origin)))
        out.location = Vector(origin)
    if parent:
        out.parent = parent
        out.location = out.location - parent.matrix_world.translation
    return out

def ball(name, co, scale, material, parent=None, seg=24):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2, radius=1.0)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    me.materials.append(material)
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    ob.scale = scale
    ob.location = Vector(co)
    if parent:
        ob.parent = parent
        ob.location = Vector(co) - parent.matrix_world.translation
    return ob

def torus(name, co, major, minor, material, parent=None, rot=(0, 0, 0)):
    bm = bmesh.new()
    me = bpy.data.meshes.new(name)
    # build a torus by hand (bmesh has no torus primitive)
    segs, rings = 32, 12
    verts = []
    for i in range(segs):
        a = 2 * math.pi * i / segs
        row = []
        for j in range(rings):
            b = 2 * math.pi * j / rings
            x = (major + minor * math.cos(b)) * math.cos(a)
            y = (major + minor * math.cos(b)) * math.sin(a)
            z = minor * math.sin(b)
            row.append(bm.verts.new((x, y, z)))
        verts.append(row)
    for i in range(segs):
        for j in range(rings):
            a = verts[i][j]; b = verts[(i + 1) % segs][j]
            c = verts[(i + 1) % segs][(j + 1) % rings]; d = verts[i][(j + 1) % rings]
            bm.faces.new((a, b, c, d))
    bm.normal_update()
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    me.materials.append(material)
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    ob.location = Vector(co)
    ob.rotation_euler = Euler([math.radians(a) for a in rot])
    if parent:
        ob.parent = parent
        ob.location = Vector(co) - parent.matrix_world.translation
    return ob

def eyes(head, z, y, x, r):
    E = mat("Eye", srgb("#1d1720"), rough=0.12, spec=0.9)
    W = mat("Shine", srgb("#ffffff"), rough=0.2)
    for s in (-1, 1):
        ball("Eye%s" % ("L" if s < 0 else "R"), (s * x, y, z), (r, r * 0.55, r * 1.2), E, head)
        ball("ShineA%s" % s, (s * x + r * 0.35, y + r * 0.42, z + r * 0.45), (r * 0.36, r * 0.2, r * 0.36), W, head, 12)
        ball("ShineB%s" % s, (s * x - r * 0.3, y + r * 0.45, z - r * 0.4), (r * 0.16, r * 0.1, r * 0.16), W, head, 10)

def export(name):
    for ob in bpy.context.scene.objects:
        ob.select_set(True)
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, name + ".glb"), export_format="GLB",
                              export_apply=True, export_yup=True, use_selection=False)
    print("exported", name)

# ------------------------------------------------------------------ bunny
def bunny():
    reset()
    MATS.clear()
    fur = mat("Fur", srgb("#f6f1ea"), 0.7)
    belly = mat("Belly", srgb("#fffaf4"), 0.75)
    inner = mat("Inner", srgb("#ffb3c6"), 0.6)
    nose = mat("Nose", srgb("#ff7f9e"), 0.35)
    scarf = mat("Scarf", srgb("#ff5a6e"), 0.6)
    body = blob("Body", [
        ("ELLIPSOID", (0, 0, 0.48), 0.42, (0.95, 0.85, 1.0), (0, 0, 0), 2.0),
        ("ELLIPSOID", (0, 0.02, 0.28), 0.38, (1.05, 0.95, 0.7), (0, 0, 0), 2.0),
        ("ELLIPSOID", (-0.19, 0.12, 0.07), 0.16, (0.9, 1.5, 0.7), (0, 0, 0), 2.0),
        ("ELLIPSOID", (0.19, 0.12, 0.07), 0.16, (0.9, 1.5, 0.7), (0, 0, 0), 2.0),
        ("ELLIPSOID", (-0.31, 0.12, 0.52), 0.11, (0.8, 0.8, 1.6), (0, -20, 0), 2.0),
        ("ELLIPSOID", (0.31, 0.12, 0.52), 0.11, (0.8, 0.8, 1.6), (0, 20, 0), 2.0),
    ], fur, decimate=0.45)
    ball("BellyPatch", (0, 0.2, 0.42), (0.27, 0.16, 0.33), belly, body)
    tail = ball("Tail", (0, -0.36, 0.3), (0.15, 0.15, 0.15), belly, body)
    torus("Scarf", (0, 0, 0.82), 0.27, 0.07, scarf, body)
    head = blob("Head", [
        ("ELLIPSOID", (0, 0.02, 1.15), 0.38, (1.08, 0.95, 0.92), (0, 0, 0), 2.0),
        ("BALL", (-0.16, 0.2, 1.05), 0.15, (1, 1, 1), (0, 0, 0), 2.0),
        ("BALL", (0.16, 0.2, 1.05), 0.15, (1, 1, 1), (0, 0, 0), 2.0),
    ], fur, decimate=0.45, origin=(0, 0, 0.95))
    head.parent = body
    ball("Muzzle", (0, 0.29, 1.04), (0.2, 0.12, 0.13), belly, head)
    ball("Nose", (0, 0.39, 1.1), (0.055, 0.04, 0.042), nose, head, 16)
    ball("CheekL", (-0.22, 0.27, 1.02), (0.06, 0.02, 0.04), inner, head, 12)
    ball("CheekR", (0.22, 0.27, 1.02), (0.06, 0.02, 0.04), inner, head, 12)
    eyes(head, 1.19, 0.3, 0.14, 0.07)
    for s, nm in ((-1, "EarL"), (1, "EarR")):
        ear = blob(nm, [
            ("ELLIPSOID", (s * 0.14, 0.0, 1.72), 0.13, (0.85, 0.55, 2.6), (0, s * -12, 0), 2.0),
        ], fur, decimate=0.6, origin=(s * 0.11, 0.0, 1.42))
        ear.parent = head
        ear.location = Vector((s * 0.11, 0.0, 1.42)) - Vector((0, 0, 0.95))
        ball(nm + "Inner", (s * 0.145, 0.07, 1.73), (0.06, 0.03, 0.27), inner, ear, 16)
    export("bunny")

# ------------------------------------------------------------------ turtle
def turtle():
    reset()
    MATS.clear()
    skin = mat("Fur", srgb("#9fdc86"), 0.6)
    shell = mat("Shell", srgb("#3f9c58"), 0.45)
    spot = mat("Spot", srgb("#2f7a45"), 0.45)
    rim = mat("Belly", srgb("#f3dc85"), 0.55)
    inner = mat("Inner", srgb("#ff9fae"), 0.6)
    scarf = mat("Scarf", srgb("#5aa0ff"), 0.6)
    body = blob("Body", [
        ("ELLIPSOID", (-0.36, 0.3, 0.18), 0.15, (1.0, 1.1, 1.1), (0, 0, 0), 2.0),
        ("ELLIPSOID", (0.36, 0.3, 0.18), 0.15, (1.0, 1.1, 1.1), (0, 0, 0), 2.0),
        ("ELLIPSOID", (-0.36, -0.32, 0.18), 0.15, (1.0, 1.1, 1.1), (0, 0, 0), 2.0),
        ("ELLIPSOID", (0.36, -0.32, 0.18), 0.15, (1.0, 1.1, 1.1), (0, 0, 0), 2.0),
        ("ELLIPSOID", (0, -0.58, 0.25), 0.08, (0.8, 1.6, 0.8), (0, 0, 0), 2.0),
        ("ELLIPSOID", (0, 0, 0.3), 0.42, (1.1, 1.2, 0.5), (0, 0, 0), 2.0),
    ], skin, decimate=0.5)
    sh = blob("ShellDome", [
        ("ELLIPSOID", (0, 0, 0.42), 0.5, (1.12, 1.25, 0.72), (0, 0, 0), 2.0),
    ], shell, decimate=0.5)
    sh.parent = body
    torus("Rim", (0, 0, 0.33), 0.55, 0.07, rim, body).scale = (1.0, 1.12, 0.8)
    for i in range(6):
        a = 2 * math.pi * i / 6
        ball("Plate%d" % i, (math.cos(a) * 0.3, math.sin(a) * 0.34, 0.7), (0.16, 0.16, 0.05), spot, body, 16).rotation_euler = (math.sin(a) * 0.5, -math.cos(a) * 0.5, 0)
    ball("PlateTop", (0, 0, 0.78), (0.17, 0.17, 0.05), spot, body, 16)
    torus("Scarf", (0, 0.5, 0.42), 0.15, 0.05, scarf, body, rot=(70, 0, 0))
    head = blob("Head", [
        ("ELLIPSOID", (0, 0.58, 0.45), 0.13, (0.9, 1.6, 0.9), (20, 0, 0), 2.0),
        ("ELLIPSOID", (0, 0.82, 0.62), 0.3, (1.0, 1.0, 0.92), (0, 0, 0), 2.0),
    ], skin, decimate=0.5, origin=(0, 0.6, 0.48))
    head.parent = body
    ball("Smile", (0, 1.1, 0.55), (0.12, 0.02, 0.03), spot, head, 12)
    ball("CheekL", (-0.17, 1.04, 0.56), (0.05, 0.02, 0.035), inner, head, 12)
    ball("CheekR", (0.17, 1.04, 0.56), (0.05, 0.02, 0.035), inner, head, 12)
    eyes(head, 0.72, 1.06, 0.12, 0.065)
    export("turtle")

# ------------------------------------------------------------------ giraffe
def giraffe():
    reset()
    MATS.clear()
    coat = mat("Fur", srgb("#ffd36b"), 0.65)
    spot = mat("Spot", srgb("#c98a45"), 0.65)
    muzzle = mat("Belly", srgb("#ffe8b0"), 0.65)
    hoof = mat("Shell", srgb("#7a5236"), 0.5)
    inner = mat("Inner", srgb("#ffb3a0"), 0.6)
    scarf = mat("Scarf", srgb("#ffcc33"), 0.6)
    legs = []
    for (x, y) in ((-0.2, 0.28), (0.2, 0.28), (-0.2, -0.3), (0.2, -0.3)):
        legs.append(("CAPSULE", (x, y, 0.42), 0.1, (0.0, 0.0, 0.0), (0, 90, 0), 2.0))
    body = blob("Body", [
        ("ELLIPSOID", (0, 0, 0.95), 0.4, (0.85, 1.25, 0.75), (0, 0, 0), 2.0),
        ("CAPSULE", (0, 0.32, 1.45), 0.13, (0.42, 0, 0), (0, -70, 90), 2.0),
    ] + [("ELLIPSOID", (x, y, 0.45), 0.11, (0.8, 0.8, 4.0), (0, 0, 0), 2.0) for (x, y) in ((-0.19, 0.27), (0.19, 0.27), (-0.19, -0.3), (0.19, -0.3))],
        coat, decimate=0.45)
    for (x, y) in ((-0.19, 0.27), (0.19, 0.27), (-0.19, -0.3), (0.19, -0.3)):
        ball("Hoof", (x, y, 0.05), (0.1, 0.11, 0.06), hoof, body, 16)
    for p in ((0.28, 0.1, 1.05), (-0.28, -0.15, 1.0), (0.2, -0.32, 1.15), (-0.18, 0.25, 1.2), (0.05, 0.38, 1.55), (0, 0.45, 1.85), (0.22, 0.05, 1.28), (-0.26, 0.15, 0.85)):
        ball("Spot", p, (0.11, 0.11, 0.11), spot, body, 14)
    torus("Scarf", (0, 0.42, 1.72), 0.15, 0.05, scarf, body, rot=(35, 0, 0))
    head = blob("Head", [
        ("ELLIPSOID", (0, 0.52, 2.12), 0.24, (0.9, 1.25, 0.85), (-10, 0, 0), 2.0),
    ], coat, decimate=0.5, origin=(0, 0.48, 1.98))
    head.parent = body
    ball("Muzzle", (0, 0.76, 2.07), (0.17, 0.14, 0.13), muzzle, head)
    for s in (-1, 1):
        ball("Horn", (s * 0.08, 0.45, 2.38), (0.035, 0.035, 0.12), coat, head, 12)
        ball("HornTip", (s * 0.08, 0.45, 2.5), (0.06, 0.06, 0.06), spot, head, 12)
        ball("Ear", (s * 0.22, 0.42, 2.25), (0.11, 0.04, 0.06), coat, head, 14).rotation_euler = (0, s * 0.4, 0)
        ball("Cheek", (s * 0.16, 0.7, 2.06), (0.05, 0.02, 0.035), inner, head, 12)
    eyes(head, 2.2, 0.66, 0.11, 0.055)
    export("giraffe")

bunny()
turtle()
giraffe()
