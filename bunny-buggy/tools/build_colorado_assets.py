"""
Builds Colorado Airplane Adventure 3D assets in Blender 4.0:
1. airplane.glb — Pixar/Beach-Buggy-style family adventure prop plane (2 meshes: AirplaneBody + Propeller pivot!)
2. cabin.glb    — Cozy Colorado timber mountain log cabin for Grandma & Grandpa (1 merged mesh)
3. card_colorado.jpg — Rendered 3D sunlit Rocky Mountains + Airplane + Cozy Cabin world card!
"""
import bpy
import math
import os

OUT_MODELS = os.path.abspath("bunny-buggy/assets/models")
OUT_ART = os.path.abspath("bunny-buggy/assets/art")
SHARED_IMG = os.path.abspath("shared-assets/images")
os.makedirs(OUT_MODELS, exist_ok=True)
os.makedirs(OUT_ART, exist_ok=True)
os.makedirs(SHARED_IMG, exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name, color, roughness=0.35, metallic=0.0, coat=0.0, emit=None, emit_strength=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
    if emit is not None:
        bsdf.inputs["Emission Color"].default_value = (*emit, 1.0)
        bsdf.inputs["Emission Strength"].default_value = emit_strength
    return m


def add_mesh(op_fn, name, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), mat=None, smooth=True, **kwargs):
    op_fn(location=loc, rotation=rot, **kwargs)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = scale
    if mat:
        obj.data.materials.append(mat)
    if smooth:
        bpy.ops.object.shade_smooth()
    return obj


def join_objs(objs, name):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1:
        bpy.ops.object.join()
    res = bpy.context.view_layer.objects.active
    res.name = name
    return res


