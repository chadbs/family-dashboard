class_name Critter
extends Node3D
## Bunnies, turtles and giraffes with little animations: breathing,
## blinking, ear wiggles, hops with squash and stretch, waving and cheering.
## The body itself is a Beast (sculpted in Blender, with real fur).

signal arrived

const FUR := {
	"white": Color(0.98, 0.96, 0.93), "cream": Color(0.96, 0.87, 0.72), "brown": Color(0.72, 0.5, 0.34),
	"grey": Color(0.74, 0.75, 0.8), "pink": Color(1.0, 0.8, 0.86), "choc": Color(0.5, 0.32, 0.22),
}
const ACCENTS := [Color(1.0, 0.35, 0.45), Color(0.3, 0.6, 1.0), Color(1.0, 0.8, 0.2), Color(0.5, 0.85, 0.4), Color(0.75, 0.5, 1.0), Color(1.0, 0.55, 0.2)]

var species := "bunny"
var size := 1.0
var body: Node3D
var beast: Beast
var tilt := 0.0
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

const BASE := {"bunny": 0.62, "turtle": 0.74, "giraffe": 0.76}
# real coat colours; the giraffe and turtle keep their own
const COAT := {
	"white": Color(1.0, 0.98, 0.95), "cream": Color(0.95, 0.80, 0.60), "brown": Color(0.62, 0.40, 0.24),
	"grey": Color(0.62, 0.61, 0.62), "pink": Color(0.96, 0.84, 0.78), "choc": Color(0.36, 0.22, 0.15),
}

func _build(fur_name: String, accent: Color) -> void:
	body = Node3D.new()
	add_child(body)
	scale = Vector3.ONE * size * float(BASE.get(species, 1.0))
	beast = Beast.make(species, COAT.get(fur_name, COAT.white) if species == "bunny" else Color.WHITE, accent)
	body.add_child(beast)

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
	var ear := sin(t * 2.3 + phase) * 0.06 + (0.35 if state == "hop" else 0.0)
	var ear_wave := 0.0
	var arm := 0.0
	rotation.y = lerp_angle(rotation.y, face_yaw, 1.0 - exp(-dt * 10.0))
	match state:
		"idle":
			var b := sin(t * 3.0 + phase)
			body.position.y = maxf(0.0, b) * 0.02
			body.scale = Vector3(1.0 + b * 0.015, 1.0 - b * 0.015, 1.0 + b * 0.015)
			tilt = sin(t * 0.9 + phase) * 0.08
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
	if state == "cheer":
		arm = 0.75 + sin(t * 14.0) * 0.25
	if wave_t > 0.0:
		wave_t -= dt
		tilt = sin(t * 7.0) * 0.14
		ear_wave = 0.1 + sin(t * 9.0) * 0.22
		arm = 0.8 + sin(t * 12.0) * 0.25
	_arm = lerpf(_arm, arm, 1.0 - exp(-dt * 12.0))
	beast.pose(ear, ear_wave, tilt, 1.0 - blink, _arm, 0.0, sin(t * 1.3 + phase * 2.0) * 0.04)

var _arm := 0.0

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
