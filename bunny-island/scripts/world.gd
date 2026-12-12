class_name World
extends Node3D
## Builds the island: sky and sun, sea, ground, railway, trees, flowers,
## rocks and clouds. Places (stations, the town, the farm...) are added by
## Places (places.gd) on top.

var tracks: Tracks
var sun: DirectionalLight3D
var env: Environment
var sky_mat: ProceduralSkyMaterial
var clouds: Array[Node3D] = []
var clear_zones: Array = []   # [Vector2 centre, radius]: keep trees out
var rng := RandomNumberGenerator.new()

func build() -> void:
	rng.seed = 12345
	_environment()
	tracks = Tracks.new()
	tracks.name = "Tracks"
	tracks.build()
	Terrain.carve(tracks.carve_samples())
	var ground := Node3D.new()
	ground.name = "Ground"
	add_child(ground)
	Terrain.build_mesh(ground)
	add_child(tracks)
	tracks.build_meshes()
	_water()

func populate() -> void:
	_trees()
	_flowers()
	_rocks()
	_clouds()
	_far_islands()

# ------------------------------------------------------------------ sky

func _environment() -> void:
	env = Environment.new()
	env.background_mode = Environment.BG_SKY
	var sky := Sky.new()
	sky_mat = ProceduralSkyMaterial.new()
	sky_mat.sky_top_color = Color(0.30, 0.56, 0.95)
	sky_mat.sky_horizon_color = Color(0.74, 0.87, 0.99)
	sky_mat.ground_bottom_color = Color(0.18, 0.42, 0.66)
	sky_mat.ground_horizon_color = Color(0.74, 0.87, 0.99)
	sky_mat.sky_curve = 0.12
	sky_mat.sun_angle_max = 25.0
	sky.sky_material = sky_mat
	sky.radiance_size = Sky.RADIANCE_SIZE_64
	env.sky = sky
	env.ambient_light_source = Environment.AMBIENT_SOURCE_SKY
	env.ambient_light_energy = 1.0
	env.reflected_light_source = Environment.REFLECTION_SOURCE_SKY
	env.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	env.tonemap_exposure = 1.05
	env.glow_enabled = true
	env.glow_intensity = 0.35
	env.glow_bloom = 0.04
	env.glow_hdr_threshold = 1.1
	env.fog_enabled = true
	env.fog_light_color = Color(0.76, 0.87, 0.98)
	env.fog_density = 0.0011
	env.fog_aerial_perspective = 0.35
	env.fog_sky_affect = 0.0
	env.adjustment_enabled = true
	env.adjustment_saturation = 1.12
	env.adjustment_contrast = 1.04
	var we := WorldEnvironment.new()
	we.environment = env
	add_child(we)
	sun = DirectionalLight3D.new()
	sun.name = "Sun"
	sun.rotation = Vector3(deg_to_rad(-48), deg_to_rad(-38), 0)
	sun.light_energy = 1.25
	sun.light_color = Color(1.0, 0.96, 0.88)
	sun.shadow_enabled = true
	sun.directional_shadow_mode = DirectionalLight3D.SHADOW_PARALLEL_2_SPLITS
	sun.directional_shadow_max_distance = 120.0
	sun.directional_shadow_split_1 = 0.25
	sun.shadow_bias = 0.06
	sun.shadow_normal_bias = 1.2
	sun.shadow_blur = 1.5
	add_child(sun)

func _water() -> void:
	var pm := PlaneMesh.new()
	pm.size = Vector2(3000, 3000)
	pm.subdivide_width = 0
	pm.subdivide_depth = 0
	var sh := ShaderMaterial.new()
	sh.shader = load("res://scripts/water.gdshader")
	sh.set_shader_parameter("heightmap", Terrain.height_texture())
	sh.set_shader_parameter("bounds", Vector4(Terrain.MIN_X, Terrain.MIN_Z, Terrain.SIZE, Terrain.SIZE))
	var mi := MeshInstance3D.new()
	mi.mesh = pm
	mi.material_override = sh
	mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	mi.name = "Sea"
	add_child(mi)

# ------------------------------------------------------------------ nature

func clear_at(p: Vector2, r: float) -> bool:
	for z in clear_zones:
		if p.distance_to(z[0]) < z[1]:
			return true
	return false

