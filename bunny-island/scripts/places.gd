class_name Places
extends Node3D
## The six stations and the places around them, plus the "island grows"
## gifts that appear as deliveries are made. The buildings (build_static) are
## made once by baker.gd; the game itself only adds what moves (build_live).

# side: +1 platform on the right of the travel direction, -1 on the left.
const STATIONS := [
	{ "id": "home", "icon": "home", "track": 0, "at": Vector2(-40, 120), "side": 1, "color": Color(0.72, 0.16, 0.18), "name": "Home" },
	{ "id": "farm", "icon": "farm", "track": 0, "at": Vector2(0, -115), "side": 1, "color": Color(0.20, 0.36, 0.22), "name": "the Farm" },
	{ "id": "icecream", "icon": "icecream", "track": 0, "at": Vector2(161, 42), "side": 1, "color": Color(0.82, 0.38, 0.52), "name": "the Ice Cream Shop" },
	{ "id": "grandma", "icon": "grandma", "track": 1, "at": Vector2(-152, -132), "side": 1, "color": Color(0.36, 0.26, 0.52), "name": "Grandma's House" },
	{ "id": "beach", "icon": "beach", "track": 2, "at": Vector2(224, 38), "side": -1, "color": Color(0.12, 0.42, 0.62), "name": "the Beach" },
	{ "id": "rocket", "icon": "rocket", "track": 3, "at": Vector2(-38, 184), "side": -1, "color": Color(0.16, 0.20, 0.42), "name": "the rocket" },
]

var tracks: Tracks
var world: World
var stations: Array = []        # runtime dicts (copies of STATIONS + geometry)
var by_id := {}
var animals: Array = []
var spinners: Array = []        # [node, axis, speed]
var rocket_node: Node3D
var rocket_pad := Vector3.ZERO
var gifts_built := {}
var rng := RandomNumberGenerator.new()
var t := 0.0
# worked out while baking, used by build_live
var animal_spots: Array = []    # [kind, position, roam]
var balloon_spot := Vector3.ZERO
var smoke_spot := Vector3.ZERO

const GIFTS := ["balloon", "flowers", "playground", "lighthouse", "ferris", "rainbow", "windmill", "bouncy", "fountain"]
const GIFT_AT := [1, 2, 3, 5, 7, 9, 12, 15, 18]

func compute_stations() -> void:
	for s in STATIONS:
		var st: Dictionary = s.duplicate()
		st.d = tracks.nearest_d(st.track, st.at)
		var p := tracks.pos(st.track, st.d)
		var f := tracks.dir(st.track, st.d)
		var r := f.cross(Vector3.UP).normalized()
		st.pos = p
		st.fwd = f
		st.right = r * float(st.side)
		st.platform = p + st.right * 3.4 + Vector3.UP * 0.95
		st.spots = []
		for k in 5:
			var dd: float = st.d - 6.0 + k * 3.0
			var q := tracks.pos(st.track, dd)
			st.spots.append(q + st.right * 3.0 + Vector3.UP * 0.95)
		stations.append(st)
		by_id[st.id] = st
		tracks.stations.append(st)

## [centre, no trees within, no grass within]
func clear_zones() -> Array:
	var out := []
	for st in stations:
		out.append([Vector2(st.pos.x, st.pos.z), 26.0, 0.0])
		for k in 7:
			var q: Vector3 = tracks.pos(st.track, st.d - 12.0 + k * 4.0) + st.right * 4.0
			out.append([Vector2(q.x, q.z), 4.0, 3.4])
	out.append([Vector2(-50, 90), 45.0, 0.0])     # town
	out.append([Vector2(5, -82), 40.0, 0.0])      # farm fields
	out.append([Vector2(-45, 205), 30.0, 9.0])    # rocket pad
	out.append([Vector2(132, 40), 22.0, 0.0])     # ice cream
	for q in _footprints:
		out.append(q)
	return out

var _footprints: Array = []

func build_static() -> void:
	rng.seed = 777
	for st in stations:
		_platform(st)
	_town()
	_farm()
	_icecream()
	_grandma()
	_beach()
	_rocket()

## The moving parts, made when the game starts.
func build_live(w: World) -> void:
	world = w
	tracks = w.tracks
	rng.seed = 777
	compute_stations()
	for st in stations:
		_beam(st)
	for a in w.data.animals:
		_animal(a[0], a[1], a[2])
	_balloons(w.data.balloons)
	var smoke := _chimney_smoke()
	smoke.position = w.data.smoke
	add_child(smoke)
	rocket_pad = w.data.pad
	rocket_node = Places.make_rocket()
	rocket_node.position = rocket_pad + Vector3.UP * 1.1
	add_child(rocket_node)
	for i in GIFTS.size():
		if int(G.save.stars) >= GIFT_AT[i]:
			build_gift(i, false)

# ------------------------------------------------------------------ stations

