extends Node
## A robot player for testing on the PC: it presses the same keys the remote
## sends, plays one adventure, notes everything that happens and takes
## pictures. tools/play.sh runs several at once.
##   --bot --mode=train|buggy|colorado|space --player=little|big|grown
##   --for=SECONDS --speed=N --pics=DIR --every=SECONDS --job=cargo (starts with a cargo run)
##   --clumsy      never brakes or toots, to see hearts lost and trying again
##   --quit-trip   opens the pause menu mid-trip and goes back to Adventures

var g
var mode := "train"
var who := "big"
var secs := 50.0
var pics := ""
var every := 4.0
var quit_trip := false
var clumsy := false       # never brakes or toots, to test losing hearts
var _t := 0.0
var _last := ""
var _held := {}
var _tap := 0.0
var _pic_t := 0.0
var _n := 0
var _worst := 0.0
var _frames := 0
var _slow := 0
var _quit_at := -1.0
var _start := 0
var _last_us := 0
var _snapped := false

func setup(game) -> void:
	g = game
	process_mode = Node.PROCESS_MODE_ALWAYS
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--mode="): mode = a.substr(7)
		if a.begins_with("--player="): who = a.substr(9)
		if a.begins_with("--for="): secs = float(a.substr(6))
		if a.begins_with("--speed="): Engine.time_scale = float(a.substr(8))
		if a.begins_with("--pics="): pics = a.substr(7)
		if a.begins_with("--every="): every = float(a.substr(8))
		if a == "--quit-trip": quit_trip = true
		if a == "--clumsy": clumsy = true
		if a == "--job=cargo": g.job_count = 2
	G._tts_voice = ""          # the PC's own voice stalls the game; the TV's does not run here
	_start = Time.get_ticks_msec()

func key(k: int, down: bool) -> void:
	if _held.get(k, false) == down:
		return
	_held[k] = down
	var e := InputEventKey.new()
	e.keycode = k
	e.physical_keycode = k
	e.pressed = down
	Input.parse_input_event(e)

func tap(k: int) -> void:
	key(k, true)
	await get_tree().process_frame
	await get_tree().process_frame
	key(k, false)

func say(s: String) -> void:
	print("[bot] %5.1f  %s" % [_t, s])

func steer(turn: float, vert: float) -> void:
	key(KEY_LEFT, turn < -0.15)
	key(KEY_RIGHT, turn > 0.15)
	key(KEY_DOWN, vert < -0.15)
	key(KEY_UP, vert > 0.15)

var _pre := 0
var _post := 0
var _last_proc := 0

func _enter_tree() -> void:
	RenderingServer.frame_pre_draw.connect(func(): _pre = Time.get_ticks_usec())
	RenderingServer.frame_post_draw.connect(func(): _post = Time.get_ticks_usec())

func _process(dt: float) -> void:
	var now_us := Time.get_ticks_usec()
	var real := (now_us - _last_us) / 1000000.0 if _last_us > 0 and not _snapped else dt / maxf(Engine.time_scale, 0.01)
	if _snapped:
		real = 0.0          # saving a picture is not the game stalling
	_last_us = now_us
	_last_proc = now_us
	_snapped = false
	_t = (Time.get_ticks_msec() - _start) / 1000.0
	_frames += 1
	_worst = maxf(_worst, real)
	if real > 0.034:
		_slow += 1
	if real > 0.05 and _t > 0.5:
		say("HITCH %d ms: scripts %d, drawing %d, showing %d (%s)" % [real * 1000, (_pre - _last_proc) / 1000.0, (_post - _pre) / 1000.0, (now_us - _post) / 1000.0, G._last_line])
	var now := "%s/%s job=%s:%s stars=%d hearts=%d" % [g.state, g.hud.menu_name if g.hud.menu.visible else "-", g.job.get("type", "-"), g.job.get("phase", "-"), int(G.save.stars), g.hearts]
	if g.job.has("to"):
		now += " %s>%s" % [g.job.from, g.job.to]
	if g.buggy and is_instance_valid(g.buggy):
		now += " buggy=%s/%s" % [g.buggy.mission.get("kind", ""), g.buggy.stage]
	if now != _last:
		_last = now
		say(now)
	if pics != "" and _t > _pic_t:
		_pic_t = _t + every
		_snap()
	if _t > secs:
		say("done: %d frames, %.0f fps, worst %d ms, %d slow" % [_frames, _frames / _t, _worst * 1000, _slow])
		G.write_save()
		get_tree().quit()
	_tap -= real
	if _tap > 0.0:
		_hold()
		return
	_tap = 0.3
	_act()

