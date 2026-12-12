extends Node
## Debug switches from the command line (after --), for measuring frame cost:
## --noshadow --nomsaa --noglow --nofog --scale=0.75 --perf (print fps every 2 s)

var _t := 0.0
var _frames := 0
var on := false

func apply(world: World) -> void:
	var args := OS.get_cmdline_user_args()
	on = "--perf" in args
	if "--noshadow" in args:
		world.sun.shadow_enabled = false
	if "--nomsaa" in args:
		get_viewport().msaa_3d = Viewport.MSAA_DISABLED
	if "--noglow" in args:
		world.env.glow_enabled = false
	if "--nofog" in args:
		world.env.fog_enabled = false
	for a in args:
		if a.begins_with("--scale="):
			get_viewport().scaling_3d_scale = float(a.substr(8))
		if a.begins_with("--hide="):
			for n in a.substr(7).split("+"):
				for c in world.get_children():
					if c.name.begins_with(n):
						c.visible = false

func _process(dt: float) -> void:
	if not on:
		return
	_t += dt
	_frames += 1
	if _t >= 2.0:
		var vp := get_viewport()
		print("[perf] fps %.1f draws %d prims %d" % [_frames / _t,
			RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_DRAW_CALLS_IN_FRAME),
			RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_PRIMITIVES_IN_FRAME)])
		_t = 0.0
		_frames = 0
