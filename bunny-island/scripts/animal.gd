class_name Animal
extends Node3D
## Island animals that potter about and react when the train toots:
## sheep and cows hop, chicks flap, sea turtles dive, crabs scuttle.

static var _meshes := {}

var kind := "sheep"
var home := Vector3.ZERO
var roam := 6.0
var target := Vector3.ZERO
var wait := 0.0
var speed := 1.2
var jump := 0.0
var t := 0.0
var mesh_node: MeshInstance3D

func _ready() -> void:
	mesh_node = MeshInstance3D.new()
	mesh_node.mesh = _mesh(kind)
	add_child(mesh_node)
	if kind != "seaturtle":
		var sz: float = {"cow": 2.6, "sheep": 1.8, "chick": 0.7, "crab": 1.1}.get(kind, 1.5)
		var sh := Kit.shadow(sz, sz)
		sh.position.y = 0.05
		add_child(sh)
	t = randf() * 10.0
	wait = randf_range(0.0, 3.0)
	target = global_position
	speed = {"sheep": 1.0, "cow": 0.8, "chick": 1.6, "seaturtle": 2.0, "crab": 1.4}.get(kind, 1.0)

static func _mesh(k: String) -> ArrayMesh:
	if _meshes.has(k):
		return _meshes[k]
	var m := MB.new()
	var dark := Color(0.2, 0.18, 0.2)
	match k:
		"sheep":
			for p in [Vector3(0, 0.9, 0), Vector3(0.35, 1.0, 0.3), Vector3(-0.35, 1.0, 0.3), Vector3(0.3, 1.0, -0.35), Vector3(-0.3, 1.0, -0.35), Vector3(0, 1.25, 0)]:
				m.ball(p, Vector3(0.9, 0.8, 0.9), Color(1, 1, 1), 8)
			m.ball(Vector3(0, 1.05, -0.85), Vector3(0.5, 0.6, 0.55), dark, 8)
			m.ball(Vector3(0, 1.4, -0.75), Vector3(0.45, 0.3, 0.4), Color(1, 1, 1), 6)
			for p in [Vector3(-0.3, 0.3, -0.35), Vector3(0.3, 0.3, -0.35), Vector3(-0.3, 0.3, 0.35), Vector3(0.3, 0.3, 0.35)]:
				m.cyl(p, 0.09, 0.6, dark, 5)
			m.ball(Vector3(-0.17, 1.12, -1.08), Vector3(0.1, 0.1, 0.05), Color(1, 1, 1), 5)
			m.ball(Vector3(0.17, 1.12, -1.08), Vector3(0.1, 0.1, 0.05), Color(1, 1, 1), 5)
		"cow":
			m.ball(Vector3(0, 1.2, 0), Vector3(1.3, 1.1, 2.0), Color(1, 1, 1), 10)
			m.ball(Vector3(0.45, 1.4, 0.3), Vector3(0.6, 0.5, 0.7), dark, 6)
			m.ball(Vector3(-0.5, 1.1, -0.4), Vector3(0.55, 0.5, 0.6), dark, 6)
			m.ball(Vector3(0, 1.5, -1.15), Vector3(0.8, 0.75, 0.8), Color(1, 1, 1), 10)
			m.ball(Vector3(0, 1.3, -1.5), Vector3(0.65, 0.45, 0.4), Color(1, 0.75, 0.75), 8)
			for sx in [-0.3, 0.3]:
				m.cone(Vector3(sx, 1.95, -1.1), 0.08, 0.3, Color(1, 0.95, 0.8), 5)
				m.ball(Vector3(sx * 1.6, 1.75, -1.0), Vector3(0.3, 0.15, 0.2), Color(1, 1, 1), 5)
				m.ball(Vector3(sx * 0.7, 1.6, -1.52), Vector3(0.1, 0.12, 0.05), dark, 5)
			for p in [Vector3(-0.4, 0.4, -0.6), Vector3(0.4, 0.4, -0.6), Vector3(-0.4, 0.4, 0.6), Vector3(0.4, 0.4, 0.6)]:
				m.cyl(p, 0.14, 0.8, Color(1, 1, 1), 6)
			m.ball(Vector3(0, 0.75, 0.2), Vector3(0.4, 0.3, 0.4), Color(1, 0.75, 0.8), 6)
		"chick":
			m.ball(Vector3(0, 0.3, 0), Vector3(0.45, 0.42, 0.5), Color(1, 0.9, 0.35), 8)
			m.ball(Vector3(0, 0.6, -0.12), Vector3(0.32, 0.32, 0.32), Color(1, 0.92, 0.4), 8)
			m.cone(Vector3(0, 0.58, -0.32), 0.07, 0.15, Color(1, 0.55, 0.15), 5, Vector3(-PI * 0.5, 0, 0))
			m.ball(Vector3(-0.08, 0.66, -0.26), Vector3(0.05, 0.06, 0.03), dark, 4)
			m.ball(Vector3(0.08, 0.66, -0.26), Vector3(0.05, 0.06, 0.03), dark, 4)
		"seaturtle":
			m.ball(Vector3(0, 0.2, 0), Vector3(1.6, 0.6, 2.0), Color(0.35, 0.6, 0.4), 10)
			m.ball(Vector3(0, 0.15, -1.15), Vector3(0.55, 0.45, 0.6), Color(0.6, 0.82, 0.55), 8)
			for p in [Vector3(-0.9, 0.05, -0.5), Vector3(0.9, 0.05, -0.5)]:
				m.ball(p, Vector3(1.0, 0.15, 0.45), Color(0.6, 0.82, 0.55), 6, Vector3(0, 0.5 * signf(p.x), 0))
		"crab":
			m.ball(Vector3(0, 0.25, 0), Vector3(0.8, 0.35, 0.6), Color(1, 0.35, 0.25), 8)
			for sx in [-0.5, 0.5]:
				m.ball(Vector3(sx, 0.35, -0.35), Vector3(0.25, 0.2, 0.3), Color(1, 0.4, 0.3), 6)
				m.cyl(Vector3(sx * 0.3, 0.5, -0.15), 0.03, 0.25, Color(1, 0.35, 0.25), 4)
				m.ball(Vector3(sx * 0.3, 0.65, -0.15), Vector3(0.1, 0.1, 0.1), Color(1, 1, 1), 5)
	_meshes[k] = m.mesh()
	return _meshes[k]

