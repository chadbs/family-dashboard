class_name Kit
extends RefCounted
## Loads the art-pack models (Kenney, Quaternius, Gemini): whole scenes for
## one-off props, or a single merged mesh (all parts, materials kept) for
## MultiMesh forests and flower fields.

static var _scenes := {}
static var _merged := {}
static var _tex := {}

static func baked_path(path: String) -> String:
	return "res://baked/kit_%s.scn" % path.get_file().get_basename()

static func scene(path: String) -> PackedScene:
	if not _scenes.has(path):
		var bp := baked_path(path)
		_scenes[path] = load(bp if not G.baking() and ResourceLoader.exists(bp) else path)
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
	var bp := "res://baked/m_" + key.md5_text() + ".res"
	if not G.baking() and ResourceLoader.exists(bp):
		_merged[key] = load(bp)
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
	out = _flatten(out)
	out = _with_lods(out)
	if G.baking():
		ResourceSaver.save(out, bp)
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
	natural(t)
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
					natural(d)
					d.metallic_specular = 0.35
					d.roughness = maxf(d.roughness, 0.7)
					_fixed[id] = d
				mi.set_surface_override_material(s, _fixed[id])

## Kenney's nature kit ships odd base colours (cyan leaves, peach dirt).
## Swap them for natural ones by material name.
const NATURE := {
	"leafsdark": Color(0.2, 0.42, 0.24), "leafsfall": Color(0.92, 0.56, 0.2), "leafs": Color(0.32, 0.58, 0.28),
	"woodbarkdark": Color(0.36, 0.25, 0.18), "woodbark": Color(0.48, 0.33, 0.22), "wood": Color(0.62, 0.45, 0.3),
	"dirt": Color(0.6, 0.6, 0.6), "grass": Color(0.42, 0.66, 0.3), "stone": Color(0.62, 0.62, 0.64),
	"stonedark": Color(0.45, 0.45, 0.48), "snow": Color(0.95, 0.96, 1.0), "sand": Color(0.95, 0.86, 0.62),
}

static func natural(m: BaseMaterial3D) -> void:
	var nm := m.resource_name.to_lower()
	if NATURE.has(nm):
		m.albedo_color = NATURE[nm]

## Surfaces with plain colours (no texture) are baked into vertex colours and
## merged into ONE surface with the shared material: a 24-part palm tree
## becomes one draw call. Textured surfaces are kept as they are.
static func _flatten(src: ArrayMesh) -> ArrayMesh:
	var plain := MB.new()
	var out := ArrayMesh.new()
	var kept := 0
	for s in src.get_surface_count():
		var mat := src.surface_get_material(s)
		var arr := src.surface_get_arrays(s)
		var textured := mat is BaseMaterial3D and (mat as BaseMaterial3D).albedo_texture != null
		if textured or not (mat is BaseMaterial3D):
			out.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arr)
			out.surface_set_material(kept, mat)
			kept += 1
			continue
		var col: Color = (mat as BaseMaterial3D).albedo_color
		var v: PackedVector3Array = arr[Mesh.ARRAY_VERTEX]
		var n = arr[Mesh.ARRAY_NORMAL]
		var idx = arr[Mesh.ARRAY_INDEX]
		var base := plain.V.size()
		for i in v.size():
			plain.V.append(v[i])
			plain.N.append(n[i] if n != null else Vector3.UP)
			plain.C.append(col)
		if idx != null:
			for j in idx:
				plain.I.append(base + j)
		else:
			for j in v.size():
				plain.I.append(base + j)
	if not plain.is_empty():
		var pm := plain.mesh(_plain_material())
		out.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, pm.surface_get_arrays(0))
		out.surface_set_material(kept, _plain_material())
	return out

static func _plain_material() -> Material:
	return Look.plain()

## Simpler versions for the distance, picked automatically by Godot.
static func _with_lods(src: ArrayMesh) -> ArrayMesh:
	var tris := 0
	for s in src.get_surface_count():
		var idx = src.surface_get_arrays(s)[Mesh.ARRAY_INDEX]
		if idx != null:
			tris += idx.size() / 3
	if tris < 600:
		return src
	var im := ImporterMesh.new()
	for s in src.get_surface_count():
		im.add_surface(Mesh.PRIMITIVE_TRIANGLES, src.surface_get_arrays(s), [], {}, src.surface_get_material(s))
	im.generate_lods(25.0, 60.0, [])
	var m := im.get_mesh()
	return m if m else src

