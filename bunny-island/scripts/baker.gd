extends Node
## Builds the island and lights it, once, on the PC (tools/bake.sh). Writes
##   baked/island.scn   ground, railway, forest, buildings, sea
##   baked/island.bin   heights, tracks, where stations and animals go
##   baked/clouds.res   the ray-marched clouds
##   baked/ground_map.png, depth_map.png   painted ground with sun and shadows
## Nothing in here runs on the Shield or a phone.

const MAP := 4096
const TILES := 4

var g            # main.gd
var world: World
var places: Places
var root: Node3D
var rng := RandomNumberGenerator.new()

func run(game) -> void:
	g = game
	world = g.world
	rng.seed = 12345
	DirAccess.make_dir_recursive_absolute("res://baked")
	var only := ""
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--bake="):
			only = a.substr(7)
	if only == "clouds":
		await _clouds()
		get_tree().quit()
		return
	if only == "assets" or only == "":
		await _assets()
		if only == "assets":
			get_tree().quit()
			return
	root = Node3D.new()
	root.name = "Island"
	world.add_child(root)
	# ---- shape
	var tracks := Tracks.new()
	tracks.build()
	world.tracks = tracks
	Terrain.carve(tracks.carve_samples())
	_step("terrain")
	var ground := Node3D.new()
	ground.name = "Ground"
	root.add_child(ground)
	Terrain.build_mesh(ground)
	# ---- railway, places, sea
	tracks.name = "Rails"
	root.add_child(tracks)
	tracks.build_meshes()
	_step("railway")
	places = Places.new()
	places.name = "Places"
	root.add_child(places)
	places.world = world
	places.set_process(false)
	places.tracks = tracks
	places.compute_stations()
	places.build_static()
	for i in Places.GIFTS.size():
		var gift := places.make_gift(i)
		_own(gift, gift)
		var gs := PackedScene.new()
		gs.pack(gift)
		ResourceSaver.save(gs, "res://baked/gift_%d.scn" % i, ResourceSaver.FLAG_COMPRESS)
		gift.free()
	_step("places")
	_sea()
	_far_islands()
	_plants(places.clear_zones())
	_step("plants")
	await _paint_ground(ground)
	_step("ground map")
	_depth_map()
	_save(tracks)
	_step("saved")
	get_tree().quit()

func _step(s: String) -> void:
	print("[bake] %s (%.1f s)" % [s, Time.get_ticks_msec() / 1000.0])

# ------------------------------------------------------------------ plants

func _slope(x: float, z: float) -> float:
	var a := Terrain.height(x + 2, z) - Terrain.height(x - 2, z)
	var b := Terrain.height(x, z + 2) - Terrain.height(x, z - 2)
	return Vector2(a, b).length() / 4.0

