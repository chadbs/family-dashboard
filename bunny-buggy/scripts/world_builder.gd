class_name WorldBuilder
extends Node3D
## Builds Beach Buggy Racing 2-level PBR 3D worlds in native Godot 4.8 Vulkan:
## - 4-layer normal-mapped PBR splat terrain (sand, grass, dirt track, terracotta rock / moon)
## - Animated tropical Fresnel water shader with shoreline foam waves
## - ACES Filmic WorldEnvironment + HDR Glow/Bloom + Sky IBL Reflections + 2048px soft shadows
## - Blender 4.0 .glb landmarks, Jump Ramps, glowing Turbo Boost Pads, & spinning star coins!

const WORLD_SIZE := 240.0
const HALF := 120.0

var grid_n := 96
var world_def: Dictionary = {}
var height_grid := PackedFloat32Array()
var ramps: Array = []       # { pos: Vector3, dir: Vector3 }
var boost_pads: Array = []  # { pos: Vector3, mesh: Node3D }
var coins: Array = []       # { pos: Vector3, node: Node3D, active: bool, respawn: float }
var pad_rocket: Node3D = null
var pad_plane: Node3D = null
var plane_prop: Node3D = null
var lighthouse_beam: Node3D = null
var space_earth: Node3D = null
var space_iss: Node3D = null
var _sun: DirectionalLight3D = null
var _t := 0.0

func _hash2(x: float, z: float) -> float:
	var s := sin(x * 127.1 + z * 311.7) * 43758.5453
	return s - floorf(s)

func _vnoise(x: float, z: float) -> float:
	var ix := floorf(x)
	var iz := floorf(z)
	var fx := x - ix
	var fz := z - iz
	var ux := fx * fx * (3.0 - 2.0 * fx)
	var uz := fz * fz * (3.0 - 2.0 * fz)
	var a := _hash2(ix, iz)
	var b := _hash2(ix + 1.0, iz)
	var c := _hash2(ix, iz + 1.0)
	var d := _hash2(ix + 1.0, iz + 1.0)
	return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz

func _fbm(x: float, z: float) -> float:
	return _vnoise(x, z) * 0.65 + _vnoise(x * 2.1 + 11.3, z * 2.1 - 7.4) * 0.35

func raw_height(x: float, z: float) -> float:
	var wid: String = world_def.id
	var r := Vector2(x, z).length()
	if wid == "florida":
		var sea := smoothstep(34.0, 82.0, x + 8.0)
		var drop := smoothstep(74.0, 108.0, r)
		var pad := exp(-((x + 32.0) * (x + 32.0) + (z + 38.0) * (z + 38.0)) / (2.0 * 17.0 * 17.0)) * 2.6
		var dunes := (_fbm(x * 0.032 + 4.0, z * 0.032) - 0.48) * 2.6
		var road_flat := 1.0 - exp(-pow(r - 34.0, 2.0) / 56.0) * 0.72
		return (2.1 + dunes * road_flat + pad) * (1.0 - drop) - sea * 3.4 - drop * 6.0
	if wid == "michigan":
		var lake := smoothstep(28.0, 84.0, x + z * 0.18 + 14.0)
		var drop := smoothstep(74.0, 108.0, r)
		var bluff := exp(-((x - 30.0) * (x - 30.0) + (z + 46.0) * (z + 46.0)) / (2.0 * 24.0 * 24.0)) * 6.2
		var dunes := (_fbm(x * 0.03, z * 0.03) - 0.46) * 3.8
		var road_flat := 1.0 - exp(-pow(r - 34.0, 2.0) / 56.0) * 0.75
		return (2.2 + dunes * road_flat + bluff) * (1.0 - drop) - lake * 2.8 - drop * 5.8
	if wid == "arizona":
		var oasis := exp(-((x + 24.0) * (x + 24.0) + (z + 10.0) * (z + 10.0)) / (2.0 * 14.0 * 14.0)) * 2.8
		var rim := smoothstep(64.0, 104.0, r) * 14.0
		var roll := (_fbm(x * 0.03 + 9.0, z * 0.03) - 0.5) * 2.5
		return 1.6 + roll + rim - oasis
	if wid == "colorado":
		var lake := exp(-((x - 36.0) * (x - 36.0) + (z - 8.0) * (z - 8.0)) / (2.0 * 16.0 * 16.0)) * 3.2
		var rim := smoothstep(62.0, 106.0, r) * 18.0
		var roll := (_fbm(x * 0.028 + 15.0, z * 0.028) - 0.48) * 2.6
		var road_flat := 1.0 - exp(-pow(r - 34.0, 2.0) / 56.0) * 0.72
		return 1.8 + roll * road_flat + rim - lake
	# Space: sculpted lunar craters
	var h := 1.0 + (_fbm(x * 0.038, z * 0.038) - 0.5) * 2.4
	var craters := [
		Vector4(-30, -22, 14, 2.0), Vector4(34, -18, 16, 2.2),
		Vector4(-36, 26, 13, 1.8), Vector4(28, 28, 15, 2.1), Vector4(4, -44, 12, 1.6),
	]
	for cr: Vector4 in craters:
		var d: float = Vector2(x - cr.x, z - cr.y).length() / cr.z
		if d < 1.5:
			h += exp(-pow(d - 0.96, 2.0) / 0.07) * cr.w * 0.5 - exp(-d * d * 2.5) * cr.w
	return h + smoothstep(68.0, 104.0, r) * 7.5

