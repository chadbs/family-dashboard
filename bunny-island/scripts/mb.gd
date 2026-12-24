class_name MB
extends RefCounted
## Mesh builder. Every model in the game is made of soft primitives
## (spheres, capsules, cylinders, boxes) painted with vertex colours and
## merged into one mesh, so a whole house or tree is ONE draw call that
## shares ONE material. That is what keeps the Shield at 60 fps.

static var _cache := {}
static var _mat: StandardMaterial3D
static var _mat_glow: StandardMaterial3D
static var _mat_glass: StandardMaterial3D

var V := PackedVector3Array()
var N := PackedVector3Array()
var C := PackedColorArray()
var I := PackedInt32Array()

static func material() -> StandardMaterial3D:
	if _mat == null:
		_mat = StandardMaterial3D.new()
		_mat.vertex_color_use_as_albedo = true
		_mat.vertex_color_is_srgb = true
		_mat.roughness = 0.8
		_mat.specular_mode = BaseMaterial3D.SPECULAR_SCHLICK_GGX
	return _mat

static var _mat_shiny: StandardMaterial3D
static func shiny_material() -> StandardMaterial3D:
	if _mat_shiny == null:
		_mat_shiny = material().duplicate()
		_mat_shiny.roughness = 0.12
	return _mat_shiny

static func glow_material() -> StandardMaterial3D:
	if _mat_glow == null:
		_mat_glow = StandardMaterial3D.new()
		_mat_glow.vertex_color_use_as_albedo = true
		_mat_glow.vertex_color_is_srgb = true
		_mat_glow.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
		_mat_glow.emission_enabled = true
		_mat_glow.emission = Color(1, 0.85, 0.5)
		_mat_glow.emission_energy_multiplier = 1.5
	return _mat_glow

static func glass_material() -> StandardMaterial3D:
	if _mat_glass == null:
		_mat_glass = StandardMaterial3D.new()
		_mat_glass.albedo_color = Color(0.7, 0.9, 1.0, 0.35)
		_mat_glass.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
		_mat_glass.roughness = 0.05
		_mat_glass.metallic_specular = 1.0
		_mat_glass.rim_enabled = true
		_mat_glass.rim = 0.8
	return _mat_glass

static func prim(kind: String, seg := 12) -> Array:
	var key := "%s%d" % [kind, seg]
	if _cache.has(key):
		return _cache[key]
	var m: PrimitiveMesh
	match kind:
		"box":
			m = BoxMesh.new()
		"sphere":
			var s := SphereMesh.new()
			s.radius = 0.5
			s.height = 1.0
			s.radial_segments = seg
			s.rings = maxi(seg / 2, 3)
			m = s
		"cyl":
			var c := CylinderMesh.new()
			c.top_radius = 0.5
			c.bottom_radius = 0.5
			c.height = 1.0
			c.radial_segments = seg
			c.rings = 1
			m = c
		"cone":
			var c2 := CylinderMesh.new()
			c2.top_radius = 0.0
			c2.bottom_radius = 0.5
			c2.height = 1.0
			c2.radial_segments = seg
			c2.rings = 1
			c2.cap_top = false
			m = c2
		"capsule":
			var k := CapsuleMesh.new()
			k.radius = 0.25
			k.height = 1.0
			k.radial_segments = seg
			k.rings = 3
			m = k
		"torus":
			var t := TorusMesh.new()
			t.inner_radius = 0.38
			t.outer_radius = 0.5
			t.rings = seg
			t.ring_segments = 6
			m = t
		"prism":
			m = PrismMesh.new()
		_:
			m = BoxMesh.new()
	var arr := m.get_mesh_arrays()
	_cache[key] = arr
	return arr

## Transform helper: position, scale, rotation (radians, YXZ euler).
static func T(pos: Vector3, scl := Vector3.ONE, rot := Vector3.ZERO) -> Transform3D:
	return Transform3D(Basis.from_euler(rot) * Basis.from_scale(scl), pos)

