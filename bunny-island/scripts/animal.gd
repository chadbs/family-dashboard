class_name Animal
extends Node3D
## Island animals that potter about and react when the train toots:
## sheep and cows hop, chicks flap, sea turtles dive, crabs scuttle.

var kind := "sheep"
var home := Vector3.ZERO
var roam := 6.0
var target := Vector3.ZERO
var wait := 0.0
var speed := 1.2
var jump := 0.0
var t := 0.0
var mesh_node: Beast
var graze := 0.0
var blink := 2.0

func _ready() -> void:
	mesh_node = Beast.make(kind)
	mesh_node.scale = Vector3.ONE * float({"cow": 1.15, "sheep": 1.1, "chick": 1.2, "crab": 1.3, "seaturtle": 1.3}.get(kind, 1.0))
	add_child(mesh_node)
	if kind != "seaturtle":
		var sz: float = {"cow": 3.4, "sheep": 2.3, "chick": 0.9, "crab": 2.0}.get(kind, 1.5)
		var sh := Kit.shadow(sz, sz)
		sh.position.y = 0.05
		add_child(sh)
	t = randf() * 10.0
	wait = randf_range(0.0, 3.0)
	target = global_position
	speed = {"sheep": 1.0, "cow": 0.8, "chick": 1.6, "seaturtle": 2.0, "crab": 1.4}.get(kind, 1.0)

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
	var moving := 0.0
	var p := global_position
	var to := target - p
	to.y = 0
	if to.length() > 0.3:
		var step := minf(to.length(), speed * (2.5 if jump > 0.0 else 1.0) * dt)
		p += to.normalized() * step
		rotation.y = lerp_angle(rotation.y, atan2(-to.x, -to.z), 1.0 - exp(-dt * 6.0))
		if kind != "seaturtle":
			p.y = Terrain.height(p.x, p.z) if kind != "crab" else maxf(Terrain.height(p.x, p.z), 0.3)
		mesh_node.position.y = absf(sin(t * 8.0)) * 0.06
		moving = 1.0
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
	# grazing, looking about, flapping, paddling
	blink -= dt
	if blink < -0.12:
		blink = randf_range(2.0, 6.0)
	var down := 0.0
	if kind in ["sheep", "cow", "chick"] and moving == 0.0 and jump <= 0.0:
		down = (0.85 if kind != "chick" else 0.6 + sin(t * 9.0) * 0.4) * smoothstep(-0.1, 0.35, sin(t * 0.45 + home.x))
	graze = lerpf(graze, down, 1.0 - exp(-dt * 3.0))
	var swing := 0.0
	match kind:
		"seaturtle": swing = sin(t * 1.6) * 0.35
		"crab": swing = sin(t * 3.0) * 0.15
		"chick": swing = sin(t * 30.0) * 0.7 * jump
	mesh_node.pose(sin(t * 1.7) * 0.1, sin(t * 2.3) * 0.12, sin(t * 0.6 + home.z) * 0.06, 1.0 if blink < 0.0 else 0.0, 0.0, swing, -graze)