## A Blender-built model with the shared material. `at` is its ground point,
## `face` the way its front looks.
func _model(nm: String, at: Vector3, face: Vector3, s := 1.0, paint := Color(0.62, 0.09, 0.07), clear := 0.0) -> Node3D:
	var n: Node3D = load("res://models/real/%s.glb" % nm).instantiate()
	add_child(n)
	face.y = 0
	n.global_transform = Transform3D(Basis.looking_at(face.normalized(), Vector3.UP).scaled(Vector3.ONE * s), at)
	World.dress(n, World.prop_material(paint))
	for mi in n.find_children("*", "MeshInstance3D", true, false):
		mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON
		mi.visibility_range_end = 330.0
		mi.name = nm
	if clear > 0.0:
		_footprints.append([Vector2(at.x, at.z), clear + 2.0, clear])
	return n

func _platform(st: Dictionary) -> void:
	var s := Tracks.Strip.new()
	for k in 12:
		var dd: float = st.d - 12.1 + k * 2.2
		var q := tracks.pos(st.track, dd)
		var f := tracks.dir(st.track, dd)
		var r := f.cross(Vector3.UP).normalized() * float(st.side)
		var rot := Basis(r, Vector3.UP, -f) if st.side > 0 else Basis(-r, Vector3.UP, -f)
		s.box(Transform3D(rot, q + r * 3.95 + Vector3.UP * 0.12), Vector3(4.3, 1.44, 2.24), Color(0.92, 0.88, 0.80), 3, 0.9)
		s.box(Transform3D(rot, q + r * 3.95 + Vector3.UP * 0.88), Vector3(4.34, 0.14, 2.24), Color(0.80, 0.77, 0.72), 6, 0.85)
		s.box(Transform3D(rot, q + r * 2.06 + Vector3.UP * 0.90), Vector3(0.52, 0.16, 2.24), Color(0.93, 0.90, 0.84), 6, 0.8)
		s.box(Transform3D(rot, q + r * 2.52 + Vector3.UP * 0.956), Vector3(0.10, 0.02, 2.24), Color(0.95, 0.78, 0.18), 0, 0.7)
	var mi := s.node("Platform_" + st.id)
	mi.visibility_range_end = 330.0
	add_child(mi)
	_model("shelter", st.pos + st.right * 4.75 + Vector3.UP * 0.95, -st.right, 1.0, st.color)
	var sp: Vector3 = st.pos + st.right * 5.6 + st.fwd * 9.0
	var post := Tracks.Strip.new()
	post.box(Transform3D(Basis.IDENTITY, sp + Vector3.UP * 3.4), Vector3(0.16, 5.6, 0.16), Color(0.93, 0.91, 0.86), 5, 0.6)
	add_child(post.node("Post_" + st.id))

## The light pillar and round picture sign that say "come here".
func _beam(st: Dictionary) -> void:
	var sp: Vector3 = st.pos + st.right * 5.6 + st.fwd * 9.0
	var sign := Sprite3D.new()
	sign.texture = Icons.tex("b:" + st.icon)
	sign.pixel_size = 0.0125
	sign.billboard = BaseMaterial3D.BILLBOARD_FIXED_Y
	sign.position = sp + Vector3.UP * 7.4
	sign.shaded = false
	add_child(sign)
	var col: Color = st.color.lightened(0.45)
	var bm := CylinderMesh.new()
	bm.top_radius = 1.4
	bm.bottom_radius = 1.4
	bm.height = 60.0
	bm.radial_segments = 12
	bm.rings = 1
	bm.cap_top = false
	bm.cap_bottom = false
	var mat := StandardMaterial3D.new()
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
	mat.cull_mode = BaseMaterial3D.CULL_DISABLED
	mat.albedo_color = Color(col.r, col.g, col.b, 0.22)
	bm.material = mat
	var beam := MeshInstance3D.new()
	beam.mesh = bm
	beam.position = st.platform + Vector3.UP * 30.0
	beam.visible = false
	add_child(beam)
	st.beam = beam

var target := ""
var train_pos := Vector3.ZERO

func set_target(id: String) -> void:
	target = id
	for st in stations:
		st.beam.visible = st.id == id

# ------------------------------------------------------------------ helpers

func _ground(x: float, z: float) -> float:
	return Terrain.height(x, z)

func _on_ground(p: Vector3) -> Vector3:
	return Vector3(p.x, _ground(p.x, p.z), p.z)

func _add(m: MB, nm: String) -> MeshInstance3D:
	var mi := m.node(null, true)
	mi.name = nm
	mi.visibility_range_end = 330.0
	add_child(mi)
	return mi

# ------------------------------------------------------------------ places