func _plants(zones: Array) -> void:
	var noise := FastNoiseLite.new()
	noise.seed = 99
	noise.frequency = 0.012
	var bins := {}          # model -> transforms
	var spots := {}         # keeps trunks apart
	var placed := 0
	var kinds := {"round": ["oak1", "oak2", "oak3"], "pine": ["pine1", "pine2"], "palm": ["palm1", "palm2"], "cherry": ["cherry"], "bush": ["bush1", "bush1", "bush2"]}
	for attempt in 16000:
		if placed > 900:
			break
		var x := rng.randf_range(Terrain.MIN_X + 10, Terrain.MIN_X + Terrain.SIZE - 10)
		var z := rng.randf_range(Terrain.MIN_Z + 10, Terrain.MIN_Z + Terrain.SIZE - 10)
		var h := Terrain.height(x, z)
		if h < 1.8 or h > 44.0 or Terrain.near_track(x, z) > 0.0 or _slope(x, z) > 0.75:
			continue
		var p := Vector2(x, z)
		var cell := Vector2i(floori(x / 3.4), floori(z / 3.4))
		if spots.has(cell):
			continue
		var clear := false
		for c in zones:
			if p.distance_to(c[0]) < c[1]:
				clear = true
				break
		if clear:
			continue
		var dens := noise.get_noise_2d(x, z)
		var coast := Terrain.coast_r(atan2(z, x))
		var kind := "round"
		if h < 4.2 and p.length() > coast - 42.0:
			kind = "palm"
			if rng.randf() > 0.6:
				continue
		elif h > 15.0 or z < -165.0:
			kind = "pine"
			if dens < -0.4 or rng.randf() > 0.85:
				continue
		elif p.distance_to(Vector2(70, 30)) < 38.0:
			kind = "cherry"
			if rng.randf() > 0.6:
				continue
		else:
			if dens < 0.0 and rng.randf() > 0.16:
				continue
			if rng.randf() < 0.24:
				kind = "bush"
		spots[cell] = true
		var opts: Array = kinds[kind]
		var m: String = opts[rng.randi() % opts.size()]
		var s := rng.randf_range(0.78, 1.18)
		if not bins.has(m):
			bins[m] = []
		bins[m].append(Transform3D(Basis(Vector3.UP, rng.randf() * TAU).scaled(Vector3(s, s * rng.randf_range(0.92, 1.1), s)), Vector3(x, h - 0.12, z)))
		placed += 1
	for m in bins:
		_forest(m, bins[m])
	_far_forest(bins)
	# grass and flowers: thickest beside the line, where the camera goes
	var small := {"grass": [], "poppies": [], "daisies": []}
	var patch := FastNoiseLite.new()
	patch.seed = 5
	patch.frequency = 0.045
	for tk in world.tracks.tr:
		var d := 0.0
		while d < tk.length:
			var f: Vector3 = tk.dir(d)
			var r := f.cross(Vector3.UP).normalized()
			for k in 15:
				var off := (3.1 + pow(rng.randf(), 2.0) * 24.0) * (1.0 if rng.randf() < 0.5 else -1.0)
				var q: Vector3 = tk.pos(d + rng.randf() * 1.4) + r * off
				var h := Terrain.height(q.x, q.z)
				if h < 1.7 or h > 26.0 or Terrain.near_track(q.x, q.z) > 0.45 or _slope(q.x, q.z) > 0.6:
					continue
				var inside := false
				for c in zones:
					if c.size() > 2 and Vector2(q.x, q.z).distance_to(c[0]) < c[2]:
						inside = true
				if inside:
					continue
				var n := patch.get_noise_2d(q.x, q.z)
				var kind := "grass"
				if n > 0.28 and rng.randf() < 0.6:
					kind = "poppies"
				elif n < -0.28 and rng.randf() < 0.6:
					kind = "daisies"
				var s := rng.randf_range(0.65, 1.25)
				small[kind].append(Transform3D(Basis(Vector3.UP, rng.randf() * TAU).scaled(Vector3(s, s * rng.randf_range(0.7, 1.15), s)), Vector3(q.x, h - 0.03, q.z)))
			d += 1.0
	_meadow(small)

func _model(m: String) -> Mesh:
	var n: Node3D = load("res://models/real/%s.glb" % m).instantiate()
	var mesh: Mesh = n.find_children("*", "MeshInstance3D", true, false)[0].mesh
	n.free()
	var out := ArrayMesh.new()
	out.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, mesh.surface_get_arrays(0))
	out.surface_set_material(0, World.plant_material())
	return out

## Trees in 72 m squares: real branches up close, the light version beyond.
func _forest(m: String, xfs: Array) -> void:
	var near := _model(m)
	var cells := {}
	for x in xfs:
		var k := Vector2i(floori(x.origin.x / 72.0), floori(x.origin.z / 72.0))
		if not cells.has(k):
			cells[k] = []
		cells[k].append(x)
	for k in cells:
		var mi := _multi(near, cells[k])
		mi.name = "Trees_%s_%d_%d" % [m, k.x, k.y]
		mi.set_meta("cell", k)
		root.add_child(mi)

## Beyond that, all the trees of a square, whatever their kind, are one mesh.
func _far_forest(bins: Dictionary) -> void:
	var cells := {}
	for m in bins:
		var arr: Array = _model(m + "_far").surface_get_arrays(0)
		for x: Transform3D in bins[m]:
			var k := Vector2i(floori(x.origin.x / 72.0), floori(x.origin.z / 72.0))
			if not cells.has(k):
				cells[k] = _bin()
			_put(cells[k], arr, x, Vector3((k.x + 0.5) * 72.0, 0, (k.y + 0.5) * 72.0), Color.WHITE, false)
	for k in cells:
		var mi := _binned(cells[k])
		mi.name = "TreesFar_%d_%d" % [k.x, k.y]
		mi.position = Vector3((k.x + 0.5) * 72.0, 0, (k.y + 0.5) * 72.0)
		mi.visibility_range_end = 460.0
		root.add_child(mi)
	# near and far swap at exactly the same distance from the same point
	for k in cells:
		var far: MeshInstance3D = root.get_node("TreesFar_%d_%d" % [k.x, k.y])
		var bb := AABB(far.position, Vector3.ZERO)
		bb = far.transform * far.get_aabb()
		for mi in root.get_children():
			if mi is MultiMeshInstance3D and mi.get_meta("cell", Vector2i(9999, 0)) == k:
				mi.custom_aabb = bb
				mi.visibility_range_end = 82.0
				mi.remove_meta("cell")
		far.visibility_range_begin = 82.0

