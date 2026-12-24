class_name PlaneTrip
extends RefCounted
## The airplane mission: the family climbs into a little open-cockpit plane
## at the Sky Port, you fly it out over the sea through golden rings (Sophie's
## plane steers itself), and land in snowy Colorado where Grandma, Grandpa
## and the cousins are waiting by their cabin for big hugs. Then home again.

const COLORADO := Vector3(0, 40, 5200)    # far beyond the sea, past the fog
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
	root.add_child(World.model("plane"))
	var p := World.model("plane_prop")
	p.position = Vector3(0, 1.6, -3.75)
	p.name = "Prop"
	root.add_child(p)
	var sh := Kit.shadow(9.0, 8.0)
	sh.name = "Shadow"
	sh.position.y = 0.06
	root.add_child(sh)
	for i in 3:
		var s := Node3D.new()
		s.position = Vector3(0, 2.3, [-1.8, 0.0, 1.6][i])
		s.name = "Seat%d" % i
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
	plane.get_node("Shadow").visible = false
	while t < 5.0:
		await tree.process_frame
		var dt := tree.root.get_process_delta_time()
		t += dt
		spd = minf(spd + dt * 9.0, FLY_SPEED)
		dist += spd * dt
		var lift := maxf(0.0, dist - 35.0) * 0.35
		var at := start + fwd * dist + Vector3.UP * lift
		at.y = maxf(at.y, Terrain.height(at.x, at.z) + minf(12.0, dist * 0.1))
		plane.global_position = at
		plane.rotation.x = -clampf(lift * 0.02, 0.0, 0.25) if lift > 0.0 else 0.0
		spin(dt, 30.0)
		cam.cine_look = plane.global_position
		cam.cine_pos = cam.cine_pos.lerp(plane.global_position - fwd * 22.0 + Vector3.UP * 8.0, dt * 1.2)
	_build_colorado()          # piece by piece while they fly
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
	plane.get_node("Shadow").visible = true
	for h in g.world.island.find_children("Headland*", "MeshInstance3D", true, false):
		h.visible = true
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
	g.world.env.fog_density = 0.00105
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
	# no far-off headland may sit in the way
	for h in g.world.island.find_children("Headland*", "MeshInstance3D", true, false):
		var c: Vector3 = h.global_transform * h.get_aabb().get_center() - pos
		h.visible = c.dot(fwd) < 0.0 or absf(c.dot(fwd.cross(Vector3.UP))) > 420.0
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
		var over := maxf(Terrain.height(pos.x, pos.z), Terrain.height(pos.x + dir.x * 25.0, pos.z + dir.z * 25.0)) + 14.0
		if pos.y < over:
			pos.y = move_toward(pos.y, over, 22.0 * dt)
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
		c.y = maxf(y, Terrain.height(c.x, c.z) + 18.0)
		var n := MeshInstance3D.new()
		n.mesh = mesh
		n.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		g.add_child(n)
		n.global_transform = Transform3D(Basis.looking_at(fwd, Vector3.UP), c)
		rings.append([n, c, false])
	# a few clouds to swoop past
	for i in 10:
		var cn := MeshInstance3D.new()
		cn.mesh = puff_mesh()
		cn.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		cn.scale = Vector3(1, 0.62, 1) * randf_range(60.0, 105.0)
		g.add_child(cn)
		cn.global_position = start + fwd * (160.0 + i * 100.0) + side * randf_range(28.0, 85.0) * (1.0 if i % 2 == 0 else -1.0) + Vector3.UP * randf_range(0.0, 50.0)
		rings.append([cn, Vector3(0, -9999, 0), true])

static var _puff: QuadMesh

static func puff_mesh() -> QuadMesh:
	if _puff == null:
		_puff = QuadMesh.new()
		_puff.material = Look.fx({"tex": load("res://baked/puff.png"), "face": 1.0, "near_fade": 34.0})
	return _puff

func _clear_course() -> void:
	for r in rings:
		if is_instance_valid(r[0]):
			r[0].queue_free()
	rings.clear()

# ------------------------------------------------------------------ Colorado