func _town() -> void:
	var st: Dictionary = by_id.home
	var base: Vector3 = st.pos
	var inside: Vector3 = st.right
	var f: Vector3 = st.fwd
	var kinds := ["house1", "house3", "house2", "house4", "house1", "house2", "house4", "house3"]
	var k := 0
	for row in 2:
		for i in 5:
			var p := _on_ground(base + inside * (19.0 + row * 17.0) + f * (-30.0 + i * 14.5 + row * 6.0) + Vector3(rng.randf_range(-1, 1), 0, rng.randf_range(-1, 1)))
			_model(kinds[k % 8], p - Vector3.UP * 0.1, -inside + f * rng.randf_range(-0.12, 0.12), 1.0, Color.WHITE, 6.0)
			k += 1
	for i in 4:
		var p := _on_ground(base - inside * 18.0 + f * (-24.0 + i * 15.5))
		_model(kinds[(k + 1) % 8], p - Vector3.UP * 0.1, inside + f * rng.randf_range(-0.1, 0.1), 1.0, Color.WHITE, 6.0)
		k += 1
	# lamp posts along the platform road
	var s := Tracks.Strip.new()
	var glow := MB.new()
	for i in 6:
		var lp := _on_ground(base + inside * 10.0 + f * (-26.0 + i * 11.0))
		s.box(Transform3D(Basis.IDENTITY, lp + Vector3.UP * 1.7), Vector3(0.12, 3.4, 0.12), Color(0.10, 0.12, 0.13), 0, 0.5, true)
		s.box(Transform3D(Basis.IDENTITY, lp + Vector3.UP * 0.2), Vector3(0.3, 0.4, 0.3), Color(0.10, 0.12, 0.13), 0, 0.5, true)
		s.box(Transform3D(Basis.IDENTITY, lp + Vector3.UP * 3.92), Vector3(0.44, 0.08, 0.44), Color(0.10, 0.12, 0.13), 0, 0.5, true, true)
		glow.box(lp + Vector3.UP * 3.64, Vector3(0.26, 0.46, 0.26), Color(1.0, 0.93, 0.76))
	add_child(s.node("Lamps"))
	var gi := glow.node(MB.glow_material(), false)
	gi.name = "LampGlow"
	add_child(gi)

func _farm() -> void:
	var st: Dictionary = by_id.farm
	var inside: Vector3 = st.right
	var f: Vector3 = st.fwd
	var c := _on_ground(st.pos + inside * 30.0)
	var rot := Basis(inside, Vector3.UP, -f)
	var bp := _on_ground(c + f * 20.0 + inside * 2.0)
	_model("barn", bp - Vector3.UP * 0.2, -inside - f * 0.35, 1.0, Color.WHITE, 9.0)
	# ploughed carrot rows with feathery tops, a white rail fence round them
	var s := Tracks.Strip.new()
	var m := MB.new()
	for row in 8:
		for i in 12:
			var p := _on_ground(c + f * (-17.0 + i * 2.0) + inside * (-8.0 + row * 1.7))
			s.box(Transform3D(rot * Basis(Vector3.UP, rng.randf_range(-0.04, 0.04)), p + Vector3.UP * 0.02), Vector3(0.95, 0.4, 2.06), Color(0.30, 0.20, 0.13), 8, 1.0)
			for k in 2:
				var q := p + f * (k * 1.0 - 0.5) + Vector3.UP * 0.24
				m.cone(q, 0.1, 0.16, Color(0.95, 0.45, 0.08), 6)
				for e in 5:
					var a := e * 1.26 + rng.randf()
					m.rod(q, q + Vector3(cos(a) * 0.2, rng.randf_range(0.3, 0.46), sin(a) * 0.2), 0.022, Color(0.28, 0.50, 0.14), 3)
	for side in [[-22.0, -10.5, 28.0, 0], [-22.0, 6.0, 28.0, 0], [-22.0, -10.5, 16.5, 1]]:
		var steps := int(side[2] / 2.4)
		for i in steps + 1:
			var o: Vector3 = f * (side[0] + (i * 2.4 if side[3] == 0 else 0.0)) + inside * (side[1] + (i * 2.4 if side[3] == 1 else 0.0))
			var p := _on_ground(c + o)
			s.box(Transform3D(rot, p + Vector3.UP * 0.6), Vector3(0.14, 1.3, 0.14), Color(0.94, 0.93, 0.89), 5, 0.7)
			if i < steps:
				var p2 := _on_ground(c + o + (f if side[3] == 0 else inside) * 2.4)
				for h in [0.5, 1.0]:
					var dv := p2 - p
					s.box(Transform3D(Basis.looking_at(dv.normalized(), Vector3.UP), (p + p2) * 0.5 + Vector3.UP * h), Vector3(0.05, 0.14, dv.length()), Color(0.94, 0.93, 0.89), 5, 0.7, false, true)
	# crates of carrots and milk churns on the platform
	for k in 3:
		var p: Vector3 = st.platform + st.fwd * (7.6 + k * 1.15) + st.right * 1.5
		s.box(Transform3D(rot, p + Vector3.UP * 0.3), Vector3(0.95, 0.6, 0.95), Color(0.78, 0.62, 0.42), 5, 0.8)
		for j in 14:
			m.cone(p + Vector3(rng.randf_range(-0.34, 0.34), 0.66 + rng.randf() * 0.08, rng.randf_range(-0.34, 0.34)), 0.075, 0.42, Color(0.92, 0.44, 0.08), 6, Vector3(PI * 0.5 + rng.randf_range(-0.3, 0.3), rng.randf() * TAU, 0))
	for k in 3:
		var p: Vector3 = st.platform - st.fwd * (8.0 + k * 0.85) + st.right * 1.6
		m.cyl(p + Vector3.UP * 0.42, 0.28, 0.84, Color(0.72, 0.74, 0.78), 12)
		m.cyl(p + Vector3.UP * 0.92, 0.17, 0.22, Color(0.72, 0.74, 0.78), 12)
		m.cyl(p + Vector3.UP * 1.05, 0.21, 0.07, Color(0.60, 0.62, 0.66), 12)
	add_child(s.node("FarmYard"))
	_add(m, "Farm")
	_footprints.append([Vector2(c.x, c.z), 16.0, 13.0])
	for i in 8:
		var p := _on_ground(c - f * 34.0 + inside * rng.randf_range(-8, 12) + f * rng.randf_range(-7, 7))
		animal_spots.append(["sheep" if i % 2 == 0 else "cow", p, 8.0])
	for i in 6:
		var p := _on_ground(bp - inside * (8.0 + rng.randf() * 4.0) + f * rng.randf_range(-5, 5))
		animal_spots.append(["chick", p, 4.0])