func react() -> void:
	jump = 1.0
	wait = 0.0
	var a := randf() * TAU
	target = home + Vector3(cos(a), 0, sin(a)) * roam
	target.y = home.y

func _process(dt: float) -> void:
	# far away nobody can see it, so it naps
	var cam := get_viewport().get_camera_3d()
	if cam:
		var near := cam.global_position.distance_squared_to(global_position) < 130.0 * 130.0
		visible = near
		if not near:
			return
	t += dt
	var p := global_position
	var to := target - p
	to.y = 0
	if to.length() > 0.3:
		var step := minf(to.length(), speed * (2.5 if jump > 0.0 else 1.0) * dt)
		p += to.normalized() * step
		rotation.y = lerp_angle(rotation.y, atan2(-to.x, -to.z), 1.0 - exp(-dt * 6.0))
		if kind != "seaturtle":
			p.y = Terrain.height(p.x, p.z) if kind != "crab" else maxf(Terrain.height(p.x, p.z), 0.3)
		mesh_node.position.y = absf(sin(t * 8.0)) * 0.08
	else:
		wait -= dt
		if wait <= 0.0:
			var a := randf() * TAU
			target = home + Vector3(cos(a), 0, sin(a)) * randf_range(0.3, 1.0) * roam
			wait = randf_range(2.0, 6.0)
	if kind == "seaturtle":
		p.y = -0.25 + sin(t * 0.8) * 0.15
	global_position = p
	if jump > 0.0:
		jump = maxf(0.0, jump - dt * 0.9)
		var hop := absf(sin(jump * PI * 3.0))
		mesh_node.position.y = hop * (1.2 if kind != "seaturtle" else 0.6)
		mesh_node.rotation.z = sin(t * 14.0) * 0.2 * jump
	else:
		mesh_node.rotation.z = 0.0
