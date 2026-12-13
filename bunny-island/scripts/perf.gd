extends Node
## Quality and debug switches.
## On Android (the Shield) a lighter profile is used automatically: 3D drawn
## at 75% and upscaled with FSR, no MSAA, shorter shadows and plant draw
## distances. Command line (after --): --low (force that profile), --perf
## (print fps every 2 s), --noshadow --nomsaa --noglow --nofog --scale=0.75.

var _t := 0.0
var _frames := 0
var on := false

static func low() -> bool:
	return G.low()

func apply(world: World) -> void:
	var args := OS.get_cmdline_user_args()
	on = "--perf" in args or OS.has_feature("mobile")
	var vp := get_viewport()
	if low():
		vp.msaa_3d = Viewport.MSAA_DISABLED
		vp.scaling_3d_mode = Viewport.SCALING_3D_MODE_BILINEAR if OS.has_feature("web") else Viewport.SCALING_3D_MODE_FSR
		vp.scaling_3d_scale = 0.75
		vp.fsr_sharpness = 0.4
		world.sun.directional_shadow_max_distance = 75.0
		world.sun.directional_shadow_mode = DirectionalLight3D.SHADOW_PARALLEL_2_SPLITS
		world.env.glow_bloom = 0.0
		for c in world.find_children("*", "GeometryInstance3D", true, false):
			if true:
				var n := String(c.name)
				if n.begins_with("Grass"):
					c.visibility_range_end = 45.0
				elif n.begins_with("Flowers"):
					c.visibility_range_end = 60.0
				elif n.begins_with("Trees"):
					c.visibility_range_end = 240.0
				elif n.begins_with("Rocks"):
					c.visibility_range_end = 200.0
	if "--noshadow" in args:
		world.sun.shadow_enabled = false
	if "--nomsaa" in args:
		vp.msaa_3d = Viewport.MSAA_DISABLED
	if "--noglow" in args:
		world.env.glow_enabled = false
	if "--nofog" in args:
		world.env.fog_enabled = false
	for a in args:
		if a.begins_with("--scale="):
			vp.scaling_3d_scale = float(a.substr(8))
		if a.begins_with("--hide="):
			for nm in a.substr(7).split("+"):
				for c in world.get_children():
					if String(c.name).begins_with(nm):
						c.visible = false

func _process(dt: float) -> void:
	if not on:
		return
	_t += dt
	_frames += 1
	if _t >= 4.0:
		print("[perf] fps %.1f draws %d prims %d" % [_frames / _t,
			RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_DRAW_CALLS_IN_FRAME),
			RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_PRIMITIVES_IN_FRAME)])
		_t = 0.0
		_frames = 0