def build_airplane(export_glb=True):
    clear_scene()
    # Materials (PlanePaint is matched dynamically by airplane_seq.gd for color customization!)
    m_paint = make_mat("PlanePaint", (0.10, 0.72, 0.88), roughness=0.18, metallic=0.08, coat=0.9)
    m_white = make_mat("PlaneWhite", (0.96, 0.98, 1.0), roughness=0.22, coat=0.6)
    m_coral = make_mat("PlaneAccent", (0.98, 0.36, 0.28), roughness=0.20, coat=0.8)
    m_gold = make_mat("PlaneGold", (1.0, 0.80, 0.18), roughness=0.25, metallic=0.55)
    m_glass = make_mat("PlaneGlass", (0.45, 0.82, 0.98), roughness=0.06, metallic=0.15, coat=1.0)
    m_chrome = make_mat("PlaneChrome", (0.86, 0.90, 0.95), roughness=0.14, metallic=0.92)
    m_tire = make_mat("PlaneTire", (0.14, 0.15, 0.18), roughness=0.82)
    m_prop = make_mat("PlaneProp", (0.22, 0.24, 0.28), roughness=0.35, metallic=0.35)

    body = []
    # Chunky friendly fuselage (+Y is forward in Blender -> -Z in glTF, wait: in Godot forward is +Z or -Z!
    # Match buggy/rocket convention: Blender -Y is forward -> glTF +Z so nose points +Z in Godot!)
    # Let's build along Y with nose at -Y (glTF +Z)!
    body.append(add_mesh(bpy.ops.mesh.primitive_uv_sphere_add, "Fuselage", loc=(0, 0.0, 1.15), scale=(0.82, 2.35, 0.78), mat=m_paint, segments=24, ring_count=16))
    # White belly stripe
    body.append(add_mesh(bpy.ops.mesh.primitive_uv_sphere_add, "Belly", loc=(0, 0.1, 0.92), scale=(0.74, 2.1, 0.56), mat=m_white, segments=20, ring_count=12))
    # Coral nose cowling ring
    body.append(add_mesh(bpy.ops.mesh.primitive_cylinder_add, "NoseCowl", loc=(0, -1.95, 1.15), rot=(math.pi / 2, 0, 0), scale=(0.54, 0.54, 0.42), mat=m_coral, vertices=24))
    # Rounded glossy cockpit canopy
    body.append(add_mesh(bpy.ops.mesh.primitive_uv_sphere_add, "Canopy", loc=(0, -0.35, 1.72), scale=(0.62, 0.98, 0.50), mat=m_glass, segments=20, ring_count=12))
    # Main high-mounted wings with coral wingtips
    body.append(add_mesh(bpy.ops.mesh.primitive_cube_add, "MainWing", loc=(0, -0.30, 1.56), scale=(3.45, 0.68, 0.12), mat=m_white))
    for sx in (-1.0, 1.0):
        body.append(add_mesh(bpy.ops.mesh.primitive_uv_sphere_add, f"WingTip_{sx}", loc=(sx * 3.5, -0.30, 1.56), scale=(0.32, 0.68, 0.13), mat=m_coral, segments=16, ring_count=10))
        # Racing stripe on wing
        body.append(add_mesh(bpy.ops.mesh.primitive_cube_add, f"WingStripe_{sx}", loc=(sx * 2.2, -0.30, 1.63), scale=(0.38, 0.66, 0.07), mat=m_paint))
        # Wing struts
        body.append(add_mesh(bpy.ops.mesh.primitive_cylinder_add, f"Strut_{sx}", loc=(sx * 1.15, -0.32, 1.15), rot=(0, sx * 0.72, 0), scale=(0.06, 0.06, 0.72), mat=m_chrome, vertices=10))
        # Landing gear legs + chunky wheels
        body.append(add_mesh(bpy.ops.mesh.primitive_cylinder_add, f"GearLeg_{sx}", loc=(sx * 0.78, -0.65, 0.58), rot=(0, -sx * 0.35, 0), scale=(0.07, 0.07, 0.50), mat=m_chrome, vertices=10))
        body.append(add_mesh(bpy.ops.mesh.primitive_cylinder_add, f"Wheel_{sx}", loc=(sx * 0.96, -0.65, 0.32), rot=(0, math.pi / 2, 0), scale=(0.32, 0.32, 0.16), mat=m_tire, vertices=18))
        body.append(add_mesh(bpy.ops.mesh.primitive_cylinder_add, f"Hub_{sx}", loc=(sx * 0.96, -0.65, 0.32), rot=(0, math.pi / 2, 0), scale=(0.15, 0.15, 0.18), mat=m_gold, vertices=14))
    # Tail wheel
    body.append(add_mesh(bpy.ops.mesh.primitive_cylinder_add, "TailWheel", loc=(0, 1.95, 0.45), rot=(0, math.pi / 2, 0), scale=(0.16, 0.16, 0.10), mat=m_tire, vertices=14))
    # Tail vertical fin + horizontal stabilizers
    body.append(add_mesh(bpy.ops.mesh.primitive_cube_add, "TailFin", loc=(0, 1.92, 1.92), rot=(-0.22, 0, 0), scale=(0.10, 0.56, 0.68), mat=m_coral))
    body.append(add_mesh(bpy.ops.mesh.primitive_cube_add, "TailWing", loc=(0, 1.95, 1.38), scale=(1.28, 0.38, 0.08), mat=m_white))
    # Side cabin windows
    for sx in (-1.0, 1.0):
        for wy in (0.35, 0.92):
            body.append(add_mesh(bpy.ops.mesh.primitive_uv_sphere_add, f"Win_{sx}_{wy}", loc=(sx * 0.68, wy, 1.30), scale=(0.14, 0.22, 0.18), mat=m_glass, segments=12, ring_count=8))

    join_objs(body, "AirplaneBody")

    # Separate Propeller pivot right in front of the coral nose cowling (-2.28 on Y -> +2.28 on Z in Godot!)
    prop_pivot = bpy.data.objects.new("Propeller", None)
    bpy.context.collection.objects.link(prop_pivot)
    prop_pivot.location = (0.0, -2.28, 1.15)

    p_parts = []
    p_parts.append(add_mesh(bpy.ops.mesh.primitive_uv_sphere_add, "Spinner", loc=(0, -2.36, 1.15), scale=(0.24, 0.34, 0.24), mat=m_gold, segments=16, ring_count=10))
    for k in range(3):
        ang = k * (2.0 * math.pi / 3.0)
        bx = math.cos(ang) * 0.56
        bz = math.sin(ang) * 0.56
        p_parts.append(add_mesh(bpy.ops.mesh.primitive_cube_add, f"Blade_{k}", loc=(bx, -2.32, 1.15 + bz), rot=(0, -ang + math.pi / 2, 0), scale=(0.12, 0.035, 0.52), mat=m_prop))
        tx = math.cos(ang) * 1.00
        tz = math.sin(ang) * 1.00
        p_parts.append(add_mesh(bpy.ops.mesh.primitive_cube_add, f"BladeTip_{k}", loc=(tx, -2.32, 1.15 + tz), rot=(0, -ang + math.pi / 2, 0), scale=(0.12, 0.04, 0.14), mat=m_gold))

    prop_mesh = join_objs(p_parts, "PropellerMesh")
    bpy.context.scene.cursor.location = (0.0, -2.28, 1.15)
    bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
    prop_mesh.parent = prop_pivot
    prop_mesh.matrix_parent_inverse = prop_pivot.matrix_world.inverted()

    if export_glb:
        bpy.ops.export_scene.gltf(
            filepath=os.path.join(OUT_MODELS, "airplane.glb"),
            export_format='GLB',
            export_materials='EXPORT',
            export_normals=True,
            export_texcoords=True,
            export_apply=True,
        )
        print("Exported airplane.glb")


