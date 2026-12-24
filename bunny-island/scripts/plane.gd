class_name PlaneTrip
extends RefCounted
## The airplane mission: the family climbs into a little open-cockpit plane
## at the Sky Port, you fly it out over the sea through golden rings (Sophie's
## plane steers itself), and land in snowy Colorado where Grandma, Grandpa
## and the cousins are waiting by their cabin for big hugs. Then home again.

const COLORADO := Vector3(0, 0, 5200)    # far beyond the sea, past the fog
const FLY_SPEED := 30.0

var g                    # the game (main.gd)
var plane: Node3D
var prop: Node3D
var seats: Array[Node3D] = []
var colorado: Node3D
var rings: Array = []    # [node, centre, passed]
var got := 0
var flying := false

static func build_plane() -> Node3D:
	var root := Node3D.new()
	var m := MB.new()
	var body := Color(0.98, 0.5, 0.45)
	var cream := Color(1.0, 0.96, 0.88)
	var blue := Color(0.3, 0.6, 1.0)
	m.add("capsule", MB.T(Vector3(0, 1.6, 0), Vector3(2.6, 7.6, 2.6), Vector3(PI * 0.5, 0, 0)), body, 16)
	m.ball(Vector3(0, 1.6, -3.4), Vector3(1.9, 1.9, 1.4), cream, 14)                 # nose
	m.box(Vector3(0, 1.3, -0.6), Vector3(10.0, 0.25, 1.9), cream)                     # lower wing
	m.box(Vector3(0, 3.5, -0.6), Vector3(10.4, 0.25, 1.9), body)                      # upper wing
	for sx in [-3.8, 3.8]:
		for z in [-1.2, 0.0]:
			m.cyl(Vector3(sx, 2.4, z), 0.07, 2.2, cream, 6)                         # struts
	m.box(Vector3(0, 1.9, 3.4), Vector3(3.6, 0.18, 1.2), body)                        # tail wing
	m.box(Vector3(0, 2.6, 3.6), Vector3(0.18, 1.6, 1.1), blue)                        # fin
	m.box(Vector3(0, 2.75, -1.1), Vector3(1.5, 0.6, 0.12), Color(0.75, 0.9, 1.0))     # windscreen
	for sx in [-1.0, 1.0]:
		m.rod(Vector3(sx * 0.5, 1.2, -1.2), Vector3(sx * 1.0, 0.45, -1.2), 0.08, cream, 6)
		m.cyl(Vector3(sx * 1.05, 0.42, -1.2), 0.42, 0.25, Color(0.2, 0.2, 0.24), 12, Vector3(0, 0, PI * 0.5))
	m.ball(Vector3(0, 0.6, 3.5), Vector3(0.3, 0.3, 0.3), Color(0.2, 0.2, 0.24), 8)
	for z in [-1.8, 0.0, 1.6]:
		m.ball(Vector3(0, 2.6, z), Vector3(1.6, 0.4, 1.3), Color(0.55, 0.35, 0.25), 10)   # open seats
	m.box(Vector3(1.32, 1.7, 0.3), Vector3(0.05, 0.5, 3.5), blue)                    # stripe
	m.box(Vector3(-1.32, 1.7, 0.3), Vector3(0.05, 0.5, 3.5), blue)
	root.add_child(m.node())
	var p := Node3D.new()
	p.position = Vector3(0, 1.6, -4.15)
	root.add_child(p)
	var pm := MB.new()
	pm.box(Vector3.ZERO, Vector3(3.4, 0.35, 0.08), Color(0.35, 0.25, 0.2))
	pm.ball(Vector3(0, 0, -0.1), Vector3(0.45, 0.45, 0.4), blue, 10)
	p.add_child(pm.node())
	p.name = "Prop"
	for z in [-1.8, 0.0, 1.6]:
		var s := Node3D.new()
		s.position = Vector3(0, 2.55, z)
		s.name = "Seat"
		root.add_child(s)
	return root

