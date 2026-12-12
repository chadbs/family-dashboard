class_name Places
extends Node3D
## The six stations and the places around them, plus the "island grows"
## gifts that appear as deliveries are made.

# side: +1 platform on the right of the travel direction, -1 on the left.
const STATIONS := [
	{ "id": "home", "icon": "home", "track": 0, "at": Vector2(-40, 120), "side": 1, "color": Color(1.0, 0.45, 0.55), "name": "Home" },
	{ "id": "farm", "icon": "farm", "track": 0, "at": Vector2(0, -115), "side": 1, "color": Color(0.9, 0.3, 0.25), "name": "the Farm" },
	{ "id": "icecream", "icon": "icecream", "track": 0, "at": Vector2(161, 42), "side": 1, "color": Color(1.0, 0.6, 0.8), "name": "the Ice Cream Shop" },
	{ "id": "grandma", "icon": "grandma", "track": 1, "at": Vector2(-152, -132), "side": 1, "color": Color(0.7, 0.55, 1.0), "name": "Grandma's House" },
	{ "id": "beach", "icon": "beach", "track": 2, "at": Vector2(224, 38), "side": -1, "color": Color(0.3, 0.75, 1.0), "name": "the Beach" },
	{ "id": "rocket", "icon": "rocket", "track": 3, "at": Vector2(-38, 184), "side": -1, "color": Color(0.45, 0.5, 1.0), "name": "the rocket" },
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

const GIFTS := ["balloon", "flowers", "playground", "lighthouse", "ferris", "rainbow", "windmill", "bouncy", "fountain"]
const GIFT_AT := [1, 2, 3, 5, 7, 9, 12, 15, 18]

func build(w: World) -> void:
	world = w
	tracks = w.tracks
	rng.seed = 777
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
			st.spots.append(q + st.right * 3.6 + Vector3.UP * 0.95)
		stations.append(st)
		by_id[st.id] = st
		tracks.stations.append(st)
		world.clear_zones.append([Vector2(p.x, p.z), 26.0])
	world.clear_zones.append([Vector2(-50, 90), 45.0])     # town
	world.clear_zones.append([Vector2(5, -82), 40.0])      # farm fields
	world.clear_zones.append([Vector2(-45, 205), 30.0])    # rocket pad
	world.clear_zones.append([Vector2(132, 40), 22.0])     # ice cream
	for st in stations:
		_platform(st)
	_town()
	_farm()
	_icecream()
	_grandma()
	_beach()
	_rocket()
	for i in GIFTS.size():
		if int(G.save.stars) >= GIFT_AT[i]:
			build_gift(i, false)

# ------------------------------------------------------------------ stations

func _platform(st: Dictionary) -> void:
	var m := MB.new()
	var col: Color = st.color
	var stone := Color(0.93, 0.88, 0.8)
	for k in 6:
		var dd: float = st.d - 11.0 + k * 4.4
		var q := tracks.pos(st.track, dd)
		var f := tracks.dir(st.track, dd)
		var r := f.cross(Vector3.UP).normalized() * float(st.side)
		var yaw := atan2(f.x, f.z)
		m.box(q + r * 3.7 + Vector3.UP * 0.4, Vector3(3.0, 1.1, 4.6), stone, Vector3(0, yaw, 0))
		m.box(q + r * 2.3 + Vector3.UP * 0.96, Vector3(0.3, 0.04, 4.6), Color(1, 0.85, 0.2), Vector3(0, yaw, 0))   # yellow line
	var c: Vector3 = st.pos + st.right * 4.4
	var yaw0 := atan2(st.fwd.x, st.fwd.z)
	for dz in [-4.5, 4.5]:
		m.cyl(c + st.fwd * dz + Vector3.UP * 2.7, 0.14, 3.6, Color(1, 1, 1), 8)
	m.box(c + Vector3.UP * 4.6, Vector3(3.6, 0.3, 11.0), col, Vector3(0, yaw0, 0))
	m.box(c + Vector3.UP * 4.85, Vector3(2.4, 0.2, 10.4), col.lightened(0.35), Vector3(0, yaw0, 0))
	# scalloped trim
	for k in 9:
		m.ball(c + st.fwd * (-4.8 + k * 1.2) - st.right * 1.8 + Vector3.UP * 4.4, Vector3(0.7, 0.5, 0.7), Color(1, 1, 1), 6)
	# bench and flower pots
	m.box(c + st.right * 0.9 + Vector3.UP * 1.4, Vector3(0.6, 0.15, 2.6), Color(0.7, 0.45, 0.28), Vector3(0, yaw0, 0))
	for dz in [-8.0, 8.0]:
		var pp: Vector3 = st.pos + st.right * 4.2 + st.fwd * dz + Vector3.UP * 1.2
		m.cyl(pp, 0.35, 0.6, Color(0.85, 0.45, 0.3), 8)
		m.ball(pp + Vector3.UP * 0.5, Vector3(0.8, 0.6, 0.8), Color(0.4, 0.75, 0.35), 7)
		m.ball(pp + Vector3(0.2, 0.75, 0.1), Vector3(0.25, 0.25, 0.25), col, 5)
	# sign post
	var sp: Vector3 = st.pos + st.right * 6.2 + st.fwd * 7.0
	m.cyl(sp + Vector3.UP * 3.5, 0.18, 7.0, Color(1, 1, 1), 8)
	var mi := m.node()
	mi.name = "Station_" + st.id
	add_child(mi)
	var sign := Sprite3D.new()
	sign.texture = Icons.tex(st.icon)
	sign.pixel_size = 0.012
	sign.billboard = BaseMaterial3D.BILLBOARD_FIXED_Y
	sign.position = sp + Vector3.UP * 8.2
	sign.shaded = false
	sign.alpha_cut = SpriteBase3D.ALPHA_CUT_DISABLED
	add_child(sign)
	var disc := MB.new()
	disc.cyl(Vector3.ZERO, 1.75, 0.2, Color(1, 1, 1), 24, Vector3(PI * 0.5, 0, 0))
	disc.add("torus", MB.T(Vector3.ZERO, Vector3(3.6, 0.6, 3.6), Vector3(PI * 0.5, 0, 0)), col, 24)
	var dn := disc.node(null, false)
	dn.position = sp + Vector3.UP * 8.2 - Vector3(0, 0, 0)
	add_child(dn)
	st.sign = sign
	st.disc = dn
	# beacon: a soft light pillar shown when this is where to go
	var bm := CylinderMesh.new()
	bm.top_radius = 2.2
	bm.bottom_radius = 2.2
	bm.height = 60.0
	bm.radial_segments = 16
	bm.cap_top = false
	bm.cap_bottom = false
	var mat := StandardMaterial3D.new()
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
	mat.cull_mode = BaseMaterial3D.CULL_DISABLED
	mat.albedo_color = Color(col.r, col.g, col.b, 0.28)
	mat.disable_receive_shadows = true
	bm.material = mat
	var beam := MeshInstance3D.new()
	beam.mesh = bm
	beam.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	beam.position = st.platform + Vector3.UP * 30.0
	beam.visible = false
	add_child(beam)
	st.beam = beam

func set_target(id: String) -> void:
	for st in stations:
		st.beam.visible = st.id == id

# ------------------------------------------------------------------ helpers

func _ground(x: float, z: float) -> float:
	return Terrain.height(x, z)

func _house(m: MB, p: Vector3, yaw: float, body: Color, roof: Color, s := 1.0) -> void:
	var b := Basis(Vector3.UP, yaw)
	var w := 5.0 * s
	var h := 3.6 * s
	m.box(p + Vector3.UP * h * 0.5, Vector3(w, h, w * 0.9), body, Vector3(0, yaw, 0))
	m.add("prism", Transform3D(b * Basis.from_scale(Vector3(w * 1.2, 2.6 * s, w * 1.0)), p + Vector3.UP * (h + 1.3 * s)), roof)
	m.box(p + b * Vector3(0, 1.0 * s, -w * 0.46), Vector3(1.1 * s, 2.0 * s, 0.2), Color(0.6, 0.38, 0.25), Vector3(0, yaw, 0))
	for sx in [-1.4, 1.4]:
		m.box(p + b * Vector3(sx * s, 2.3 * s, -w * 0.46), Vector3(0.9 * s, 0.9 * s, 0.15), Color(0.65, 0.88, 1.0), Vector3(0, yaw, 0))
		m.box(p + b * Vector3(sx * s, 1.75 * s, -w * 0.5), Vector3(1.1 * s, 0.25 * s, 0.4), Color(0.4, 0.75, 0.35), Vector3(0, yaw, 0))
	m.box(p + b * Vector3(1.4 * s, h + 2.2 * s, 0.6 * s), Vector3(0.7 * s, 1.6 * s, 0.7 * s), Color(0.75, 0.4, 0.32), Vector3(0, yaw, 0))

func _face_track(p: Vector3, st: Dictionary) -> float:
	var d: Vector3 = st.pos - p
	return atan2(-d.x, -d.z) + PI

func _add(m: MB, nm: String, shadows := true) -> MeshInstance3D:
	var mi := m.node(null, shadows)
	mi.name = nm
	add_child(mi)
	return mi

func _ring_positions(c: Vector3, r: float, n: int, a0: float, a1: float) -> Array:
	var out := []
	for i in n:
		var a := lerpf(a0, a1, float(i) / maxf(n - 1, 1))
		var p := c + Vector3(cos(a), 0, sin(a)) * r
		p.y = _ground(p.x, p.z)
		out.append(p)
	return out

# ------------------------------------------------------------------ places

func _town() -> void:
	var st: Dictionary = by_id.home
	var m := MB.new()
	var bodies := [Color(1.0, 0.85, 0.75), Color(0.75, 0.9, 1.0), Color(1.0, 0.95, 0.7), Color(0.85, 1.0, 0.8), Color(1.0, 0.8, 0.9), Color(0.9, 0.85, 1.0)]
	var roofs := [Color(0.9, 0.35, 0.3), Color(0.35, 0.5, 0.85), Color(0.95, 0.6, 0.2), Color(0.55, 0.35, 0.7)]
	var base: Vector3 = st.pos
	var inside: Vector3 = st.right
	var f: Vector3 = st.fwd
	var k := 0
	for row in 2:
		for i in 6:
			var p := base + inside * (14.0 + row * 13.0) + f * (-28.0 + i * 11.0 + row * 5.0)
			p += Vector3(rng.randf_range(-1.5, 1.5), 0, rng.randf_range(-1.5, 1.5))
			p.y = _ground(p.x, p.z)
			var yaw := atan2(inside.x, inside.z) + PI + rng.randf_range(-0.15, 0.15)
			_house(m, p, yaw, bodies[k % bodies.size()], roofs[k % roofs.size()], rng.randf_range(0.9, 1.15))
			k += 1
	# across the line too
	for i in 5:
		var p := base - inside * 14.0 + f * (-24.0 + i * 12.0)
		p.y = _ground(p.x, p.z)
		_house(m, p, atan2(inside.x, inside.z) + rng.randf_range(-0.1, 0.1), bodies[(k + 2) % bodies.size()], roofs[(k + 1) % roofs.size()])
		k += 1
	# market stall with carrots
	var mp := base + inside * 9.5 + f * 13.0
	mp.y = _ground(mp.x, mp.z)
	m.box(mp + Vector3.UP * 0.6, Vector3(3.2, 1.2, 1.6), Color(0.75, 0.5, 0.3))
	for sx in [-1.4, 1.4]:
		m.cyl(mp + Vector3(sx, 1.6, 0.0), 0.08, 3.2, Color(1, 1, 1), 5)
	m.box(mp + Vector3.UP * 3.2, Vector3(3.8, 0.25, 2.2), Color(1, 0.45, 0.4))
	for i in 7:
		m.cone(mp + Vector3(-1.2 + i * 0.4, 1.35, 0.0), 0.12, 0.6, Color(1, 0.5, 0.1), 5, Vector3(PI * 0.5, 0, 0.3))
	# lamp posts
	for i in 5:
		var lp := base + inside * 7.0 + f * (-20.0 + i * 10.0)
		lp.y = _ground(lp.x, lp.z)
		m.cyl(lp + Vector3.UP * 1.8, 0.1, 3.6, Color(0.25, 0.3, 0.35), 6)
		m.ball(lp + Vector3.UP * 3.7, Vector3(0.5, 0.55, 0.5), Color(1, 0.95, 0.75), 8)
	_add(m, "Town")

func _farm() -> void:
	var st: Dictionary = by_id.farm
	var m := MB.new()
	var inside: Vector3 = st.right
	var f: Vector3 = st.fwd
	var c: Vector3 = st.pos + inside * 30.0
	c.y = _ground(c.x, c.z)
	var yaw := atan2(f.x, f.z)
	var b := Basis(Vector3.UP, yaw)
	# barn
	var bp := c + f * 16.0
	bp.y = _ground(bp.x, bp.z)
	m.box(bp + Vector3.UP * 3.0, Vector3(9, 6, 7), Color(0.85, 0.2, 0.18), Vector3(0, yaw, 0))
	m.add("prism", Transform3D(b * Basis.from_scale(Vector3(10.4, 4.0, 7.6)), bp + Vector3.UP * 8.0), Color(0.55, 0.15, 0.15))
	m.box(bp + b * Vector3(0, 2.0, -3.55), Vector3(3.6, 4.0, 0.2), Color(1, 1, 1), Vector3(0, yaw, 0))
	m.box(bp + b * Vector3(0, 2.0, -3.62), Vector3(3.0, 3.4, 0.2), Color(0.75, 0.16, 0.15), Vector3(0, yaw, 0))
	m.box(bp + b * Vector3(0, 6.5, -3.55), Vector3(1.6, 1.4, 0.2), Color(1, 1, 1), Vector3(0, yaw, 0))
	# silo
	var sp := bp + b * Vector3(6.5, 0, 1.5)
	m.cyl(sp + Vector3.UP * 5.0, 1.8, 10.0, Color(0.85, 0.85, 0.9), 14)
	m.ball(sp + Vector3.UP * 10.0, Vector3(3.6, 2.6, 3.6), Color(0.35, 0.5, 0.8), 12)
	# carrot field: rows of soil with leafy tops
	for row in 7:
		for i in 10:
			var p := c + f * (-14.0 + i * 2.2) + inside * (-6.0 + row * 2.2)
			p.y = _ground(p.x, p.z)
			m.box(p + Vector3.UP * 0.1, Vector3(1.4, 0.45, 2.4), Color(0.55, 0.37, 0.24), Vector3(0, yaw, 0))
			m.ball(p + Vector3.UP * 0.5, Vector3(0.6, 0.55, 0.6), Color(0.35, 0.72, 0.3), 5)
			m.cone(p + Vector3.UP * 0.35, 0.18, 0.3, Color(1, 0.5, 0.1), 5, Vector3(PI, 0, 0))
	# fence
	for i in 14:
		var p := c + f * (-22.0 + i * 3.0) + inside * 14.0
		p.y = _ground(p.x, p.z)
		m.box(p + Vector3.UP * 0.6, Vector3(0.2, 1.2, 0.2), Color(1, 1, 1))
		m.box(p + Vector3.UP * 0.85 + f * 1.5, Vector3(0.1, 0.15, 3.0), Color(1, 1, 1), Vector3(0, yaw, 0))
	# carrot crates on the platform for loading
	for k in 3:
		var p: Vector3 = st.platform + st.fwd * (6.0 + k * 1.3) + st.right * 1.0
		m.box(p + Vector3.UP * 0.4, Vector3(1.0, 0.8, 1.0), Color(0.75, 0.55, 0.32), Vector3(0, yaw, 0))
		for j in 4:
			m.cone(p + Vector3(-0.3 + j * 0.2, 0.9, 0), 0.1, 0.45, Color(1, 0.5, 0.1), 5, Vector3(PI * 0.5, 0, 0))
	# milk cans
	for k in 2:
		var p: Vector3 = st.platform - st.fwd * (6.0 + k * 1.0) + st.right * 1.0
		m.cyl(p + Vector3.UP * 0.5, 0.35, 1.0, Color(0.85, 0.88, 0.92), 10)
		m.cyl(p + Vector3.UP * 1.1, 0.2, 0.25, Color(0.3, 0.55, 0.95), 8)
	_add(m, "Farm")
	# animals in the meadow
	for i in 6:
		var p := c - f * 20.0 + inside * rng.randf_range(-8, 10) + f * rng.randf_range(-6, 6)
		p.y = _ground(p.x, p.z)
		_animal("sheep" if i % 2 == 0 else "cow", p, 8.0)
	for i in 5:
		var p := bp + b * Vector3(rng.randf_range(-6, 6), 0, -6.0 - rng.randf() * 4.0)
		p.y = _ground(p.x, p.z)
		_animal("chick", p, 4.0)

func _icecream() -> void:
	var st: Dictionary = by_id.icecream
	var m := MB.new()
	var inside: Vector3 = st.right
	var p: Vector3 = st.pos + inside * 16.0
	p.y = _ground(p.x, p.z)
	var yaw := atan2(inside.x, inside.z) + PI
	var b := Basis(Vector3.UP, yaw)
	m.box(p + Vector3.UP * 2.2, Vector3(8, 4.4, 6), Color(1, 0.93, 0.96), Vector3(0, yaw, 0))
	for i in 8:
		m.box(p + b * Vector3(-3.5 + i * 1.0, 4.3, -3.6), Vector3(1.0, 0.25, 1.6), Color(1, 0.5, 0.7) if i % 2 == 0 else Color(1, 1, 1), Vector3(0.35, yaw, 0))
	m.box(p + Vector3.UP * 4.6, Vector3(8.4, 0.4, 6.4), Color(1, 0.6, 0.78), Vector3(0, yaw, 0))
	m.box(p + b * Vector3(0, 1.6, -3.02), Vector3(4.0, 1.6, 0.15), Color(0.6, 0.85, 1.0), Vector3(0, yaw, 0))
	# giant cone on the roof
	var cp := p + Vector3.UP * 5.0
	m.cone(cp + Vector3.UP * 2.0, 1.4, 4.0, Color(0.92, 0.7, 0.4), 12, Vector3(PI, 0, 0))
	m.ball(cp + Vector3.UP * 4.4, Vector3(3.0, 2.6, 3.0), Color(1, 0.62, 0.78), 12)
	m.ball(cp + Vector3.UP * 5.9, Vector3(2.4, 2.0, 2.4), Color(0.6, 0.88, 1.0), 10)
	m.ball(cp + Vector3.UP * 7.1, Vector3(0.7, 0.7, 0.7), Color(0.95, 0.12, 0.2), 8)
	# tables with umbrellas
	for i in 3:
		var tp := p + b * Vector3(-5.0 + i * 5.0, 0, -8.0)
		tp.y = _ground(tp.x, tp.z)
		m.cyl(tp + Vector3.UP * 0.45, 0.8, 0.12, Color(1, 1, 1), 12)
		m.cyl(tp + Vector3.UP * 1.6, 0.06, 3.2, Color(1, 1, 1), 5)
		m.cone(tp + Vector3.UP * 3.2, 1.8, 0.9, [Color(1, 0.5, 0.6), Color(0.5, 0.8, 1), Color(1, 0.85, 0.3)][i], 10)
	_add(m, "IceCream")
	_balloons(p + Vector3.UP * 4.5 + b * Vector3(4.5, 0, -3.5))

func _balloons(p: Vector3) -> void:
	var m := MB.new()
	var cols := [Color(1, 0.3, 0.4), Color(0.3, 0.6, 1), Color(1, 0.85, 0.2), Color(0.5, 0.85, 0.4)]
	for i in 4:
		var q := p + Vector3(cos(i * 1.6) * 0.8, 3.0 + i * 0.4, sin(i * 1.6) * 0.8)
		m.rod(p, q, 0.02, Color(1, 1, 1), 3)
		m.ball(q, Vector3(0.9, 1.1, 0.9), cols[i], 10)
	var mi := _add(m, "Balloons", false)
	spinners.append([mi, "bob", 1.0])

func _grandma() -> void:
	var st: Dictionary = by_id.grandma
	var m := MB.new()
	var inside: Vector3 = st.right
	var p: Vector3 = st.pos + inside * 17.0 + st.fwd * 4.0
	p.y = _ground(p.x, p.z)
	var yaw := atan2(inside.x, inside.z) + PI
	var b := Basis(Vector3.UP, yaw)
	m.box(p + Vector3.UP * 1.0, Vector3(8, 2.0, 7), Color(0.75, 0.72, 0.68), Vector3(0, yaw, 0))
	m.box(p + Vector3.UP * 3.0, Vector3(7.6, 2.4, 6.6), Color(1.0, 0.95, 0.85), Vector3(0, yaw, 0))
	m.add("prism", Transform3D(b * Basis.from_scale(Vector3(9.0, 3.6, 8.0)), p + Vector3.UP * 6.0), Color(0.62, 0.42, 0.62))
	m.ball(p + b * Vector3(0, 1.4, -3.4), Vector3(1.6, 2.6, 0.4), Color(0.45, 0.65, 0.95), 10)
	m.ball(p + b * Vector3(-2.3, 3.0, -3.3), Vector3(1.3, 1.3, 0.3), Color(1, 0.9, 0.5), 10)
	m.ball(p + b * Vector3(2.3, 3.0, -3.3), Vector3(1.3, 1.3, 0.3), Color(1, 0.9, 0.5), 10)
	var chim := p + b * Vector3(2.0, 7.0, 1.0)
	m.box(chim, Vector3(1.0, 2.2, 1.0), Color(0.7, 0.45, 0.4), Vector3(0, yaw, 0))
	# garden
	for i in 16:
		var q := p + b * Vector3(-5.0 + (i % 8) * 1.4, 0, -6.0 - (i / 8) * 1.4)
		q.y = _ground(q.x, q.z)
		m.cyl(q + Vector3.UP * 0.3, 0.04, 0.6, Color(0.3, 0.6, 0.25), 3)
		m.ball(q + Vector3.UP * 0.65, Vector3(0.45, 0.35, 0.45), [Color(1, 0.4, 0.55), Color(1, 0.9, 0.4), Color(0.8, 0.6, 1)][i % 3], 6)
	# log pile (logs for the town)
	for k in 6:
		var lp: Vector3 = st.platform + st.fwd * (5.0 + (k % 3) * 0.0) + st.right * 1.0 + Vector3(0, 0.3 + (k / 3) * 0.55, 0) + st.fwd * ((k % 3) * 0.6)
		m.cyl(lp, 0.28, 2.2, Color(0.6, 0.4, 0.25), 8, Vector3(0, atan2(st.fwd.x, st.fwd.z) + PI * 0.5, PI * 0.5))
	_add(m, "Grandma")
	var smoke := _chimney_smoke()
	smoke.position = chim + Vector3.UP * 1.3
	add_child(smoke)
	for i in 3:
		var q := p + b * Vector3(rng.randf_range(-6, 6), 0, 6.0 + rng.randf() * 4.0)
		q.y = _ground(q.x, q.z)
		_animal("chick", q, 3.0)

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
		_animal("seaturtle", p, 10.0)
	for i in 3:
		var p: Vector3 = st.pos + sea * (8.0 + i * 3.0) + f * (8.0 - i * 9.0)
		p.y = maxf(_ground(p.x, p.z), 0.3)
		_animal("crab", p, 3.0)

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
	rocket_node = Places.make_rocket()
	rocket_node.position = p + Vector3.UP * 1.1
	add_child(rocket_node)

static func make_rocket() -> Node3D:
	var root := Node3D.new()
	var m := MB.new()
	var white := Color(0.97, 0.97, 1.0)
	var red := Color(0.95, 0.25, 0.3)
	m.cyl(Vector3.UP * 4.0, 1.6, 6.0, white, 16)
	m.ball(Vector3.UP * 1.2, Vector3(3.2, 1.6, 3.2), white, 14)
	m.cyl(Vector3.UP * 3.0, 1.66, 0.4, red, 16)
	m.cyl(Vector3.UP * 5.6, 1.66, 0.25, Color(0.3, 0.6, 1), 16)
	for i in 4:
		var a := TAU * i / 4.0
		var d := Vector3(cos(a), 0, sin(a))
		m.box(d * 1.9 + Vector3.UP * 1.6, Vector3(1.4, 2.6, 0.25), red, Vector3(0, -a, 0))
	m.cone(Vector3.UP * 0.2, 1.0, 1.0, Color(0.4, 0.4, 0.45), 12, Vector3(PI, 0, 0))
	m.cyl(Vector3.UP * 7.1, 1.7, 0.3, red, 16)
	root.add_child(m.node())
	var dome := MeshInstance3D.new()
	var sm := SphereMesh.new()
	sm.radius = 1.6
	sm.height = 3.2
	sm.radial_segments = 18
	sm.rings = 9
	dome.mesh = sm
	dome.material_override = MB.glass_material()
	dome.position = Vector3.UP * 7.6
	dome.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	root.add_child(dome)
	var seat := Node3D.new()
	seat.name = "Seat"
	seat.position = Vector3.UP * 7.2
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
			for k in 6:
				m.cyl(Vector3.UP * (1.5 + k * 3.0), 2.2 - k * 0.15, 3.0, Color(1, 0.3, 0.3) if k % 2 == 0 else Color(1, 1, 1), 14)
			m.cyl(Vector3.UP * 19.5, 1.6, 2.6, Color(1, 0.95, 0.7), 12)
			m.cone(Vector3.UP * 21.8, 2.0, 2.0, Color(0.3, 0.35, 0.5), 12)
			m.cyl(Vector3.UP * 0.4, 3.4, 0.8, Color(0.7, 0.7, 0.72), 10)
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
				n.position.y = sin(t * 1.3) * 0.3
			"balloon":
				var a := t * 0.05
				n.position = Vector3(cos(a) * 90.0, 48.0 + sin(t * 0.4) * 4.0, sin(a) * 70.0 - 10.0)
			"bounce":
				n.scale = Vector3(1.0 + sin(t * 5.0) * 0.03, 1.0 - sin(t * 5.0) * 0.03, 1.0 + sin(t * 5.0) * 0.03)
