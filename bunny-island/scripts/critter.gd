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
var shade: MeshInstance3D      # soft shadow, left on the ground during a hop

static func make(sp: String, sz: float, fur_name: String, accent: Color, seed_i: int, shade := true) -> Critter:
	var c := Critter.new()
	c.species = sp
	c.size = sz
	c.phase = float(seed_i) * 1.7
	c._build(fur_name, accent)
	if shade:
		c.shade = Kit.shadow(2.3, 2.3)
		c.add_child(c.shade)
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

const BASE := {"bunny": 0.62, "turtle": 0.95, "giraffe": 0.72}
const HEAD_PARTS := ["Head", "Cheek", "Blush", "Eye", "Spark", "Ear", "Nose", "Gog", "Oss", "Muzzle", "Smile", "Mouth"]

## Gemini's characters, regrouped so the head turns and the ears wiggle.
func _build(fur_name: String, accent: Color) -> void:
	body = Node3D.new()
	add_child(body)
	scale = Vector3.ONE * size * float(BASE.get(species, 1.0))
	var model: Node3D = Kit.scene("res://models/gemini/%s.glb" % species).instantiate()
	Kit.fix_materials(model)
	model.rotation.y = PI      # Gemini's models face +Z; ours face -Z
	body.add_child(model)
	var parts := model.find_children("*", "MeshInstance3D", true, false)
	var head_node: Node3D = null
	for p in parts:
		if p.name == "Head":
			head_node = p
	head = Node3D.new()
	model.add_child(head)
	if head_node:
		head.position = head_node.position - Vector3(0, 0.2, 0)
	var fur: Color = FUR.get(fur_name, FUR.white)
	var ear_pivots := {}
	for p in parts:
		var nm: String = p.name
		var is_head := false
		for h in HEAD_PARTS:
			if nm.begins_with(h):
				is_head = true
		var lp: Vector3 = p.position
		p.owner = null
		if nm.begins_with("Ear"):
			var side := "L" if nm.contains("-1") else "R"
			if not ear_pivots.has(side):
				var piv := Node3D.new()
				head.add_child(piv)
				piv.position = lp - Vector3(0, 0.3, 0) - head.position
				ear_pivots[side] = piv
				ears.append(piv)
			var ep: Node3D = ear_pivots[side]
			p.reparent(ep, false)
			p.position = lp - head.position - ep.position
		elif is_head:
			p.reparent(head, false)
			p.position = lp - head.position
		if nm.begins_with("Eye"):
			eyes.append(p)
			p.set_meta("sy", p.scale.y)
		# recolour: fur for bunnies, the scarf in the family colour
		if species == "bunny" and (nm in ["Body", "Head"] or nm.begins_with("Arm") or nm.begins_with("Foot") or nm.begins_with("EarOut") or nm.begins_with("Cheek")):
			_tint(p, fur)
		if nm.begins_with("Scarf"):
			_tint(p, accent)
	_bake()

## (called at the end of _build)
func _bake() -> void:
	for piv in ears:
		Kit.bake_children(piv, [])
	Kit.bake_children(head, ["Eye"])
	Kit.bake_children(head.get_parent() as Node3D, ["Eye"])

func _tint(mi: MeshInstance3D, c: Color) -> void:
	var m := mi.get_active_material(0)
	if m is BaseMaterial3D:
		var d := (m as BaseMaterial3D).duplicate() as BaseMaterial3D
		d.albedo_color = c
		mi.material_override = d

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
		e.scale.y = blink * float(e.get_meta("sy", 1.0))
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
			if shade:
				shade.position.y = 0.04 - arc * hop_h * size / maxf(scale.y, 0.01)
			var sq := sin(p * PI)
			body.scale = Vector3(1.0 - sq * 0.08, 1.0 + sq * 0.14, 1.0 - sq * 0.08)
			body.position.y = 0.0
			if hop_p >= 1.0:
				if shade:
					shade.position.y = 0.04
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
		var sz := 1.15 if i == 0 else 0.78
		if sp == "giraffe":
			sz = 0.9 if i == 0 else 0.62
		if sp == "turtle":
			sz = 0.85 if i == 0 else 0.6
		var fur: String = furs[r.randi() % furs.size()]
		out.append(make(sp, sz, fur, accent, seed_i * 3 + i))
	return out