func setup(game) -> void:
	g = game
	plane = build_plane()
	g.add_child(plane)
	prop = plane.get_node("Prop")
	for c in plane.get_children():
		if c.name.begins_with("Seat"):
			seats.append(c)
	park()

func park() -> void:
	var st: Dictionary = g.places.by_id.rocket
	var p: Vector3 = st.pos + st.right * 8.5 - st.fwd * 14.0
	p.y = st.platform.y - 0.9
	plane.global_transform = Transform3D(Basis.looking_at(st.fwd, Vector3.UP), p)

func spin(dt: float, rate: float) -> void:
	prop.rotation.z += dt * rate

# ------------------------------------------------------------------ the trip

func run(st: Dictionary) -> void:
	var tree: SceneTree = g.get_tree()
	var cam: CamRig = g.cam
	var riders: Array = g.riders
	cam.cine = true
	cam.cine_rate = 2.0
	cam.cine_pos = plane.global_position + st.right * 14.0 + st.fwd * 6.0 + Vector3.UP * 5.0
	cam.cine_look = plane.global_position + Vector3.UP * 2.0
	# hop aboard
	for i in riders.size():
		var c: Critter = riders[i]
		c.reparent(g)
		var seat: Node3D = seats[i % seats.size()]
		var spot: Vector3 = st.spots[1 + i % 3]
		c.hop_path([spot, spot.lerp(seat.global_position, 0.5) + Vector3.UP * 1.5, seat.global_position], 0.45, 1.0)
		c.arrived.connect(_seat.bind(c, seat), CONNECT_ONE_SHOT)
		await tree.create_timer(0.35, false).timeout
	G.say("Buckle up! Let's fly to Colorado!", true)
	await tree.create_timer(1.8, false).timeout
	# take off: roll, then climb out over the sea
	g.sfx.play("whoosh")
	var t := 0.0
	var start := plane.global_position
	var fwd: Vector3 = st.fwd
	var spd := 0.0
	var dist := 0.0
	while t < 5.0:
		await tree.process_frame
		var dt := tree.root.get_process_delta_time()
		t += dt
		spd = minf(spd + dt * 9.0, FLY_SPEED)
		dist += spd * dt
		var lift := maxf(0.0, dist - 35.0) * 0.35
		plane.global_position = start + fwd * dist + Vector3.UP * lift
		plane.rotation.x = -clampf(lift * 0.02, 0.0, 0.25) if lift > 0.0 else 0.0
		spin(dt, 30.0)
		cam.cine_look = plane.global_position
		cam.cine_pos = cam.cine_pos.lerp(plane.global_position - fwd * 22.0 + Vector3.UP * 8.0, dt * 1.2)
	await _fly(fwd)
	await _colorado(riders)
	# home again
	g.hud.fade(1.0, 0.6)
	await tree.create_timer(0.7, false).timeout
	_clear_course()
	if colorado:
		colorado.queue_free()
		colorado = null
	park()
	for i in riders.size():
		var c: Critter = riders[i]
		if is_instance_valid(c):
			c.reparent(seats[i % seats.size()])
			c.position = Vector3.ZERO
			c.rotation = Vector3.ZERO
	cam.cine_rate = 3.0
	cam.cine_pos = plane.global_position + st.right * 14.0 + st.fwd * 8.0 + Vector3.UP * 6.0
	cam.cine_look = plane.global_position + Vector3.UP * 2.0
	cam.snap()
	g.world.env.fog_enabled = true
	g.hud.fade(0.0, 0.6)
	G.say("We're home! What a great trip!", true)
	for i in riders.size():
		var c: Critter = riders[i]
		if is_instance_valid(c):
			c.reparent(g)
			var spot: Vector3 = st.spots[1 + i % 3]
			c.hop_path([spot], 0.5, 1.4)
			c.arrived.connect(func(): c.cheer(2.5), CONNECT_ONE_SHOT)
		await tree.create_timer(0.3, false).timeout
	await tree.create_timer(2.0, false).timeout

