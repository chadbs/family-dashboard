"""
Bunny & Turtle World — Blender 4.0 Sculpted 3D Asset Pipeline (.glb)
Run with:
    blender --background --python bunny-world/tools/build_models.py

Generates smooth, subdivided, Pixar/Nintendo-style glTF 2.0 (.glb) models
that work natively in BOTH Three.js (browser + Shield TV) and Godot 4!
Convention: Blender Z-up, front = -Y  -->  glTF Y-up, front = +Z, grounded at Y=0.
"""

import os
import math
import bpy
import bmesh
from mathutils import Vector, Matrix, Euler

OUT_DIR = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "assets", "models")
)
os.makedirs(OUT_DIR, exist_ok=True)


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name, color, roughness=0.45, metallic=0.0, coat=0.0, emission=None, emission_strength=0.0, alpha=1.0):
    mat = bpy.data.materials.get(name)
    if mat:
        return mat
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
    if emission is not None and emission_strength > 0:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emission_strength
    if alpha < 1.0:
        bsdf.inputs["Alpha"].default_value = alpha
        mat.blend_method = "BLEND"
    return mat


def smooth(obj):
    if obj.type != "MESH":
        return
    for p in obj.data.polygons:
        p.use_smooth = True


def add_subsurf(obj, levels=2):
    mod = obj.modifiers.new("Subsurf", "SUBSURF")
    mod.levels = levels
    mod.render_levels = levels
    return mod


def add_bevel(obj, width=0.04, segments=3):
    mod = obj.modifiers.new("Bevel", "BEVEL")
    mod.width = width
    mod.segments = segments
    mod.limit_method = "ANGLE"
    return mod


def apply_mods(obj):
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    for m in list(obj.modifiers):
        bpy.ops.object.modifier_apply(modifier=m.name)
    smooth(obj)
    obj.select_set(False)


def sphere(name, loc=(0, 0, 0), scale=(1, 1, 1), rot=(0, 0, 0), segs=18, rings=12, mat=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segs, ring_count=rings, radius=1.0, location=loc)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = scale
    obj.rotation_euler = rot
    if mat:
        obj.data.materials.append(mat)
    smooth(obj)
    return obj


def cyl(name, loc=(0, 0, 0), r1=1.0, r2=1.0, depth=1.0, rot=(0, 0, 0), verts=18, mat=None):
    bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r1, radius2=r2, depth=depth, location=loc)
    obj = bpy.context.active_object
    obj.name = name
    obj.rotation_euler = rot
    if mat:
        obj.data.materials.append(mat)
    smooth(obj)
    return obj


def rbox(name, loc=(0, 0, 0), size=(1, 1, 1), rot=(0, 0, 0), bevel=0.08, segs=3, mat=None):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = size
    obj.rotation_euler = rot
    bpy.ops.object.transform_apply(scale=True)
    if bevel > 0:
        add_bevel(obj, width=bevel, segments=segs)
        apply_mods(obj)
    if mat:
        obj.data.materials.append(mat)
    smooth(obj)
    return obj


def torus(name, loc=(0, 0, 0), major=1.0, minor=0.25, rot=(0, 0, 0), major_seg=22, minor_seg=10, mat=None):
    bpy.ops.mesh.primitive_torus_add(
        major_radius=major,
        minor_radius=minor,
        major_segments=major_seg,
        minor_segments=minor_seg,
        location=loc,
        rotation=rot,
    )
    obj = bpy.context.active_object
    obj.name = name
    if mat:
        obj.data.materials.append(mat)
    smooth(obj)
    return obj