func _slope(x: float, z: float) -> float:
	var a := Terrain.height(x + 2, z) - Terrain.height(x - 2, z)
	var b := Terrain.height(x, z + 2) - Terrain.height(x, z - 2)
	return Vector2(a, b).length() / 4.0

static func tree_mesh(kind: String) -> ArrayMesh:
	var m := MB.new()
	var bark := Color(0.52, 0.36, 0.24)
	match kind:
		"round":
			m.cyl(Vector3(0, 1.4, 0), 0.32, 2.8, bark, 7)
			m.ball(Vector3(0, 4.2, 0), Vector3(4.2, 3.8, 4.2), Color(0.36, 0.68, 0.28), 9)
			m.ball(Vector3(1.2, 3.4, 0.6), Vector3(2.6, 2.4, 2.6), Color(0.42, 0.74, 0.30), 6)
			m.ball(Vector3(-1.0, 3.6, -0.7), Vector3(2.8, 2.6, 2.8), Color(0.32, 0.62, 0.26), 6)
			m.ball(Vector3(0.2, 5.5, 0.1), Vector3(2.4, 2.0, 2.4), Color(0.46, 0.78, 0.34), 7)
		"pine":
			m.cyl(Vector3(0, 1.0, 0), 0.3, 2.0, bark, 6)
			m.cone(Vector3(0, 3.0, 0), 2.3, 3.4, Color(0.18, 0.48, 0.32), 7)
			m.cone(Vector3(0, 4.7, 0), 1.85, 3.0, Color(0.22, 0.54, 0.35), 7)
			m.cone(Vector3(0, 6.3, 0), 1.3, 2.6, Color(0.26, 0.6, 0.38), 7)
		"palm":
			var top := Vector3(0.9, 6.6, 0)
			for k in 6:
				var a := Vector3(0.9 * pow(k / 6.0, 2.0), k * 1.1, 0)
				var b := Vector3(0.9 * pow((k + 1) / 6.0, 2.0), (k + 1) * 1.1, 0)
				m.rod(a, b, 0.28 - k * 0.02, Color(0.66, 0.5, 0.34) if k % 2 == 0 else Color(0.58, 0.43, 0.29), 7)
			for k in 7:
				var ang := TAU * k / 7.0
				var d := Vector3(cos(ang), 0, sin(ang))
				m.ball(top + d * 1.9 + Vector3(0, -0.5, 0), Vector3(4.2, 0.35, 1.1), Color(0.3, 0.68, 0.28), 8, Vector3(0, -ang, -0.35))
			m.ball(top + Vector3(0, -0.4, 0.3), Vector3(0.5, 0.5, 0.5), Color(0.45, 0.32, 0.18), 6)
			m.ball(top + Vector3(0.3, -0.45, -0.25), Vector3(0.5, 0.5, 0.5), Color(0.45, 0.32, 0.18), 6)
		"cherry":
			m.cyl(Vector3(0, 1.3, 0), 0.3, 2.6, Color(0.45, 0.3, 0.26), 7)
			m.ball(Vector3(0, 4.0, 0), Vector3(4.4, 3.4, 4.4), Color(1.0, 0.72, 0.84), 9)
			m.ball(Vector3(1.3, 3.3, 0.4), Vector3(2.6, 2.2, 2.6), Color(1.0, 0.8, 0.9), 6)
			m.ball(Vector3(-1.1, 3.5, -0.6), Vector3(2.8, 2.4, 2.8), Color(0.98, 0.66, 0.8), 6)
		"bush":
			m.ball(Vector3(0, 0.6, 0), Vector3(2.0, 1.4, 2.0), Color(0.34, 0.64, 0.28), 6)
			m.ball(Vector3(0.7, 0.5, 0.3), Vector3(1.3, 1.0, 1.3), Color(0.4, 0.7, 0.3), 7)
			m.ball(Vector3(-0.3, 0.9, 0.5), Vector3(0.35, 0.35, 0.35), Color(1, 0.4, 0.5), 6)
			m.ball(Vector3(0.5, 0.95, -0.4), Vector3(0.35, 0.35, 0.35), Color(1, 0.4, 0.5), 6)
	return m.mesh()

