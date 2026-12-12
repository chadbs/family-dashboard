class_name Kit
extends RefCounted
## Loads the art-pack models (Kenney, Quaternius, Gemini): whole scenes for
## one-off props, or a single merged mesh (all parts, materials kept) for
## MultiMesh forests and flower fields.

static var _scenes := {}
static var _merged := {}
static var _tex := {}

static func scene(path: String) -> PackedScene:
	if not _scenes.has(path):
		_scenes[path] = load(path)
	return _scenes[path]

## Instance a model under parent at pos, turned yaw, scaled s (uniform).
static func spawn(path: String, parent: Node, pos: Vector3, yaw := 0.0, s := 1.0, shadows := true) -> Node3D:
	var ps := scene(path)
	if ps == null:
		push_warning("missing model " + path)
		return Node3D.new()
	var n: Node3D = ps.instantiate()
	parent.add_child(n)
	n.global_transform = Transform3D(Basis(Vector3.UP, yaw).scaled(Vector3.ONE * s), pos)
	fix_materials(n)
	if not shadows:
		for mi in n.find_children("*", "GeometryInstance3D", true, false):
			mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	return n

static func texture(path: String) -> Texture2D:
	if not _tex.has(path):
		_tex[path] = load(path)
	return _tex[path]

## All meshes of a model merged into one ArrayMesh (one surface per source
## surface), with node transforms baked in. `retex` swaps albedo textures by
## the original texture's file name, e.g. {"MapleTree_Leaves": "res://..."}.
static func merged(path: String, retex := {}, cull_leaves := true) -> ArrayMesh:
	var key := path + str(retex)
	if _merged.has(key):
		return _merged[key]
	var root: Node3D = scene(path).instantiate()
	var out := ArrayMesh.new()
	var stack: Array = [[root, Transform3D.IDENTITY]]
	while not stack.is_empty():
		var item: Array = stack.pop_back()
		var n: Node = item[0]
		var xf: Transform3D = item[1]
		if n is Node3D and n != root:
			xf = xf * (n as Node3D).transform
		if n is MeshInstance3D and (n as MeshInstance3D).mesh:
			var mi := n as MeshInstance3D
			var mesh := mi.mesh
			var nb := xf.basis.inverse().transposed()
			for s in mesh.get_surface_count():
				var arr := mesh.surface_get_arrays(s)
				var v: PackedVector3Array = arr[Mesh.ARRAY_VERTEX]
				for i in v.size():
					v[i] = xf * v[i]
				arr[Mesh.ARRAY_VERTEX] = v
				if arr[Mesh.ARRAY_NORMAL] != null:
					var nm: PackedVector3Array = arr[Mesh.ARRAY_NORMAL]
					for i in nm.size():
						nm[i] = (nb * nm[i]).normalized()
					arr[Mesh.ARRAY_NORMAL] = nm
				if arr[Mesh.ARRAY_TANGENT] != null:
					var tg: PackedFloat32Array = arr[Mesh.ARRAY_TANGENT]
					for i in range(0, tg.size(), 4):
						var t3 := (xf.basis * Vector3(tg[i], tg[i + 1], tg[i + 2])).normalized()
						tg[i] = t3.x
						tg[i + 1] = t3.y
						tg[i + 2] = t3.z
					arr[Mesh.ARRAY_TANGENT] = tg
				# drop skinning data: we bake static poses only
				arr[Mesh.ARRAY_BONES] = null
				arr[Mesh.ARRAY_WEIGHTS] = null
				out.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arr)
				var mat: Material = mi.get_surface_override_material(s)
				if mat == null:
					mat = mesh.surface_get_material(s)
				if mat is BaseMaterial3D:
					mat = _tune(mat as BaseMaterial3D, retex, cull_leaves)
				out.surface_set_material(out.get_surface_count() - 1, mat)
		for c in n.get_children():
			stack.append([c, xf])
	root.free()
	_merged[key] = out
	return out

static var _tuned := {}
static func _tune(m: BaseMaterial3D, retex: Dictionary, cull_leaves: bool) -> BaseMaterial3D:
	var tk := str(m.get_instance_id()) + str(retex)
	if _tuned.has(tk):
		return _tuned[tk]
	var t := m.duplicate() as BaseMaterial3D
	var tex := t.albedo_texture
	if tex and tex.resource_path != "":
		var base := tex.resource_path.get_file().get_basename()
		if retex.has(base):
			t.albedo_texture = texture(retex[base])
	# leaves / grass cards: cut-out alpha, both sides, soft lighting
	if t.transparency != BaseMaterial3D.TRANSPARENCY_DISABLED or (tex and tex.resource_path.to_lower().contains("leave")) or (tex and tex.resource_path.to_lower().contains("grass")) or (tex and tex.resource_path.to_lower().contains("flower")):
		t.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR
		t.alpha_scissor_threshold = 0.45
		t.cull_mode = BaseMaterial3D.CULL_DISABLED if cull_leaves else t.cull_mode
		t.diffuse_mode = BaseMaterial3D.DIFFUSE_LAMBERT_WRAP
		t.roughness = 1.0
	t.specular_mode = BaseMaterial3D.SPECULAR_SCHLICK_GGX
	t.metallic = 0.0
	t.roughness = maxf(t.roughness, 0.7)
	_tuned[tk] = t
	return t

## Size of a model's bounds (for fitting it to a footprint).
static func bounds(path: String) -> AABB:
	var m := merged(path)
	return m.get_aabb()

static var _fixed := {}
## Art-pack materials come in a little metallic, which turns them grey-blue
## under our sky. Make every material in a model matte and fully coloured.
static func fix_materials(n: Node) -> void:
	for gi in n.find_children("*", "MeshInstance3D", true, false):
		var mi := gi as MeshInstance3D
		if mi.mesh == null:
			continue
		for s in mi.mesh.get_surface_count():
			var m := mi.get_active_material(s)
			if m is BaseMaterial3D and mi.get_surface_override_material(s) == null and mi.material_override == null:
				var id := m.get_instance_id()
				if not _fixed.has(id):
					var d := (m as BaseMaterial3D).duplicate() as BaseMaterial3D
					d.metallic = 0.0
					d.metallic_specular = 0.35
					d.roughness = maxf(d.roughness, 0.7)
					_fixed[id] = d
				mi.set_surface_override_material(s, _fixed[id])