func _bin() -> Dictionary:
	return {"v": PackedVector3Array(), "n": PackedVector3Array(), "u": PackedVector2Array(), "c": PackedColorArray(), "i": PackedInt32Array()}

func _put(c: Dictionary, arr: Array, x: Transform3D, o: Vector3, tint: Color, flat: bool) -> void:
	var base: int = c.v.size()
	for i in arr[Mesh.ARRAY_VERTEX].size():
		c.v.append(x * arr[Mesh.ARRAY_VERTEX][i] - o)
		c.n.append(Vector3.UP if flat else (x.basis * arr[Mesh.ARRAY_NORMAL][i]).normalized())
		c.u.append(arr[Mesh.ARRAY_TEX_UV][i])
		c.c.append(arr[Mesh.ARRAY_COLOR][i] * tint)
	for i in arr[Mesh.ARRAY_INDEX]:
		c.i.append(base + i)

func _binned(c: Dictionary) -> MeshInstance3D:
	var a := []
	a.resize(Mesh.ARRAY_MAX)
	a[Mesh.ARRAY_VERTEX] = c.v
	a[Mesh.ARRAY_NORMAL] = c.n
	a[Mesh.ARRAY_TEX_UV] = c.u
	a[Mesh.ARRAY_COLOR] = c.c
	a[Mesh.ARRAY_INDEX] = c.i
	var m := ArrayMesh.new()
	m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, a)
	m.surface_set_material(0, World.plant_material())
	var mi := MeshInstance3D.new()
	mi.mesh = m
	return mi

func _multi(mesh: Mesh, xfs: Array) -> MultiMeshInstance3D:
	var mm := MultiMesh.new()
	mm.transform_format = MultiMesh.TRANSFORM_3D
	mm.mesh = mesh
	mm.instance_count = xfs.size()
	for i in xfs.size():
		mm.set_instance_transform(i, xfs[i])
	var mi := MultiMeshInstance3D.new()
	mi.multimesh = mm
	return mi

## Grass and flowers: each 26 m square is one mesh, so one draw call.
func _meadow(small: Dictionary) -> void:
	var cells := {}
	for kind in small:
		var arr: Array = _model(kind).surface_get_arrays(0)
		var tint := Color(0.66, 0.88, 0.42) if kind == "grass" else Color(0.66, 0.66, 0.66)
		for x in small[kind]:
			var k := Vector2i(floori(x.origin.x / 26.0), floori(x.origin.z / 26.0))
			if not cells.has(k):
				cells[k] = _bin()
			_put(cells[k], arr, x, Vector3((k.x + 0.5) * 26.0, 0, (k.y + 0.5) * 26.0), tint, true)
	for k in cells:
		var mi := _binned(cells[k])
		mi.name = "Grass_%d_%d" % [k.x, k.y]
		mi.position = Vector3((k.x + 0.5) * 26.0, 0, (k.y + 0.5) * 26.0)
		mi.visibility_range_end = 62.0
		mi.visibility_range_end_margin = 4.0
		mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		root.add_child(mi)

# ------------------------------------------------------------------ sea

func _sea() -> void:
	var pm := PlaneMesh.new()
	pm.size = Vector2(6000, 6000)
	var m := ShaderMaterial.new()
	m.shader = load("res://scripts/water.gdshader")
	m.set_shader_parameter("ripple", load("res://textures/real/ripple.png"))
	m.set_shader_parameter("sun_dir", world.sun_dir())
	var mi := MeshInstance3D.new()
	mi.name = "Sea"
	mi.mesh = pm
	mi.material_override = m
	root.add_child(mi)