func _multimesh(mesh: Mesh, xfs: Array, cols: Array, shadows := true, nm := "") -> MultiMeshInstance3D:
	var mm := MultiMesh.new()
	mm.transform_format = MultiMesh.TRANSFORM_3D
	mm.use_colors = not cols.is_empty()
	mm.mesh = mesh
	mm.instance_count = xfs.size()
	for i in xfs.size():
		mm.set_instance_transform(i, xfs[i])
		if mm.use_colors:
			mm.set_instance_color(i, cols[i])
	var mi := MultiMeshInstance3D.new()
	mi.multimesh = mm
	mi.name = nm
	mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON if shadows else GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(mi)
	return mi

## Trees go in groups by area so the camera can skip the ones behind it.
func _trees() -> void:
	var noise := FastNoiseLite.new()
	noise.seed = 99
	noise.frequency = 0.012
	var kinds := ["round", "pine", "palm", "cherry", "bush"]
	var meshes := {}
	for k in kinds:
		meshes[k] = tree_mesh(k)
	var groups := {}   # "kind:cx:cz" -> [xfs, cols]
	var placed := 0
	for attempt in 9000:
		if placed > 1500:
			break
		var x := rng.randf_range(Terrain.MIN_X + 10, Terrain.MIN_X + Terrain.SIZE - 10)
		var z := rng.randf_range(Terrain.MIN_Z + 10, Terrain.MIN_Z + Terrain.SIZE - 10)
		var h := Terrain.height(x, z)
		if h < 2.0 or h > 46.0:
			continue
		if Terrain.near_track(x, z) > 0.0:
			continue
		var p := Vector2(x, z)
		if clear_at(p, 0):
			continue
		if _slope(x, z) > 0.75:
			continue
		var dens := noise.get_noise_2d(x, z)
		var r := p.length()
		var coast := Terrain.coast_r(atan2(z, x))
		var kind := "round"
		if h < 4.5 and r > coast - 45.0:
			kind = "palm"
			if rng.randf() > 0.55:
				continue
		elif h > 15.0 or z < -165.0:
			kind = "pine"
			if dens < -0.35 or rng.randf() > 0.75:
				continue
		elif p.distance_to(Vector2(70, 30)) < 38.0:
			kind = "cherry"
		else:
			if dens < 0.05 and rng.randf() > 0.12:
				continue
			if rng.randf() < 0.18:
				kind = "bush"
		var s := rng.randf_range(0.8, 1.25)
		if kind == "pine":
			s *= 1.2
		var xf := Transform3D(Basis(Vector3.UP, rng.randf() * TAU).scaled(Vector3(s, s * rng.randf_range(0.9, 1.15), s)), Vector3(x, h - 0.2, z))
		var tint := Color.from_hsv(rng.randf_range(-0.03, 0.04), rng.randf_range(0.0, 0.12), rng.randf_range(0.88, 1.0))
		var key := kind
		if not groups.has(key):
			groups[key] = [[], []]
		groups[key][0].append(xf)
		groups[key][1].append(tint)
		placed += 1
	for key in groups:
		var kind: String = key.split(":")[0]
		_chunked(meshes[kind], groups[key][0], groups[key][1], 80.0, 340.0, true, "Trees_" + key)

func _flowers() -> void:
	# kept tiny: thousands of these are drawn, so every triangle counts
	var fm := MB.new()
	fm.cone(Vector3(0, 0.25, 0), 0.05, 0.5, Color(0.3, 0.6, 0.25), 3)
	fm.cyl(Vector3(0, 0.55, 0), 0.24, 0.07, Color(1, 1, 1), 6)
	fm.cyl(Vector3(0, 0.58, 0), 0.09, 0.07, Color(1.0, 0.85, 0.2), 4)
	var gm := MB.new()
	for k in 3:
		var a := TAU * k / 3.0 + 0.3
		gm.cone(Vector3(cos(a) * 0.12, 0.3, sin(a) * 0.12), 0.08, 0.65, Color(0.36, 0.66, 0.28), 3, Vector3(sin(a) * 0.3, 0, cos(a) * 0.3))
	var palette := [Color(1, 0.45, 0.55), Color(1, 0.95, 0.5), Color(0.75, 0.55, 1), Color(1, 1, 1), Color(1, 0.6, 0.3), Color(0.5, 0.75, 1)]
	var fx := []
	var fc := []
	var gx := []
	for attempt in 14000:
		var x := rng.randf_range(-260, 260)
		var z := rng.randf_range(-260, 240)
		var h := Terrain.height(x, z)
		if h < 2.2 or h > 30.0:
			continue
		var nt := Terrain.near_track(x, z)
		if nt > 0.35:
			continue
		if _slope(x, z) > 0.6:
			continue
		var s := rng.randf_range(0.8, 1.5)
		var xf := Transform3D(Basis(Vector3.UP, rng.randf() * TAU).scaled(Vector3(s, s, s)), Vector3(x, h, z))
		if rng.randf() < 0.45:
			if fx.size() < 3500:
				fx.append(xf)
				fc.append(palette[rng.randi() % palette.size()])
		elif gx.size() < 3500:
			gx.append(xf)
	_chunked(fm.mesh(), fx, fc, 50.0, 95.0, false, "Flowers")
	_chunked(gm.mesh(), gx, [], 50.0, 80.0, false, "Grass")

