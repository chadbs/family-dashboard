class_name Critter
extends Node3D
## Bunnies, turtles and giraffes, built from soft shapes, with little
## procedural animations: breathing, blinking, ear wiggles, hops with squash
## and stretch, waving and cheering.

signal arrived

const FUR := {
	"white": Color(0.98, 0.96, 0.93), "cream": Color(0.96, 0.87, 0.72), "brown": Color(0.72, 0.5, 0.34),
	"grey": Color(0.74, 0.75, 0.8), "pink": Color(1.0, 0.8, 0.86), "choc": Color(0.5, 0.32, 0.22),
}
const ACCENTS := [Color(1.0, 0.35, 0.45), Color(0.3, 0.6, 1.0), Color(1.0, 0.8, 0.2), Color(0.5, 0.85, 0.4), Color(0.75, 0.5, 1.0), Color(1.0, 0.55, 0.2)]

static var _mesh_cache := {}

var species := "bunny"
var size := 1.0
var body: Node3D
var head: Node3D
var ears: Array[Node3D] = []
var eyes: Array[Node3D] = []
var state := "idle"
var t := 0.0
var phase := 0.0
var blink_t := 2.0
var hop_from := Vector3.ZERO
var hop_to := Vector3.ZERO
var hop_dur := 0.5
var hop_h := 0.8
var hop_p := 0.0
var hop_queue: Array = []
var cheer_t := 0.0
var wave_t := 0.0
var face_yaw := 0.0
var sitting := false

static func make(sp: String, sz: float, fur_name: String, accent: Color, seed_i: int) -> Critter:
	var c := Critter.new()
	c.species = sp
	c.size = sz
	c.phase = float(seed_i) * 1.7
	c._build(fur_name, accent)
	return c

func _mesh(key: String, builder: Callable) -> ArrayMesh:
	if not _mesh_cache.has(key):
		var m := MB.new()
		builder.call(m)
		_mesh_cache[key] = m.mesh()
	return _mesh_cache[key]

func _part(parent: Node3D, key: String, builder: Callable, pos := Vector3.ZERO) -> Node3D:
	var mi := MeshInstance3D.new()
	mi.mesh = _mesh(key, builder)
	mi.position = pos
	parent.add_child(mi)
	return mi