func _seat(c: Critter, seat: Node3D) -> void:
	c.reparent(seat)
	c.position = Vector3.ZERO
	c.face_yaw = 0.0
	c.rotation = Vector3.ZERO
	c.wave(1.5)

## Fly the ring course: steer with left/right and up/down.
func _fly(fwd: Vector3) -> void:
	var tree: SceneTree = g.get_tree()
	var cam: CamRig = g.cam
	got = 0
	var heading := atan2(fwd.x, fwd.z)
	var pos := plane.global_position
	pos.y = maxf(pos.y, 30.0)
	_build_course(pos, fwd)
	G.say("Fly through the golden rings!" if not G.little() else "Wheee! We're flying!", true)
	var t := 0.0
	var bank := 0.0
	var climb := 0.0
	var course_len := 34.0
	flying = true
	while t < course_len:
		await tree.process_frame
		if g.state == "paused":
			continue
		var dt := tree.root.get_process_delta_time()
		t += dt
		var turn := Input.get_axis("left", "right")
		var vert := Input.get_axis("down", "up")
		if G.little():
			var next := _next_ring(pos)
			if next != Vector3.ZERO:
				var to := next - pos
				var want := atan2(to.x, to.z)
				turn = clampf(wrapf(heading - want, -PI, PI) * 2.0, -1.0, 1.0)
				vert = clampf((next.y - pos.y) * 0.15, -1.0, 1.0)
		heading -= turn * dt * 0.9
		bank = lerpf(bank, turn * 0.6, dt * 3.0)
		climb = lerpf(climb, vert, dt * 3.0)
		var dir := Vector3(sin(heading), 0, cos(heading))
		pos += dir * FLY_SPEED * dt
		pos.y = clampf(pos.y + climb * 14.0 * dt, 18.0, 95.0)
		plane.global_transform = Transform3D(Basis.looking_at(dir, Vector3.UP) * Basis(Vector3.FORWARD, bank) * Basis(Vector3.RIGHT, climb * 0.25), pos)
		spin(dt, 40.0)
		cam.cine_rate = 4.0
		cam.cine_pos = pos - dir * 20.0 + Vector3.UP * 6.0
		cam.cine_look = pos + dir * 12.0
		for r in rings:
			if r[2]:
				continue
			var c: Vector3 = r[1]
			if pos.distance_to(c) < 8.0:
				r[2] = true
				got += 1
				g.sfx.play("coin", 0.0, 1.0 + got * 0.04)
				var n: Node3D = r[0]
				var tw: Tween = g.create_tween()
				tw.tween_property(n, "scale", Vector3.ONE * 1.8, 0.25)
				tw.tween_property(n, "scale", Vector3.ONE * 0.01, 0.2)
				g.hud.bump_carrot()
	flying = false
	G.say("Here comes Colorado!", true)
	g.hud.fade(1.0, 0.8)
	await tree.create_timer(0.9, false).timeout

func _next_ring(pos: Vector3) -> Vector3:
	var best := Vector3.ZERO
	var bd := INF
	for r in rings:
		if r[2]:
			continue
		var d := pos.distance_to(r[1])
		if d < bd:
			bd = d
			best = r[1]
	return best

func _build_course(start: Vector3, fwd: Vector3) -> void:
	var side := fwd.cross(Vector3.UP).normalized()
	var rm := MB.new()
	rm.add("torus", MB.T(Vector3.ZERO, Vector3(14, 14, 14), Vector3(PI * 0.5, 0, 0)), Color(1.0, 0.82, 0.25), 28)
	var mesh := rm.mesh(MB.glow_material())
	var lat := 0.0
	var y := start.y + 8.0
	for i in 14:
		lat += randf_range(-14.0, 14.0)
		lat = clampf(lat, -40.0, 40.0)
		y = clampf(y + randf_range(-10.0, 10.0), 25.0, 80.0)
		var c := start + fwd * (90.0 + i * 70.0) + side * lat
		c.y = y
		var n := MeshInstance3D.new()
		n.mesh = mesh
		n.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		g.add_child(n)
		n.global_transform = Transform3D(Basis.looking_at(fwd, Vector3.UP), c)
		rings.append([n, c, false])
	# a few clouds to swoop past
	for i in 10:
		var cm := MB.new()
		for k in 5:
			var s := randf_range(10.0, 18.0)
			cm.ball(Vector3(k * 7.0 - 14.0, randf_range(-2, 3), randf_range(-4, 4)), Vector3(s, s * 0.6, s * 0.8), Color(1, 1, 1), 10)
		var cn := cm.node(null, false)
		g.add_child(cn)
		cn.global_position = start + fwd * (120.0 + i * 95.0) + side * randf_range(-70.0, 70.0) + Vector3.UP * randf_range(10.0, 60.0)
		rings.append([cn, Vector3(0, -9999, 0), true])