## Split instances into square chunks so far-away and off-screen ones are
## skipped, each chunk fading out past vis_end metres.
func _chunked(mesh: Mesh, xfs: Array, cols: Array, size: float, vis_end: float, shadows: bool, nm: String) -> void:
	var groups := {}
	for i in xfs.size():
		var o: Vector3 = xfs[i].origin
		var key := Vector2i(floori(o.x / size), floori(o.z / size))
		if not groups.has(key):
			groups[key] = [[], []]
		groups[key][0].append(xfs[i])
		if not cols.is_empty():
			groups[key][1].append(cols[i])
	for key in groups:
		var mi := _multimesh(mesh, groups[key][0], groups[key][1], shadows, "%s_%d_%d" % [nm, key.x, key.y])
		mi.visibility_range_end = vis_end
		mi.visibility_range_end_margin = 10.0
		mi.visibility_range_fade_mode = GeometryInstance3D.VISIBILITY_RANGE_FADE_DISABLED

func _rocks() -> void:
	var rm := MB.new()
	rm.ball(Vector3(0, 0.3, 0), Vector3(2.0, 1.4, 1.7), Color(0.66, 0.63, 0.6), 7)
	rm.ball(Vector3(0.8, 0.2, 0.5), Vector3(1.1, 0.8, 1.0), Color(0.6, 0.58, 0.56), 6)
	var xs := []
	var cs := []
	for attempt in 1200:
		var x := rng.randf_range(-300, 300)
		var z := rng.randf_range(-360, 260)
		var h := Terrain.height(x, z)
		if h < 0.5 or Terrain.near_track(x, z) > 0.0:
			continue
		var s := rng.randf_range(0.6, 2.4)
		xs.append(Transform3D(Basis.from_euler(Vector3(rng.randf() * 0.4, rng.randf() * TAU, 0)).scaled(Vector3(s, s, s)), Vector3(x, h - 0.3, z)))
		cs.append(Color.from_hsv(0.08, rng.randf_range(0.0, 0.15), rng.randf_range(0.85, 1.0)))
		if xs.size() > 260:
			break
	_multimesh(rm.mesh(), xs, cs, true, "Rocks")

func _clouds() -> void:
	for i in 16:
		var m := MB.new()
		var n := rng.randi_range(4, 7)
		for k in n:
			var s := rng.randf_range(9.0, 17.0)
			m.ball(Vector3(k * 7.0 - n * 3.5, rng.randf_range(-1, 3), rng.randf_range(-4, 4)), Vector3(s, s * 0.7, s * 0.8), Color(1, 1, 1), 10)
		var mi := m.node(null, false)
		mi.position = Vector3(rng.randf_range(-450, 450), rng.randf_range(80, 120), rng.randf_range(-500, 400))
		mi.rotation.y = rng.randf() * 0.6
		add_child(mi)
		clouds.append(mi)

func _far_islands() -> void:
	for i in 6:
		var m := MB.new()
		var a := TAU * i / 6.0 + 0.4
		var c := Vector3(cos(a), 0, sin(a)) * rng.randf_range(700, 950)
		for k in 4:
			var s := rng.randf_range(40, 90)
			m.ball(c + Vector3(rng.randf_range(-50, 50), -s * 0.15, rng.randf_range(-50, 50)), Vector3(s * 2.0, s * 0.6, s * 1.6), Color(0.4, 0.62, 0.42), 10)
		add_child(m.node(null, false))

func _process(delta: float) -> void:
	for c in clouds:
		c.position.x += delta * 2.5
		if c.position.x > 520:
			c.position.x = -520
