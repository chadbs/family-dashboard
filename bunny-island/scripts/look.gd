class_name Look
extends RefCounted
## The shared materials. Everything goes through two shaders (prop and fx)
## besides the ground, plants, animals, sea and sky, because every different
## shader is a pause the first time the game runs on the TV. So: no
## StandardMaterial3D and no Sprite3D anywhere in the game.

static var _kept := {}

## Light, smoke, shadows: {tex, tint, face, near_fade}
static func fx(p := {}) -> ShaderMaterial:
	var key := "fx" + str(p)
	if not _kept.has(key):
		var m := ShaderMaterial.new()
		m.shader = load("res://scripts/fx.gdshader")
		for k in p:
			m.set_shader_parameter(k, p[k])
		_kept[key] = m
	return _kept[key]

## Simple painted shapes: vertex colours, one roughness.
static func plain(p := {}) -> ShaderMaterial:
	var key := "plain" + str(p)
	if not _kept.has(key):
		var m := ShaderMaterial.new()
		m.shader = load("res://scripts/prop.gdshader")
		m.set_shader_parameter("tex", load("res://textures/real/surfaces.png"))
		m.set_shader_parameter("plain", 1.0)
		for k in p:
			m.set_shader_parameter(k, p[k])
		_kept[key] = m
	return _kept[key]

## A picture floating in the world that always faces you.
static func picture(t: Texture2D, size: float) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	var q := QuadMesh.new()
	q.size = Vector2(size, size)
	mi.mesh = q
	mi.name = "Picture"
	mi.material_override = fx({"tex": t, "face": 1.0})
	mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	return mi

## A model's mesh, saved without its own materials by the baker.
static func mesh(nm: String) -> Mesh:
	var p := "res://baked/mesh_%s.res" % nm
	if not G.baking() and ResourceLoader.exists(p):
		return load(p)
	var n: Node3D = load("res://models/real/%s.glb" % nm).instantiate()
	var m: Mesh = n.find_children("*", "MeshInstance3D", true, false)[0].mesh
	n.free()
	return m
