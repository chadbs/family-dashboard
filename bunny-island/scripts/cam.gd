class_name CamRig
extends Camera3D
## A calm chase camera that rides the train's own trail (so it swings
## smoothly round curves), with a few other views and cinematic shots.

var train: Train
var mode := 0          # 0 chase, 1 high, 2 driver, 3 side
var lift := 0.0        # rises when a switch is coming so both ways show
var cine := false
var cine_pos := Vector3.ZERO
var cine_look := Vector3.ZERO
var cine_rate := 2.0
var shake := 0.0
var _pos := Vector3.ZERO
var _look := Vector3.ZERO
var _lift := 0.0
var _ready_snap := false

const NAMES := ["chase", "high", "driver", "side"]

func _ready() -> void:
	fov = 62.0
	far = 2600.0
	near = 0.3

func cycle() -> void:
	mode = (mode + 1) % 4

func snap() -> void:
	_ready_snap = false

func _process(dt: float) -> void:
	if train == null:
		return
	var e := train.engine.global_transform
	var f := -e.basis.z
	var r := e.basis.x
	var base := e.origin
	var up := Vector3.UP
	_lift = lerpf(_lift, lift, 1.0 - exp(-dt * 1.5))
	var wp: Vector3
	var wl: Vector3
	var rate := 3.5
	if cine:
		wp = cine_pos
		wl = cine_look
		rate = cine_rate
	elif train.in_tunnel():
		wp = train.trail_point(9.0) + up * 2.8
		wl = base + f * 10.0 + up * 1.6
		rate = 6.0
	else:
		match mode:
			0:
				var spd := clampf(train.speed / 14.0, 0.0, 1.0)
				wp = train.trail_point(32.0 + spd * 4.0) + up * (9.0 + _lift)
				wl = base + f * (12.0 + spd * 6.0) + up * (0.5 + _lift * 0.2)
			1:
				wp = train.trail_point(22.0) + up * (34.0 + _lift)
				wl = base + f * 14.0
			2:
				wp = base + f * 0.6 + up * 3.55 + r * 0.0
				wl = base + f * 30.0 + up * 2.6
				rate = 12.0
			3:
				wp = base + r * 13.0 + up * 6.0 - f * 6.0
				wl = base + up * 1.5
	if not _ready_snap:
		_pos = wp
		_look = wl
		_ready_snap = true
	_pos = _pos.lerp(wp, 1.0 - exp(-dt * rate))
	_look = _look.lerp(wl, 1.0 - exp(-dt * (rate + 2.0)))
	var p := _pos
	if not train.in_tunnel() and not cine:
		p.y = maxf(p.y, Terrain.height(p.x, p.z) + 1.8)
	if shake > 0.0:
		shake = maxf(0.0, shake - dt)
		p += Vector3(randf_range(-1, 1), randf_range(-1, 1), randf_range(-1, 1)) * shake * 0.25
	global_position = p
	if p.distance_to(_look) > 0.1:
		look_at(_look, Vector3.UP)