func _far_islands() -> void:
	# hazy green headlands on the horizon
	var n := FastNoiseLite.new()
	n.seed = 31
	n.frequency = 0.02
	for i in 5:
		var mb := MB.new()
		var a := TAU * i / 5.0 + 0.4
		var c := Vector3(cos(a), 0, sin(a)) * rng.randf_range(850, 1150)
		var side := Vector3(-sin(a), 0, cos(a))
		var w := rng.randf_range(120, 230)
		var hgt := rng.randf_range(26, 60)
		var last := Vector3.ZERO
		for k in 29:
			var t := k / 28.0 * 2.0 - 1.0
			var h := hgt * (1.0 - t * t) * (0.7 + 0.6 * absf(n.get_noise_2d(k * 14.0, i * 90.0)))
			var p := c + side * t * w + Vector3.UP * maxf(h, -1.0)
			if k:
				var fr := Vector3(p.x, -2, p.z) - Vector3(cos(a), 0, sin(a)) * 70.0
				var fl := Vector3(last.x, -2, last.z) - Vector3(cos(a), 0, sin(a)) * 70.0
				mb.quad(fl, fr, p, last, Color(0.24, 0.34, 0.22), (Vector3.UP - Vector3(cos(a), 0, sin(a))).normalized())
			last = p
		var mi := mb.node(null, false)
		mi.name = "Headland%d" % i
		root.add_child(mi)

# ------------------------------------------------------------------ the painted ground

func _paint_ground(ground: Node3D) -> void:
	var mat := ShaderMaterial.new()
	mat.shader = load("res://scripts/bake_ground.gdshader")
	for k in ["grass", "sand", "rock", "gravel"]:
		var im := Image.load_from_file("res://tools/blender/out/%s.png" % k)
		im.generate_mipmaps()
		mat.set_shader_parameter(k, ImageTexture.create_from_image(im))
	var nt := NoiseTexture2D.new()
	nt.width = 512
	nt.height = 512
	nt.seamless = true
	nt.generate_mipmaps = true
	var fn := FastNoiseLite.new()
	fn.frequency = 0.012
	fn.fractal_octaves = 5
	nt.noise = fn
	mat.set_shader_parameter("noise", nt)
	await nt.changed
	var keep := {}
	for mi in ground.get_children():
		mi.material_override = mat
	# only the ground is seen; everything else just casts its shadow
	for gi in root.find_children("*", "GeometryInstance3D", true, false):
		if gi.get_parent() == ground:
			continue
		keep[gi] = [gi.cast_shadow, gi.visible, gi.visibility_range_begin, gi.visibility_range_end]
		var nm := String(gi.name)
		if nm == "Sea" or nm.begins_with("Headland") or nm.begins_with("TreesFar") or gi.cast_shadow == GeometryInstance3D.SHADOW_CASTING_SETTING_OFF:
			gi.visible = false
		else:
			gi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_SHADOWS_ONLY
			gi.visibility_range_begin = 0.0
			gi.visibility_range_end = 0.0
	# sun plus seven sky lights: real soft shade under trees and eaves
	var old_mode := world.env.background_mode
	world.env.background_mode = Environment.BG_COLOR
	world.env.background_color = Color.BLACK
	world.env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	world.env.ambient_light_color = Color(0.6, 0.72, 0.9)
	world.env.ambient_light_energy = 0.07
	world.env.fog_enabled = false
	var lights: Array[DirectionalLight3D] = []
	var up := 0.0
	for i in 7:
		var l := DirectionalLight3D.new()
		var a := i * 2.399
		var el := asin(sqrt((i + 0.7) / 7.4))
		l.rotation = Vector3(-el, a, 0)
		l.light_color = Color(0.66, 0.80, 1.0)
		l.light_energy = 0.115
		up += 0.115 * sin(el)
		_shadowed(l, 2.5)
		world.add_child(l)
		lights.append(l)
	world.sun.light_energy = 0.84
	_shadowed(world.sun, 0.7)
	RenderingServer.directional_shadow_atlas_set_size(8192, true)
	RenderingServer.directional_soft_shadow_filter_set_quality(RenderingServer.SHADOW_QUALITY_SOFT_HIGH)
	var res := MAP / TILES
	var span := Terrain.SIZE / TILES
	var vp := SubViewport.new()
	vp.size = Vector2i(res, res)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	vp.world_3d = g.get_viewport().world_3d
	vp.msaa_3d = Viewport.MSAA_4X
	g.add_child(vp)
	var cam := Camera3D.new()
	cam.projection = Camera3D.PROJECTION_ORTHOGONAL
	cam.size = span
	cam.near = 1.0
	cam.far = 170.0
	vp.add_child(cam)
	cam.current = true
	var out := Image.create(MAP, MAP, false, Image.FORMAT_RGB8)
	for j in TILES:
		for i in TILES:
			cam.global_transform = Transform3D(Basis(Vector3.RIGHT, Vector3.FORWARD, Vector3.UP), Vector3(Terrain.MIN_X + (i + 0.5) * span, 125.0, Terrain.MIN_Z + (j + 0.5) * span))
			for f in 4:
				await get_tree().process_frame
			await RenderingServer.frame_post_draw
			var im := vp.get_texture().get_image()
			im.convert(Image.FORMAT_RGB8)
			out.blit_rect(im, Rect2i(0, 0, res, res), Vector2i(i * res, j * res))
	out.save_png("res://baked/ground_map.png")
	for l in lights:
		l.queue_free()
	vp.queue_free()
	for gi in keep:
		gi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		gi.visible = keep[gi][1]
		gi.visibility_range_begin = keep[gi][2]
		gi.visibility_range_end = keep[gi][3]
	for mi in ground.get_children():
		mi.material_override = null
		mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	world.env.background_mode = old_mode