## Snowy Rockies round a little valley, all made in Blender.
## Takes about a second of flying time, a little each frame, so the plane
## never stutters.
var built := false
func _build_colorado() -> void:
	built = false
	var tree: SceneTree = g.get_tree()
	colorado = Node3D.new()
	colorado.visible = false
	g.add_child(colorado)
	colorado.global_position = COLORADO
	var land := MeshInstance3D.new()
	land.mesh = Look.mesh("colorado")
	land.material_override = snow_material()
	colorado.add_child(land)
	await tree.process_frame
	var s := Tracks.Strip.new()                                  # the cleared runway
	s.box(Transform3D(Basis.IDENTITY, Vector3(0, 0.02, -10)), Vector3(13, 0.16, 190), Color(0.30, 0.31, 0.34), 6, 0.9)
	for k in 14:
		s.box(Transform3D(Basis.IDENTITY, Vector3(0, 0.11, -96 + k * 13.0)), Vector3(0.5, 0.02, 5.0), Color(0.92, 0.92, 0.90), 0, 0.8)
	for sx in [-1.0, 1.0]:
		s.box(Transform3D(Basis.IDENTITY, Vector3(sx * 6.1, 0.11, -10)), Vector3(0.22, 0.02, 188), Color(0.92, 0.92, 0.90), 0, 0.8)
		for k in 16:
			s.box(Transform3D(Basis.IDENTITY, Vector3(sx * 6.9, 0.35, -100 + k * 12.0)), Vector3(0.16, 0.5, 0.16), Color(1.0, 0.72, 0.25), 10, 0.5)
	colorado.add_child(s.node("Runway"))
	await tree.process_frame
	# the forest: whole trees close by, simple ones up the hillsides
	var f := FileAccess.open("res://baked/colorado.json", FileAccess.READ)
	var trees: Array = JSON.parse_string(f.get_as_text()).trees
	var lots := [[], [], [], []]
	await tree.process_frame
	for qi in trees.size():
		if qi % 250 == 249:
			await tree.process_frame
		var q: Array = trees[qi]
		var near := Vector2(q[0], q[2]).length() < 70.0
		var k: float = q[3]
		lots[int(q[4]) + (0 if near else 2)].append(Transform3D(Basis(Vector3.UP, fmod(absf(q[0]) * 7.3, TAU)).scaled(Vector3(k, k, k)), Vector3(q[0], q[1], q[2])))
	for i in 4:
		var mm := MultiMesh.new()
		mm.transform_format = MultiMesh.TRANSFORM_3D
		mm.use_colors = true
		mm.mesh = World.plant_mesh(["pine1", "pine2", "pine1_far", "pine2_far"][i])
		mm.instance_count = lots[i].size()
		for j in lots[i].size():
			if j % 250 == 249:
				await tree.process_frame
			mm.set_instance_transform(j, lots[i][j])
			mm.set_instance_color(j, Color(1.15, 1.35, 1.75) * (0.85 + 0.3 * fmod(j * 0.37, 1.0)))
		var mmi := MultiMeshInstance3D.new()
		mmi.multimesh = mm
		mmi.material_override = World.plant_material()
		colorado.add_child(mmi)
	# Grandma and Grandpa's cabin, a snowman and a Christmas tree
	for m in [["cabin", Vector3(-24, 0, 34), -PI * 0.5, 1.0], ["snowman", Vector3(-14.5, 0, 27), -PI * 0.62, 0.72], ["baubles", Vector3(-15.5, 0, 9), 0.0, 1.0]]:
		var n := World.model(m[0])
		n.position = m[1]
		n.rotation.y = m[2]
		n.scale = Vector3.ONE * m[3]
		colorado.add_child(n)
		await tree.process_frame
	var xmas := MeshInstance3D.new()
	xmas.mesh = World.plant_mesh("pine1")
	xmas.material_override = World.plant_material()
	xmas.scale = Vector3.ONE * (6.4 / xmas.mesh.get_aabb().size.y)
	xmas.position = Vector3(-15.5, 0, 9)
	colorado.add_child(xmas)
	for q in [[Vector3(-24, 0.05, 34), 13.0], [Vector3(-14.5, 0.05, 27), 2.6], [Vector3(-15.5, 0.05, 9), 5.0]]:
		var sh := Kit.shadow(q[1], q[1])
		sh.position = q[0]
		colorado.add_child(sh)
	# gentle snowfall
	var snow := CPUParticles3D.new()
	var qm := QuadMesh.new()
	qm.size = Vector2(0.09, 0.09)
	qm.material = Look.fx({"face": 2.0})
	snow.mesh = qm
	snow.amount = 200
	snow.lifetime = 7.0
	snow.preprocess = 3.0
	snow.emission_shape = CPUParticles3D.EMISSION_SHAPE_BOX
	snow.emission_box_extents = Vector3(22, 1, 22)
	snow.direction = Vector3(0.2, -1, 0.1)
	snow.spread = 12.0
	snow.gravity = Vector3.ZERO
	snow.initial_velocity_min = 1.6
	snow.initial_velocity_max = 2.6
	snow.position = Vector3(-3, 13, 14)
	colorado.add_child(snow)
	built = true

static var _snow_mat: ShaderMaterial

static func snow_material() -> ShaderMaterial:
	if _snow_mat == null:
		_snow_mat = ShaderMaterial.new()
		_snow_mat.shader = load("res://scripts/ground.gdshader")
		_snow_mat.set_shader_parameter("snowy", 1.0)
		_snow_mat.set_shader_parameter("map", load("res://baked/colorado_map.png"))
		_snow_mat.set_shader_parameter("detail", load("res://textures/real/detail.png"))
	return _snow_mat

func _colorado(riders: Array) -> void:
	var tree: SceneTree = g.get_tree()
	var cam: CamRig = g.cam
	_clear_course()
	while not built:
		await tree.process_frame
	colorado.visible = true
	g.world.env.fog_density = 0.0005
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
		cam.cine_pos = p + Vector3(15, 3.5 + 3.0 * a, -20).lerp(Vector3(13, 5, 14), a)
		cam.cine_look = p + Vector3.UP * (2.0 + 5.0 * (1.0 - a))
		if t < 0.1:
			cam.snap()
	g.sfx.play("boing", -4.0, 0.7)
	for c in party:
		c.cheer(3.0)
	G.say("We made it to Colorado! Hugs for Grandma and Grandpa and the cousins!", true)
	cam.cine_pos = COLORADO + Vector3(1.5, 3.4, 9)
	cam.cine_look = COLORADO + Vector3(-12, 2.0, 22)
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