func _build(fur_name: String, accent: Color) -> void:
	body = Node3D.new()
	add_child(body)
	scale = Vector3.ONE * size
	var black := Color(0.12, 0.1, 0.12)
	match species:
		"bunny":
			var fur: Color = FUR.get(fur_name, FUR.white)
			var belly := fur.lerp(Color(1, 1, 1), 0.6)
			var k := "bunny_" + fur_name
			_part(body, k + "_b", func(m: MB):
				m.ball(Vector3(0, 0.5, 0), Vector3(0.82, 0.9, 0.78), fur, 12)
				m.ball(Vector3(0, 0.45, -0.22), Vector3(0.55, 0.62, 0.4), belly, 10)
				m.ball(Vector3(0, 0.38, 0.38), Vector3(0.3, 0.3, 0.3), Color(1, 1, 1), 8)        # tail puff
				for sx in [-0.22, 0.22]:
					m.ball(Vector3(sx, 0.08, -0.12), Vector3(0.26, 0.16, 0.42), fur, 8)           # feet
					m.ball(Vector3(sx * 1.3, 0.55, -0.26), Vector3(0.16, 0.3, 0.16), fur, 7)      # arms
			)
			# little scarf in the family colour
			_part(body, "scarf_%s" % accent.to_html(), func(m: MB):
				m.add("torus", MB.T(Vector3(0, 0.9, 0), Vector3(0.62, 0.5, 0.62)), accent, 12)
				m.ball(Vector3(0.12, 0.82, -0.28), Vector3(0.14, 0.28, 0.08), accent, 6)
			)
			head = Node3D.new()
			head.position = Vector3(0, 1.18, 0)
			body.add_child(head)
			_part(head, k + "_h", func(m: MB):
				m.ball(Vector3(0, 0, 0), Vector3(0.72, 0.64, 0.66), fur, 12)
				m.ball(Vector3(-0.17, -0.1, -0.26), Vector3(0.22, 0.18, 0.18), belly, 8)
				m.ball(Vector3(0.17, -0.1, -0.26), Vector3(0.22, 0.18, 0.18), belly, 8)
				m.ball(Vector3(0, -0.02, -0.33), Vector3(0.1, 0.07, 0.07), Color(1.0, 0.5, 0.62), 6)   # nose
				m.ball(Vector3(-0.24, -0.08, -0.24), Vector3(0.1, 0.06, 0.04), Color(1.0, 0.6, 0.7), 6)  # cheeks
				m.ball(Vector3(0.24, -0.08, -0.24), Vector3(0.1, 0.06, 0.04), Color(1.0, 0.6, 0.7), 6)
			)
			for sx in [-1.0, 1.0]:
				var ear := Node3D.new()
				ear.position = Vector3(sx * 0.15, 0.25, 0.02)
				ear.rotation.z = -sx * 0.15
				head.add_child(ear)
				_part(ear, k + "_ear", func(m: MB):
					m.ball(Vector3(0, 0.33, 0), Vector3(0.18, 0.7, 0.12), fur, 8)
					m.ball(Vector3(0, 0.33, -0.04), Vector3(0.1, 0.55, 0.06), Color(1.0, 0.72, 0.8), 7)
				)
				ears.append(ear)
			_eyes(Vector3(0.13, 0.05, -0.29), 0.11)
		"turtle":
			var shell := Color(0.32, 0.66, 0.36)
			var skin := Color(0.62, 0.86, 0.5)
			_part(body, "turtle_b_%s" % accent.to_html(), func(m: MB):
				m.ball(Vector3(0, 0.55, 0.05), Vector3(1.2, 0.8, 1.35), shell, 12)
				m.add("torus", MB.T(Vector3(0, 0.36, 0.05), Vector3(1.22, 0.7, 1.38)), Color(0.95, 0.85, 0.45), 14)
				for i in 6:
					var a := TAU * i / 6.0
					m.ball(Vector3(cos(a) * 0.3, 0.84, 0.05 + sin(a) * 0.36), Vector3(0.3, 0.12, 0.3), shell.darkened(0.25), 6)
				m.ball(Vector3(0, 0.92, 0.05), Vector3(0.32, 0.12, 0.32), accent, 6)
				for p in [Vector3(-0.42, 0.18, -0.38), Vector3(0.42, 0.18, -0.38), Vector3(-0.42, 0.18, 0.45), Vector3(0.42, 0.18, 0.45)]:
					m.ball(p, Vector3(0.28, 0.34, 0.3), skin, 8)
				m.ball(Vector3(0, 0.3, 0.72), Vector3(0.14, 0.12, 0.25), skin, 6)
			)
			head = Node3D.new()
			head.position = Vector3(0, 0.62, -0.72)
			body.add_child(head)
			_part(head, "turtle_h", func(m: MB):
				m.ball(Vector3(0, 0.0, 0.12), Vector3(0.36, 0.36, 0.5), skin, 8)
				m.ball(Vector3(0, 0.12, -0.12), Vector3(0.58, 0.54, 0.56), skin, 12)
				m.ball(Vector3(0, -0.02, -0.38), Vector3(0.22, 0.06, 0.06), Color(0.3, 0.45, 0.25), 6)
				m.ball(Vector3(-0.2, 0.0, -0.34), Vector3(0.1, 0.06, 0.04), Color(1.0, 0.6, 0.6), 6)
				m.ball(Vector3(0.2, 0.0, -0.34), Vector3(0.1, 0.06, 0.04), Color(1.0, 0.6, 0.6), 6)
			)
			_eyes(Vector3(0.13, 0.2, -0.36), 0.1)
		"giraffe":
			var coat := Color(1.0, 0.82, 0.4)
			var spot := Color(0.78, 0.5, 0.26)
			_part(body, "giraffe_b", func(m: MB):
				m.ball(Vector3(0, 1.0, 0.1), Vector3(0.8, 0.7, 1.15), coat, 12)
				for p in [Vector3(-0.25, 0.4, -0.28), Vector3(0.25, 0.4, -0.28), Vector3(-0.25, 0.4, 0.45), Vector3(0.25, 0.4, 0.45)]:
					m.rod(p + Vector3(0, 0.4, 0), p - Vector3(0, 0.4, 0), 0.09, coat, 7)
					m.ball(p - Vector3(0, 0.42, 0), Vector3(0.18, 0.12, 0.2), Color(0.45, 0.3, 0.2), 6)
				m.rod(Vector3(0, 1.15, -0.3), Vector3(0, 2.0, -0.55), 0.14, coat, 8)
				for p in [Vector3(0.3, 1.15, 0.0), Vector3(-0.3, 1.05, 0.3), Vector3(0.2, 1.3, 0.35), Vector3(-0.32, 1.2, -0.2), Vector3(0.12, 1.55, -0.42), Vector3(-0.1, 1.8, -0.5)]:
					m.ball(p, Vector3(0.2, 0.18, 0.2), spot, 6)
				m.rod(Vector3(0, 1.1, 0.62), Vector3(0, 0.75, 0.75), 0.04, coat, 4)
			)
			head = Node3D.new()
			head.position = Vector3(0, 2.15, -0.62)
			body.add_child(head)
			_part(head, "giraffe_h", func(m: MB):
				m.ball(Vector3(0, 0, 0), Vector3(0.42, 0.4, 0.52), coat, 10)
				m.ball(Vector3(0, -0.06, -0.24), Vector3(0.32, 0.26, 0.3), Color(1.0, 0.9, 0.62), 8)
				for sx in [-0.1, 0.1]:
					m.rod(Vector3(sx, 0.15, 0.05), Vector3(sx, 0.38, 0.08), 0.035, spot, 5)
					m.ball(Vector3(sx, 0.4, 0.08), Vector3(0.09, 0.09, 0.09), spot, 6)
					m.ball(Vector3(sx * 2.4, 0.12, 0.08), Vector3(0.2, 0.08, 0.1), coat, 6)
			)
			_eyes(Vector3(0.13, 0.06, -0.18), 0.08)
	# accent: a bow for bigger ones, nothing for babies
	face_yaw = 0.0