## Merge the plain mesh children of `pivot` (except names in `keep`) into one
## vertex-coloured mesh, so an animated character is a few draw calls, not 20+.
static func bake_children(pivot: Node3D, keep: Array) -> void:
	var mb := MB.new()
	var gone: Array = []
	for c in pivot.get_children():
		if not (c is MeshInstance3D):
			continue
		var mi := c as MeshInstance3D
		var skip := false
		for k in keep:
			if String(mi.name).begins_with(k):
				skip = true
		if skip or mi.mesh == null:
			continue
		var xf := mi.transform
		var nb := xf.basis.inverse().transposed()
		for s in mi.mesh.get_surface_count():
			var m := mi.get_active_material(s)
			if m is BaseMaterial3D and (m as BaseMaterial3D).albedo_texture != null:
				skip = true
		if skip:
			continue
		for s in mi.mesh.get_surface_count():
			var m := mi.get_active_material(s)
			var col := (m as BaseMaterial3D).albedo_color if m is BaseMaterial3D else Color(1, 1, 1)
			var arr := mi.mesh.surface_get_arrays(s)
			var v: PackedVector3Array = arr[Mesh.ARRAY_VERTEX]
			var n = arr[Mesh.ARRAY_NORMAL]
			var idx = arr[Mesh.ARRAY_INDEX]
			var base := mb.V.size()
			for i in v.size():
				mb.V.append(xf * v[i])
				mb.N.append((nb * (n[i] if n != null else Vector3.UP)).normalized())
				mb.C.append(col)
			if idx != null:
				for j in idx:
					mb.I.append(base + j)
			else:
				for j in v.size():
					mb.I.append(base + j)
		gone.append(mi)
	if mb.is_empty():
		return
	var out := MeshInstance3D.new()
	out.mesh = mb.mesh(_plain_material())
	out.name = "Baked"
	pivot.add_child(out)
	for g in gone:
		g.queue_free()

# ------------------------------------------------------------------ soft shadows

static var _blob_mat: Material
static var _slab_mat: Material

static func _shadow_mat(round: bool) -> Material:
	var im := Image.create(64, 64, true, Image.FORMAT_RGBA8)
	for y in 64:
		for x in 64:
			var p := Vector2(x - 31.5, y - 31.5) / 32.0
			var a := smoothstep(1.0, 0.15, p.length()) if round else smoothstep(0.98, 0.62, absf(p.x)) * smoothstep(0.98, 0.80, absf(p.y))
			im.set_pixel(x, y, Color(0.0, 0.02, 0.05, a * (0.55 if round else 0.62)))
	im.generate_mipmaps()
	return Look.fx({"tex": ImageTexture.create_from_image(im)})

## A soft shadow lying on the ground: a round blob, or a slab for train cars.
## Far cheaper than live shadows, and it never flickers.
static func shadow(w: float, l: float, round := true) -> MeshInstance3D:
	if _blob_mat == null:
		_blob_mat = _shadow_mat(true)
		_slab_mat = _shadow_mat(false)
	var q := PlaneMesh.new()
	q.size = Vector2(w, l)
	var mi := MeshInstance3D.new()
	mi.mesh = q
	mi.material_override = _blob_mat if round else _slab_mat
	mi.name = "Shade"
	return mi

## (Baking.) A model turned into the shared material's format: one mesh, plus
## one for each road wheel, so it draws in a handful of calls.
static func simplify(path: String) -> Node3D:
	var src: Node3D = load(path).instantiate()
	var root := Node3D.new()
	var parts := {}       # node -> Strip arrays
	for mi in src.find_children("*", "MeshInstance3D", true, false):
		var home: Node = src
		var q: Node = mi
		while q != src:
			if q.name in ["WheelFL", "WheelFR", "WheelRL", "WheelRR"]:
				home = q
			q = q.get_parent()
		if not parts.has(home):
			parts[home] = Tracks.Strip.new()
		var st: Tracks.Strip = parts[home]
		var xf := Transform3D.IDENTITY
		q = mi
		while q != home:
			xf = (q as Node3D).transform * xf
			q = q.get_parent()
		var nb := xf.basis.inverse().transposed()
		for s in mi.mesh.get_surface_count():
			var m := mi.get_active_material(s) as BaseMaterial3D
			var wild := NATURE.has(m.resource_name.to_lower())
			natural(m)
			var col := m.albedo_color
			col.a = 1.0
			var glows := m.emission_enabled
			var uv2 := Vector2(10.0 if glows else 0.0, 0.85 if wild else clampf(m.roughness, 0.08, 1.0) + (2.0 if m.metallic > 0.5 else 0.0))
			var arr: Array = mi.mesh.surface_get_arrays(s)
			var v: PackedVector3Array = arr[Mesh.ARRAY_VERTEX]
			var n: PackedVector3Array = arr[Mesh.ARRAY_NORMAL]
			var base := st.v.size()
			for i in v.size():
				st.v.append(xf * v[i])
				st.n.append((nb * n[i]).normalized())
				st.c.append(col)
				st.u.append(Vector2.ZERO)
				st.u2.append(uv2)
			for j in arr[Mesh.ARRAY_INDEX]:
				st.i.append(base + j)
	for home in parts:
		var mi: MeshInstance3D = parts[home].node("Body" if home == src else String(home.name))
		mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		var xf := Transform3D.IDENTITY
		var q: Node = home
		while q != src:
			xf = (q as Node3D).transform * xf
			q = q.get_parent()
		mi.transform = xf
		root.add_child(mi)
	src.free()
	return root
