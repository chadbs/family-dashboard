extends Node
## Self-running benchmark: `--bench` (after --). Parks the camera at fixed
## views, switches one effect off at a time and prints the GPU and CPU
## milliseconds for each, so a change can be judged against the last one.
## `--bench=quick` measures only the full picture at every view.
## `--views=DIR` also saves a screenshot of each view (the visual baseline).

var g   # main.gd

const FRAMES := 24

func run(game) -> void:
	g = game
	var args := OS.get_cmdline_user_args()
	var quick := "--bench=quick" in args
	var shots := ""
	for a in args:
		if a.begins_with("--views="):
			shots = a.substr(8)
	Engine.max_fps = 0
	DisplayServer.window_set_vsync_mode(DisplayServer.VSYNC_DISABLED)
	g.state = "bench"
	g.hud.close_menu()
	g.hud.visible = false
	g.cam.set_process(false)
	var vp := get_viewport()
	RenderingServer.viewport_set_measure_render_time(vp.get_viewport_rid(), true)
	var env: Environment = g.world.env
	var sun: DirectionalLight3D = g.world.sun
	var results := {}
	for v in views():
		_look(v)
		await _frames(30)
		if shots != "":
			await RenderingServer.frame_post_draw
			vp.get_texture().get_image().save_png("%s/%s.png" % [shots, v.name])
		var base := await _measure()
		results[v.name] = base
		print("[bench] %-8s all        gpu %5.1f ms  cpu %4.1f ms  draws %4d  tris %7d" % [v.name, base.x, base.y,
			RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_DRAW_CALLS_IN_FRAME),
			RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_PRIMITIVES_IN_FRAME)])
		if quick:
			continue
		var off := {
			"shadow": func(on: bool): sun.shadow_enabled = on,
			"glow": func(on: bool): env.glow_enabled = on,
			"adjust": func(on: bool): env.adjustment_enabled = on,
			"fog": func(on: bool): env.fog_enabled = on,
			"sky": func(on: bool): env.background_mode = Environment.BG_SKY if on else Environment.BG_COLOR,
			"trees": func(on: bool): _group("Trees", on),
			"plants": func(on: bool): _group("Grass", on); _group("Flowers", on),
			"ground": func(on: bool): _group("Ground", on),
			"sea": func(on: bool): _group("Sea", on),
			"places": func(on: bool): g.places.visible = on,
		}
		var line := ""
		for k in off:
			off[k].call(false)
			await _frames(6)
			var m := await _measure()
			off[k].call(true)
			line += "  %s %.1f" % [k, base.x - m.x]
		print("[bench]          saves (ms) if off:", line)
	print("[bench] done")
	get_tree().quit()

## The places a child actually sees, from the heights the cameras really use.
func views() -> Array:
	var p: Dictionary = g.places.by_id
	var out := []
	var home: Dictionary = p.home
	out.append({"name": "station", "pos": home.pos - home.right * 11.0 - home.fwd * 7.0 + Vector3.UP * 6.5, "look": home.platform - home.right * 1.5 + home.fwd * 2.0})
	for spec in [["ride", 0, 150.0], ["forest", 0, 620.0], ["shore", 2, 120.0], ["pines", 1, 160.0]]:
		var tk = g.world.tracks.tr[spec[1]]
		var a: Vector3 = tk.pos(spec[2])
		var b: Vector3 = tk.pos(spec[2] + 45.0)
		out.append({"name": spec[0], "pos": a + Vector3.UP * 9.0, "look": b + Vector3.UP * 0.5})
	out.append({"name": "title", "pos": Vector3(260, 120, 0), "look": Vector3(0, 10, -20)})
	return out

func _look(v: Dictionary) -> void:
	var p: Vector3 = v.pos
	p.y = maxf(p.y, Terrain.height(p.x, p.z) + 1.8)
	g.cam.global_position = p
	g.cam.look_at(v.look, Vector3.UP)

func _group(prefix: String, on: bool) -> void:
	for c in g.world.find_children(prefix + "*", "Node3D", true, false):
		c.visible = on

func _frames(n: int) -> void:
	for i in n:
		await get_tree().process_frame

func _measure() -> Vector2:
	var rid := get_viewport().get_viewport_rid()
	var gpu := []
	var cpu := []
	for i in FRAMES:
		await get_tree().process_frame
		gpu.append(RenderingServer.viewport_get_measured_render_time_gpu(rid))
		cpu.append(RenderingServer.viewport_get_measured_render_time_cpu(rid) + RenderingServer.get_frame_setup_time_cpu())
	gpu.sort()
	cpu.sort()
	return Vector2(gpu[FRAMES / 2], cpu[FRAMES / 2])