func _eyes(p: Vector3, r: float) -> void:
	var eye_builder := func(m: MB):
		m.ball(Vector3.ZERO, Vector3(r, r * 1.2, r * 0.7), Color(0.1, 0.08, 0.12), 8)
		m.ball(Vector3(r * 0.25, r * 0.3, -r * 0.3), Vector3(r * 0.4, r * 0.4, r * 0.2), Color(1, 1, 1), 5)
	for sx: float in [-1.0, 1.0]:
		var e := _part(head, "eye%.2f" % r, eye_builder, Vector3(p.x * sx, p.y, p.z))
		eyes.append(e)

# ------------------------------------------------------------------ actions

## Hop (in world space) along a list of points, then emit `arrived`.
func hop_path(points: Array, dur := 0.42, height := 0.7) -> void:
	hop_queue = points.duplicate()
	hop_dur = dur
	hop_h = height
	_next_hop()

func _next_hop() -> void:
	if hop_queue.is_empty():
		state = "idle"
		arrived.emit()
		return
	hop_from = global_position
	hop_to = hop_queue.pop_front()
	hop_p = 0.0
	state = "hop"
	var d := hop_to - hop_from
	if Vector2(d.x, d.z).length() > 0.05:
		face_yaw = atan2(-d.x, -d.z)

func cheer(secs := 2.0) -> void:
	cheer_t = secs
	if state != "hop":
		state = "cheer"

func wave(secs := 1.5) -> void:
	wave_t = secs

func face(target: Vector3) -> void:
	var d := target - global_position
	face_yaw = atan2(-d.x, -d.z)

func _process(dt: float) -> void:
	t += dt
	blink_t -= dt
	var blink := 1.0
	if blink_t < 0.0:
		blink = 0.15
		if blink_t < -0.12:
			blink_t = randf_range(1.8, 4.5)
	for e in eyes:
		e.scale.y = blink
	var ear_w := sin(t * 2.3 + phase) * 0.06
	for i in ears.size():
		ears[i].rotation.x = ear_w * (1 if i == 0 else -1) + (0.25 if state == "hop" else 0.0)
	rotation.y = lerp_angle(rotation.y, face_yaw, 1.0 - exp(-dt * 10.0))
	match state:
		"idle":
			var b := sin(t * 3.0 + phase)
			body.position.y = maxf(0.0, b) * 0.02
			body.scale = Vector3(1.0 + b * 0.015, 1.0 - b * 0.015, 1.0 + b * 0.015)
			if head:
				head.rotation.z = sin(t * 0.9 + phase) * 0.08
		"hop":
			hop_p += dt / hop_dur
			var p := minf(hop_p, 1.0)
			var arc := 4.0 * p * (1.0 - p)
			global_position = hop_from.lerp(hop_to, p) + Vector3.UP * arc * hop_h * size
			var sq := sin(p * PI)
			body.scale = Vector3(1.0 - sq * 0.08, 1.0 + sq * 0.14, 1.0 - sq * 0.08)
			body.position.y = 0.0
			if hop_p >= 1.0:
				global_position = hop_to
				body.scale = Vector3(1.15, 0.82, 1.15)
				_next_hop()
		"cheer":
			cheer_t -= dt
			var j := absf(sin(t * 7.0 + phase))
			body.position.y = j * 0.45
			body.scale = Vector3(1.0 - j * 0.05, 1.0 + j * 0.1, 1.0 - j * 0.05)
			body.rotation.y += dt * 4.0 * (1 if int(phase) % 2 == 0 else -1)
			if cheer_t <= 0.0:
				body.rotation.y = 0.0
				state = "idle"
	if state != "hop":
		body.scale = body.scale.lerp(Vector3.ONE, 1.0 - exp(-dt * 8.0)) if state == "idle" else body.scale
	if wave_t > 0.0:
		wave_t -= dt
		if head:
			head.rotation.z = sin(t * 10.0) * 0.25
		if ears.size() == 2:
			ears[1].rotation.z = 0.15 + sin(t * 12.0) * 0.5
	elif ears.size() == 2:
		ears[1].rotation.z = lerpf(ears[1].rotation.z, 0.15, dt * 5.0)

# ------------------------------------------------------------------ families

static func family(sp: String, seed_i: int) -> Array:
	var r := RandomNumberGenerator.new()
	r.seed = seed_i * 7919 + 13
	var furs := FUR.keys()
	var accent: Color = ACCENTS[r.randi() % ACCENTS.size()]
	var out := []
	var n := r.randi_range(2, 3)
	for i in n:
		var sz := 0.75 if i == 0 else 0.5
		if sp == "giraffe":
			sz = 0.62 if i == 0 else 0.42
		if sp == "turtle":
			sz = 0.85 if i == 0 else 0.55
		var fur: String = furs[r.randi() % furs.size()]
		out.append(make(sp, sz, fur, accent, seed_i * 3 + i))
	return out