func height_at(x: float, z: float) -> float:
	if height_grid.is_empty():
		return raw_height(x, z)
	var step := WORLD_SIZE / float(grid_n - 1)
	var fx := clampf((x + HALF) / step, 0.0, float(grid_n - 2))
	var fz := clampf((z + HALF) / step, 0.0, float(grid_n - 2))
	var ix := int(fx)
	var iz := int(fz)
	var ax := fx - ix
	var az := fz - iz
	var h00 := height_grid[iz * grid_n + ix]
	var h10 := height_grid[iz * grid_n + ix + 1]
	var h01 := height_grid[(iz + 1) * grid_n + ix]
	var h11 := height_grid[(iz + 1) * grid_n + ix + 1]
	return lerpf(lerpf(h00, h10, ax), lerpf(h01, h11, ax), az)

func build(wdef: Dictionary) -> void:
	world_def = wdef
	var is_web := OS.has_feature("web")
	grid_n = 64 if is_web else 96
	if is_web and get_viewport():
		get_viewport().msaa_3d = Viewport.MSAA_DISABLED
		get_viewport().scaling_3d_scale = 0.72
	_build_environment()
	_build_terrain_and_water()
	_build_landmarks_and_props()
	_build_track_toys()

func _build_environment() -> void:
	var wid: String = world_def.id
	var is_web := OS.has_feature("web")
	var is_compat := is_web or RenderingServer.get_current_rendering_method() == "gl_compatibility"
	var env := Environment.new()
	env.background_mode = Environment.BG_SKY
	var sky := Sky.new()
	sky.process_mode = Sky.PROCESS_MODE_QUALITY
	sky.radiance_size = Sky.RADIANCE_SIZE_64 if is_web else Sky.RADIANCE_SIZE_128
	if wid == "arizona":
		var pm := PanoramaSkyMaterial.new()
		pm.panorama = load("res://assets/textures/sky_sunset.jpg")
		sky.sky_material = pm
	elif wid == "space":
		var sm := ShaderMaterial.new()
		sm.shader = load("res://shaders/sky_space.gdshader")
		sky.sky_material = sm
	else:
		var sm := ShaderMaterial.new()
		sm.shader = load("res://shaders/sky_day.gdshader")
		if wid == "michigan":
			sm.set_shader_parameter("zenith_col", Color(0.08, 0.34, 0.78))
			sm.set_shader_parameter("horizon_col", Color(0.42, 0.74, 0.94))
		else:
			sm.set_shader_parameter("zenith_col", Color(0.05, 0.38, 0.86))
			sm.set_shader_parameter("horizon_col", Color(0.38, 0.78, 0.92))
		sky.sky_material = sm
	env.sky = sky
	env.ambient_light_source = Environment.AMBIENT_SOURCE_SKY
	env.ambient_light_energy = 0.24 if is_compat else 0.42
	env.reflected_light_source = Environment.REFLECTION_SOURCE_SKY

	# ACES Filmic + balanced exposure (rich saturated Beach Buggy 2 colors on both WebGL2 & Vulkan!)
	env.tonemap_mode = Environment.TONE_MAPPER_ACES
	env.tonemap_exposure = 0.72 if is_compat else 0.98
	env.glow_enabled = not is_web
	env.glow_intensity = 0.45
	env.glow_strength = 0.75
	env.glow_bloom = 0.18
	env.glow_hdr_threshold = 1.15
	env.adjustment_enabled = not is_web
	env.adjustment_saturation = 1.15
	env.adjustment_contrast = 1.05

	# Subtle warm aerial depth haze
	env.fog_enabled = true
	env.fog_density = 0.0018 if wid != "space" else 0.0006
	if wid == "arizona":
		env.fog_light_color = Color(0.88, 0.56, 0.36)
	elif wid == "space":
		env.fog_light_color = Color(0.06, 0.10, 0.24)
	else:
		env.fog_light_color = Color(0.46, 0.76, 0.94)

	var we := WorldEnvironment.new()
	we.environment = env
	add_child(we)

	# Crisp directional sun casting 2048px soft shadows on Shield TV (fast 1-cascade shadows on WebGL2)
	_sun = DirectionalLight3D.new()
	_sun.shadow_enabled = true
	_sun.shadow_bias = 0.04
	_sun.shadow_normal_bias = 1.4
	if is_web:
		_sun.directional_shadow_mode = DirectionalLight3D.SHADOW_ORTHOGONAL
		_sun.directional_shadow_max_distance = 75.0
	else:
		_sun.directional_shadow_max_distance = 130.0
	if wid == "arizona":
		_sun.light_color = Color(1.0, 0.80, 0.56)
		_sun.light_energy = 0.82 if is_compat else 1.35
		_sun.rotation_degrees = Vector3(-34, -48, 0)
	elif wid == "space":
		_sun.light_color = Color(0.96, 0.97, 1.0)
		_sun.light_energy = 0.78 if is_compat else 1.25
		_sun.rotation_degrees = Vector3(-42, 35, 0)
	else:
		_sun.light_color = Color(1.0, 0.94, 0.82)
		_sun.light_energy = 0.86 if is_compat else 1.38
		_sun.rotation_degrees = Vector3(-48, 36, 0)
	add_child(_sun)

