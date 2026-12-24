extends Node
## Keeps the game smooth by itself. It watches how long frames really take on
## this TV or phone and steps the picture down a notch whenever it can't keep
## up (and remembers the notch, so the next start is already right).
## Every 10 s it logs one line: adb logcat -s godot | grep perf

# 3D resolution (share of the screen), anti-aliasing, how far grass reaches
const NOTCHES := [
	[1.0, Viewport.MSAA_4X, 1.0], [1.0, Viewport.MSAA_2X, 1.0], [0.85, Viewport.MSAA_2X, 0.9],
	[0.72, Viewport.MSAA_2X, 0.75], [0.62, Viewport.MSAA_DISABLED, 0.6], [0.5, Viewport.MSAA_DISABLED, 0.45],
]

var notch := 1
var world: World
var fixed := false
var _t := 0.0
var _slow := 0
var _n := 0
var _worst := 0.0
var _bad := 0.0          # seconds of trouble in a row
var _log_t := 0.0
var _log_n := 0
var _log_slow := 0
var _log_worst := 0.0
var _hold := 3.0
var _grass: Array = []

func start(w: World) -> void:
	world = w
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--notch="):
			notch = int(a.substr(8))
			fixed = true
	if not fixed:
		notch = clampi(int(G.save.get("notch", 1 if G.low() else 0)), 0, NOTCHES.size() - 1)
		# after a smooth session, see whether a nicer picture works now
		if G.save.get("notch_ok", false) and notch > 0:
			notch -= 1
	G.save.notch_ok = false
	for c in w.island.get_children():
		if String(c.name).begins_with("Grass"):
			_grass.append(c)
	_apply()

func _apply() -> void:
	var q: Array = NOTCHES[notch]
	var vp := get_viewport()
	vp.scaling_3d_mode = Viewport.SCALING_3D_MODE_BILINEAR
	vp.scaling_3d_scale = q[0]
	vp.msaa_3d = q[1]
	for c in _grass:
		c.visibility_range_end = 62.0 * q[2]
	_hold = 2.5

func _process(dt: float) -> void:
	if world == null or get_viewport().disable_3d or get_tree().paused:
		_hold = maxf(_hold, 1.5)
		return
	dt /= maxf(Engine.time_scale, 0.01)
	_log_t += dt
	_log_n += 1
	_log_worst = maxf(_log_worst, dt)
	if dt > 0.021:
		_log_slow += 1
	if _log_t >= 10.0:
		print("[perf] %.1f fps, %d%% slow, worst %d ms, notch %d (%d%%), draws %d, tris %d" % [_log_n / _log_t, 100 * _log_slow / _log_n, _log_worst * 1000, notch, NOTCHES[notch][0] * 100,
			RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_DRAW_CALLS_IN_FRAME), RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_PRIMITIVES_IN_FRAME)])
		if _log_slow * 20 < _log_n and not fixed:
			G.save.notch_ok = true
			G.save.notch = notch
		_log_t = 0.0
		_log_n = 0
		_log_slow = 0
		_log_worst = 0.0
	if fixed:
		return
	_hold -= dt
	if _hold > 0.0:
		return
	_t += dt
	_n += 1
	if dt > 0.0195:
		_slow += 1
	if _t >= 1.0:
		_bad = _bad + _t if _slow * 4 > _n else 0.0
		if _bad >= 2.0 and notch < NOTCHES.size() - 1:
			notch += 1
			_bad = 0.0
			G.save.notch = notch
			G.save.notch_ok = false
			print("[perf] stepping down to notch %d" % notch)
			_apply()
		_t = 0.0
		_n = 0
		_slow = 0