func _shadowed(l: DirectionalLight3D, angle: float) -> void:
	l.shadow_enabled = true
	l.directional_shadow_mode = DirectionalLight3D.SHADOW_ORTHOGONAL
	l.directional_shadow_max_distance = 170.0
	l.shadow_bias = 0.08
	l.shadow_normal_bias = 1.5
	l.shadow_blur = angle

func _depth_map() -> void:
	var im := Image.create(1024, 1024, false, Image.FORMAT_L8)
	for y in 1024:
		for x in 1024:
			var h := Terrain.height(Terrain.MIN_X + (x + 0.5) / 1024.0 * Terrain.SIZE, Terrain.MIN_Z + (y + 0.5) / 1024.0 * Terrain.SIZE)
			im.set_pixel(x, y, Color(clampf((h + 12.0) / 16.0, 0.0, 1.0), 0, 0))
	im.save_png("res://baked/depth_map.png")

# ------------------------------------------------------------------ clouds

func _noise3(kind: int, freq: float, octaves: int) -> Texture3D:
	var t := NoiseTexture3D.new()
	t.width = 96
	t.height = 96
	t.depth = 96
	t.seamless = true
	t.seamless_blend_skirt = 0.25
	var n := FastNoiseLite.new()
	n.noise_type = kind
	n.frequency = freq
	n.fractal_octaves = octaves
	n.seed = 14
	if kind == FastNoiseLite.TYPE_CELLULAR:
		n.cellular_return_type = FastNoiseLite.RETURN_DISTANCE
		n.fractal_type = FastNoiseLite.FRACTAL_NONE
	t.noise = n
	return t

func _clouds() -> void:
	var W := 3072
	var H := 768
	var m := ShaderMaterial.new()
	m.shader = load("res://scripts/bake_clouds.gdshader")
	var a := _noise3(FastNoiseLite.TYPE_SIMPLEX_SMOOTH, 0.035, 4)
	var b := _noise3(FastNoiseLite.TYPE_CELLULAR, 0.075, 1)
	await a.changed
	await b.changed
	m.set_shader_parameter("shape", a)
	m.set_shader_parameter("puff", b)
	m.set_shader_parameter("sun", world.sun_dir())
	var tile := Vector2i(384, 96)
	var vp := SubViewport.new()
	vp.size = tile
	vp.disable_3d = true
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	g.add_child(vp)
	var r := ColorRect.new()
	r.size = Vector2(W, H)
	r.material = m
	vp.add_child(r)
	var out := Image.create(W, H, false, Image.FORMAT_RG8)
	for j in H / tile.y:
		for i in W / tile.x:
			r.position = -Vector2(i * tile.x, j * tile.y)
			await get_tree().process_frame
			await RenderingServer.frame_post_draw
			var im := vp.get_texture().get_image()
			im.convert(Image.FORMAT_RG8)
			out.blit_rect(im, Rect2i(Vector2i.ZERO, tile), Vector2i(i * tile.x, j * tile.y))
	var prev := out.duplicate()
	prev.convert(Image.FORMAT_RGB8)
	prev.save_jpg(OS.get_environment("TEMP") + "/clouds.jpg")
	ResourceSaver.save(ImageTexture.create_from_image(out), "res://baked/clouds.res", ResourceSaver.FLAG_COMPRESS)
	_step("clouds")

# ------------------------------------------------------------------ small things