func _build_terrain_and_water() -> void:
	var wid: String = world_def.id
	var step := WORLD_SIZE / float(grid_n - 1)
	height_grid.resize(grid_n * grid_n)
	for j in grid_n:
		for i in grid_n:
			var x := -HALF + i * step
			var z := -HALF + j * step
			height_grid[j * grid_n + i] = raw_height(x, z)

	var V := PackedVector3Array()
	var N := PackedVector3Array()
	var T := PackedFloat32Array()
	var C := PackedColorArray()
	var I := PackedInt32Array()
	V.resize(grid_n * grid_n)
	N.resize(grid_n * grid_n)
	T.resize(grid_n * grid_n * 4)
	C.resize(grid_n * grid_n)

	var himg := Image.create(grid_n, grid_n, false, Image.FORMAT_L8)

	for j in grid_n:
		for i in grid_n:
			var idx := j * grid_n + i
			var x := -HALF + i * step
			var z := -HALF + j * step
			var h := height_grid[idx]
			var hn := clampf((h + 12.0) / 32.0, 0.0, 1.0)
			himg.set_pixel(i, j, Color(hn, hn, hn))
			V[idx] = Vector3(x, h, z)

			var hl := height_grid[j * grid_n + maxi(i - 1, 0)]
			var hr := height_grid[j * grid_n + mini(i + 1, grid_n - 1)]
			var hd := height_grid[maxi(j - 1, 0) * grid_n + i]
			var hu := height_grid[mini(j + 1, grid_n - 1) * grid_n + i]
			var nrm := Vector3(hl - hr, 2.0 * step, hd - hu).normalized()
			N[idx] = nrm
			var tan_v := (Vector3.RIGHT - nrm * nrm.x).normalized()
			T[idx * 4] = tan_v.x; T[idx * 4 + 1] = tan_v.y; T[idx * 4 + 2] = tan_v.z; T[idx * 4 + 3] = 1.0

			# Compute 4-channel PBR splat weights (r=sand/moon, g=grass, b=road, a=rock/cliff)
			var r := Vector2(x, z).length()
			var on_road := exp(-pow(r - 34.0, 2.0) / 34.0)
			var steep := smoothstep(0.86, 0.62, nrm.y)
			var wr := 0.0; var wg := 0.0; var wb := 0.0; var wa := 0.0
			if wid == "florida":
				var beach := smoothstep(-6.0, 22.0, x)
				wr = maxf(beach, smoothstep(1.6, 0.2, h))
				wg = 1.0 - wr
				wb = on_road * 0.85 * smoothstep(0.3, 1.2, h)
				wa = steep * 0.6
			elif wid == "michigan":
				wr = smoothstep(1.8, 0.3, h)
				wg = 1.0 - wr
				wb = on_road * 0.88 * smoothstep(0.4, 1.3, h)
				wa = steep * 0.8
			elif wid == "arizona":
				wr = 0.72
				wg = exp(-((x + 24.0) * (x + 24.0) + (z + 10.0) * (z + 10.0)) / (2.0 * 16.0 * 16.0)) * 0.9
				wb = on_road * 0.72
				wa = maxf(steep * 1.4, smoothstep(3.2, 8.5, h))
			elif wid == "colorado":
				wr = smoothstep(1.2, 0.1, h) * 0.65
				wg = 1.0 - wr
				wb = on_road * 0.85 * smoothstep(0.4, 1.3, h)
				wa = maxf(steep * 1.2, smoothstep(5.5, 13.0, h))
			else:
				wr = 1.0
				wb = on_road * 0.35
				wa = steep * 0.85
			C[idx] = Color(wr, wg, wb, wa)

	for j in grid_n - 1:
		for i in grid_n - 1:
			var a := j * grid_n + i
			I.append(a); I.append(a + 1); I.append(a + grid_n)
			I.append(a + 1); I.append(a + grid_n + 1); I.append(a + grid_n)

	var arr := []
	arr.resize(Mesh.ARRAY_MAX)
	arr[Mesh.ARRAY_VERTEX] = V
	arr[Mesh.ARRAY_NORMAL] = N
	arr[Mesh.ARRAY_TANGENT] = T
	arr[Mesh.ARRAY_COLOR] = C
	arr[Mesh.ARRAY_INDEX] = I
	var mesh := ArrayMesh.new()
	mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arr)

	var mat := ShaderMaterial.new()
	mat.shader = load("res://shaders/terrain.gdshader")
	var base_name := "moon" if wid == "space" else "sand"
	mat.set_shader_parameter("tex_base", load("res://assets/textures/%s_alb.jpg" % base_name))
	mat.set_shader_parameter("nrm_base", load("res://assets/textures/%s_nrm.png" % base_name))
	mat.set_shader_parameter("tex_grass", load("res://assets/textures/grass_alb.jpg"))
	mat.set_shader_parameter("nrm_grass", load("res://assets/textures/grass_nrm.png"))
	mat.set_shader_parameter("tex_road", load("res://assets/textures/road_alb.jpg"))
	mat.set_shader_parameter("nrm_road", load("res://assets/textures/road_nrm.png"))
	mat.set_shader_parameter("tex_rock", load("res://assets/textures/redrock_alb.jpg"))
	mat.set_shader_parameter("nrm_rock", load("res://assets/textures/redrock_nrm.png"))
	mat.set_shader_parameter("water_level", float(world_def.water_y))
	mat.set_shader_parameter("has_water", 1.0 if float(world_def.water_y) > -50.0 else 0.0)
	if wid == "arizona":
		mat.set_shader_parameter("tint_base", Color(1.0, 0.72, 0.48))
		mat.set_shader_parameter("tint_road", Color(1.0, 0.78, 0.56))
	elif wid == "space":
		mat.set_shader_parameter("tint_road", Color(0.84, 0.86, 1.0))
		mat.set_shader_parameter("tint_rock", Color(0.62, 0.64, 0.82))

	mesh.surface_set_material(0, mat)
	var mi := MeshInstance3D.new()
	mi.mesh = mesh
	mi.name = "Terrain"
	add_child(mi)

	# Animated tropical / Great Lakes Fresnel water with shoreline foam!
	if float(world_def.water_y) > -50.0:
		var pm := PlaneMesh.new()
		pm.size = Vector2(360.0, 360.0)
		pm.subdivide_width = 24
		pm.subdivide_depth = 24
		var wmat := ShaderMaterial.new()
		wmat.shader = load("res://shaders/water.gdshader")
		wmat.set_shader_parameter("height_map", ImageTexture.create_from_image(himg))
		wmat.set_shader_parameter("world_min", -HALF)
		wmat.set_shader_parameter("world_size", WORLD_SIZE)
		wmat.set_shader_parameter("water_y", float(world_def.water_y))
		if wid == "michigan":
			wmat.set_shader_parameter("shallow_col", Color(0.14, 0.70, 0.94))
			wmat.set_shader_parameter("deep_col", Color(0.05, 0.30, 0.68))
		elif wid == "arizona":
			wmat.set_shader_parameter("shallow_col", Color(0.16, 0.82, 0.78))
			wmat.set_shader_parameter("deep_col", Color(0.06, 0.44, 0.54))
		pm.material = wmat
		var wi := MeshInstance3D.new()
		wi.mesh = pm
		wi.position.y = float(world_def.water_y)
		wi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		add_child(wi)