def lathe(name, profile_rz, segs=22, loc=(0, 0, 0), rot=(0, 0, 0), mat=None):
    """Create a smooth surface of revolution around Z from [(r, z), ...]."""
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    rings = []
    for r, z in profile_rz:
        if r <= 0.0005:
            v = bm.verts.new((0.0, 0.0, z))
            rings.append([v])
        else:
            ring = []
            for s in range(segs):
                a = (s / segs) * math.tau
                ring.append(bm.verts.new((math.cos(a) * r, math.sin(a) * r, z)))
            rings.append(ring)
    for k in range(len(rings) - 1):
        a, b = rings[k], rings[k + 1]
        if len(a) == 1 and len(b) > 1:
            for s in range(segs):
                bm.faces.new((a[0], b[s], b[(s + 1) % segs]))
        elif len(a) > 1 and len(b) == 1:
            for s in range(segs):
                bm.faces.new((a[s], b[0], a[(s + 1) % segs]))
        elif len(a) > 1 and len(b) > 1:
            for s in range(segs):
                sn = (s + 1) % segs
                bm.faces.new((a[s], b[s], b[sn], a[sn]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.location = loc
    obj.rotation_euler = rot
    if mat:
        obj.data.materials.append(mat)
    smooth(obj)
    return obj


def export_glb(filename):
    path = os.path.join(OUT_DIR, filename)
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format="GLB",
        export_yup=True,
        export_apply=True,
        export_materials="EXPORT",
        export_normals=True,
        export_texcoords=False,
    )
    sz = os.path.getsize(path)
    tris = sum(
        sum(len(p.vertices) - 2 for p in o.data.polygons)
        for o in bpy.data.objects
        if o.type == "MESH"
    )
    print(f"Exported {filename:22s} | {tris:5d} tris | {sz / 1024:6.1f} KB")


# ---------------------------------------------------------------------------
# 1. HERO BUNNY (Addie's fluffy white bunny with red explorer scarf)
# ---------------------------------------------------------------------------
def build_bunny():
    reset_scene()
    fur = make_mat("BunnyFur", (0.98, 0.96, 0.93), roughness=0.72)
    belly = make_mat("BunnyBelly", (1.0, 0.99, 0.97), roughness=0.78)
    pink = make_mat("BunnyPink", (0.96, 0.56, 0.65), roughness=0.52)
    nose = make_mat("BunnyNose", (0.94, 0.42, 0.54), roughness=0.32, coat=0.5)
    scarf = make_mat("ScarfRed", (0.88, 0.18, 0.22), roughness=0.58)
    eye = make_mat("EyeDark", (0.04, 0.03, 0.05), roughness=0.06, coat=1.0)
    eye_hi = make_mat("EyeShine", (1.0, 1.0, 1.0), roughness=0.05, emission=(1, 1, 1), emission_strength=0.6)

    # Plump pear-shaped body via lathe
    lathe(
        "Body",
        [(0, 0.14), (0.34, 0.18), (0.50, 0.38), (0.48, 0.68), (0.37, 0.94), (0.24, 1.08), (0, 1.12)],
        segs=20,
        mat=fur,
    )
    sphere("Belly", (0, -0.22, 0.54), (0.33, 0.28, 0.36), mat=belly, segs=16, rings=10)
    # Head & plump cheeks
    sphere("Head", (0, -0.02, 1.38), (0.44, 0.41, 0.39), mat=fur, segs=20, rings=14)
    for sx in (-1, 1):
        sphere(f"Cheek{sx}", (sx * 0.23, -0.26, 1.29), (0.20, 0.18, 0.15), mat=fur, segs=14, rings=10)
        sphere(f"Blush{sx}", (sx * 0.28, -0.34, 1.29), (0.08, 0.04, 0.05), mat=pink, segs=10, rings=8)
        # Expressive glossy eyes with dual catchlights
        sphere(f"Eye{sx}", (sx * 0.17, -0.35, 1.44), (0.085, 0.075, 0.095), mat=eye, segs=14, rings=10)
        sphere(f"Spark{sx}", (sx * 0.19, -0.415, 1.475), (0.028, 0.02, 0.03), mat=eye_hi, segs=8, rings=6)
        # Sculpted long expressive ears
        ear_rot = (0.16, sx * -0.18, sx * 0.10)
        sphere(f"EarOut{sx}", (sx * 0.20, 0.02, 2.02), (0.13, 0.08, 0.42), rot=ear_rot, mat=fur, segs=14, rings=12)
        sphere(f"EarIn{sx}", (sx * 0.20, -0.03, 2.00), (0.075, 0.045, 0.31), rot=ear_rot, mat=pink, segs=12, rings=10)
        # Cute paws & big bunny feet
        sphere(f"Foot{sx}", (sx * 0.24, -0.12, 0.12), (0.17, 0.28, 0.12), mat=fur, segs=14, rings=10)
        sphere(f"Arm{sx}", (sx * 0.38, -0.16, 0.80), (0.13, 0.20, 0.13), rot=(0.4, sx * 0.3, 0), mat=fur, segs=12, rings=10)

    # Nose + fluffy cotton tail
    sphere("Nose", (0, -0.43, 1.35), (0.065, 0.045, 0.048), mat=nose, segs=12, rings=8)
    sphere("Tail", (0, 0.48, 0.36), (0.20, 0.20, 0.19), mat=belly, segs=14, rings=10)
    # Red explorer scarf around neck
    torus("Scarf", (0, -0.02, 1.04), major=0.30, minor=0.09, major_seg=20, minor_seg=10, mat=scarf)
    rbox("ScarfTail", (0.14, -0.30, 0.82), (0.14, 0.06, 0.34), rot=(0.25, 0.15, -0.2), bevel=0.02, segs=2, mat=scarf)
    export_glb("bunny.glb")


# ---------------------------------------------------------------------------
# 2. HERO SEA TURTLE (Sophie's bright green sea turtle with blue goggles)
# ---------------------------------------------------------------------------
def build_turtle():
    reset_scene()
    skin = make_mat("TurtleSkin", (0.36, 0.78, 0.34), roughness=0.52)
    belly = make_mat("TurtleBelly", (0.94, 0.88, 0.64), roughness=0.62)
    shell = make_mat("ShellGreen", (0.20, 0.54, 0.28), roughness=0.35, coat=0.45)
    shell_rim = make_mat("ShellGold", (0.76, 0.58, 0.26), roughness=0.40, coat=0.3)
    goggle = make_mat("GoggleBlue", (0.18, 0.55, 0.92), roughness=0.28, coat=0.6)
    brass = make_mat("Brass", (0.85, 0.68, 0.26), roughness=0.28, metallic=0.75)
    lens = make_mat("LensGlass", (0.72, 0.93, 1.0), roughness=0.08, coat=1.0)
    eye = make_mat("EyeDark", (0.04, 0.03, 0.05), roughness=0.06, coat=1.0)
    eye_hi = make_mat("EyeShine", (1.0, 1.0, 1.0), roughness=0.05, emission=(1, 1, 1), emission_strength=0.6)

    # Domed shell with sculpted golden rim and decorative scute medallions
    lathe(
        "ShellDome",
        [(0, 0.22), (0.58, 0.26), (0.64, 0.36), (0.58, 0.58), (0.40, 0.78), (0.18, 0.88), (0, 0.91)],
        segs=20,
        loc=(0, 0.08, 0),
        mat=shell,
    )
    torus("ShellRim", (0, 0.08, 0.31), major=0.60, minor=0.085, major_seg=20, minor_seg=8, mat=shell_rim)
    sphere("Plastron", (0, 0.06, 0.25), (0.52, 0.58, 0.14), mat=belly, segs=16, rings=10)
    # Raised hexagonal scute bumps on top of shell
    sphere("ScuteCenter", (0, 0.08, 0.86), (0.22, 0.25, 0.08), mat=shell_rim, segs=8, rings=6)
    for k in range(5):
        a = k * math.tau / 5.0
        sphere(
            f"Scute{k}",
            (math.cos(a) * 0.32, 0.08 + math.sin(a) * 0.34, 0.68),
            (0.18, 0.18, 0.07),
            rot=(-math.sin(a) * 0.5, math.cos(a) * 0.5, 0),
            mat=shell_rim,
            segs=8,
            rings=6,
        )

    # Neck + expressive cute rounded head
    cyl("Neck", (0, -0.46, 0.50), 0.18, 0.15, 0.34, rot=(0.75, 0, 0), verts=14, mat=skin)
    sphere("Head", (0, -0.66, 0.72), (0.33, 0.36, 0.30), mat=skin, segs=18, rings=12)
    for sx in (-1, 1):
        sphere(f"Eye{sx}", (sx * 0.18, -0.92, 0.78), (0.085, 0.075, 0.092), mat=eye, segs=14, rings=10)
        sphere(f"Spark{sx}", (sx * 0.20, -0.985, 0.81), (0.028, 0.02, 0.03), mat=eye_hi, segs=8, rings=6)
        # Pilot goggles perched happily on forehead
        torus(f"GogRim{sx}", (sx * 0.14, -0.78, 0.99), major=0.11, minor=0.032, rot=(1.15, sx * 0.18, 0), major_seg=14, minor_seg=8, mat=brass)
        sphere(f"GogLens{sx}", (sx * 0.14, -0.80, 0.98), (0.095, 0.04, 0.095), rot=(1.15, sx * 0.18, 0), mat=lens, segs=12, rings=8)
        # Front & rear flippers
        sphere(f"FlipF{sx}", (sx * 0.62, -0.22, 0.24), (0.34, 0.18, 0.09), rot=(0.1, sx * 0.15, sx * -0.45), mat=skin, segs=14, rings=8)
        sphere(f"FlipB{sx}", (sx * 0.44, 0.52, 0.20), (0.22, 0.14, 0.08), rot=(0, 0, sx * 0.45), mat=skin, segs=12, rings=8)
    torus("GogStrap", (0, -0.66, 0.92), major=0.31, minor=0.038, rot=(0.25, 0, 0), major_seg=18, minor_seg=6, mat=goggle)
    sphere("Tail", (0, 0.68, 0.22), (0.09, 0.18, 0.08), mat=skin, segs=10, rings=6)
    export_glb("turtle.glb")


# ---------------------------------------------------------------------------
# 3. GIRAFFE (Friendly spotted Arizona giraffe)
# ---------------------------------------------------------------------------
def build_giraffe():
    reset_scene()
    coat = make_mat("GiraffeGold", (0.96, 0.76, 0.30), roughness=0.62)
    spot = make_mat("GiraffeSpot", (0.64, 0.32, 0.14), roughness=0.65)
    cream = make_mat("GiraffeCream", (0.98, 0.92, 0.76), roughness=0.70)
    hoof = make_mat("Hoof", (0.22, 0.16, 0.14), roughness=0.45)
    eye = make_mat("EyeDark", (0.04, 0.03, 0.05), roughness=0.06, coat=1.0)
    eye_hi = make_mat("EyeShine", (1.0, 1.0, 1.0), roughness=0.05, emission=(1, 1, 1), emission_strength=0.6)

    # Rounded body
    sphere("Body", (0, 0.05, 1.15), (0.45, 0.68, 0.42), mat=coat, segs=18, rings=12)
    # 4 tapered legs with hooves
    for sx in (-0.24, 0.24):
        for sy in (-0.36, 0.42):
            cyl(f"Leg_{sx}_{sy}", (sx, sy, 0.55), 0.095, 0.115, 1.02, verts=12, mat=coat)
            cyl(f"Hoof_{sx}_{sy}", (sx, sy, 0.07), 0.105, 0.095, 0.14, verts=12, mat=hoof)
    # Tall graceful neck
    cyl("Neck", (0, -0.48, 2.02), 0.22, 0.14, 1.48, rot=(0.18, 0, 0), verts=14, mat=coat)
    # Cute head + cream muzzle
    sphere("Head", (0, -0.66, 2.80), (0.24, 0.32, 0.22), mat=coat, segs=16, rings=12)
    sphere("Muzzle", (0, -0.92, 2.74), (0.17, 0.18, 0.14), mat=cream, segs=14, rings=10)
    for sx in (-1, 1):
        sphere(f"Eye{sx}", (sx * 0.17, -0.82, 2.86), (0.06, 0.055, 0.065), mat=eye, segs=12, rings=8)
        sphere(f"Spark{sx}", (sx * 0.185, -0.865, 2.885), (0.02, 0.015, 0.02), mat=eye_hi, segs=8, rings=6)
        cyl(f"Oss{sx}", (sx * 0.10, -0.60, 3.07), 0.032, 0.024, 0.24, rot=(-0.1, sx * 0.15, 0), verts=10, mat=coat)
        sphere(f"OssTip{sx}", (sx * 0.12, -0.59, 3.20), (0.055, 0.055, 0.055), mat=spot, segs=10, rings=8)
        sphere(f"Ear{sx}", (sx * 0.25, -0.58, 2.90), (0.14, 0.06, 0.07), rot=(0, 0, sx * 0.35), mat=coat, segs=10, rings=8)
    # Decorative spots along body & neck
    spots = [
        (0.38, -0.05, 1.25, 0.14), (-0.38, 0.15, 1.20, 0.15), (0.35, 0.32, 1.15, 0.12),
        (-0.34, -0.20, 1.12, 0.12), (0.16, -0.44, 1.85, 0.09), (-0.15, -0.50, 2.18, 0.085),
        (0.14, -0.56, 2.42, 0.075),
    ]
    for i, (x, y, z, r) in enumerate(spots):
        sphere(f"Spot{i}", (x, y, z), (r, r * 1.1, r * 0.9), mat=spot, segs=10, rings=8)
    # Tail
    cyl("Tail", (0, 0.78, 0.92), 0.035, 0.025, 0.48, rot=(-0.45, 0, 0), verts=8, mat=coat)
    sphere("TailTuft", (0, 0.90, 0.70), (0.07, 0.09, 0.09), mat=spot, segs=10, rings=8)
    export_glb("giraffe.glb")


# ---------------------------------------------------------------------------
# 4. FLAMINGO (Coral-pink Florida beach flamingo)
# ---------------------------------------------------------------------------
def build_flamingo():
    reset_scene()
    pink = make_mat("FlamingoPink", (1.0, 0.44, 0.62), roughness=0.48, coat=0.25)
    wing = make_mat("FlamingoWing", (0.98, 0.32, 0.54), roughness=0.45)
    leg_m = make_mat("FlamingoLeg", (0.96, 0.62, 0.68), roughness=0.45)
    beak_w = make_mat("BeakWhite", (0.98, 0.94, 0.90), roughness=0.32)
    beak_b = make_mat("BeakBlack", (0.10, 0.09, 0.12), roughness=0.25, coat=0.5)
    eye = make_mat("EyeDark", (0.04, 0.03, 0.05), roughness=0.06, coat=1.0)

    cyl("LegL", (-0.09, 0, 0.56), 0.028, 0.032, 1.12, verts=10, mat=leg_m)
    cyl("LegR", (0.09, 0.04, 0.56), 0.028, 0.032, 1.12, rot=(0.08, 0, 0), verts=10, mat=leg_m)
    sphere("Body", (0, 0.02, 1.24), (0.28, 0.42, 0.26), rot=(0.15, 0, 0), mat=pink, segs=16, rings=12)
    for sx in (-1, 1):
        sphere(f"Wing{sx}", (sx * 0.25, 0.06, 1.26), (0.10, 0.34, 0.20), mat=wing, segs=12, rings=10)
    # Graceful curved neck from 4 smooth overlapping segments
    neck_pts = [(0, -0.30, 1.44, 0.35), (0, -0.34, 1.66, -0.15), (0, -0.26, 1.88, -0.45), (0, -0.24, 2.04, 0.2)]
    for i, (x, y, z, rx) in enumerate(neck_pts):
        cyl(f"Neck{i}", (x, y, z), 0.065, 0.060, 0.28, rot=(rx, 0, 0), verts=12, mat=pink)
    sphere("Head", (0, -0.30, 2.15), (0.13, 0.16, 0.13), mat=pink, segs=14, rings=10)
    cyl("Beak1", (0, -0.46, 2.13), 0.06, 0.045, 0.16, rot=(1.6, 0, 0), verts=10, mat=beak_w)
    cyl("Beak2", (0, -0.54, 2.05), 0.044, 0.012, 0.15, rot=(2.45, 0, 0), verts=10, mat=beak_b)
    for sx in (-1, 1):
        sphere(f"Eye{sx}", (sx * 0.10, -0.38, 2.19), (0.032, 0.032, 0.032), mat=eye, segs=10, rings=8)
    export_glb("flamingo.glb")


# ---------------------------------------------------------------------------
# 5. ADVENTURE TRAIN-ROVER (Hero vehicle matching bw_title_splash art!)
# ---------------------------------------------------------------------------
def build_rover():
    reset_scene()
    teal = make_mat("RoverTeal", (0.16, 0.72, 0.72), roughness=0.26, coat=0.75)
    teal_dk = make_mat("RoverTealDk", (0.10, 0.46, 0.50), roughness=0.35, coat=0.5)
    brass = make_mat("RoverBrass", (0.90, 0.68, 0.24), roughness=0.22, metallic=0.82, coat=0.4)
    leather = make_mat("RoverSeat", (0.58, 0.34, 0.18), roughness=0.68)
    tire = make_mat("Tire", (0.14, 0.14, 0.17), roughness=0.78)
    glow = make_mat("Headlight", (1.0, 0.95, 0.72), roughness=0.1, emission=(1.0, 0.92, 0.55), emission_strength=2.2)
    coral = make_mat("RoverCoral", (0.96, 0.36, 0.34), roughness=0.35, coat=0.5)

    # Chassis & cozy open cab
    rbox("Chassis", (0, 0.05, 0.58), (1.72, 3.35, 0.36), bevel=0.10, segs=3, mat=teal_dk)
    rbox("CabFloor", (0, 0.45, 0.96), (1.68, 1.85, 0.55), bevel=0.14, segs=3, mat=teal)
    rbox("CabBack", (0, 1.32, 1.38), (1.64, 0.32, 0.78), bevel=0.12, segs=3, mat=teal)
    rbox("Seat", (0, 1.05, 1.18), (1.42, 0.62, 0.38), bevel=0.12, segs=3, mat=leather)
    rbox("SeatBack", (0, 1.24, 1.54), (1.40, 0.24, 0.48), bevel=0.10, segs=3, mat=leather)
    # Side doors (low so Addie & Sophie are clearly visible inside!)
    for sx in (-1, 1):
        rbox(f"SideWall{sx}", (sx * 0.78, 0.40, 1.24), (0.18, 1.65, 0.48), bevel=0.06, segs=2, mat=teal)
        rbox(f"FenderF{sx}", (sx * 0.94, -1.00, 0.86), (0.34, 1.12, 0.22), bevel=0.07, segs=2, mat=teal)
        rbox(f"FenderR{sx}", (sx * 0.94, 0.95, 0.92), (0.36, 1.25, 0.22), bevel=0.07, segs=2, mat=teal)

    # Rounded steam-train boiler nose with brass front ring & chimney!
    cyl("Boiler", (0, -0.96, 1.18), 0.64, 0.62, 1.48, rot=(math.pi / 2, 0, 0), verts=22, mat=teal)
    sphere("BoilerCap", (0, -1.68, 1.18), (0.62, 0.22, 0.62), mat=teal, segs=20, rings=10)
    torus("BoilerRim", (0, -1.70, 1.18), major=0.60, minor=0.075, rot=(math.pi / 2, 0, 0), major_seg=22, minor_seg=10, mat=brass)
    sphere("BoilerBoss", (0, -1.86, 1.18), (0.22, 0.14, 0.22), mat=brass, segs=16, rings=10)
    # Flared brass smokestack
    lathe(
        "Smokestack",
        [(0.18, 0.0), (0.15, 0.30), (0.17, 0.65), (0.28, 0.85), (0.26, 0.94), (0.16, 0.92), (0.12, 0.72), (0, 0.70)],
        segs=18,
        loc=(0, -1.24, 1.72),
        mat=brass,
    )
    # Twin glowing headlights + brass front bumper
    rbox("Bumper", (0, -1.86, 0.56), (1.76, 0.24, 0.24), bevel=0.07, segs=2, mat=brass)
    for sx in (-1, 1):
        cyl(f"LampCase{sx}", (sx * 0.64, -1.58, 1.18), 0.18, 0.16, 0.26, rot=(math.pi / 2, 0, 0), verts=14, mat=brass)
        sphere(f"LampGlow{sx}", (sx * 0.64, -1.70, 1.18), (0.14, 0.06, 0.14), mat=glow, segs=12, rings=8)
    # Wooden steering wheel
    torus("Wheel", (0.28, -0.02, 1.56), major=0.22, minor=0.032, rot=(0.75, 0, 0), major_seg=16, minor_seg=6, mat=leather)
    cyl("WheelCol", (0.28, -0.14, 1.38), 0.04, 0.04, 0.42, rot=(0.75, 0, 0), verts=10, mat=brass)
    # Cozy rear rescue basket (coral trim!)
    rbox("Basket", (0, 1.76, 1.02), (1.36, 0.68, 0.48), bevel=0.10, segs=2, mat=coral)

    # 4 chunky beveled tires with golden hubcaps (named Wheel_* so JS can spin them!)
    wheels = [(-0.96, -1.00, 0.48, 0.48), (0.96, -1.00, 0.48, 0.48), (-0.98, 0.96, 0.54, 0.54), (0.98, 0.96, 0.54, 0.54)]
    for i, (wx, wy, wz, wr) in enumerate(wheels):
        torus(f"Tire_{i}", (wx, wy, wz), major=wr * 0.72, minor=wr * 0.28, rot=(0, math.pi / 2, 0), major_seg=20, minor_seg=10, mat=tire)
        cyl(f"Rim_{i}", (wx, wy, wz), wr * 0.52, wr * 0.52, wr * 0.42, rot=(0, math.pi / 2, 0), verts=16, mat=brass)
        sphere(f"Hub_{i}", (wx + (0.22 if wx > 0 else -0.22), wy, wz), (0.08, wr * 0.26, wr * 0.26), mat=teal, segs=12, rings=8)

    export_glb("rover.glb")


# ---------------------------------------------------------------------------
# 6. SPACE ROCKET (Retro-modern Pixar rocket matching bw_card_space!)
# ---------------------------------------------------------------------------
def build_rocket():
    reset_scene()
    white = make_mat("RocketWhite", (0.97, 0.96, 0.94), roughness=0.22, coat=0.8)
    coral = make_mat("RocketCoral", (0.95, 0.36, 0.26), roughness=0.28, coat=0.65)
    brass = make_mat("RocketBrass", (0.88, 0.68, 0.28), roughness=0.25, metallic=0.8)
    dark = make_mat("RocketDark", (0.20, 0.22, 0.28), roughness=0.45, metallic=0.6)
    glass = make_mat("PortholeGlass", (0.38, 0.78, 0.98), roughness=0.06, coat=1.0, emission=(0.2, 0.65, 0.95), emission_strength=0.45)

    # Smooth plump retro rocket body
    lathe(
        "RocketBody",
        [
            (0.0, 0.75), (0.72, 0.85), (1.06, 1.55), (1.28, 2.55),
            (1.32, 3.65), (1.16, 4.75), (0.86, 5.55), (0.0, 5.60),
        ],
        segs=24,
        mat=white,
    )
    # Coral nose cone + antenna spire
    lathe(
        "NoseCone",
        [(0.88, 5.48), (0.72, 6.05), (0.42, 6.65), (0.14, 7.05), (0.0, 7.18)],
        segs=24,
        mat=coral,
    )
    cyl("Antenna", (0, 0, 7.52), 0.045, 0.025, 0.75, verts=10, mat=brass)
    sphere("AntennaTip", (0, 0, 7.92), (0.11, 0.11, 0.11), mat=coral, segs=12, rings=8)
    torus("NoseBand", (0, 0, 5.50), major=0.88, minor=0.065, major_seg=24, minor_seg=8, mat=brass)
    # Porthole window facing -Y (front +Z in glTF)
    torus("PortholeRim", (0, -1.28, 3.85), major=0.48, minor=0.09, rot=(math.pi / 2, 0, 0), major_seg=22, minor_seg=10, mat=brass)
    sphere("PortholeGlass", (0, -1.24, 3.85), (0.44, 0.18, 0.44), mat=glass, segs=18, rings=10)
    # 4 swept fins grounded at Z=0
    for k in range(4):
        a = k * math.pi / 2.0 + math.pi / 4.0
        fin = rbox(
            f"Fin{k}",
            (math.cos(a) * 1.38, math.sin(a) * 1.38, 1.25),
            (1.15, 0.18, 2.25),
            rot=(0, -0.32, a),
            bevel=0.05,
            segs=2,
            mat=coral,
        )
        sphere(f"FinFoot{k}", (math.cos(a) * 1.72, math.sin(a) * 1.72, 0.24), (0.22, 0.22, 0.24), mat=brass, segs=12, rings=8)
    # Thruster nozzle bell
    lathe(
        "Nozzle",
        [(0.58, 0.85), (0.45, 0.58), (0.72, 0.18), (0.64, 0.18), (0.38, 0.56), (0, 0.62)],
        segs=20,
        mat=dark,
    )
    export_glb("rocket.glb")


# ---------------------------------------------------------------------------
# 7. LUNAR BUGGY / MOON ROVER (Cute 6-wheel Space Rover!)
# ---------------------------------------------------------------------------
def build_moon_rover():
    reset_scene()
    pearl = make_mat("MoonPearl", (0.96, 0.96, 0.98), roughness=0.22, coat=0.8)
    coral = make_mat("MoonCoral", (0.98, 0.42, 0.30), roughness=0.30, coat=0.5)
    gold = make_mat("MoonGold", (0.96, 0.76, 0.22), roughness=0.22, metallic=0.85)
    tire = make_mat("MoonTire", (0.26, 0.27, 0.34), roughness=0.72)
    glass = make_mat("MoonGlass", (0.58, 0.88, 1.0), roughness=0.06, coat=1.0, alpha=0.55)
    glow = make_mat("MoonGlow", (1.0, 0.92, 0.45), roughness=0.1, emission=(1.0, 0.88, 0.3), emission_strength=2.5)

    rbox("Hull", (0, 0, 0.68), (1.75, 2.75, 0.56), bevel=0.18, segs=3, mat=pearl)
    rbox("Trim", (0, 0, 0.56), (1.82, 2.82, 0.14), bevel=0.05, segs=2, mat=coral)
    sphere("Canopy", (0, -0.18, 1.15), (0.76, 0.96, 0.62), mat=glass, segs=20, rings=12)
    # Golden radar dish & star antenna on back
    cyl("Mast", (0.48, 0.95, 1.38), 0.05, 0.04, 0.85, verts=10, mat=gold)
    sphere("StarTip", (0.48, 0.95, 1.88), (0.14, 0.14, 0.14), mat=glow, segs=12, rings=8)
    cyl("DishStem", (-0.42, 0.92, 1.24), 0.05, 0.05, 0.55, verts=10, mat=pearl)
    sphere("Dish", (-0.42, 0.96, 1.56), (0.40, 0.14, 0.40), rot=(-0.45, 0, 0.25), mat=gold, segs=16, rings=10)
    # 6 chunky bouncy moon tires
    for sy in (-0.98, 0.0, 0.98):
        for sx in (-1.04, 1.04):
            torus(f"WT_{sx}_{sy}", (sx, sy, 0.40), major=0.28, minor=0.13, rot=(0, math.pi / 2, 0), major_seg=16, minor_seg=8, mat=tire)
            cyl(f"WR_{sx}_{sy}", (sx, sy, 0.40), 0.20, 0.20, 0.22, rot=(0, math.pi / 2, 0), verts=14, mat=gold)
    export_glb("moon_rover.glb")


# ---------------------------------------------------------------------------
# 8. MICHIGAN LIGHTHOUSE (Red & white striped Great Lakes icon!)
# ---------------------------------------------------------------------------
def build_lighthouse():
    reset_scene()
    white = make_mat("LHWhite", (0.97, 0.96, 0.93), roughness=0.58)
    red = make_mat("LHRed", (0.86, 0.18, 0.18), roughness=0.45, coat=0.3)
    dark = make_mat("LHIron", (0.18, 0.20, 0.25), roughness=0.42, metallic=0.65)
    stone = make_mat("LHStone", (0.72, 0.70, 0.66), roughness=0.85)
    beacon = make_mat("LHBeacon", (1.0, 0.94, 0.65), roughness=0.1, emission=(1.0, 0.90, 0.45), emission_strength=3.0)

    # Stone plinth
    cyl("Plinth", (0, 0, 0.45), 2.15, 1.98, 0.9, verts=20, mat=stone)
    # 5 alternating red & white tapered tower rings
    bands = [
        (0.90, 2.20, 1.82, 1.66, red),
        (2.20, 3.60, 1.66, 1.50, white),
        (3.60, 5.00, 1.50, 1.35, red),
        (5.00, 6.40, 1.35, 1.22, white),
        (6.40, 7.60, 1.22, 1.12, red),
    ]
    for i, (z0, z1, r0, r1, m) in enumerate(bands):
        cyl(f"Band{i}", (0, 0, (z0 + z1) * 0.5), r0, r1, z1 - z0, verts=22, mat=m)
    # Gallery deck & railing
    cyl("Deck", (0, 0, 7.75), 1.48, 1.52, 0.34, verts=22, mat=dark)
    torus("Rail", (0, 0, 8.32), major=1.42, minor=0.055, major_seg=22, minor_seg=8, mat=dark)
    # Lantern glass & glowing warm beacon
    cyl("Beacon", (0, 0, 8.55), 0.92, 0.92, 1.35, verts=18, mat=beacon)
    # Dome roof + finial
    lathe("Cupola", [(1.12, 9.20), (1.02, 9.65), (0.68, 10.15), (0.20, 10.48), (0, 10.65)], segs=20, mat=red)
    cyl("Spire", (0, 0, 10.95), 0.06, 0.02, 0.70, verts=10, mat=dark)
    # Cute keeper's cottage attached on the right
    rbox("KeeperWall", (2.6, 0.2, 1.35), (2.5, 2.3, 2.3), bevel=0.08, segs=2, mat=white)
    rbox("KeeperRoofL", (2.6, -0.52, 2.85), (2.75, 1.55, 0.22), rot=(0.52, 0, 0), bevel=0.05, segs=2, mat=red)
    rbox("KeeperRoofR", (2.6, 0.92, 2.85), (2.75, 1.55, 0.22), rot=(-0.52, 0, 0), bevel=0.05, segs=2, mat=red)
    export_glb("lighthouse.glb")


# ---------------------------------------------------------------------------
# 9. GOLDEN PRIZE CRATE (Treasure gift chest with coral bow!)
# ---------------------------------------------------------------------------
def build_prize_crate():
    reset_scene()
    blue = make_mat("CrateBlue", (0.24, 0.64, 0.98), roughness=0.28, coat=0.6)
    gold = make_mat("CrateGold", (1.0, 0.80, 0.20), roughness=0.22, metallic=0.75, coat=0.5)
    coral = make_mat("CrateRibbon", (0.98, 0.30, 0.46), roughness=0.32, coat=0.5)
    glow = make_mat("CrateStar", (1.0, 0.94, 0.45), roughness=0.1, emission=(1.0, 0.88, 0.25), emission_strength=1.8)

    rbox("Box", (0, 0, 0.72), (1.42, 1.42, 1.36), bevel=0.12, segs=3, mat=blue)
    rbox("Lid", (0, 0, 1.46), (1.54, 1.54, 0.30), bevel=0.09, segs=3, mat=gold)
    rbox("RibX", (0, 0, 0.82), (1.58, 0.28, 1.62), bevel=0.04, segs=2, mat=coral)
    rbox("RibY", (0, 0, 0.82), (0.28, 1.58, 1.62), bevel=0.04, segs=2, mat=coral)
    for sx in (-1, 1):
        torus(f"Bow{sx}", (sx * 0.32, 0, 1.76), major=0.26, minor=0.09, rot=(0.25, sx * 0.45, 0), major_seg=14, minor_seg=8, mat=coral)
    sphere("Clasp", (0, -0.76, 1.24), (0.20, 0.08, 0.20), mat=glow, segs=12, rings=8)
    export_glb("prize_crate.glb")


# ---------------------------------------------------------------------------
# 10. STORYBOOK PAVILION / HOME CLUBHOUSE
# ---------------------------------------------------------------------------
def build_cottage():
    reset_scene()
    wall = make_mat("CotWall", (0.99, 0.94, 0.84), roughness=0.72)
    roof = make_mat("CotRoof", (0.92, 0.36, 0.30), roughness=0.45, coat=0.25)
    trim = make_mat("CotTrim", (1.0, 1.0, 1.0), roughness=0.45)
    wood = make_mat("CotWood", (0.56, 0.34, 0.20), roughness=0.68)
    win = make_mat("CotWin", (1.0, 0.90, 0.56), roughness=0.15, emission=(1.0, 0.82, 0.38), emission_strength=1.2)
    stone = make_mat("CotStone", (0.68, 0.65, 0.62), roughness=0.85)

    rbox("Base", (0, 0, 0.30), (4.6, 4.2, 0.60), bevel=0.08, segs=2, mat=stone)
    rbox("Walls", (0, 0, 1.75), (4.2, 3.8, 2.50), bevel=0.14, segs=3, mat=wall)
    # Warm pitched overhanging roof
    rbox("RoofL", (0, -1.10, 3.65), (4.9, 2.85, 0.32), rot=(0.56, 0, 0), bevel=0.08, segs=2, mat=roof)
    rbox("RoofR", (0, 1.10, 3.65), (4.9, 2.85, 0.32), rot=(-0.56, 0, 0), bevel=0.08, segs=2, mat=roof)
    cyl("Ridge", (0, 0, 4.46), 0.22, 0.22, 4.95, rot=(0, math.pi / 2, 0), verts=14, mat=roof)
    rbox("Chimney", (1.35, 0.75, 4.25), (0.65, 0.65, 1.75), bevel=0.06, segs=2, mat=stone)
    # Cozy front door & glowing windows
    rbox("DoorFrame", (0, -1.92, 1.38), (1.18, 0.16, 1.72), bevel=0.04, segs=2, mat=trim)
    rbox("Door", (0, -1.96, 1.34), (0.94, 0.16, 1.56), bevel=0.05, segs=2, mat=wood)
    for sx in (-1.32, 1.32):
        rbox(f"WinF{sx}", (sx, -1.92, 1.92), (0.92, 0.16, 0.92), bevel=0.04, segs=2, mat=trim)
        rbox(f"WinG{sx}", (sx, -1.96, 1.92), (0.72, 0.16, 0.72), bevel=0.02, segs=2, mat=win)
    export_glb("cottage.glb")


# ---------------------------------------------------------------------------
# 11. BIOME TREES & CACTUS (Organic, silky smooth — zero boxy blocks!)
# ---------------------------------------------------------------------------
def build_tree_pine():
    reset_scene()
    bark = make_mat("Bark", (0.44, 0.28, 0.17), roughness=0.85)
    pine1 = make_mat("Pine1", (0.18, 0.56, 0.28), roughness=0.68)
    pine2 = make_mat("Pine2", (0.24, 0.66, 0.32), roughness=0.65)
    cyl("Trunk", (0, 0, 1.15), 0.42, 0.26, 2.3, verts=12, mat=bark)
    # 3 smooth plump sculpted pine tiers using lathe profiles (soft rounded edges!)
    tiers = [(1.65, 2.05, 1.95, pine1), (2.95, 1.65, 1.75, pine2), (4.10, 1.20, 1.55, pine1)]
    for i, (z0, r, h, m) in enumerate(tiers):
        lathe(
            f"Tier{i}",
            [(0, z0 + 0.15), (r * 0.85, z0 + 0.05), (r, z0 + 0.25), (r * 0.72, z0 + h * 0.52), (r * 0.28, z0 + h * 0.86), (0, z0 + h)],
            segs=16,
            mat=m,
        )
    export_glb("tree_pine.glb")


def build_tree_maple():
    """Rounded storybook autumn maple / cherry blossom tree (tinted cleanly or multi-puff)."""
    reset_scene()
    bark = make_mat("Bark", (0.46, 0.30, 0.20), roughness=0.84)
    leaf1 = make_mat("LeafWarm", (0.94, 0.42, 0.24), roughness=0.62)
    leaf2 = make_mat("LeafGold", (0.98, 0.64, 0.24), roughness=0.62)
    cyl("Trunk", (0, 0, 1.35), 0.40, 0.26, 2.7, verts=12, mat=bark)
    puffs = [
        ((0, 0, 3.65), (1.75, 1.65, 1.45), leaf1),
        ((-1.05, -0.45, 3.15), (1.18, 1.12, 1.05), leaf2),
        ((1.05, -0.35, 3.25), (1.15, 1.10, 1.02), leaf1),
        ((0.15, 0.95, 3.20), (1.18, 1.08, 1.05), leaf2),
        ((0.0, -0.25, 4.45), (1.12, 1.08, 0.95), leaf2),
    ]
    for i, (loc, sc, m) in enumerate(puffs):
        sphere(f"Puff{i}", loc, sc, mat=m, segs=14, rings=10)
    export_glb("tree_maple.glb")


def build_tree_cherry():
    reset_scene()
    bark = make_mat("Bark", (0.42, 0.28, 0.22), roughness=0.84)
    pink1 = make_mat("Cherry1", (1.0, 0.64, 0.78), roughness=0.58)
    pink2 = make_mat("Cherry2", (1.0, 0.78, 0.88), roughness=0.58)
    cyl("Trunk", (0, 0, 1.30), 0.36, 0.24, 2.6, verts=12, mat=bark)
    puffs = [
        ((0, 0, 3.45), (1.70, 1.62, 1.35), pink1),
        ((-1.0, -0.4, 3.00), (1.15, 1.10, 0.98), pink2),
        ((1.0, -0.3, 3.10), (1.12, 1.08, 0.96), pink1),
        ((0.1, 0.9, 3.05), (1.14, 1.05, 0.98), pink2),
        ((0, -0.2, 4.20), (1.08, 1.04, 0.88), pink2),
    ]
    for i, (loc, sc, m) in enumerate(puffs):
        sphere(f"Puff{i}", loc, sc, mat=m, segs=14, rings=10)
    export_glb("tree_cherry.glb")


def build_tree_palm():
    reset_scene()
    trunk_m = make_mat("PalmBark", (0.64, 0.44, 0.26), roughness=0.82)
    frond_m = make_mat("PalmLeaf", (0.24, 0.72, 0.30), roughness=0.55)
    coco_m = make_mat("Coconut", (0.38, 0.24, 0.14), roughness=0.65)
    # Gently curved ringed trunk
    for i in range(7):
        t = i / 6.0
        x = t * t * 1.1
        z = i * 0.82 + 0.42
        cyl(f"Seg{i}", (x, 0, z), 0.34 - t * 0.12, 0.30 - t * 0.12, 0.86, rot=(0, t * 0.28, 0), verts=12, mat=trunk_m)
    top = Vector((1.15, 0.0, 5.75))
    # 7 arched lush fronds
    for k in range(7):
        a = k * math.tau / 7.0
        for j, (dist, dz, sx, sy, pitch) in enumerate([(0.95, 0.25, 1.05, 0.46, -0.18), (2.15, -0.20, 1.12, 0.38, 0.42)]):
            loc = top + Vector((math.cos(a) * dist, math.sin(a) * dist, dz))
            sphere(f"Frond_{k}_{j}", loc, (sx, sy, 0.10), rot=(0, pitch, a), mat=frond_m, segs=10, rings=6)
    for k in range(3):
        a = k * math.tau / 3.0
        sphere(f"Coco{k}", top + Vector((math.cos(a) * 0.32, math.sin(a) * 0.32, -0.25)), (0.20, 0.20, 0.22), mat=coco_m, segs=10, rings=8)
    export_glb("tree_palm.glb")


def build_cactus():
    reset_scene()
    cac = make_mat("CactusGreen", (0.26, 0.66, 0.30), roughness=0.62)
    bloom = make_mat("CactusBloom", (1.0, 0.42, 0.68), roughness=0.45, emission=(0.9, 0.25, 0.5), emission_strength=0.18)
    # Main rounded saguaro column
    cyl("Main", (0, 0, 2.2), 0.54, 0.48, 4.4, verts=14, mat=cac)
    sphere("Top", (0, 0, 4.4), (0.48, 0.48, 0.48), mat=cac, segs=14, rings=10)
    # Two classic smooth bent arms
    for sx, z0, h in [(-1, 2.1, 1.5), (1, 2.6, 1.3)]:
        cyl(f"Joint{sx}", (sx * 0.62, 0, z0), 0.32, 0.32, 0.95, rot=(0, math.pi / 2, 0), verts=12, mat=cac)
        sphere(f"Elbow{sx}", (sx * 1.08, 0, z0), (0.33, 0.33, 0.33), mat=cac, segs=12, rings=8)
        cyl(f"Arm{sx}", (sx * 1.08, 0, z0 + h * 0.5), 0.32, 0.29, h, verts=12, mat=cac)
        sphere(f"ArmCap{sx}", (sx * 1.08, 0, z0 + h), (0.29, 0.29, 0.29), mat=cac, segs=12, rings=8)
        sphere(f"ArmBloom{sx}", (sx * 1.08, 0, z0 + h + 0.30), (0.22, 0.22, 0.14), mat=bloom, segs=10, rings=8)
    sphere("MainBloom", (0, 0, 4.90), (0.32, 0.32, 0.18), mat=bloom, segs=12, rings=8)
    export_glb("cactus.glb")


# ---------------------------------------------------------------------------
# 12. GLOWING MOON STAR CRYSTAL CLUSTER
# ---------------------------------------------------------------------------
def build_crystal():
    reset_scene()
    gold = make_mat(
        "StarCrystal",
        (1.0, 0.84, 0.24),
        roughness=0.14,
        metallic=0.2,
        coat=1.0,
        emission=(1.0, 0.78, 0.15),
        emission_strength=1.4,
    )
    shards = [
        ((0, 0, 0.95), 0.38, 1.9, (0.04, 0.04, 0)),
        ((-0.36, 0.16, 0.62), 0.25, 1.25, (0.18, -0.35, 0.4)),
        ((0.36, -0.18, 0.56), 0.24, 1.12, (-0.22, 0.38, -0.2)),
        ((0.12, 0.36, 0.48), 0.20, 0.96, (-0.32, 0.10, 0.8)),
    ]
    for i, (loc, r, h, rot) in enumerate(shards):
        lathe(
            f"Shard{i}",
            [(0, -h * 0.5), (r, -h * 0.35), (r * 0.92, h * 0.22), (0, h * 0.5)],
            segs=6,
            loc=loc,
            rot=rot,
            mat=gold,
        )
    export_glb("crystal.glb")


if __name__ == "__main__":
    print(f"Building Blender 4.0 .glb models into {OUT_DIR} ...")
    build_bunny()
    build_turtle()
    build_giraffe()
    build_flamingo()
    build_rover()
    build_rocket()
    build_moon_rover()
    build_lighthouse()
    build_prize_crate()
    build_cottage()
    build_tree_pine()
    build_tree_maple()
    build_tree_cherry()
    build_tree_palm()
    build_cactus()
    build_crystal()
    print("All 16 Blender .glb models built successfully!")
