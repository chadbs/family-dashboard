class_name World
extends Node3D
## Builds the island: sky and sun, sea, ground, railway, trees, flowers,
## rocks and clouds. Places (stations, the town, the farm...) are added by
## Places (places.gd) on top.

var tracks: Tracks
var sun: DirectionalLight3D
var env: Environment
var sky_mat: ShaderMaterial
var clouds: Array[Node3D] = []
var clear_zones: Array = []   # [Vector2 centre, radius]: keep trees out
var rng := RandomNumberGenerator.new()

func build() -> void:
	rng.seed = 12345
	_environment()
	tracks = Tracks.new()
	tracks.name = "Tracks"
	tracks.build()
	print("[t]  tracks ", Time.get_ticks_msec())
	Terrain.carve(tracks.carve_samples())
	print("[t]  carve ", Time.get_ticks_msec())
	var ground := Node3D.new()
	ground.name = "Ground"
	add_child(ground)
	Terrain.build_mesh(ground)
	print("[t]  ground ", Time.get_ticks_msec())
	add_child(tracks)
	tracks.build_meshes()
	print("[t]  railmesh ", Time.get_ticks_msec())
	_water()

## Trees, flowers, grass and rocks. Placing ~2000 of them is slow in
## GDScript (worse in a phone browser), so the finished forest is saved by
## tools/bake.sh as a scene, one for the light profile and one full.
func populate() -> void:
	var path := "res://baked/populated_%s.scn" % ("low" if G.low() else "high")
	if not G.baking() and ResourceLoader.exists(path):
		add_child(load(path).instantiate())
		_far_islands()
		return
	var before := get_child_count()
	_trees()
	_flowers()
	_rocks()
	if G.baking():
		var kids := get_children().slice(before)
		var holder := Node3D.new()
		holder.name = "Populated"
		add_child(holder)
		for k in kids:
			k.reparent(holder)
			k.owner = holder
		var ps := PackedScene.new()
		ps.pack(holder)
		ResourceSaver.save(ps, path)
	_far_islands()

# ------------------------------------------------------------------ sky

func _environment() -> void:
	env = Environment.new()
	env.background_mode = Environment.BG_SKY
	var sky := Sky.new()
	sky_mat = ShaderMaterial.new()
	sky_mat.shader = load("res://scripts/sky.gdshader")
	var cn := NoiseTexture2D.new()
	cn.width = 512
	cn.height = 512
	cn.seamless = true
	var cf := FastNoiseLite.new()
	cf.frequency = 0.008
	cf.fractal_octaves = 5
	cn.noise = cf
	sky_mat.set_shader_parameter("clouds", cn)
	sky.sky_material = sky_mat
	sky.radiance_size = Sky.RADIANCE_SIZE_64
	env.sky = sky
	env.ambient_light_source = Environment.AMBIENT_SOURCE_SKY
	env.ambient_light_energy = 0.55
	env.ambient_light_sky_contribution = 0.75
	env.ambient_light_color = Color(1.0, 0.95, 0.88)
	env.reflected_light_source = Environment.REFLECTION_SOURCE_SKY
	env.tonemap_mode = Environment.TONE_MAPPER_AGX
	env.tonemap_exposure = 1.15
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
	sun.light_energy = 1.6
	sun.light_color = Color(1.0, 0.93, 0.8)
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
	var green_m := {"MapleTree_Leaves": "res://models/trees/MapleTree_Leaves_Green.png"}
	var green_b := {"BirchTree_Leaves": "res://models/trees/BirchTree_Leaves_Green.png"}
	# kind -> [[model, retex, target height], ...]
	var variants := {
		"round": [["res://models/trees/MapleTree_1.gltf", green_m, 7.5], ["res://models/trees/MapleTree_2.gltf", green_m, 7.5],
			["res://models/trees/MapleTree_3.gltf", green_m, 8.0], ["res://models/trees/MapleTree_5.gltf", green_m, 8.0],
			["res://models/trees/BirchTree_2.gltf", green_b, 8.5], ["res://models/trees/BirchTree_3.gltf", green_b, 7.0]],
		"pine": [["res://models/nature/tree_pineTallA_detailed.glb", {}, 10.0], ["res://models/nature/tree_pineTallB_detailed.glb", {}, 9.0],
			["res://models/nature/tree_pineRoundC.glb", {}, 7.0]],
		"palm": [["res://models/gemini/tree_palm.glb", {}, 7.5], ["res://models/nature/tree_palmTall.glb", {}, 8.0]],
		"cherry": [["res://models/gemini/tree_cherry.glb", {}, 6.5]],
		"bush": [["res://models/trees/Bush_Large_Flowers.gltf", {}, 2.2], ["res://models/trees/Bush_Large.gltf", {}, 2.0], ["res://models/trees/Bush_Small_Flowers.gltf", {}, 1.6]],
		"autumn": [["res://models/trees/MapleTree_1.gltf", {}, 7.5], ["res://models/trees/BirchTree_1.gltf", {}, 6.5]],
	}
	var meshes := {}
	for k in variants:
		for v in variants[k]:
			var m := Kit.merged(v[0], v[1])
			var hgt := maxf(m.get_aabb().size.y, 0.1)
			meshes[v[0] + str(v[1])] = [m, v[2] / hgt]
	var groups := {}   # variant key -> [xfs, cols]
	var placed := 0
	for attempt in 9000:
		if placed > (650 if G.low() else 1000):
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
		if kind == "round" and rng.randf() < 0.08:
			kind = "autumn"
		var opts: Array = variants[kind]
		var v: Array = opts[rng.randi() % opts.size()]
		var key: String = v[0] + str(v[1])
		var s: float = meshes[key][1] * rng.randf_range(0.8, 1.2)
		var xf := Transform3D(Basis(Vector3.UP, rng.randf() * TAU).scaled(Vector3(s, s * rng.randf_range(0.92, 1.1), s)), Vector3(x, h - 0.15, z))
		if not groups.has(key):
			groups[key] = [[], []]
		groups[key][0].append(xf)
		placed += 1
	for key in groups:
		_chunked(meshes[key][0], groups[key][0], [], 90.0, 330.0, true, "Trees")