def build_cabin(export_glb=True):
    clear_scene()
    m_log = make_mat("CabinLog", (0.56, 0.32, 0.15), roughness=0.72)
    m_log_dk = make_mat("CabinLogDark", (0.38, 0.20, 0.09), roughness=0.78)
    m_roof = make_mat("CabinRoof", (0.24, 0.44, 0.28), roughness=0.65)
    m_snow = make_mat("CabinSnow", (0.95, 0.97, 1.0), roughness=0.55)
    m_stone = make_mat("CabinStone", (0.52, 0.54, 0.58), roughness=0.88)
    m_win = make_mat("CabinGlow", (1.0, 0.86, 0.42), roughness=0.2, emit=(1.0, 0.78, 0.30), emit_strength=1.4)
    m_door = make_mat("CabinDoor", (0.76, 0.22, 0.22), roughness=0.45)

    parts = []
    # Main cozy log walls
    parts.append(add_mesh(bpy.ops.mesh.primitive_cube_add, "Walls", loc=(0, 0, 1.5), scale=(2.8, 2.2, 1.5), mat=m_log, smooth=False))
    # Decorative horizontal log ribs on front/back
    for lz in (0.4, 1.0, 1.6, 2.2, 2.75):
        parts.append(add_mesh(bpy.ops.mesh.primitive_cylinder_add, f"LogF_{lz}", loc=(0, -2.22, lz), rot=(0, math.pi / 2, 0), scale=(0.24, 0.24, 3.05), mat=m_log_dk, vertices=10))
        parts.append(add_mesh(bpy.ops.mesh.primitive_cylinder_add, f"LogB_{lz}", loc=(0, 2.22, lz), rot=(0, math.pi / 2, 0), scale=(0.24, 0.24, 3.05), mat=m_log_dk, vertices=10))
    # Crisp pitched chalet A-frame roof (2 sloped timber slabs + thick snow blanket!)
    for side in (-1.0, 1.0):
        parts.append(add_mesh(bpy.ops.mesh.primitive_cube_add, f"RoofSlab_{side}", loc=(side * 1.55, 0, 3.85), rot=(0, side * 0.62, 0), scale=(2.35, 2.85, 0.16), mat=m_roof, smooth=False))
        parts.append(add_mesh(bpy.ops.mesh.primitive_cube_add, f"SnowSlab_{side}", loc=(side * 1.55, 0, 4.02), rot=(0, side * 0.62, 0), scale=(2.32, 2.82, 0.11), mat=m_snow, smooth=False))
    # Ridge beam along roof peak
    parts.append(add_mesh(bpy.ops.mesh.primitive_cylinder_add, "Ridge", loc=(0, 0, 5.15), rot=(math.pi / 2, 0, 0), scale=(0.24, 0.24, 2.95), mat=m_snow, vertices=10))
    # Front/back triangular gable wall fill
    parts.append(add_mesh(bpy.ops.mesh.primitive_cube_add, "GableFill", loc=(0, 0, 3.55), rot=(0, math.pi / 4, 0), scale=(1.92, 2.15, 1.92), mat=m_log, smooth=False))
    # Front wooden porch + columns
    parts.append(add_mesh(bpy.ops.mesh.primitive_cube_add, "Porch", loc=(0, -2.95, 0.2), scale=(2.9, 0.85, 0.2), mat=m_log_dk, smooth=False))
    for px in (-2.4, 2.4):
        parts.append(add_mesh(bpy.ops.mesh.primitive_cylinder_add, f"Post_{px}", loc=(px, -3.55, 1.55), scale=(0.14, 0.14, 1.35), mat=m_log_dk, vertices=10))
    # Cheerful red welcome door & warm glowing windows
    parts.append(add_mesh(bpy.ops.mesh.primitive_cube_add, "Door", loc=(0, -2.30, 1.15), scale=(0.62, 0.10, 1.02), mat=m_door, smooth=False))
    for wx in (-1.55, 1.55):
        parts.append(add_mesh(bpy.ops.mesh.primitive_cube_add, f"WinF_{wx}", loc=(wx, -2.30, 1.75), scale=(0.55, 0.10, 0.55), mat=m_win, smooth=False))
    parts.append(add_mesh(bpy.ops.mesh.primitive_cube_add, "WinLoft", loc=(0, -2.28, 3.65), scale=(0.65, 0.12, 0.50), mat=m_win, smooth=False))
    # Stone chimney
    parts.append(add_mesh(bpy.ops.mesh.primitive_cube_add, "Chimney", loc=(1.85, 0.9, 4.4), scale=(0.55, 0.55, 1.8), mat=m_stone, smooth=False))
    parts.append(add_mesh(bpy.ops.mesh.primitive_cube_add, "ChimSnow", loc=(1.85, 0.9, 6.22), scale=(0.62, 0.62, 0.12), mat=m_snow, smooth=False))

    join_objs(parts, "cabin")
    if export_glb:
        bpy.ops.export_scene.gltf(
            filepath=os.path.join(OUT_MODELS, "cabin.glb"),
            export_format='GLB',
            export_materials='EXPORT',
            export_normals=True,
            export_texcoords=True,
            export_apply=True,
        )
        print("Exported cabin.glb")