func add(kind: String, xf: Transform3D, col: Color, seg := 12) -> void:
	var arr := prim(kind, seg)
	var verts: PackedVector3Array = arr[Mesh.ARRAY_VERTEX]
	var norms: PackedVector3Array = arr[Mesh.ARRAY_NORMAL]
	var idx: PackedInt32Array = arr[Mesh.ARRAY_INDEX]
	var base := V.size()
	var nb := xf.basis.inverse().transposed()
	for i in verts.size():
		V.append(xf * verts[i])
		N.append((nb * norms[i]).normalized())
		C.append(col)
	for j in idx:
		I.append(base + j)

func box(pos: Vector3, size: Vector3, col: Color, rot := Vector3.ZERO) -> void:
	add("box", T(pos, size, rot), col)

func ball(pos: Vector3, size: Vector3, col: Color, seg := 12, rot := Vector3.ZERO) -> void:
	add("sphere", T(pos, size, rot), col, seg)

func cyl(pos: Vector3, radius: float, height: float, col: Color, seg := 12, rot := Vector3.ZERO) -> void:
	add("cyl", T(pos, Vector3(radius * 2.0, height, radius * 2.0), rot), col, seg)

func cone(pos: Vector3, radius: float, height: float, col: Color, seg := 12, rot := Vector3.ZERO) -> void:
	add("cone", T(pos, Vector3(radius * 2.0, height, radius * 2.0), rot), col, seg)

## A cylinder (or capsule) running from a to b.
func rod(a: Vector3, b: Vector3, radius: float, col: Color, seg := 8, kind := "cyl") -> void:
	var d := b - a
	var l := d.length()
	if l < 0.0001:
		return
	var y := d / l
	var x := y.cross(Vector3.FORWARD if absf(y.z) < 0.9 else Vector3.RIGHT).normalized()
	var z := x.cross(y).normalized()
	var bas := Basis(x, y, z) * Basis.from_scale(Vector3(radius * 2.0, l, radius * 2.0))
	if kind == "capsule":
		bas = Basis(x, y, z) * Basis.from_scale(Vector3(radius * 4.0, l + radius * 2.0, radius * 4.0))
	add(kind, Transform3D(bas, (a + b) * 0.5), col, seg)

## One triangle, facing along n (Godot draws clockwise faces as front).
func tri(a: Vector3, b: Vector3, c: Vector3, col: Color, n := Vector3.ZERO) -> void:
	var fn := (b - a).cross(c - a)
	if n == Vector3.ZERO:
		n = fn.normalized()
	var base := V.size()
	V.append(a); V.append(b); V.append(c)
	N.append(n); N.append(n); N.append(n)
	C.append(col); C.append(col); C.append(col)
	if fn.dot(n) >= 0.0:
		I.append(base); I.append(base + 2); I.append(base + 1)
	else:
		I.append(base); I.append(base + 1); I.append(base + 2)

func quad(a: Vector3, b: Vector3, c: Vector3, d: Vector3, col: Color, n := Vector3.ZERO) -> void:
	if n == Vector3.ZERO:
		n = (b - a).cross(c - a).normalized()
	tri(a, b, c, col, n)
	tri(a, c, d, col, n)

## Merge another builder in, moved by xf.
func merge(o: MB, xf := Transform3D.IDENTITY) -> void:
	var base := V.size()
	var nb := xf.basis.inverse().transposed()
	for i in o.V.size():
		V.append(xf * o.V[i])
		N.append((nb * o.N[i]).normalized())
		C.append(o.C[i])
	for j in o.I:
		I.append(base + j)

func is_empty() -> bool:
	return V.is_empty()

func mesh(mat: Material = null) -> ArrayMesh:
	var m := ArrayMesh.new()
	if V.is_empty():
		return m
	var arr := []
	arr.resize(Mesh.ARRAY_MAX)
	arr[Mesh.ARRAY_VERTEX] = V
	arr[Mesh.ARRAY_NORMAL] = N
	arr[Mesh.ARRAY_COLOR] = C
	arr[Mesh.ARRAY_INDEX] = I
	m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arr)
	m.surface_set_material(0, mat if mat else material())
	return m

func node(mat: Material = null, shadows := true) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	mi.mesh = mesh(mat)
	mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON if shadows else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	return mi

static func col(hex: String) -> Color:
	return Color(hex)