func _icecream() -> void:
	var st: Dictionary = by_id.icecream
	var inside: Vector3 = st.right
	var p := _on_ground(st.pos + inside * 19.0)
	_model("shop", p - Vector3.UP * 0.1, -inside, 1.0, Color.WHITE, 9.0)
	balloon_spot = p + Vector3.UP * 4.4 - inside * 2.4 + st.fwd * 4.0

func _balloons(p: Vector3) -> void:
	var m := MB.new()
	var cols := [Color(0.86, 0.12, 0.18), Color(0.12, 0.36, 0.80), Color(0.95, 0.70, 0.08), Color(0.20, 0.60, 0.26)]
	for i in 4:
		var q := Vector3(cos(i * 1.6) * 0.8, 3.0 + i * 0.4, sin(i * 1.6) * 0.8)
		m.rod(Vector3.ZERO, q, 0.012, Color(1, 1, 1), 3)
		m.ball(q, Vector3(0.9, 1.1, 0.9), cols[i], 14)
		m.cone(q - Vector3.UP * 0.58, 0.07, 0.1, cols[i], 6)
	var mi := m.node(MB.shiny_material(), false)
	mi.position = p
	mi.set_meta("y", p.y)
	add_child(mi)
	spinners.append([mi, "bob", 1.0])

func _grandma() -> void:
	var st: Dictionary = by_id.grandma
	var inside: Vector3 = st.right
	var p := _on_ground(st.pos + inside * 20.0 + st.fwd * 4.0)
	_model("cottage", p - Vector3.UP * 0.1, -inside, 1.15, Color.WHITE, 7.0)
	var rot := Basis.looking_at(-inside, Vector3.UP)
	smoke_spot = p + rot * Vector3(-4.4, 7.3, 0.7)
	var s := Tracks.Strip.new()
	# stepping stones to the door
	for i in 9:
		var q := _on_ground(p - inside * (4.8 + i * 1.15) + st.fwd * sin(i * 0.8) * 0.5)
		s.box(Transform3D(rot * Basis(Vector3.UP, i * 1.1), q + Vector3.UP * 0.02), Vector3(0.85, 0.1, 0.7), Color(0.9, 0.87, 0.8), 4, 0.9)
	add_child(s.node("Path"))
	# logs for the town, stacked on the platform
	var m := MB.new()
	for k in 9:
		var row: int = 0 if k < 4 else (1 if k < 7 else 2)
		var col: int = k - [0, 4, 7][row]
		var lp: Vector3 = st.platform + st.fwd * (8.0 + col * 0.52 + row * 0.26) + st.right * 1.2 + Vector3.UP * (0.26 + row * 0.44)
		m.rod(lp - st.right * 1.1, lp + st.right * 1.1, 0.25, Color(0.33, 0.24, 0.17), 10)
		m.rod(lp - st.right * 1.13, lp + st.right * 1.13, 0.21, Color(0.78, 0.60, 0.40), 10)
	_add(m, "Logs")
	for i in 3:
		var q := _on_ground(p - inside * (7.0 + rng.randf() * 4.0) + st.fwd * rng.randf_range(-6, 6))
		animal_spots.append(["chick", q, 3.0])

func _chimney_smoke() -> CPUParticles3D:
	var pp := CPUParticles3D.new()
	var sm := SphereMesh.new()
	sm.radius = 0.5
	sm.height = 1.0
	sm.radial_segments = 6
	sm.rings = 3
	var mat := StandardMaterial3D.new()
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.vertex_color_use_as_albedo = true
	sm.material = mat
	pp.mesh = sm
	pp.amount = 8
	pp.lifetime = 4.0
	pp.direction = Vector3.UP
	pp.spread = 10
	pp.initial_velocity_min = 1.0
	pp.initial_velocity_max = 1.5
	pp.gravity = Vector3(0.3, 0.2, 0)
	pp.scale_amount_min = 0.8
	pp.scale_amount_max = 1.6
	var g := Gradient.new()
	g.set_color(0, Color(1, 1, 1, 0.7))
	g.set_color(1, Color(1, 1, 1, 0))
	pp.color_ramp = g
	return pp

