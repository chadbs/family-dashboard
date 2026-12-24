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
	if "--bench=zoo" in args:
		await _zoo()
		return
	if "--bench=cpu" in args:
		await _cpu()
		return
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

## Where the processor time goes while the train drives: switches one part of
## the game off at a time. `--bench=cpu`
func _cpu() -> void:
	Engine.max_fps = 0
	DisplayServer.window_set_vsync_mode(DisplayServer.VSYNC_DISABLED)
	RenderingServer.viewport_set_measure_render_time(get_viewport().get_viewport_rid(), true)
	g._pick_adventure("train")
	await _frames(60)
	var kids := {}
	for c in g.places.get_children():
		if c is Animal: kids[c] = true
	var parts := {
		"nothing": [], "places": [g.places], "animals": kids.keys(), "hud": [g.hud], "train": [g.train], "camera": [g.cam], "carrots": [g.carrots], "main": [g], "music": [g.sfx],
		"critters": g.find_children("*", "Critter", true, false), "particles": g.find_children("*", "CPUParticles3D", true, false), "sprites": g.find_children("*", "Sprite3D", true, false),
	}
	for k in parts:
		var l: Array = parts[k]
		for n in l:
			if not is_instance_valid(n): continue
			if n is CPUParticles3D or n is Sprite3D: n.visible = false
			else: n.process_mode = Node.PROCESS_MODE_DISABLED
		await _frames(10)
		var tot := 0.0
		var proc := 0.0
		var ren := 0.0
		var t0 := Time.get_ticks_usec()
		for i in 90:
			await get_tree().process_frame
			proc += Performance.get_monitor(Performance.TIME_PROCESS) * 1000.0
			ren += RenderingServer.viewport_get_measured_render_time_cpu(get_viewport().get_viewport_rid()) + RenderingServer.get_frame_setup_time_cpu()
		tot = (Time.get_ticks_usec() - t0) / 1000.0 / 90.0
		print("[cpu] without %-10s (%3d)  frame %5.2f ms  process %5.2f  render cpu %5.2f  gpu %5.2f  draws %d objects %d" % [k, l.size(), tot, proc / 90.0, ren / 90.0, RenderingServer.viewport_get_measured_render_time_gpu(get_viewport().get_viewport_rid()), RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_DRAW_CALLS_IN_FRAME), RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_OBJECTS_IN_FRAME)])
		for n in l:
			if not is_instance_valid(n): continue
			if n is CPUParticles3D or n is Sprite3D: n.visible = true
			else: n.process_mode = Node.PROCESS_MODE_INHERIT
	_who()
	g.hud.visible = false
	await _frames(5)
	print("[cpu] draws without hud ", RenderingServer.get_rendering_info(RenderingServer.RENDERING_INFO_TOTAL_DRAW_CALLS_IN_FRAME))
	var svs := get_tree().root.find_children("*", "SubViewport", true, false)
	print("[cpu] subviewports ", svs.size(), " updating ", svs.filter(func(v): return v.render_target_update_mode in [SubViewport.UPDATE_ALWAYS, SubViewport.UPDATE_WHEN_VISIBLE]).size())
	print("[cpu] nodes ", Performance.get_monitor(Performance.OBJECT_NODE_COUNT), " video mem MB ", Performance.get_monitor(Performance.RENDER_VIDEO_MEM_USED) / 1e6, " tex MB ", Performance.get_monitor(Performance.RENDER_TEXTURE_MEM_USED) / 1e6, " buf MB ", Performance.get_monitor(Performance.RENDER_BUFFER_MEM_USED) / 1e6, " static MB ", Performance.get_monitor(Performance.MEMORY_STATIC) / 1e6)
	get_tree().quit()