func _clear_course() -> void:
	for r in rings:
		if is_instance_valid(r[0]):
			r[0].queue_free()
	rings.clear()

# ------------------------------------------------------------------ Colorado

func _build_colorado() -> void:
	colorado = Node3D.new()
	g.add_child(colorado)
	colorado.global_position = COLORADO
	# snowy valley floor
	var gm := MB.new()
	gm.cyl(Vector3(0, -0.5, 0), 520.0, 1.0, Color(0.93, 0.95, 1.0), 48)
	gm.box(Vector3(0, 0.05, 0), Vector3(14, 0.1, 160), Color(0.45, 0.45, 0.5))    # runway
	for k in 12:
		gm.box(Vector3(0, 0.12, -70 + k * 12.0), Vector3(0.6, 0.05, 5.0), Color(1, 1, 1))
	var r := RandomNumberGenerator.new()
	r.seed = 1876
	# the Rocky Mountains all around
	for i in 22:
		var a := TAU * i / 22.0 + r.randf_range(-0.1, 0.1)
		var dist := r.randf_range(300.0, 400.0)
		var h := r.randf_range(90.0, 190.0)
		var base := Vector3(cos(a) * dist, 0, sin(a) * dist)
		var w := h * r.randf_range(0.5, 0.75)
		gm.cone(base + Vector3.UP * h * 0.5, w, h, Color(0.45, 0.48, 0.55), 7, Vector3(0, r.randf() * TAU, 0))
		gm.cone(base + Vector3.UP * h * 0.82, w * 0.36, h * 0.36, Color(0.98, 0.99, 1.0), 7, Vector3(0, r.randf() * TAU, 0))
	colorado.add_child(gm.node())
	# pine forest
	var pine := Kit.merged("res://models/nature/tree_pineTallA_detailed.glb")
	var ph := maxf(pine.get_aabb().size.y, 0.1)
	var xfs := []
	for i in 260:
		var a := r.randf() * TAU
		var d := r.randf_range(30.0, 190.0)
		var p := Vector3(cos(a) * d, 0, sin(a) * d)
		if absf(p.x) < 14.0:
			continue
		var s := r.randf_range(7.0, 12.0) / ph
		xfs.append(Transform3D(Basis(Vector3.UP, r.randf() * TAU).scaled(Vector3(s, s, s)), p))
	var mm := MultiMesh.new()
	mm.transform_format = MultiMesh.TRANSFORM_3D
	mm.mesh = pine
	mm.instance_count = xfs.size()
	for i in xfs.size():
		mm.set_instance_transform(i, xfs[i])
	var mmi := MultiMeshInstance3D.new()
	mmi.multimesh = mm
	colorado.add_child(mmi)
	# Grandma and Grandpa's cabin, with a snowman
	Kit.spawn("res://models/gemini/cabin.glb", colorado, COLORADO + Vector3(-24, 0, 40), PI * 0.5, 2.0)
	var sm := MB.new()
	sm.ball(Vector3(0, 1.0, 0), Vector3(2.2, 2.0, 2.2), Color(1, 1, 1), 14)
	sm.ball(Vector3(0, 2.6, 0), Vector3(1.6, 1.5, 1.6), Color(1, 1, 1), 14)
	sm.ball(Vector3(0, 3.8, 0), Vector3(1.1, 1.1, 1.1), Color(1, 1, 1), 14)
	sm.cone(Vector3(0, 3.8, 0.75), 0.12, 0.6, Color(1, 0.5, 0.1), 8, Vector3(PI * 0.5, 0, 0))
	sm.cyl(Vector3(0, 4.45, 0), 0.5, 0.6, Color(0.15, 0.15, 0.2), 12)
	var smn := sm.node()
	colorado.add_child(smn)
	smn.global_position = COLORADO + Vector3(-14, 0, 30)