func _beach() -> void:
	var st: Dictionary = by_id.beach
	var m := MB.new()
	var sea: Vector3 = st.right       # platform side faces the sea
	var f: Vector3 = st.fwd
	var cols := [Color(1, 0.35, 0.4), Color(0.3, 0.65, 1), Color(1, 0.85, 0.2), Color(0.5, 0.85, 0.45)]
	for i in 6:
		var p: Vector3 = st.pos + sea * (12.0 + (i % 2) * 5.0) + f * (-15.0 + i * 6.0)
		p.y = maxf(_ground(p.x, p.z), 0.3)
		m.cyl(p + Vector3.UP * 1.5, 0.06, 3.0, Color(1, 1, 1), 5)
		m.cone(p + Vector3.UP * 3.0, 1.9, 0.9, cols[i % 4], 12)
		m.box(p + Vector3.UP * 0.05 + sea * 1.5, Vector3(1.2, 0.08, 2.2), cols[(i + 1) % 4], Vector3(0, atan2(f.x, f.z), 0))
	# sandcastle
	var sc: Vector3 = st.pos + sea * 15.0 + f * 16.0
	sc.y = maxf(_ground(sc.x, sc.z), 0.3)
	var sand := Color(0.95, 0.82, 0.55)
	m.box(sc + Vector3.UP * 0.6, Vector3(3, 1.2, 3), sand)
	for q in [Vector3(-1.4, 0, -1.4), Vector3(1.4, 0, -1.4), Vector3(-1.4, 0, 1.4), Vector3(1.4, 0, 1.4)]:
		m.cyl(sc + q + Vector3.UP * 1.0, 0.55, 2.0, sand, 10)
		m.cone(sc + q + Vector3.UP * 2.4, 0.6, 0.8, sand.darkened(0.1), 10)
	m.cyl(sc + Vector3.UP * 1.8, 0.7, 1.2, sand, 10)
	m.rod(sc + Vector3.UP * 2.4, sc + Vector3.UP * 3.6, 0.04, Color(1, 1, 1), 3)
	m.box(sc + Vector3(0.3, 3.4, 0), Vector3(0.6, 0.35, 0.05), Color(1, 0.3, 0.4))
	# beach ball
	m.ball(st.pos + sea * 10.0 + f * 3.0 + Vector3.UP * 0.9, Vector3(1.0, 1.0, 1.0), Color(1, 0.4, 0.5), 10)
	# lifeguard tower
	var lt: Vector3 = st.pos + sea * 20.0 - f * 20.0
	lt.y = maxf(_ground(lt.x, lt.z), 0.0)
	for q in [Vector3(-1, 0, -1), Vector3(1, 0, -1), Vector3(-1, 0, 1), Vector3(1, 0, 1)]:
		m.cyl(lt + q + Vector3.UP * 1.8, 0.1, 3.6, Color(1, 1, 1), 5)
	m.box(lt + Vector3.UP * 3.8, Vector3(2.6, 0.2, 2.6), Color(1, 1, 1))
	m.box(lt + Vector3.UP * 4.6, Vector3(2.4, 1.4, 2.4), Color(1, 0.35, 0.3))
	m.add("prism", MB.T(lt + Vector3.UP * 6.0, Vector3(3.0, 1.4, 3.0)), Color(1, 1, 1))
	_add(m, "Beach")
	# sea turtles swimming offshore, and crabs on the sand
	for i in 4:
		var p: Vector3 = st.pos + sea * (40.0 + i * 8.0) + f * (-20.0 + i * 12.0)
		p.y = -0.2
		animal_spots.append(["seaturtle", p, 10.0])
	for i in 3:
		var p: Vector3 = st.pos + sea * (8.0 + i * 3.0) + f * (8.0 - i * 9.0)
		p.y = maxf(_ground(p.x, p.z), 0.3)
		animal_spots.append(["crab", p, 3.0])

func _rocket() -> void:
	var st: Dictionary = by_id.rocket
	var m := MB.new()
	var out: Vector3 = st.right
	var p: Vector3 = st.pos + out * 18.0
	p.y = _ground(p.x, p.z)
	rocket_pad = p
	m.cyl(p + Vector3.UP * 0.5, 7.0, 1.0, Color(0.75, 0.75, 0.78), 6)
	m.cyl(p + Vector3.UP * 1.05, 4.0, 0.1, Color(1, 0.85, 0.2), 6)
	# gantry tower
	var gp: Vector3 = p + st.fwd * 6.0
	for k in 7:
		m.box(gp + Vector3.UP * (1.5 + k * 2.4), Vector3(2.2, 0.25, 2.2), Color(0.9, 0.25, 0.2))
	for q in [Vector3(-1, 0, -1), Vector3(1, 0, -1), Vector3(-1, 0, 1), Vector3(1, 0, 1)]:
		m.cyl(gp + q + Vector3.UP * 9.0, 0.12, 17.0, Color(0.9, 0.25, 0.2), 5)
	m.box(gp - st.fwd * 2.4 + Vector3.UP * 12.0, Vector3(0.3, 0.3, 3.4), Color(0.9, 0.25, 0.2), Vector3(0, atan2(st.fwd.x, st.fwd.z), 0))
	# mission control hut
	var hp: Vector3 = p - st.fwd * 14.0 + out * 4.0
	hp.y = _ground(hp.x, hp.z)
	m.box(hp + Vector3.UP * 1.6, Vector3(5, 3.2, 4), Color(0.92, 0.94, 1.0))
	m.cyl(hp + Vector3.UP * 3.6, 1.6, 0.3, Color(0.85, 0.85, 0.9), 12, Vector3(0.6, 0, 0))
	_add(m, "RocketPad")