func _snap() -> void:
	await RenderingServer.frame_post_draw
	var im := get_viewport().get_texture().get_image()
	im.convert(Image.FORMAT_RGB8)
	im.save_png("%s/%s_%s_%02d.png" % [pics, mode, who, _n])
	_n += 1
	_last_us = 0
	_snapped = true

func _act() -> void:
	var hud = g.hud
	if hud.menu.visible:
		steer(0, 0)
		if hud.menu_items.is_empty():
			return
		var want := 0
		match hud.menu_name:
			"title": want = ["little", "big", "grown"].find(who)
			"adventures": want = ["train", "buggy", "colorado", "space"].find(mode)
			"paused": want = 4
		if hud.menu_sel == want:
			_tap = 0.8
			await tap(KEY_ENTER)
		else:
			await tap((KEY_RIGHT if want > hud.menu_sel else KEY_LEFT) if hud.menu_across else (KEY_DOWN if want > hud.menu_sel else KEY_UP))
		return
	if quit_trip and g.state == "busy" and _quit_at < 0.0:
		_quit_at = _t + 9.0
	if quit_trip and _quit_at > 0.0 and _t > _quit_at:
		quit_trip = false
		steer(0, 0)
		say("pressing Back mid-trip")
		await tap(KEY_ESCAPE)
		return
	if g.state == "drive":
		if hud.chooser.visible and hud.hint_side != 0 and hud.sel_side != hud.hint_side:
			await tap(KEY_LEFT if hud.hint_side < 0 else KEY_RIGHT)
		elif clumsy and g.trip_on and g.patience > 12.0:
			g.patience = 12.0        # as if they had waited a long time
		elif g.obstacle and g.obstacle_warned and not clumsy:
			if g.obstacle_kind == "animal":
				await tap(KEY_ENTER)
			elif g.speed_level > 0:
				await tap(KEY_DOWN)
		elif g.speed_level < 2 and not G.little():
			await tap(KEY_UP)
	elif g.space_mode:
		_tap = 1.2
		await tap(KEY_ENTER)
	elif g.state == "busy" and hud.prompt_box.visible:
		await tap(KEY_ENTER)

## Steering that needs a finger held down.
func _hold() -> void:
	if g.hud.menu.visible or G.little():
		return
	if g.state == "buggy" and g.buggy and is_instance_valid(g.buggy):
		var b = g.buggy
		var goal: Vector3 = b._goal()
		if goal.y < -500.0:
			steer(0, 0)
			return
		steer(clampf(-wrapf(atan2(goal.x - b.pos.x, goal.z - b.pos.z) - b.yaw, -PI, PI) * 2.0, -1, 1), 1.0)
	elif g.plane_trip and g.plane_trip.flying:
		var p: Vector3 = g.plane_trip.plane.global_position
		var next: Vector3 = g.plane_trip._next_ring(p)
		var fwd: Vector3 = -g.plane_trip.plane.global_transform.basis.z
		var turn := wrapf(atan2(fwd.x, fwd.z) - atan2(next.x - p.x, next.z - p.z), -PI, PI)
		steer(turn * 3.0, (next.y - p.y) * 0.2)
	elif g.state == "busy" or g.state == "drive":
		if _held.get(KEY_LEFT, false) or _held.get(KEY_RIGHT, false) or _held.get(KEY_UP, false) or _held.get(KEY_DOWN, false):
			pass