func _colorado(riders: Array) -> void:
	var tree: SceneTree = g.get_tree()
	var cam: CamRig = g.cam
	_clear_course()
	_build_colorado()
	g.world.env.fog_enabled = false
	# the welcome party: Grandma, Grandpa and the cousins
	var party := []
	var spots := [Vector3(-9, 0, 26), Vector3(-11, 0, 22), Vector3(-8, 0, 19), Vector3(-12, 0, 17), Vector3(-9, 0, 14)]
	var who := [["bunny", 1.2, "grey"], ["bunny", 1.25, "grey"], ["bunny", 0.75, "brown"], ["bunny", 0.7, "cream"], ["turtle", 0.6, "white"]]
	for i in who.size():
		var c := Critter.make(who[i][0], who[i][1], who[i][2], Color(0.95, 0.3, 0.35) if i < 2 else Critter.ACCENTS[i % 6], 300 + i)
		g.add_child(c)
		c.global_position = COLORADO + spots[i]
		c.face(COLORADO + Vector3(0, 0, 0))
		c.rotation.y = c.face_yaw
		party.append(c)
	# glide in to land
	var land_dir := Vector3(0, 0, 1)
	var t := 0.0
	var dur := 7.0
	var from := COLORADO + Vector3(0, 45, -260)
	var to := COLORADO + Vector3(0, 0.0, -10)
	cam.cine_rate = 3.0
	cam.snap()
	g.hud.fade(0.0, 0.8)
	while t < dur:
		await tree.process_frame
		var dt := tree.root.get_process_delta_time()
		t += dt
		var a := smoothstep(0.0, 1.0, t / dur)
		var p := from.lerp(to, a)
		p.y = lerpf(from.y, to.y, smoothstep(0.0, 0.85, t / dur))
		plane.global_transform = Transform3D(Basis.looking_at(land_dir, Vector3.UP) * Basis(Vector3.RIGHT, -0.08 * (1.0 - a)), p)
		spin(dt, 30.0 * (1.2 - a))
		cam.cine_pos = p + Vector3(16, 6, 18)
		cam.cine_look = p + Vector3.UP * 2.0
		if t < 0.1:
			cam.snap()
	g.sfx.play("boing", -4.0, 0.7)
	for c in party:
		c.cheer(3.0)
	G.say("We made it to Colorado! Hugs for Grandma and Grandpa and the cousins!", true)
	cam.cine_pos = COLORADO + Vector3(10, 5, 4)
	cam.cine_look = COLORADO + Vector3(-8, 1.5, 18)
	for i in riders.size():
		var c: Critter = riders[i]
		if not is_instance_valid(c):
			continue
		c.reparent(g)
		var hug: Vector3 = COLORADO + spots[i % spots.size()] + Vector3(2.0, 0, 0)
		c.hop_path([plane.global_position + Vector3(-3, 0, 0), hug], 0.45, 1.2)
		c.arrived.connect(func(): c.cheer(3.0), CONNECT_ONE_SHOT)
		await tree.create_timer(0.35, false).timeout
	g.hud.celebrate("heart")
	g.sfx.play("tada")
	await tree.create_timer(4.0, false).timeout
	G.say("Time to fly home! Bye bye, Grandma and Grandpa!", true)
	for c in party:
		c.wave(3.0)
	await tree.create_timer(2.6, false).timeout
	for c in party:
		c.queue_free()