static func make_rocket() -> Node3D:
	var root := Node3D.new()
	var r: Node3D = Kit.scene("res://models/gemini/rocket.glb").instantiate()
	r.scale = Vector3.ONE * 1.5
	root.add_child(r)
	var seat := Node3D.new()
	seat.name = "Seat"
	seat.position = Vector3.UP * 6.5
	root.add_child(seat)
	return root

# ------------------------------------------------------------------ animals

func _animal(kind: String, p: Vector3, roam: float) -> void:
	var a := Animal.new()
	a.kind = kind
	a.home = p
	a.roam = roam
	add_child(a)
	a.global_position = p
	animals.append(a)

## A toot makes the animals near the train jump, run, and wave.
func toot_at(p: Vector3) -> void:
	for a in animals:
		if a.global_position.distance_to(p) < 45.0:
			a.react()

# ------------------------------------------------------------------ gifts

## The island grows: gift i appears (with a pop if `pop`).
func build_gift(i: int, pop := true) -> Vector3:
	if gifts_built.has(i):
		return Vector3.ZERO
	var node := Node3D.new()
	var m := MB.new()
	var at := Vector3.ZERO
	match GIFTS[i]:
		"balloon":
			at = Vector3(20, 45, 10)
			var cols := [Color(1, 0.3, 0.35), Color(1, 0.6, 0.2), Color(1, 0.9, 0.3), Color(0.4, 0.8, 0.4), Color(0.35, 0.6, 1), Color(0.7, 0.45, 0.95)]
			for k in 12:
				var a := TAU * k / 12.0
				m.ball(Vector3(cos(a) * 2.5, 6.0, sin(a) * 2.5), Vector3(3.0, 9.0, 3.0), cols[k % 6], 8, Vector3(0, -a, 0))
			m.ball(Vector3(0, 6.2, 0), Vector3(7.5, 8.5, 7.5), Color(1, 1, 1), 12)
			for k in 4:
				var a := TAU * k / 4.0 + 0.4
				m.rod(Vector3(cos(a) * 2.6, 2.0, sin(a) * 2.6), Vector3(cos(a) * 1.0, -1.0, sin(a) * 1.0), 0.05, Color(0.5, 0.35, 0.2), 3)
			m.box(Vector3(0, -1.6, 0), Vector3(2.2, 1.4, 2.2), Color(0.7, 0.48, 0.3))
			spinners.append([node, "balloon", 1.0])
		"flowers":
			var st: Dictionary = by_id.home
			at = st.pos
			var cols := [Color(1, 0.4, 0.55), Color(1, 0.85, 0.3), Color(0.75, 0.55, 1), Color(1, 0.6, 0.3)]
			for k in 40:
				var q: Vector3 = st.pos + st.fwd * rng.randf_range(-30, 30) + st.right * rng.randf_range(-12, -5) * (1 if k % 2 == 0 else -1.8)
				q.y = _ground(q.x, q.z)
				q -= at
				m.cyl(q + Vector3.UP * 0.6, 0.06, 1.2, Color(0.3, 0.6, 0.25), 4)
				for pp in 5:
					var a := TAU * pp / 5.0
					m.ball(q + Vector3(cos(a) * 0.35, 1.25, sin(a) * 0.35), Vector3(0.45, 0.18, 0.45), cols[k % 4], 5)
				m.ball(q + Vector3.UP * 1.28, Vector3(0.3, 0.2, 0.3), Color(1, 0.9, 0.3), 5)
		"playground":
			var st: Dictionary = by_id.home
			at = st.pos + st.right * 14.0 - st.fwd * 42.0
			at.y = _ground(at.x, at.z)
			# slide
			m.box(Vector3(0, 1.8, 0), Vector3(2, 0.2, 2), Color(1, 0.8, 0.2))
			for q in [Vector3(-0.9, 0, -0.9), Vector3(0.9, 0, -0.9), Vector3(-0.9, 0, 0.9), Vector3(0.9, 0, 0.9)]:
				m.cyl(q + Vector3.UP * 0.9, 0.08, 1.8, Color(0.3, 0.6, 1), 5)
			m.box(Vector3(0, 1.0, 2.4), Vector3(1.4, 0.15, 3.6), Color(1, 0.35, 0.4), Vector3(-0.5, 0, 0))
			# swings
			for q in [Vector3(-4, 0, 0), Vector3(-7, 0, 0)]:
				m.rod(q + Vector3(-0.2, 0, -1.4), q + Vector3(0, 3.0, 0), 0.08, Color(0.3, 0.7, 0.4), 5)
				m.rod(q + Vector3(-0.2, 0, 1.4), q + Vector3(0, 3.0, 0), 0.08, Color(0.3, 0.7, 0.4), 5)
			m.rod(Vector3(-4, 3.0, 0), Vector3(-7, 3.0, 0), 0.08, Color(0.3, 0.7, 0.4), 5)
			for q in [Vector3(-4.5, 0, 0), Vector3(-6.5, 0, 0)]:
				m.rod(q + Vector3(0, 3, -0.3), q + Vector3(0, 0.8, -0.3), 0.02, Color(0.3, 0.3, 0.3), 3)
				m.rod(q + Vector3(0, 3, 0.3), q + Vector3(0, 0.8, 0.3), 0.02, Color(0.3, 0.3, 0.3), 3)
				m.box(q + Vector3(0, 0.75, 0), Vector3(0.5, 0.08, 0.8), Color(1, 0.5, 0.3))
			# sandbox
			m.box(Vector3(4, 0.15, 0), Vector3(3, 0.3, 3), Color(0.98, 0.88, 0.6))
			m.box(Vector3(4, 0.25, -1.5), Vector3(3.2, 0.4, 0.2), Color(0.7, 0.45, 0.3))
		"lighthouse":
			var st: Dictionary = by_id.beach
			at = st.pos + st.right * 34.0 + st.fwd * 26.0
			at.y = maxf(_ground(at.x, at.z), 0.0)
			var lh: Node3D = Kit.scene("res://models/gemini/lighthouse.glb").instantiate()
			lh.scale = Vector3.ONE * 1.9
			node.add_child(lh)
			var beam := MB.new()
			beam.box(Vector3(0, 0, 6), Vector3(0.6, 0.6, 12), Color(1, 0.95, 0.6))
			var bn := beam.node(MB.glow_material(), false)
			bn.position = Vector3.UP * 19.5
			node.add_child(bn)
			spinners.append([bn, "y", 1.2])
		"ferris":
			var st: Dictionary = by_id.icecream
			at = st.pos + st.right * 30.0 - st.fwd * 14.0
			at.y = _ground(at.x, at.z)
			for sx in [-1.5, 1.5]:
				m.rod(Vector3(sx, 0, -5), Vector3(sx, 11, 0), 0.25, Color(1, 1, 1), 6)
				m.rod(Vector3(sx, 0, 5), Vector3(sx, 11, 0), 0.25, Color(1, 1, 1), 6)
			var wheel := Node3D.new()
			wheel.position = Vector3(0, 11, 0)
			node.add_child(wheel)
			var wm := MB.new()
			var cols := [Color(1, 0.35, 0.4), Color(1, 0.8, 0.2), Color(0.35, 0.65, 1), Color(0.5, 0.85, 0.4), Color(0.75, 0.5, 1), Color(1, 0.55, 0.2)]
			wm.add("torus", MB.T(Vector3.ZERO, Vector3(18, 18, 18), Vector3(0, 0, PI * 0.5)), Color(1, 0.6, 0.8), 32)
			for k in 12:
				var a := TAU * k / 12.0
				wm.rod(Vector3.ZERO, Vector3(0, cos(a), sin(a)) * 8.8, 0.08, Color(1, 1, 1), 4)
			wheel.add_child(wm.node())
			for k in 6:
				var a := TAU * k / 6.0
				var cab := MB.new()
				cab.box(Vector3(0, -1.0, 0), Vector3(1.8, 1.4, 1.6), cols[k])
				cab.box(Vector3(0, -0.15, 0), Vector3(2.0, 0.2, 1.8), Color(1, 1, 1))
				var cn := cab.node(null, false)
				cn.position = Vector3(0, cos(a), sin(a)) * 9.0
				wheel.add_child(cn)
			spinners.append([wheel, "ferris", 0.25])
		"rainbow":
			at = Vector3(-110, 0, 30)
			at.y = _ground(at.x, at.z)
			var cols := [Color(1, 0.3, 0.3), Color(1, 0.6, 0.2), Color(1, 0.9, 0.25), Color(0.4, 0.85, 0.4), Color(0.3, 0.6, 1), Color(0.6, 0.4, 0.95)]
			for k in 6:
				var r := 30.0 - k * 1.6
				for s in 24:
					var a0 := PI * s / 24.0
					var a1 := PI * (s + 1) / 24.0
					m.rod(Vector3(cos(a0) * r, sin(a0) * r, 0), Vector3(cos(a1) * r, sin(a1) * r, 0), 0.9, cols[k], 5)
			for sx in [-27.0, 27.0]:
				m.ball(Vector3(sx, 0, 0), Vector3(9, 5, 7), Color(1, 1, 1), 10)
		"windmill":
			var st: Dictionary = by_id.farm
			at = st.pos + st.right * 50.0 - st.fwd * 12.0
			at.y = _ground(at.x, at.z)
			m.cyl(Vector3.UP * 5.0, 2.2, 10.0, Color(1, 0.96, 0.9), 12)
			m.cone(Vector3.UP * 11.5, 2.8, 3.0, Color(0.85, 0.3, 0.25), 12)
			var blades := Node3D.new()
			blades.position = Vector3(0, 9.5, -2.4)
			node.add_child(blades)
			var bm := MB.new()
			for k in 4:
				var a := TAU * k / 4.0
				bm.box(Vector3(cos(a), sin(a), 0) * 3.4, Vector3(1.4, 6.2, 0.15), Color(1, 1, 1), Vector3(0, 0, a - PI * 0.5))
			bm.ball(Vector3.ZERO, Vector3(0.9, 0.9, 0.9), Color(0.85, 0.3, 0.25), 8)
			blades.add_child(bm.node())
			spinners.append([blades, "z", 0.8])
		"bouncy":
			var st: Dictionary = by_id.home
			at = st.pos + st.right * 30.0 - st.fwd * 44.0
			at.y = _ground(at.x, at.z)
			m.box(Vector3(0, 1.0, 0), Vector3(7, 2, 7), Color(1, 0.4, 0.55))
			for q in [Vector3(-3.3, 0, -3.3), Vector3(3.3, 0, -3.3), Vector3(-3.3, 0, 3.3), Vector3(3.3, 0, 3.3)]:
				m.cyl(q + Vector3.UP * 2.6, 0.8, 5.2, Color(0.4, 0.65, 1), 10)
				m.cone(q + Vector3.UP * 6.0, 1.0, 1.8, Color(1, 0.85, 0.2), 10)
			m.ball(Vector3(0, 2.4, 0), Vector3(6, 1.6, 6), Color(1, 0.85, 0.3), 12)
			spinners.append([node, "bounce", 1.0])
		"fountain":
			var st: Dictionary = by_id.home
			at = st.pos + st.right * 9.0 - st.fwd * 18.0
			at.y = _ground(at.x, at.z)
			m.cyl(Vector3.UP * 0.4, 3.0, 0.8, Color(0.85, 0.82, 0.78), 16)
			m.cyl(Vector3.UP * 0.75, 2.6, 0.1, Color(0.4, 0.75, 1.0), 16)
			m.cyl(Vector3.UP * 1.5, 0.4, 1.6, Color(0.85, 0.82, 0.78), 10)
			m.cyl(Vector3.UP * 2.3, 1.2, 0.3, Color(0.85, 0.82, 0.78), 12)
			var water := CPUParticles3D.new()
			var sm := SphereMesh.new()
			sm.radius = 0.15
			sm.height = 0.3
			sm.radial_segments = 6
			sm.rings = 3
			var wmat := StandardMaterial3D.new()
			wmat.albedo_color = Color(0.6, 0.85, 1.0)
			wmat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
			sm.material = wmat
			water.mesh = sm
			water.amount = 40
			water.lifetime = 1.2
			water.direction = Vector3.UP
			water.spread = 20
			water.initial_velocity_min = 5
			water.initial_velocity_max = 6
			water.position = Vector3.UP * 2.6
			node.add_child(water)
	if not m.is_empty():
		node.add_child(m.node())
	node.position = at
	add_child(node)
	gifts_built[i] = node
	if pop:
		node.scale = Vector3.ONE * 0.01
		var tw := create_tween()
		tw.tween_property(node, "scale", Vector3.ONE * 1.15, 0.5).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
		tw.tween_property(node, "scale", Vector3.ONE, 0.25)
	return at

