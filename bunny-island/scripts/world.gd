class_name World
extends Node3D
## The island as the player sees it. Everything that never moves (ground,
## railway, forest, buildings, sea) was built and lit ahead of time by
## baker.gd and is loaded here as one finished scene, so the game starts
## quickly and the TV only has to show it.

const ISLAND := "res://baked/island.scn"
const DATA := "res://baked/island.bin"

var tracks: Tracks
var sun: DirectionalLight3D
var env: Environment
var sky_mat: ShaderMaterial
var data := {}                # what the baker worked out: tracks, stations, animals...
var island: Node3D

static var _prop_mats := {}
static var _plant_mat: ShaderMaterial

func build_sky() -> void:
	env = Environment.new()
	env.background_mode = Environment.BG_SKY
	var sky := Sky.new()
	sky_mat = ShaderMaterial.new()
	sky_mat.shader = load("res://scripts/sky.gdshader")
	if ResourceLoader.exists("res://baked/clouds.res"):
		sky_mat.set_shader_parameter("clouds", load("res://baked/clouds.res"))
	sky.sky_material = sky_mat
	sky.radiance_size = Sky.RADIANCE_SIZE_64
	sky.process_mode = Sky.PROCESS_MODE_QUALITY      # worked out once, never again
	env.sky = sky
	env.ambient_light_source = Environment.AMBIENT_SOURCE_SKY
	env.ambient_light_energy = 1.0
	env.ambient_light_sky_contribution = 0.55
	env.ambient_light_color = Color(0.74, 0.74, 0.72)
	env.reflected_light_source = Environment.REFLECTION_SOURCE_SKY
	env.tonemap_mode = Environment.TONE_MAPPER_LINEAR
	env.fog_enabled = true
	env.fog_light_color = Color(0.72, 0.82, 0.91)
	env.fog_density = 0.00105
	env.fog_sky_affect = 0.0
	env.fog_sun_scatter = 0.12
	var we := WorldEnvironment.new()
	we.environment = env
	add_child(we)
	sun = DirectionalLight3D.new()
	sun.name = "Sun"
	sun.rotation = Vector3(deg_to_rad(-48), deg_to_rad(-38), 0)
	sun.light_energy = 1.15
	sun.light_color = Color(1.0, 0.94, 0.82)
	sun.shadow_enabled = false          # shadows are painted into the ground
	add_child(sun)

## Where sunlight comes from (a unit vector pointing at the sun).
func sun_dir() -> Vector3:
	return sun.basis.z.normalized()

func read_data() -> void:
	var f := FileAccess.open(DATA, FileAccess.READ)
	data = f.get_var()
	Terrain.heights = data.heights
	Terrain.corridor = data.corridor
	tracks = Tracks.new()
	tracks.name = "Tracks"
	tracks.restore(data.tracks)
	add_child(tracks)

func show_island(ps: PackedScene) -> void:
	island = ps.instantiate()
	# the painted maps go on here, so the scene never carries an old copy
	for mi in island.get_node("Ground").get_children():
		mi.material_override = Terrain.ground_material()
	var sea: ShaderMaterial = island.get_node("Sea").material_override
	sea.set_shader_parameter("map", load("res://baked/ground_map.png"))
	sea.set_shader_parameter("depth_map", load("res://baked/depth_map.png"))
	sea.set_shader_parameter("sun_dir", sun_dir())
	add_child(island)

# ------------------------------------------------------------------ shared materials

## The one material for man-made things; `paint` recolours painted parts.
static func prop_material(paint := Color(0.62, 0.09, 0.07)) -> ShaderMaterial:
	if not _prop_mats.has(paint):
		var m := ShaderMaterial.new()
		m.shader = load("res://scripts/prop.gdshader")
		m.set_shader_parameter("tex", load("res://textures/real/surfaces.png"))
		m.set_shader_parameter("paint", paint)
		_prop_mats[paint] = m
	return _prop_mats[paint]

static func plant_material() -> ShaderMaterial:
	if _plant_mat == null:
		_plant_mat = ShaderMaterial.new()
		_plant_mat.shader = load("res://scripts/plant.gdshader")
		_plant_mat.set_shader_parameter("sheet", load("res://textures/real/plants.png"))
	return _plant_mat

## Put the shared material on every mesh of a Blender-built model.
## A Blender prop (plane, rocket, cabin...) as one mesh with the shared material.
static func model(nm: String) -> MeshInstance3D:
	var n: Node3D = load("res://models/real/%s.glb" % nm).instantiate()
	var mi := MeshInstance3D.new()
	mi.mesh = n.find_children("*", "MeshInstance3D", true, false)[0].mesh
	n.free()
	mi.material_override = prop_material()
	mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	return mi

static func plant_mesh(nm: String) -> Mesh:
	var n: Node3D = load("res://models/real/%s.glb" % nm).instantiate()
	var m: Mesh = n.find_children("*", "MeshInstance3D", true, false)[0].mesh
	n.free()
	return m

static func dress(n: Node, mat: Material) -> void:
	for mi in n.find_children("*", "MeshInstance3D", true, false):
		mi.material_override = mat
		mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