func _place_glb(mname: String, x: float, z: float, scl := 1.0, rot_y := 0.0, y_off := -0.1) -> Node3D:
	var y := height_at(x, z)
	if float(world_def.water_y) > -50.0 and y < float(world_def.water_y) + 0.15:
		return null
	var n := G.load_model(mname)
	n.position = Vector3(x, y + y_off, z)
	n.scale = Vector3.ONE * scl
	n.rotation.y = rot_y
	add_child(n)
	return n

func _build_landmarks_and_props() -> void:
	var wid: String = world_def.id
	var hp: Vector2 = world_def.missions[0].home
	if wid != "space" and wid != "colorado":
		_place_glb("cottage", hp.x - 10.5, hp.y - 5.5, 1.45, 0.35)

	if wid == "florida":
		# Space Coast Rocket Launchpad + glowing pad ring!
		var py := height_at(-32.0, -38.0)
		var pad := MeshInstance3D.new()
		var cm := CylinderMesh.new()
		cm.top_radius = 9.0; cm.bottom_radius = 11.2; cm.height = 1.4
		var pmat := StandardMaterial3D.new()
		pmat.albedo_color = Color(0.68, 0.73, 0.78); pmat.roughness = 0.55; pmat.metallic = 0.2
		cm.material = pmat
		pad.mesh = cm
		pad.position = Vector3(-32.0, py + 0.4, -38.0)
		add_child(pad)
		pad_rocket = G.load_model("rocket")
		pad_rocket.position = Vector3(-32.0, py + 1.1, -38.0)
		pad_rocket.scale = Vector3.ONE * 1.75
		add_child(pad_rocket)
		var palms := [
			Vector2(-46, -12), Vector2(-50, 14), Vector2(-36, 42), Vector2(-12, 50),
			Vector2(16, 46), Vector2(30, 30), Vector2(28, -26), Vector2(12, -48),
			Vector2(-48, -30), Vector2(-24, 24), Vector2(20, 6), Vector2(8, -30),
		]
		for i in palms.size():
			_place_glb("tree_palm", palms[i].x, palms[i].y, 1.3 + (i % 3) * 0.22, i * 1.3)

	elif wid == "michigan":
		var lh := _place_glb("lighthouse", 30.0, -48.0, 1.7, -0.4)
		if lh:
			# Rotating golden volumetric lighthouse beacon cones!
			lighthouse_beam = Node3D.new()
			lighthouse_beam.position = Vector3(0, 8.6, 0)
			var bmat := StandardMaterial3D.new()
			bmat.albedo_color = Color(1.0, 0.94, 0.55, 0.22)
			bmat.emission_enabled = true
			bmat.emission = Color(1.0, 0.92, 0.48)
			bmat.emission_energy_multiplier = 2.0
			bmat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
			bmat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
			bmat.cull_mode = BaseMaterial3D.CULL_DISABLED
			for dir in [-1.0, 1.0]:
				var bm := MeshInstance3D.new()
				var cone := CylinderMesh.new()
				cone.top_radius = 0.2; cone.bottom_radius = 3.2; cone.height = 18.0
				cone.material = bmat
				bm.mesh = cone
				bm.rotation.z = dir * PI * 0.5
				bm.position.x = dir * 9.2
				lighthouse_beam.add_child(bm)
			lh.add_child(lighthouse_beam)
		var trees := [
			["tree_pine", -26, -38, 1.4], ["tree_maple", -14, -40, 1.35], ["tree_cherry", -46, -16, 1.3],
			["tree_pine", -50, 10, 1.5], ["tree_maple", -36, 38, 1.3], ["tree_cherry", -16, 46, 1.35],
			["tree_pine", 8, 50, 1.45], ["tree_maple", 30, 38, 1.3], ["tree_cherry", 14, -50, 1.25],
			["tree_pine", -52, -34, 1.55], ["tree_maple", -56, 26, 1.4], ["tree_pine", -20, 24, 1.2],
			["tree_cherry", 22, -26, 1.25], ["tree_pine", 46, -34, 1.35], ["tree_maple", 50, 18, 1.25],
		]
		for i in trees.size():
			_place_glb(trees[i][0], float(trees[i][1]), float(trees[i][2]), float(trees[i][3]), i * 1.1)

	elif wid == "arizona":
		# Textured Red-Rock Drive-Through Sandstone Arch + Monument Valley Mesas!
		var rock_mat := StandardMaterial3D.new()
		rock_mat.albedo_texture = load("res://assets/textures/redrock_alb.jpg")
		rock_mat.normal_enabled = true
		rock_mat.normal_texture = load("res://assets/textures/redrock_nrm.png")
		rock_mat.uv1_triplanar = true
		rock_mat.uv1_scale = Vector3(0.08, 0.08, 0.08)
		rock_mat.roughness = 0.84

		var arch := Node3D.new()
		arch.position = Vector3(32.0, height_at(32.0, -36.0) - 0.5, -36.0)
		arch.rotation.y = 0.45
		var tm := TorusMesh.new()
		tm.inner_radius = 7.4; tm.outer_radius = 12.0; tm.rings = 24; tm.ring_segments = 12
		tm.material = rock_mat
		var ami := MeshInstance3D.new()
		ami.mesh = tm
		ami.rotation.x = PI * 0.5
		ami.scale = Vector3(1.05, 0.85, 1.1)
		arch.add_child(ami)
		add_child(arch)

		var mesas := [
			Vector4(-72, -74, 18, 30), Vector4(74, -76, 16, 26),
			Vector4(-80, 52, 17, 24), Vector4(80, 56, 19, 28), Vector4(0, -88, 24, 34),
		]
		for ms: Vector4 in mesas:
			var mi := MeshInstance3D.new()
			var cm := CylinderMesh.new()
			cm.top_radius = ms.z * 0.65; cm.bottom_radius = ms.z; cm.height = ms.w
			cm.material = rock_mat
			mi.mesh = cm
			mi.position = Vector3(ms.x, height_at(ms.x, ms.y) + ms.w * 0.45, ms.y)
			add_child(mi)

		var cacti := [
			Vector2(-44, -36), Vector2(-52, -6), Vector2(-46, 26), Vector2(-24, 46),
			Vector2(14, 48), Vector2(42, 36), Vector2(52, 8), Vector2(50, -22),
			Vector2(16, -50), Vector2(-16, -48), Vector2(-30, 12), Vector2(24, -12),
		]
		for i in cacti.size():
			_place_glb("cactus", cacti[i].x, cacti[i].y, 1.2 + (i % 3) * 0.25, i * 1.5)
		_place_glb("tree_palm", -28, -16, 1.2, 0.5)
		_place_glb("tree_palm", -18, -14, 1.1, 2.2)

	elif wid == "colorado":
		# Grandma & Grandpa's Cozy Snow-Roofed Mountain Cabin + Waving Family!
		_place_glb("cabin", -14.0, -24.0, 1.6, 0.35)
		_place_glb("bunny", -10.5, -17.5, 1.45, 0.3)   # Grandma
		_place_glb("bunny", -7.5, -18.2, 1.52, -0.2)   # Grandpa
		_place_glb("turtle", -5.2, -16.8, 0.95, -0.4)  # Cousin by the porch

		# Mountain Airstrip + Parked Adventure Airplane (idling propeller!)
		var py := height_at(26.0, -34.0)
		var strip := MeshInstance3D.new()
		var sm := BoxMesh.new()
		sm.size = Vector3(11.0, 0.4, 24.0)
		var smat := StandardMaterial3D.new()
		smat.albedo_color = Color(0.32, 0.35, 0.40); smat.roughness = 0.85
		sm.material = smat
		strip.mesh = sm
		strip.position = Vector3(26.0, py + 0.1, -34.0)
		strip.rotation.y = -0.45
		add_child(strip)
		pad_plane = G.load_model("airplane")
		pad_plane.position = Vector3(26.0, py + 0.35, -34.0)
		pad_plane.scale = Vector3.ONE * 1.45
		pad_plane.rotation.y = -0.45
		add_child(pad_plane)
		plane_prop = pad_plane.find_child("Propeller", true, false)

		# Towering Snow-Capped Rocky Mountain Peaks around the alpine valley!
		var rock_m := StandardMaterial3D.new()
		rock_m.albedo_color = Color(0.32, 0.40, 0.54); rock_m.roughness = 0.88
		var snow_m := StandardMaterial3D.new()
		snow_m.albedo_color = Color(0.96, 0.98, 1.0); snow_m.roughness = 0.48
		var peaks := [
			Vector4(-78, -76, 26, 48), Vector4(-22, -92, 30, 56), Vector4(36, -86, 28, 52),
			Vector4(82, -62, 24, 44), Vector4(-86, -12, 24, 42), Vector4(-76, 56, 26, 46),
			Vector4(76, 58, 25, 45), Vector4(0, 88, 30, 50),
		]
		for pk: Vector4 in peaks:
			var base_y := height_at(pk.x, pk.y)
			var bm := MeshInstance3D.new()
			var cm := CylinderMesh.new()
			cm.top_radius = 0.25; cm.bottom_radius = pk.z; cm.height = pk.w; cm.radial_segments = 7
			cm.material = rock_m
			bm.mesh = cm
			bm.position = Vector3(pk.x, base_y + pk.w * 0.36 - 8.0, pk.y)
			add_child(bm)
			var cap := MeshInstance3D.new()
			var cm2 := CylinderMesh.new()
			cm2.top_radius = 0.2; cm2.bottom_radius = pk.z * 0.44; cm2.height = pk.w * 0.44; cm2.radial_segments = 7
			cm2.material = snow_m
			cap.mesh = cm2
			cap.position = Vector3(pk.x, base_y + pk.w * 0.66 - 8.0, pk.y)
			add_child(cap)

		# Alpine Pines & Golden Colorado Aspens!
		var trees := [
			["tree_pine", -36, -42, 1.6], ["tree_pine", -48, -18, 1.5], ["tree_maple", -44, 10, 1.4],
			["tree_pine", -38, 38, 1.55], ["tree_maple", -14, 48, 1.35], ["tree_pine", 14, 48, 1.5],
			["tree_maple", 44, 34, 1.4], ["tree_pine", 50, -14, 1.55], ["tree_maple", 10, -48, 1.35],
			["tree_pine", -28, -32, 1.45], ["tree_pine", -52, 28, 1.6], ["tree_maple", -22, 26, 1.3],
			["tree_pine", 48, -42, 1.5], ["tree_pine", 56, 14, 1.45],
		]
		for i in trees.size():
			_place_glb(trees[i][0], float(trees[i][1]), float(trees[i][2]), float(trees[i][3]), i * 1.2)

	else:
		# Space Moon Base: Launch Rocket + Giant Glowing Earth + Orbiting ISS!
		var py := height_at(0.0, -30.0)
		var pad := MeshInstance3D.new()
		var cm := CylinderMesh.new()
		cm.top_radius = 8.5; cm.bottom_radius = 10.5; cm.height = 1.0
		var pmat := StandardMaterial3D.new()
		pmat.albedo_color = Color(0.52, 0.58, 0.78); pmat.metallic = 0.45; pmat.roughness = 0.4
		cm.material = pmat
		pad.mesh = cm
		pad.position = Vector3(0.0, py + 0.3, -30.0)
		add_child(pad)
		pad_rocket = G.load_model("rocket")
		pad_rocket.position = Vector3(0.0, py + 0.8, -30.0)
		pad_rocket.scale = Vector3.ONE * 1.65
		add_child(pad_rocket)

		# Giant glowing Earth in the sky
		var eimg := Image.create(128, 64, false, Image.FORMAT_RGB8)
		eimg.fill(Color(0.08, 0.36, 0.80))
		for y in 64:
			for x in 128:
				var n := _fbm(float(x) * 0.09, float(y) * 0.11)
				if n > 0.56:
					eimg.set_pixel(x, y, Color(0.22, 0.66, 0.30))
				var cl := _fbm(float(x) * 0.16 + 20.0, float(y) * 0.28)
				if cl > 0.68:
					eimg.set_pixel(x, y, eimg.get_pixel(x, y).lerp(Color.WHITE, 0.60))
		var emat := StandardMaterial3D.new()
		emat.albedo_texture = ImageTexture.create_from_image(eimg)
		emat.roughness = 0.60
		emat.emission_enabled = true
		emat.emission = Color(0.10, 0.28, 0.64)
		emat.emission_energy_multiplier = 0.32
		var es := SphereMesh.new()
		es.radius = 24.0; es.height = 48.0; es.radial_segments = 32; es.rings = 18
		es.material = emat
		space_earth = MeshInstance3D.new()
		space_earth.mesh = es
		space_earth.position = Vector3(-18.0, 29.0, -108.0)
		add_child(space_earth)

		# Orbiting ISS silhouette
		space_iss = Node3D.new()
		var imat := StandardMaterial3D.new()
		imat.albedo_color = Color(0.92, 0.94, 0.98); imat.metallic = 0.7; imat.roughness = 0.25
		var pmat2 := StandardMaterial3D.new()
		pmat2.albedo_color = Color(0.18, 0.48, 0.92); pmat2.emission_enabled = true; pmat2.emission = Color(0.12, 0.35, 0.85); pmat2.emission_energy_multiplier = 0.5
		var body := MeshInstance3D.new()
		var bc := CylinderMesh.new()
		bc.top_radius = 0.5; bc.bottom_radius = 0.5; bc.height = 6.5; bc.material = imat
		body.mesh = bc; body.rotation.z = PI * 0.5
		space_iss.add_child(body)
		for sx in [-2.6, 2.6]:
			var sp := MeshInstance3D.new()
			var bx := BoxMesh.new()
			bx.size = Vector3(1.6, 0.1, 5.2); bx.material = pmat2
			sp.mesh = bx; sp.position.x = sx
			space_iss.add_child(sp)
		space_iss.position = Vector3(32.0, 42.0, -82.0)
		add_child(space_iss)

		for pos in [Vector2(-46, -38), Vector2(48, -36), Vector2(-50, 10), Vector2(50, 14), Vector2(-24, 46), Vector2(26, 44)]:
			_place_glb("crystal", pos.x, pos.y, 1.55, pos.x * 0.1)