## Which things are being drawn right now, by kind.
func _who() -> void:
	var cam := get_viewport().get_camera_3d()
	var planes := cam.get_frustum()
	var n := {}
	var tri := {}
	for gi in g.find_children("*", "GeometryInstance3D", true, false):
		if not gi.is_visible_in_tree(): continue
		var bb: AABB = gi.global_transform * gi.get_aabb()
		var d := cam.global_position.distance_to(bb.get_center())
		if gi.visibility_range_end > 0.0 and d > gi.visibility_range_end: continue
		if d < gi.visibility_range_begin: continue
		var inside := true
		for pl in planes:
			var c := bb.get_center()
			var e := bb.size * 0.5
			if pl.distance_to(c) > absf(pl.normal.x) * e.x + absf(pl.normal.y) * e.y + absf(pl.normal.z) * e.z:
				inside = false
				break
		if not inside: continue
		var own: String = gi.name
		var q: Node = gi
		while q and q != g:
			if q is Critter: own = "critter"
			elif q is Animal: own = "animal"
			elif q is Train and own != "critter": own = "train"
			q = q.get_parent()
		own = own.rstrip("0123456789_-@").split("_")[0]
		var m = gi.mesh if gi is MeshInstance3D else (gi.multimesh.mesh if gi is MultiMeshInstance3D else null)
		var t := 0
		var su := 1
		if m:
			su = m.get_surface_count()
			for i in su:
				var a: Array = m.surface_get_arrays(i)
				t += (a[Mesh.ARRAY_INDEX].size() if a[Mesh.ARRAY_INDEX] else a[Mesh.ARRAY_VERTEX].size()) / 3
			if gi is MultiMeshInstance3D: t *= gi.multimesh.instance_count
		n[own] = n.get(own, 0) + su
		tri[own] = tri.get(own, 0) + t
	var ks := n.keys()
	ks.sort_custom(func(a, b): return n[a] > n[b])
	for k in ks: print("[who] %-20s draws %3d  tris %d" % [k, n[k], tri[k]])

## Portraits of every animal, to judge the models: --bench=zoo --views=DIR
func _zoo() -> void:
	var dir := ""
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--views="): dir = a.substr(8)
	g.state = "bench"
	g.hud.close_menu()
	g.hud.visible = false
	g.cam.set_process(false)
	var home: Dictionary = g.places.by_id.home
	var o: Vector3 = home.pos - home.right * 9.5
	var f: Vector3 = home.fwd
	var r: Vector3 = -home.right
	var sets := [[["bunny", "white"], ["bunny", "brown"], ["bunny", "grey"], ["bunny", "cream"]], [["turtle", ""], ["giraffe", ""]], [["sheep"], ["cow"]], [["chick"], ["crab"], ["seaturtle"]]]
	var i := 0
	for s in sets:
		var made := []
		for k in s.size():
			var p: Vector3 = o + f * ((k - (s.size() - 1) * 0.5) * (1.5 if i == 0 else 2.6)) + r * 0.0
			p.y = Terrain.height(p.x, p.z)
			var c: Node3D
			if s[k].size() > 1:
				c = Critter.make(s[k][0], 1.1, s[k][1], Critter.ACCENTS[k], k)
				(c as Critter).face_yaw = atan2(-r.x, -r.z) + 0.35 - 0.2 * k
				if k == 1: (c as Critter).wave(9.0)
			else:
				c = Animal.new()
				c.kind = s[k][0]
				c.roam = 0.0
				c.home = p
			g.add_child(c)
			c.global_position = p
			if c is Animal:
				c.target = p
				c.rotation.y = atan2(-r.x, -r.z) + 0.6 - 0.3 * k
			made.append(c)
		var back := 5.6 if i == 0 else (7.5 if i < 3 else 4.6)
		var q: Vector3 = o + r * back + Vector3.UP * (1.9 if i < 3 else 1.6)
		q.y += Terrain.height(q.x, q.z) - o.y if Terrain.height(q.x, q.z) > o.y else 0.0
		g.cam.global_position = q
		g.cam.fov = 40.0
		g.cam.look_at(o + Vector3.UP * (0.55 if i == 0 else (1.0 if i < 3 else -0.3)), Vector3.UP)
		await _frames(45)
		await RenderingServer.frame_post_draw
		get_viewport().get_texture().get_image().save_png("%s/zoo%d.png" % [dir, i])
		for c in made: c.queue_free()
		i += 1
	get_tree().quit()