func _flowers() -> void:
	var flower_models := ["res://models/trees/Flower_1_Clump.gltf", "res://models/trees/Flower_2_Clump.gltf", "res://models/trees/Flower_3_Clump.gltf", "res://models/trees/Flower_4_Clump.gltf", "res://models/trees/Flower_5_Clump.gltf"]
	var grass_models := ["res://models/trees/Grass_Large.gltf", "res://models/trees/Grass_Small.gltf"]
	var fbins := {}
	var lowq := G.low()
	var gbins := {}
	var fx := []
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
		if rng.randf() < 0.35:
			if fx.size() < (1400 if lowq else 2600):
				var s := rng.randf_range(1.6, 2.6)
				var m: String = flower_models[rng.randi() % flower_models.size()]
				if not fbins.has(m):
					fbins[m] = []
				fbins[m].append(Transform3D(Basis(Vector3.UP, rng.randf() * TAU).scaled(Vector3(s, s, s)), Vector3(x, h - 0.05, z)))
				fx.append(1)
		elif gx.size() < (2200 if lowq else 4000):
			var s := rng.randf_range(2.0, 3.4)
			var m: String = grass_models[rng.randi() % grass_models.size()]
			if not gbins.has(m):
				gbins[m] = []
			gbins[m].append(Transform3D(Basis(Vector3.UP, rng.randf() * TAU).scaled(Vector3(s, s * rng.randf_range(0.8, 1.3), s)), Vector3(x, h - 0.05, z)))
			gx.append(1)
	for m in fbins:
		_chunked(Kit.merged(m), fbins[m], [], 50.0, 90.0, false, "Flowers")
	for m in gbins:
		_chunked(_wind(Kit.merged(m)), gbins[m], [], 50.0, 75.0, false, "Grass")

## Grass that sways: swap each surface to the wind shader (keeps its texture).
func _wind(src: ArrayMesh) -> ArrayMesh:
	var m := src.duplicate() as ArrayMesh
	var sh := load("res://scripts/wind.gdshader")
	for i in m.get_surface_count():
		var old := m.surface_get_material(i) as BaseMaterial3D
		var sm := ShaderMaterial.new()
		sm.shader = sh
		if old and old.albedo_texture:
			sm.set_shader_parameter("tex", old.albedo_texture)
		sm.set_shader_parameter("tint", old.albedo_color if old else Color(1, 1, 1))
		m.surface_set_material(i, sm)
	return m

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
	var models := ["res://models/nature/rock_largeA.glb", "res://models/nature/rock_largeC.glb", "res://models/nature/rock_largeE.glb",
		"res://models/nature/stone_largeB.glb", "res://models/nature/rock_tallB.glb", "res://models/nature/stone_smallFlatA.glb"]
	var bins := {}
	var n := 0
	for attempt in 1400:
		var x := rng.randf_range(-300, 300)
		var z := rng.randf_range(-360, 260)
		var h := Terrain.height(x, z)
		if h < 0.5 or Terrain.near_track(x, z) > 0.0 or clear_at(Vector2(x, z), 0):
			continue
		var m: String = models[rng.randi() % models.size()]
		var s := rng.randf_range(2.5, 6.0)
		if not bins.has(m):
			bins[m] = []
		bins[m].append(Transform3D(Basis.from_euler(Vector3(0, rng.randf() * TAU, 0)).scaled(Vector3(s, s * rng.randf_range(0.7, 1.2), s)), Vector3(x, h - 0.3, z)))
		n += 1
		if n > 300:
			break
	for m in bins:
		_chunked(Kit.merged(m), bins[m], [], 120.0, 300.0, true, "Rocks")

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