func next_gift_index() -> int:
	for i in GIFTS.size():
		if not gifts_built.has(i):
			return i
	return -1

# ------------------------------------------------------------------ update

func _process(dt: float) -> void:
	t += dt
	for st in stations:
		st.beam.visible = st.id == target and train_pos.distance_to(st.platform) > 50.0
	for s in spinners:
		var n: Node3D = s[0]
		match s[1]:
			"y":
				n.rotation.y += dt * s[2]
			"z":
				n.rotation.z += dt * s[2]
			"ferris":
				n.rotation.x += dt * s[2]
				for c in n.get_children():
					if c is MeshInstance3D and c.position != Vector3.ZERO:
						c.rotation.x = -n.rotation.x
			"bob":
				n.position.y = float(n.get_meta("y", 0.0)) + sin(t * 1.3) * 0.3
				n.rotation.z = sin(t * 0.9) * 0.06
			"balloon":
				var a := t * 0.05
				n.position = Vector3(cos(a) * 90.0, 48.0 + sin(t * 0.4) * 4.0, sin(a) * 70.0 - 10.0)
			"bounce":
				n.scale = Vector3(1.0 + sin(t * 5.0) * 0.03, 1.0 - sin(t * 5.0) * 0.03, 1.0 + sin(t * 5.0) * 0.03)