## Sounds, music, picture signs and train cars, so nothing is made at start-up.
func _assets() -> void:
	for nm in ["loco", "tender", "coach", "wagon"]:
		ResourceSaver.save(Train.merge_model(nm), "res://baked/%s.res" % nm, ResourceSaver.FLAG_COMPRESS)
	for nm in ["bunny", "turtle", "giraffe", "sheep", "cow", "chick", "seaturtle", "crab", "plane", "plane_prop", "rocket", "colorado", "cabin", "snowman", "baubles", "pine1", "pine2", "pine1_far", "pine2_far", "poppies", "daisies"]:
		var m: Mesh = Look.mesh(nm).duplicate()
		for k in m.get_surface_count():
			m.surface_set_material(k, null)
		ResourceSaver.save(m, "res://baked/mesh_%s.res" % nm, ResourceSaver.FLAG_COMPRESS)
	for f in ["gemini/buggy", "gemini/ramp", "gemini/prize_crate", "nature/rock_largeA", "nature/rock_largeC", "nature/stone_largeB", "nature/log_large"]:
		var k := Kit.simplify("res://models/%s.glb" % f)
		_own(k, k)
		var ks := PackedScene.new()
		ks.pack(k)
		ResourceSaver.save(ks, Kit.baked_path(f), ResourceSaver.FLAG_COMPRESS)
		k.free()
	_strands()
	var sfx := Sfx.new()
	sfx.synth()
	for k in sfx.streams:
		ResourceSaver.save(sfx.streams[k], "res://baked/snd_%s.res" % k, ResourceSaver.FLAG_COMPRESS)
	sfx.free()
	Icons.setup(g)
	for i in 4:
		await get_tree().process_frame
	await RenderingServer.frame_post_draw
	for i in Icons._tex:
		var im: Image = Icons._tex[i].get_image()
		im.save_png("res://baked/icon_%s.png" % i.replace(":", "-"))
	_step("sounds, icons, train")

## Seen from above: thousands of hairs, brighter towards each tip.
func _strands() -> void:
	const N := 256
	var im := Image.create(N, N, false, Image.FORMAT_L8)
	im.fill(Color(0.02, 0.02, 0.02))
	for k in 2600:
		var c := Vector2(rng.randf(), rng.randf()) * N
		var len := rng.randf_range(0.45, 1.0)
		var r := rng.randf_range(2.6, 4.2)
		for y in range(int(-r) - 1, int(r) + 2):
			for x in range(int(-r) - 1, int(r) + 2):
				var q := Vector2i(posmod(int(c.x) + x, N), posmod(int(c.y) + y, N))
				var v := len * (1.0 - pow(Vector2(x, y).length() / r, 1.4))
				if v > im.get_pixelv(q).r:
					im.set_pixelv(q, Color(v, v, v))
	im.save_png("res://baked/strands.png")

# ------------------------------------------------------------------ save

func _save(tracks: Tracks) -> void:
	var f := FileAccess.open("res://baked/island.bin", FileAccess.WRITE)
	f.store_var({"heights": Terrain.heights, "corridor": Terrain.corridor, "tracks": tracks.dump(), "animals": places.animal_spots, "balloons": places.balloon_spot, "smoke": places.smoke_spot, "pad": places.rocket_pad})
	f.close()
	# strip scripts and anything the game makes itself
	tracks.set_script(null)
	places.set_script(null)
	_strip(root)
	_own(root, root)
	var ps := PackedScene.new()
	ps.pack(root)
	ResourceSaver.save(ps, "res://baked/island.scn", ResourceSaver.FLAG_COMPRESS)
	var count := root.find_children("*", "GeometryInstance3D", true, false).size()
	print("[bake] %d objects" % count)

func _own(n: Node, top: Node) -> void:
	for c in n.get_children():
		c.owner = top
		if c.scene_file_path != "":
			c.scene_file_path = ""
		_own(c, top)

## Drop the models' own unused materials, which the TV would otherwise have to
## prepare, and complain about anything not using the shared ones.
func _strip(n: Node) -> void:
	for gi in n.find_children("*", "GeometryInstance3D", true, false):
		var m: Mesh = gi.mesh if gi is MeshInstance3D else (gi.multimesh.mesh if gi is MultiMeshInstance3D else null)
		if m == null:
			continue
		for k in m.get_surface_count():
			if gi.material_override:
				if m is ArrayMesh:
					m.surface_set_material(k, null)
			elif not m.surface_get_material(k) is ShaderMaterial:
				push_error("unshared material on %s" % gi.name)