def render_colorado_card():
    """Renders a sunny Pixar-style Colorado Rocky Mountains + Airplane + Cabin world card!"""
    clear_scene()
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = 16
    scene.cycles.use_denoising = False
    scene.render.resolution_x = 800
    scene.render.resolution_y = 450
    scene.render.image_settings.file_format = 'JPEG'
    scene.render.image_settings.quality = 92
    scene.view_settings.view_transform = 'AgX' if 'AgX' in [i.identifier for i in scene.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Filmic'

    # Bright alpine sky world
    world = bpy.data.worlds.new("AlpineSky")
    scene.world = world
    world.use_nodes = True
    nt = world.node_tree
    bg = nt.nodes.get("Background")
    bg.inputs["Color"].default_value = (0.20, 0.58, 0.96, 1.0)
    bg.inputs["Strength"].default_value = 1.15

    # Warm golden sunlight
    bpy.ops.object.light_add(type='SUN', location=(14, -18, 22))
    sun = bpy.context.active_object
    sun.data.energy = 4.2
    sun.data.color = (1.0, 0.92, 0.76)
    sun.rotation_euler = (0.85, 0.12, 0.60)

    # Lush green alpine meadow
    m_grass = make_mat("Meadow", (0.22, 0.62, 0.24), roughness=0.82)
    m_lake = make_mat("Lake", (0.08, 0.52, 0.84), roughness=0.06, metallic=0.1, coat=0.9)
    m_mtn = make_mat("MtnRock", (0.28, 0.36, 0.54), roughness=0.85)
    m_snow = make_mat("MtnSnow", (0.97, 0.98, 1.0), roughness=0.45)
    m_cloud = make_mat("Cloud", (0.98, 0.99, 1.0), roughness=0.9)

    add_mesh(bpy.ops.mesh.primitive_plane_add, "Ground", loc=(0, 14, 0), scale=(120, 120, 1), mat=m_grass)
    add_mesh(bpy.ops.mesh.primitive_cylinder_add, "Lake", loc=(7.5, 11, 0.05), scale=(7.5, 4.8, 0.05), mat=m_lake, vertices=32)

    # Towering snow-capped Rocky Mountain peaks!
    peaks = [
        (-22, 46, 15, 22), (-6, 52, 18, 29), (12, 49, 17, 25), (27, 44, 15, 20), (-34, 42, 13, 17)
    ]
    for idx, (px, py, rad, h) in enumerate(peaks):
        add_mesh(bpy.ops.mesh.primitive_cone_add, f"Peak_{idx}", loc=(px, py, h * 0.45), scale=(rad, rad, h), mat=m_mtn, vertices=7, smooth=False)
        add_mesh(bpy.ops.mesh.primitive_cone_add, f"Cap_{idx}", loc=(px, py, h * 0.77), scale=(rad * 0.44, rad * 0.44, h * 0.44), mat=m_snow, vertices=7, smooth=False)

    # Fluffy clouds
    for cx, cy, cz, sc in [(-14, 34, 16, 2.4), (9, 36, 18, 2.7), (22, 32, 14, 2.0)]:
        for ox, oz, r in [(-1.0, 0, 0.8), (0, 0.4, 1.05), (1.0, 0.05, 0.82)]:
            add_mesh(bpy.ops.mesh.primitive_uv_sphere_add, "CloudPuff", loc=(cx + ox * sc, cy, cz + oz * sc), scale=(r * sc, r * sc * 0.6, r * sc * 0.65), mat=m_cloud, segments=12, ring_count=8)

    # Import Cabin on the left-center alpine meadow!
    bpy.ops.import_scene.gltf(filepath=os.path.join(OUT_MODELS, "cabin.glb"))
    for o in bpy.context.selected_objects:
        if o.parent is None:
            o.location = (-4.8, 6.5, 0.0)
            o.rotation_euler = (0, 0, -0.32)
            o.scale = (1.15, 1.15, 1.15)

    # Pine trees & golden aspens framing the valley
    for tx, ty, sc in [(-13.0, 10, 1.5), (-11.0, 4.5, 1.2), (1.5, 15.5, 1.5), (12.0, 14.5, 1.4), (-2.0, 18.0, 1.6), (14.5, 8.5, 1.3)]:
        bpy.ops.import_scene.gltf(filepath=os.path.join(OUT_MODELS, "tree_pine.glb"))
        for o in bpy.context.selected_objects:
            if o.parent is None:
                o.location = (tx, ty, 0.0)
                o.scale = (sc, sc, sc)

    for tx, ty, sc in [(-9.0, 15.5, 1.3), (5.5, 17.0, 1.4)]:
        bpy.ops.import_scene.gltf(filepath=os.path.join(OUT_MODELS, "tree_maple.glb"))
        for o in bpy.context.selected_objects:
            if o.parent is None:
                o.location = (tx, ty, 0.0)
                o.scale = (sc, sc, sc)

    # Cute waving family (Grandma, Grandpa & Cousins) beside the cabin porch!
    for bx, by, sc, rz in [(-4.8, 1.5, 0.24, 0.25), (-3.2, 1.3, 0.26, -0.15), (-1.9, 1.8, 0.18, -0.35)]:
        bpy.ops.import_scene.gltf(filepath=os.path.join(OUT_MODELS, "bunny.glb"))
        for o in bpy.context.selected_objects:
            if o.parent is None:
                o.location = (bx, by, 0.0)
                o.rotation_euler = (0, 0, rz)
                o.scale = (sc, sc, sc)

    # Soaring Airplane swooping dynamically in 3/4 view across the sunny sky!
    bpy.ops.import_scene.gltf(filepath=os.path.join(OUT_MODELS, "airplane.glb"))
    plane_roots = [o for o in bpy.context.selected_objects if o.parent is None]
    plane_parent = bpy.data.objects.new("PlaneWrap", None)
    bpy.context.collection.objects.link(plane_parent)
    for pr in plane_roots:
        pr.parent = plane_parent
    plane_parent.location = (3.6, 3.0, 6.2)
    plane_parent.rotation_euler = (0.14, -0.25, -0.72)
    plane_parent.scale = (1.45, 1.45, 1.45)

    # Wide scenic camera framing Rockies + Cabin + Family + Lake + Airplane!
    bpy.ops.object.camera_add(location=(0.0, -14.0, 5.5), rotation=(1.42, 0.0, 0.0))
    cam = bpy.context.active_object
    cam.data.lens = 28
    scene.camera = cam

    out_path = os.path.join(OUT_ART, "card_colorado.jpg")
    scene.render.filepath = out_path
    bpy.ops.render.render(write_still=True)
    import shutil
    shutil.copyfile(out_path, os.path.join(SHARED_IMG, "card_colorado.jpg"))
    print("Rendered card_colorado.jpg and copied to shared-assets/images/!")


if __name__ == "__main__":
    build_airplane(export_glb=True)
    build_cabin(export_glb=True)
    render_colorado_card()
