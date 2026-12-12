import bpy, os, glob

MODELS_DIR = os.path.abspath("bunny-buggy/assets/models")
KEEP_PIVOTS = {"WheelFL", "WheelFR", "WheelRL", "WheelRR"}

def join_list(objs, name):
    if not objs:
        return None
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1:
        bpy.ops.object.join()
    res = bpy.context.view_layer.objects.active
    res.name = name
    return res

for path in sorted(glob.glob(os.path.join(MODELS_DIR, "*.glb"))):
    fname = os.path.basename(path)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=path)

    if fname == "buggy.glb":
        # Preserve WheelFL/FR/RL/RR pivots; join each wheel's child meshes into 1 mesh, and join all body meshes into 1 mesh!
        wheel_children = {}
        body_meshes = []
        for obj in list(bpy.data.objects):
            if obj.type != 'MESH':
                continue
            p = obj.parent
            wname = None
            while p:
                if p.name in KEEP_PIVOTS:
                    wname = p.name
                    break
                p = p.parent
            if wname:
                wheel_children.setdefault(wname, []).append(obj)
            else:
                body_meshes.append(obj)
        join_list(body_meshes, "BuggyBody")
        for wname, wobjs in wheel_children.items():
            # Apply local transform relative to parent wheel empty before joining
            join_list(wobjs, wname + "_Mesh")
    else:
        meshes = [o for o in bpy.data.objects if o.type == 'MESH']
        # Unparent keeping world transform so single joined mesh preserves exact layout
        bpy.ops.object.select_all(action='DESELECT')
        for o in meshes:
            o.select_set(True)
        bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')
        join_list(meshes, os.path.splitext(fname)[0])
        for o in list(bpy.data.objects):
            if o.type != 'MESH':
                bpy.data.objects.remove(o, do_unlink=True)

    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format='GLB',
        export_materials='EXPORT',
        export_normals=True,
        export_texcoords=True,
        export_apply=True,
    )
    print(f"Optimized {fname}: meshes={len([o for o in bpy.data.objects if o.type=='MESH'])}")
