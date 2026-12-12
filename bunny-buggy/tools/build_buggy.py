"""
Builds Beach Buggy Racing 2-style high-detail sculpted 3D hero vehicles & props
in Blender 4.0 and exports clean glTF 2.0 (.glb) files into bunny-buggy/assets/models/.
Run with:
    blender --background --python bunny-buggy/tools/build_buggy.py
"""

import os
import math
import bpy
import bmesh

OUT_DIR = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "assets", "models")
)
os.makedirs(OUT_DIR, exist_ok=True)


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def mat(name, color, rough=0.35, metal=0.0, coat=0.0, emit=None, emit_str=0.0, alpha=1.0):
    m = bpy.data.materials.get(name)
    if m:
        return m
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
    if emit and emit_str > 0:
        bsdf.inputs["Emission Color"].default_value = (*emit, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emit_str
    if alpha < 1.0:
        bsdf.inputs["Alpha"].default_value = alpha
        m.blend_method = "BLEND"
    return m


def smooth(obj):
    if obj.type == "MESH":
        for p in obj.data.polygons:
            p.use_smooth = True


def rbox(name, loc, size, rot=(0, 0, 0), bevel=0.08, segs=3, m=None, parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.scale = size
    o.rotation_euler = rot
    bpy.ops.object.transform_apply(scale=True)
    if bevel > 0:
        mod = o.modifiers.new("Bevel", "BEVEL")
        mod.width = bevel
        mod.segments = segs
        mod.limit_method = "ANGLE"
        bpy.ops.object.modifier_apply(modifier=mod.name)
    if m:
        o.data.materials.append(m)
    smooth(o)
    if parent:
        o.parent = parent
    return o


def cyl(name, loc, r1, r2, depth, rot=(0, 0, 0), verts=20, m=None, parent=None):
    bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r1, radius2=r2, depth=depth, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.rotation_euler = rot
    if m:
        o.data.materials.append(m)
    smooth(o)
    if parent:
        o.parent = parent
    return o


def sphere(name, loc, scale, rot=(0, 0, 0), segs=20, rings=12, m=None, parent=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segs, ring_count=rings, radius=1.0, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    o.rotation_euler = rot
    if m:
        o.data.materials.append(m)
    smooth(o)
    if parent:
        o.parent = parent
    return o


def torus(name, loc, major, minor, rot=(0, 0, 0), mseg=24, nseg=12, m=None, parent=None):
    bpy.ops.mesh.primitive_torus_add(
        major_radius=major, minor_radius=minor,
        major_segments=mseg, minor_segments=nseg,
        location=loc, rotation=rot,
    )
    o = bpy.context.active_object
    o.name = name
    if m:
        o.data.materials.append(m)
    smooth(o)
    if parent:
        o.parent = parent
    return o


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
        export_texcoords=True,
    )
    sz = os.path.getsize(path)
    print(f"Exported {filename:20s} ({sz / 1024:.1f} KB)")


def build_beach_buggy():
    """
    Sporty Beach Buggy Racing 2-style off-road adventure kart!
    Glossy clearcoat teal-cyan fiberglass shell, coral racing stripes, chrome roll cage,
    twin glowing turbo exhausts, rear wing spoiler, coilover shocks, and 4 separate
    Wheel_* parent empties so Godot spins & steers every wheel dynamically!
    Convention: Blender -Y is front (+Z in glTF -> Godot -Z after 180 deg root or +Z forward).
    """
    reset()
    paint = mat("BuggyPaint", (0.08, 0.76, 0.86), rough=0.14, metal=0.12, coat=1.0)
    stripe = mat("BuggyStripe", (1.0, 0.34, 0.26), rough=0.18, metal=0.08, coat=0.9)
    white = mat("BuggyWhite", (0.97, 0.98, 1.0), rough=0.16, coat=0.9)
    chrome = mat("BuggyChrome", (0.90, 0.93, 0.97), rough=0.12, metal=0.95, coat=0.4)
    gold = mat("BuggyGold", (0.98, 0.76, 0.18), rough=0.20, metal=0.88, coat=0.5)
    carbon = mat("BuggyCarbon", (0.14, 0.16, 0.20), rough=0.48, metal=0.25)
    seat_m = mat("BuggySeat", (0.24, 0.22, 0.30), rough=0.62)
    tire_m = mat("BuggyTire", (0.11, 0.12, 0.14), rough=0.82)
    head_glow = mat("HeadlightGlow", (1.0, 0.96, 0.78), rough=0.05, emit=(1.0, 0.95, 0.65), emit_str=4.5)
    tail_glow = mat("TaillightGlow", (1.0, 0.18, 0.22), rough=0.1, emit=(1.0, 0.12, 0.15), emit_str=3.5)
    turbo_glow = mat("TurboCore", (0.25, 0.88, 1.0), rough=0.05, emit=(0.15, 0.82, 1.0), emit_str=5.0)
    glass = mat("Windshield", (0.55, 0.88, 1.0), rough=0.04, coat=1.0, alpha=0.42)

    # Lower reinforced skid chassis
    rbox("SkidPan", (0, 0.05, 0.48), (1.76, 3.45, 0.26), bevel=0.08, m=carbon)
    # Sculpted curved aerodynamic fiberglass tub & sloped nose hood
    rbox("MainBody", (0, 0.15, 0.88), (1.72, 2.75, 0.62), bevel=0.18, segs=3, m=paint)
    rbox("NoseHood", (0, -1.22, 0.84), (1.42, 1.25, 0.42), rot=(0.24, 0, 0), bevel=0.14, segs=3, m=paint)
    # Bold dual white + coral racing stripes down the nose!
    rbox("StripeCenter", (0, -1.24, 1.06), (0.34, 1.18, 0.06), rot=(0.24, 0, 0), bevel=0.02, segs=2, m=stripe)
    for sx in (-0.26, 0.26):
        rbox(f"StripeEdge{sx}", (sx, -1.24, 1.05), (0.09, 1.18, 0.05), rot=(0.24, 0, 0), bevel=0.015, segs=2, m=white)
    # Swept aerodynamic side pods with sporty intakes
    for sx in (-1, 1):
        rbox(f"SidePod{sx}", (sx * 0.94, 0.18, 0.72), (0.36, 1.65, 0.42), bevel=0.11, segs=3, m=stripe)
        rbox(f"Intake{sx}", (sx * 0.98, -0.60, 0.74), (0.22, 0.18, 0.24), bevel=0.04, segs=2, m=carbon)
        # Flared off-road wheel arches
        rbox(f"FenderF{sx}", (sx * 1.02, -1.16, 0.98), (0.42, 0.92, 0.14), rot=(0.12, sx * -0.15, 0), bevel=0.04, m=paint)
        rbox(f"FenderR{sx}", (sx * 1.08, 1.14, 1.08), (0.48, 1.08, 0.16), rot=(-0.10, sx * -0.12, 0), bevel=0.04, m=paint)

    # Cozy open cockpit bench + sporty steering wheel + curved glass visor
    rbox("SeatBase", (0, 0.56, 1.08), (1.36, 0.75, 0.28), bevel=0.09, m=seat_m)
    rbox("SeatBack", (0, 0.88, 1.48), (1.34, 0.24, 0.68), rot=(-0.18, 0, 0), bevel=0.09, m=seat_m)
    rbox("Visor", (0, -0.68, 1.24), (1.28, 0.08, 0.34), rot=(-0.55, 0, 0), bevel=0.02, m=glass)
    torus("SteeringWheel", (-0.34, -0.30, 1.44), 0.22, 0.036, rot=(0.68, 0, 0), mseg=18, nseg=8, m=carbon)
    cyl("SteerCol", (-0.34, -0.46, 1.24), 0.045, 0.045, 0.45, rot=(0.68, 0, 0), verts=10, m=chrome)

    # Chrome tubular safari roll-cage + twin roof rally lights!
    for sx in (-0.68, 0.68):
        cyl(f"CageF{sx}", (sx, -0.52, 1.62), 0.055, 0.055, 1.05, rot=(-0.45, 0, 0), verts=12, m=chrome)
        cyl(f"CageTop{sx}", (sx, 0.22, 2.02), 0.055, 0.055, 1.28, rot=(math.pi / 2, 0, 0), verts=12, m=chrome)
        cyl(f"CageR{sx}", (sx, 0.98, 1.56), 0.055, 0.055, 1.12, rot=(0.35, 0, 0), verts=12, m=chrome)
    cyl("CageBarF", (0, -0.26, 2.02), 0.055, 0.055, 1.38, rot=(0, math.pi / 2, 0), verts=12, m=chrome)
    cyl("CageBarR", (0, 0.84, 2.02), 0.055, 0.055, 1.38, rot=(0, math.pi / 2, 0), verts=12, m=chrome)
    for sx in (-0.32, 0.32):
        cyl(f"RoofLamp{sx}", (sx, -0.32, 2.16), 0.13, 0.11, 0.16, rot=(math.pi / 2, 0, 0), verts=14, m=chrome)
        sphere(f"RoofGlow{sx}", (sx, -0.40, 2.16), (0.10, 0.04, 0.10), m=head_glow, segs=12, rings=8)

    # Chrome bull-bar + glowing projector headlights + red taillights
    cyl("BullBar", (0, -1.96, 0.62), 0.065, 0.065, 1.48, rot=(0, math.pi / 2, 0), verts=12, m=chrome)
    for sx in (-0.54, 0.54):
        cyl(f"HeadCase{sx}", (sx, -1.78, 0.94), 0.18, 0.15, 0.22, rot=(math.pi / 2, 0, 0), verts=16, m=chrome)
        sphere(f"HeadLens{sx}", (sx, -1.89, 0.94), (0.14, 0.05, 0.14), m=head_glow, segs=12, rings=8)
        rbox(f"TailLight{sx}", (sx, 1.56, 0.98), (0.32, 0.09, 0.14), bevel=0.03, m=tail_glow)

    # Sporty rear wing spoiler + TWIN CHROME TURBO EXHAUST JETS!
    for sx in (-0.52, 0.52):
        rbox(f"WingStrut{sx}", (sx, 1.44, 1.34), (0.10, 0.28, 0.56), rot=(0.25, 0, 0), bevel=0.02, m=carbon)
    rbox("RearWing", (0, 1.54, 1.66), (1.76, 0.44, 0.12), rot=(-0.18, 0, 0), bevel=0.04, m=stripe)
    for sx in (-0.42, 0.42):
        cyl(f"Exhaust{sx}", (sx, 1.66, 0.68), 0.20, 0.15, 0.62, rot=(math.pi / 2 - 0.18, 0, 0), verts=16, m=chrome)
        cyl(f"TurboCore{sx}", (sx, 1.94, 0.72), 0.14, 0.11, 0.14, rot=(math.pi / 2 - 0.18, 0, 0), verts=14, m=turbo_glow)

    # Suspension wishbones + coral coilover shocks
    for sx in (-1, 1):
        for sy, r in ((-1.16, 0.54), (1.14, 0.64)):
            cyl(f"Shock_{sx}_{sy}", (sx * 0.86, sy, 0.78), 0.08, 0.08, 0.48, rot=(0, sx * 0.35, 0), verts=10, m=gold)
            cyl(f"Axle_{sx}_{sy}", (sx * 0.68, sy, r), 0.055, 0.055, 0.72, rot=(0, math.pi / 2, 0), verts=10, m=carbon)

    # 4 Oversized chunky Beach Buggy off-road wheels under clean Empty pivots!
    wdefs = [
        ("WheelFL", -1.16, -1.16, 0.54, 0.54),
        ("WheelFR",  1.16, -1.16, 0.54, 0.54),
        ("WheelRL", -1.22,  1.14, 0.64, 0.64),
        ("WheelRR",  1.22,  1.14, 0.64, 0.64),
    ]
    for wname, wx, wy, wz, wr in wdefs:
        bpy.ops.object.empty_add(type="PLAIN_AXES", location=(wx, wy, wz))
        piv = bpy.context.active_object
        piv.name = wname
        # Chunky tire + raised tread ribs + golden 5-spoke rim!
        torus(f"{wname}_Tire", (0, 0, 0), wr * 0.68, wr * 0.32, rot=(0, math.pi / 2, 0), mseg=22, nseg=10, m=tire_m, parent=piv)
        cyl(f"{wname}_Rim", (0, 0, 0), wr * 0.48, wr * 0.48, wr * 0.46, rot=(0, math.pi / 2, 0), verts=16, m=gold, parent=piv)
        sphere(f"{wname}_Hub", (0.24 if wx > 0 else -0.24, 0, 0), (0.09, wr * 0.24, wr * 0.24), m=chrome, segs=12, rings=8, parent=piv)
        # 8 chunky off-road tread lugs around the tire
        for k in range(8):
            a = k * math.tau / 8.0
            rbox(
                f"{wname}_Lug{k}",
                (0, math.cos(a) * wr * 0.96, math.sin(a) * wr * 0.96),
                (wr * 0.56, 0.14, 0.10),
                rot=(a + math.pi / 2, 0, 0),
                bevel=0.02,
                segs=1,
                m=tire_m,
                parent=piv,
            )

    export_glb("buggy.glb")


def build_jump_ramp():
    """Chunky Beach Buggy 2 boardwalk wooden jump ramp with glowing golden speed chevrons!"""
    reset()
    wood = mat("RampWood", (0.72, 0.46, 0.24), rough=0.72)
    rail = mat("RampRail", (0.96, 0.32, 0.28), rough=0.35, coat=0.5)
    chevron = mat("RampGlow", (1.0, 0.88, 0.20), rough=0.12, emit=(1.0, 0.82, 0.10), emit_str=3.2)

    # Sloped ramp wedge (6m wide, 9m long, rising to 2.2m high at -Y/+Z front!)
    mesh = bpy.data.meshes.new("RampWedge")
    bm = bmesh.new()
    v = [
        bm.verts.new((-3.2,  4.5, 0.0)), bm.verts.new(( 3.2,  4.5, 0.0)),
        bm.verts.new((-3.2, -4.5, 0.0)), bm.verts.new(( 3.2, -4.5, 0.0)),
        bm.verts.new((-3.2, -4.5, 2.3)), bm.verts.new(( 3.2, -4.5, 2.3)),
    ]
    bm.faces.new((v[0], v[1], v[5], v[4]))  # sloped top deck
    bm.faces.new((v[2], v[3], v[5], v[4]))  # back vertical wall
    bm.faces.new((v[0], v[4], v[2]))        # left side
    bm.faces.new((v[1], v[3], v[5]))        # right side
    bm.faces.new((v[0], v[2], v[3], v[1]))  # bottom
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()
    o = bpy.data.objects.new("RampWedge", mesh)
    bpy.context.collection.objects.link(o)
    o.data.materials.append(wood)

    # Side bumper rails & glowing speed stripes
    slope = math.atan2(2.3, 9.0)
    for sx in (-3.25, 3.25):
        rbox(f"Rail{sx}", (sx, 0, 1.35), (0.28, 9.3, 0.32), rot=(slope, 0, 0), bevel=0.05, m=rail)
    for i in range(3):
        yy = 2.2 - i * 2.4
        zz = ((4.5 - yy) / 9.0) * 2.3 + 0.08
        rbox(f"ChevL{i}", (-0.75, yy, zz), (1.6, 0.42, 0.08), rot=(slope, 0, 0.45), bevel=0.02, m=chevron)
        rbox(f"ChevR{i}", ( 0.75, yy, zz), (1.6, 0.42, 0.08), rot=(slope, 0, -0.45), bevel=0.02, m=chevron)

    export_glb("ramp.glb")


if __name__ == "__main__":
    build_beach_buggy()
    build_jump_ramp()
    print("Built Beach Buggy & Jump Ramp!")