func _build_track_toys() -> void:
	# 3 Beach Buggy 2 Wooden Jump Ramps + 4 Glowing Neon-Cyan Turbo Boost Pads + 18 Spinning Gold Star Coins!
	var ramp_angles := [0.7, 2.8, 4.9]
	for a in ramp_angles:
		var rx := cos(a) * 34.0
		var rz := sin(a) * 34.0
		var ry := height_at(rx, rz)
		if float(world_def.water_y) > -50.0 and ry < float(world_def.water_y) + 0.5:
			continue
		var dir := Vector3(-sin(a), 0.0, cos(a)).normalized()
		var yaw := atan2(dir.x, dir.z)
		var rnode := _place_glb("ramp", rx, rz, 1.0, yaw, 0.0)
		if rnode:
			ramps.append({ "pos": Vector3(rx, ry, rz), "dir": dir })

	var pad_mat := StandardMaterial3D.new()
	pad_mat.albedo_color = Color(0.15, 0.92, 1.0)
	pad_mat.emission_enabled = true
	pad_mat.emission = Color(0.10, 0.88, 1.0)
	pad_mat.emission_energy_multiplier = 2.6
	pad_mat.roughness = 0.15

	for k in 4:
		var a := k * TAU / 4.0 + 0.25
		var px := cos(a) * 34.0
		var pz := sin(a) * 34.0
		var py := height_at(px, pz)
		if float(world_def.water_y) > -50.0 and py < float(world_def.water_y) + 0.4:
			continue
		var pm := MeshInstance3D.new()
		var bm := BoxMesh.new()
		bm.size = Vector3(4.2, 0.18, 6.2)
		bm.material = pad_mat
		pm.mesh = bm
		pm.position = Vector3(px, py + 0.12, pz)
		pm.rotation.y = atan2(-sin(a), cos(a))
		add_child(pm)
		boost_pads.append({ "pos": Vector3(px, py, pz), "mesh": pm })

	# Spinning golden HDR-glowing star coins around the adventure loop!
	var coin_mat := StandardMaterial3D.new()
	coin_mat.albedo_color = Color(1.0, 0.86, 0.18)
	coin_mat.metallic = 0.85
	coin_mat.roughness = 0.16
	coin_mat.emission_enabled = true
	coin_mat.emission = Color(1.0, 0.72, 0.05)
	coin_mat.emission_energy_multiplier = 1.25
	var cmesh := CylinderMesh.new()
	cmesh.top_radius = 0.82; cmesh.bottom_radius = 0.82; cmesh.height = 0.26; cmesh.radial_segments = 16
	cmesh.material = coin_mat

	for i in 18:
		var a := float(i) * TAU / 18.0
		var rad := 34.0 + (4.5 if i % 2 == 0 else -4.5)
		var cx := cos(a) * rad
		var cz := sin(a) * rad
		var cy := height_at(cx, cz)
		if float(world_def.water_y) > -50.0 and cy < float(world_def.water_y) + 0.35:
			continue
		var cn := MeshInstance3D.new()
		cn.mesh = cmesh
		cn.rotation.x = PI * 0.5
		cn.position = Vector3(cx, cy + 1.45, cz)
		add_child(cn)
		coins.append({ "pos": Vector3(cx, cy + 1.45, cz), "node": cn, "active": true, "respawn": 0.0 })

func tick(dt: float) -> void:
	_t += dt
	if lighthouse_beam:
		lighthouse_beam.rotation.y += dt * 1.15
	if plane_prop:
		plane_prop.rotation.z += dt * 7.5
	if space_earth:
		space_earth.rotation.y += dt * 0.045
	if space_iss:
		space_iss.position.x = sin(_t * 0.14) * 52.0
		space_iss.position.y = 42.0 + cos(_t * 0.22) * 3.5
	for c in coins:
		if not c.active:
			c.respawn -= dt
			if c.respawn <= 0.0:
				c.active = true
				c.node.visible = true
			continue
		c.node.rotation.y = _t * 2.8 + c.pos.x
		c.node.position.y = c.pos.y + sin(_t * 3.2 + c.pos.z) * 0.35
