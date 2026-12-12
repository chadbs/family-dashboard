class_name Train
extends Node3D
## The bunny steam train: an engine with a bunny driver, a carrot tender,
## two open passenger cars (riders sit up where you can see them) and a
## cargo wagon. It runs on the Tracks, carrying a breadcrumb trail of where
## the engine has been so every car follows exactly, across switches too.

signal whistle

const TRAIL_STEP := 0.5
const PAINTS := [
	[Color(0.93, 0.25, 0.22), Color(0.2, 0.42, 0.85)],   # red & blue
	[Color(0.2, 0.55, 0.95), Color(1.0, 0.8, 0.2)],      # blue & gold
	[Color(0.3, 0.75, 0.4), Color(0.95, 0.4, 0.2)],      # green & orange
	[Color(0.75, 0.45, 0.95), Color(1.0, 0.55, 0.75)],   # purple & pink
	[Color(1.0, 0.6, 0.15), Color(0.25, 0.25, 0.3)],     # carrot orange
]

var tracks: Tracks
var t := 0
var d := 0.0
var speed := 0.0
var target_speed := 9.0
var cruise := 10.0
var trail := PackedVector3Array()   # newest last
var trail_acc := 0.0

var engine: Node3D
var cars: Array[Node3D] = []
var car_offsets: Array[float] = []
var wheels: Array[Node3D] = []
var rods: Array[Node3D] = []
var smoke: CPUParticles3D
var steam: CPUParticles3D
var bell: Node3D
var head_light: OmniLight3D
var seats: Array[Node3D] = []      # where riders sit
var cargo_slot: Node3D             # where cargo goes
var driver: Node3D
var bob := 0.0
var wheel_rot := 0.0
var toot_t := 0.0
var paint := 0

func setup(tk: Tracks, start_t: int, start_d: float) -> void:
	tracks = tk
	t = start_t
	d = start_d
	paint = int(G.save.paint) % PAINTS.size()
	_build()
	# fill the trail by walking back along the loop
	trail.clear()
	var back := 70.0
	var tk0: Tracks.Trk = tracks.tr[t]
	var k := back
	while k > 0.0:
		trail.append(tk0.pos(d - k))
		k -= TRAIL_STEP
	trail.append(tk0.pos(d))
	_place()

func _build_old() -> void:
	var p: Array = PAINTS[paint]
	var main_c: Color = p[0]
	var trim: Color = p[1]
	var black := Color(0.16, 0.16, 0.2)
	var gold := Color(1.0, 0.82, 0.3)
	# ---- engine
	engine = Node3D.new()
	add_child(engine)
	var m := MB.new()
	m.box(Vector3(0, 0.75, 0), Vector3(2.0, 0.3, 6.2), black)                          # frame
	m.cyl(Vector3(0, 1.75, -0.9), 0.95, 3.6, main_c, 16, Vector3(PI * 0.5, 0, 0))    # boiler
	for z in [-2.4, -1.2, 0.0]:
		m.cyl(Vector3(0, 1.75, z - 0.6), 1.0, 0.16, gold, 16, Vector3(PI * 0.5, 0, 0)) # boiler bands
	m.cyl(Vector3(0, 1.75, -2.75), 0.98, 0.3, black, 16, Vector3(PI * 0.5, 0, 0))    # smokebox front
	m.cyl(Vector3(0, 1.75, -2.92), 0.5, 0.1, gold, 12, Vector3(PI * 0.5, 0, 0))      # door ring
	m.cone(Vector3(0, 0.75, -3.35), 1.0, 0.9, Color(0.95, 0.3, 0.25), 4, Vector3(-PI * 0.5, PI * 0.25, 0))  # cow catcher
	m.cyl(Vector3(0, 3.0, -2.1), 0.32, 1.2, black, 10)                                  # chimney
	m.cone(Vector3(0, 3.75, -2.1), 0.62, 0.5, black, 10, Vector3(PI, 0, 0))             # chimney top
	m.ball(Vector3(0, 2.75, -0.6), Vector3(0.75, 0.6, 0.75), gold, 10)                  # dome
	m.box(Vector3(0, 2.2, 1.7), Vector3(2.3, 2.6, 2.0), trim)                           # cab
	m.box(Vector3(0, 3.6, 1.7), Vector3(2.7, 0.22, 2.5), main_c)                        # cab roof
	m.box(Vector3(0, 2.6, 1.7), Vector3(2.32, 0.9, 1.4), Color(0.85, 0.95, 1.0))      # windows (light)
	m.box(Vector3(0, 1.1, 1.7), Vector3(2.34, 0.3, 2.04), gold)                         # cab stripe
	# bunny ears on the cab roof (it's the Bunny Express!)
	for sx in [-0.5, 0.5]:
		m.rod(Vector3(sx, 3.7, 1.9), Vector3(sx * 1.3, 4.6, 2.0), 0.18, main_c, 8, "capsule")
		m.rod(Vector3(sx, 3.75, 1.85), Vector3(sx * 1.3, 4.5, 1.95), 0.1, Color(1, 0.7, 0.8), 8, "capsule")
	m.ball(Vector3(0, 2.0, -3.0), Vector3(0.5, 0.5, 0.3), Color(1, 1, 0.85), 10)       # lamp
	var mi := m.node()
	engine.add_child(mi)
	# wheels
	for z in [-1.9, -0.3, 1.3]:
		for sx in [-1.0, 1.0]:
			var w := _wheel(0.62 if z > -1.5 else 0.45, main_c)
			w.position = Vector3(sx * 1.02, 0.62 if z > -1.5 else 0.45, z)
			engine.add_child(w)
			wheels.append(w)
	for sx in [-1.0, 1.0]:
		var rm := MB.new()
		rm.box(Vector3(0, 0, -0.8), Vector3(0.1, 0.16, 1.8), Color(0.75, 0.75, 0.8))
		var rod := rm.node(null, false)
		rod.position = Vector3(sx * 1.16, 0.62, 0.5)
		engine.add_child(rod)
		rods.append(rod)
	# bell
	var bm := MB.new()
	bm.cone(Vector3(0, -0.2, 0), 0.3, 0.45, gold, 10)
	bm.ball(Vector3(0, -0.45, 0), Vector3(0.12, 0.12, 0.12), black, 6)
	bell = bm.node(null, false)
	bell.position = Vector3(0, 3.05, -1.1)
	engine.add_child(bell)
	# smoke & steam
	smoke = _puffs(Color(1, 1, 1, 0.9), 2.2, 1.6)
	smoke.position = Vector3(0, 4.0, -2.1)
	engine.add_child(smoke)
	steam = _puffs(Color(1, 1, 1, 0.8), 0.7, 0.6)
	steam.position = Vector3(0, 0.6, -2.4)
	steam.emitting = false
	engine.add_child(steam)
	head_light = OmniLight3D.new()
	head_light.position = Vector3(0, 2.0, -3.6)
	head_light.light_color = Color(1, 0.9, 0.6)
	head_light.omni_range = 14.0
	head_light.light_energy = 0.0
	engine.add_child(head_light)
	driver = Node3D.new()
	driver.position = Vector3(0, 1.45, 1.8)
	engine.add_child(driver)
	# ---- tender full of carrots
	var tender := Node3D.new()
	add_child(tender)
	var tm := MB.new()
	tm.box(Vector3(0, 0.75, 0), Vector3(2.0, 0.3, 3.2), black)
	tm.box(Vector3(0, 1.6, 0), Vector3(2.3, 1.5, 3.0), main_c)
	tm.box(Vector3(0, 1.0, 0), Vector3(2.34, 0.25, 3.04), gold)
	var r := RandomNumberGenerator.new()
	r.seed = 4
	for i in 16:
		var cp := Vector3(r.randf_range(-0.8, 0.8), 2.45, r.randf_range(-1.2, 1.2))
		tm.cone(cp, 0.2, 0.9, Color(1.0, 0.5, 0.12), 7, Vector3(r.randf_range(1.2, 1.9), r.randf() * TAU, 0))
		tm.ball(cp + Vector3(0, 0.15, 0), Vector3(0.25, 0.3, 0.25), Color(0.3, 0.75, 0.3), 5)
	tender.add_child(tm.node())
	_car_wheels(tender, main_c, [-0.9, 0.9])
	cars.append(tender)
	car_offsets.append(3.2)
	# ---- two open passenger cars
	var cols := [Color(1.0, 0.85, 0.3), Color(0.45, 0.8, 1.0)]
	for c in 2:
		var car := Node3D.new()
		add_child(car)
		var cm := MB.new()
		cm.box(Vector3(0, 0.75, 0), Vector3(2.0, 0.3, 5.0), black)
		cm.box(Vector3(0, 1.25, 0), Vector3(2.4, 0.7, 5.0), cols[c])
		cm.box(Vector3(0, 1.62, 0), Vector3(2.5, 0.14, 5.1), Color(1, 1, 1))
		for z in [-1.4, 0.2, 1.8]:
			cm.box(Vector3(0, 1.35, z - 0.25), Vector3(2.0, 0.5, 0.18), Color(0.7, 0.42, 0.28))   # bench backs
		for z in [-2.4, 2.4]:
			for sx in [-1.1, 1.1]:
				cm.cyl(Vector3(sx, 2.4, z), 0.06, 1.6, Color(1, 1, 1), 5)
		cm.box(Vector3(0, 3.25, 0), Vector3(2.7, 0.16, 5.3), main_c)                               # canopy
		for k in 6:
			cm.box(Vector3(-1.05 + k * 0.42, 3.36, 0), Vector3(0.42, 0.12, 5.0), Color(1, 1, 1) if k % 2 == 0 else cols[c])
		car.add_child(cm.node())
		_car_wheels(car, main_c, [-1.6, 1.6])
		for z in [-1.4, 0.2, 1.8]:
			for sx in [-0.5, 0.5]:
				var seat := Node3D.new()
				seat.position = Vector3(sx, 1.2, z)
				car.add_child(seat)
				seats.append(seat)
		cars.append(car)
		car_offsets.append(5.0)
	# ---- cargo wagon
	var wag := Node3D.new()
	add_child(wag)
	var wm := MB.new()
	wm.box(Vector3(0, 0.75, 0), Vector3(2.0, 0.3, 4.0), black)
	wm.box(Vector3(0, 1.1, 0), Vector3(2.3, 0.4, 4.0), Color(0.62, 0.42, 0.26))
	for sx in [-1.1, 1.1]:
		wm.box(Vector3(sx, 1.6, 0), Vector3(0.12, 0.9, 4.0), Color(0.72, 0.5, 0.3))
	for z in [-1.95, 1.95]:
		wm.box(Vector3(0, 1.6, z), Vector3(2.3, 0.9, 0.12), Color(0.72, 0.5, 0.3))
	wm.box(Vector3(0, 2.05, 0), Vector3(2.42, 0.12, 4.1), trim)
	wag.add_child(wm.node())
	_car_wheels(wag, main_c, [-1.2, 1.2])
	cargo_slot = Node3D.new()
	cargo_slot.position = Vector3(0, 1.3, 0)
	wag.add_child(cargo_slot)
	cars.append(wag)
	car_offsets.append(4.0)

func _wheel(radius: float, hub: Color) -> Node3D:
	var m := MB.new()
	m.cyl(Vector3.ZERO, radius, 0.18, Color(0.2, 0.2, 0.24), 14, Vector3(0, 0, PI * 0.5))
	m.cyl(Vector3.ZERO, radius * 0.75, 0.2, hub, 12, Vector3(0, 0, PI * 0.5))
	m.box(Vector3.ZERO, Vector3(0.22, radius * 1.3, 0.12), Color(1, 1, 1))
	m.box(Vector3.ZERO, Vector3(0.22, 0.12, radius * 1.3), Color(1, 1, 1))
	return m.node(null, false)

func _car_wheels(car: Node3D, hub: Color, zs: Array) -> void:
	for z in zs:
		for sx in [-1.0, 1.0]:
			var w := _wheel(0.42, hub)
			w.position = Vector3(sx * 0.98, 0.42, z)
			car.add_child(w)
			wheels.append(w)

func _puffs(col: Color, size: float, life: float) -> CPUParticles3D:
	var p := CPUParticles3D.new()
	var sm := SphereMesh.new()
	sm.radius = 0.5
	sm.height = 1.0
	sm.radial_segments = 8
	sm.rings = 4
	var mat := StandardMaterial3D.new()
	mat.vertex_color_use_as_albedo = true
	mat.vertex_color_is_srgb = true
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.albedo_color = Color(1, 1, 1)
	sm.material = mat
	p.mesh = sm
	p.amount = 28
	p.lifetime = life
	p.local_coords = false
	p.direction = Vector3(0, 1, 0)
	p.spread = 18.0
	p.initial_velocity_min = 2.0
	p.initial_velocity_max = 3.5
	p.gravity = Vector3(0, 0.6, 0)
	p.damping_min = 1.0
	p.damping_max = 2.0
	p.scale_amount_min = size * 0.6
	p.scale_amount_max = size
	var curve := Curve.new()
	curve.add_point(Vector2(0, 0.35))
	curve.add_point(Vector2(0.3, 1.0))
	curve.add_point(Vector2(1, 1.4))
	p.scale_amount_curve = curve
	var g := Gradient.new()
	g.set_color(0, col)
	g.set_color(1, Color(col.r, col.g, col.b, 0.0))
	p.color_ramp = g
	return p

# ------------------------------------------------------------------ moving

func _process(delta: float) -> void:
	var accel := 3.0 if target_speed > speed else 5.5
	speed = move_toward(speed, target_speed, accel * delta)
	var ds := speed * delta
	if ds > 0.0:
		var np := tracks.advance(t, d, ds)
		t = np[0]
		d = np[1]
		trail_acc += ds
		var head := tracks.pos(t, d)
		while trail_acc >= TRAIL_STEP:
			trail_acc -= TRAIL_STEP
			trail.append(head)
		if trail.size() > 260:
			trail = trail.slice(trail.size() - 200)
	_place()
	# wheels, rods, smoke
	wheel_rot += ds / 0.55
	for w in wheels:
		w.rotation.x = -wheel_rot
	for i in rods.size():
		var ph := -wheel_rot + (0.0 if i == 0 else PI * 0.5)
		rods[i].position = Vector3(rods[i].position.x, 0.62 + sin(ph) * 0.3, 0.5 + cos(ph) * 0.3)
	smoke.emitting = speed > 0.3 or toot_t > 0.0
	toot_t = maxf(0.0, toot_t - delta)
	bell.rotation.z = sin(Time.get_ticks_msec() * 0.012) * 0.5 * clampf(toot_t, 0.0, 1.0)
	bob += delta * (2.0 + speed)

func toot() -> void:
	toot_t = 1.2
	steam.restart()
	steam.emitting = true
	whistle.emit()

## Position along the trail, `back` metres behind the engine.
func trail_point(back: float) -> Vector3:
	var n := trail.size()
	var idx := float(n - 1) - (back - trail_acc) / TRAIL_STEP
	if back <= 0.0:
		return tracks.pos(t, d)
	idx = clampf(idx, 0.0, n - 1.0)
	var i := int(idx)
	var a := idx - i
	if i >= n - 1:
		return trail[n - 1]
	return trail[i].lerp(trail[i + 1], a)

func _orient(node: Node3D, front: Vector3, rear: Vector3, extra_y := 0.0) -> void:
	var c := (front + rear) * 0.5
	var f := (front - rear)
	if f.length() < 0.01:
		return
	f = f.normalized()
	var r := f.cross(Vector3.UP).normalized()
	var u := r.cross(f).normalized()
	node.global_transform = Transform3D(Basis(r, u, -f), c + Vector3(0, 0.27 + extra_y, 0))

func _place() -> void:
	var head := tracks.pos(t, d)
	_orient(engine, head, trail_point(ENGINE_LEN), sin(bob) * 0.012)
	var edge := ENGINE_LEN + 0.15
	for i in cars.size():
		var L := car_offsets[i]
		_orient(cars[i], trail_point(edge + 0.3), trail_point(edge + L - 0.3))
		edge += L + 0.15

func forward() -> Vector3:
	return -engine.global_transform.basis.z

func in_tunnel() -> bool:
	return tracks.tr[t].flag(d) == 1

func set_night(n: float) -> void:
	head_light.light_energy = n * 2.0

# ------------------------------------------------------------------ the Kenney train

const KS := 1.9                     # Kenney train kit -> our track scale
const LOCOS := ["res://models/train/train-locomotive-c.glb", "res://models/train/train-locomotive-a.glb", "res://models/train/train-locomotive-b.glb"]
const ENGINE_LEN := 5.0

func _collect_wheels(n: Node) -> void:
	for c in n.find_children("wheel*", "MeshInstance3D", true, false):
		wheels.append(c)

func _kenney(path: String, parent: Node3D) -> Node3D:
	var n: Node3D = Kit.scene(path).instantiate()
	parent.add_child(n)
	n.rotation.y = PI          # the kit faces +Z, our train faces -Z
	n.scale = Vector3.ONE * KS
	_collect_wheels(n)
	Kit.fix_materials(n)
	return n

func _build() -> void:
	var p: int = paint % LOCOS.size()
	# ---- engine
	engine = Node3D.new()
	add_child(engine)
	_kenney(LOCOS[p], engine)
	# a bunny engineer peeking out of the cab
	driver = Node3D.new()
	driver.position = Vector3(0, 1.55, 1.25)
	engine.add_child(driver)
	var eng := Critter.make("bunny", 0.42, "white", Color(0.25, 0.5, 1.0), 7)
	driver.add_child(eng)
	smoke = _puffs(Color(1, 1, 1, 0.85), 1.8, 1.8)
	smoke.position = Vector3(0, 3.6, -1.75)
	engine.add_child(smoke)
	steam = _puffs(Color(1, 1, 1, 0.8), 0.7, 0.6)
	steam.position = Vector3(0, 0.6, -2.2)
	steam.emitting = false
	engine.add_child(steam)
	head_light = OmniLight3D.new()
	head_light.position = Vector3(0, 1.8, -3.0)
	head_light.light_color = Color(1, 0.9, 0.6)
	head_light.omni_range = 14.0
	head_light.light_energy = 0.0
	engine.add_child(head_light)
	bell = Node3D.new()
	engine.add_child(bell)
	# ---- coal tender, topped with carrots (it's carrot-powered)
	var tender := Node3D.new()
	add_child(tender)
	_kenney("res://models/train/train-carriage-coal.glb", tender)
	var tm := MB.new()
	var r := RandomNumberGenerator.new()
	r.seed = 4
	for i in 14:
		var cp := Vector3(r.randf_range(-0.6, 0.6), 2.25, r.randf_range(-1.6, 1.6))
		tm.cone(cp, 0.18, 0.8, Color(1.0, 0.5, 0.12), 7, Vector3(r.randf_range(1.2, 1.9), r.randf() * TAU, 0))
		tm.ball(cp + Vector3(0, 0.12, 0), Vector3(0.22, 0.28, 0.22), Color(0.3, 0.75, 0.3), 5)
	tender.add_child(tm.node())
	cars.append(tender)
	car_offsets.append(5.1)
	# ---- two open flatbed cars with benches, where the families ride
	for c in 2:
		var car := Node3D.new()
		add_child(car)
		_kenney("res://models/train/train-carriage-flatbed-wood.glb", car)
		var bm := MB.new()
		var wood := Color(0.62, 0.4, 0.26)
		for z in [-1.5, 0.1, 1.7]:
			bm.box(Vector3(0, 1.0, z), Vector3(1.9, 0.12, 0.7), wood)
			bm.box(Vector3(0, 1.35, z + 0.36), Vector3(1.9, 0.6, 0.1), wood)
		for z in [-2.35, 2.35]:
			for sx in [-0.95, 0.95]:
				bm.cyl(Vector3(sx, 2.2, z), 0.05, 2.4, Color(1, 1, 1), 6)
		var awning: Color = [Color(1, 0.4, 0.45), Color(0.35, 0.65, 1)][c]
		for k in 6:
			bm.box(Vector3(-1.0 + k * 0.4, 3.42, 0), Vector3(0.4, 0.1, 5.0), Color(1, 1, 1) if k % 2 == 0 else awning)
		car.add_child(bm.node())
		for z in [-1.5, 0.1, 1.7]:
			for sx in [-0.45, 0.45]:
				var seat := Node3D.new()
				seat.position = Vector3(sx, 1.05, z)
				car.add_child(seat)
				seats.append(seat)
		cars.append(car)
		car_offsets.append(5.1)
	# ---- open hopper for cargo
	var wag := Node3D.new()
	add_child(wag)
	var wk := _kenney("res://models/train/train-carriage-dirt.glb", wag)
	for c in wk.find_children("cargo", "MeshInstance3D", true, false):
		c.visible = false
	cargo_slot = Node3D.new()
	cargo_slot.position = Vector3(0, 1.2, 0)
	wag.add_child(cargo_slot)
	cars.append(wag)
	car_offsets.append(5.1)

## Jump to (t, d) standing still (used when a trip has to start over).
func teleport(nt: int, nd: float) -> void:
	t = nt
	d = nd
	speed = 0.0
	target_speed = 0.0
	trail.clear()
	trail_acc = 0.0
	var tk0: Tracks.Trk = tracks.tr[t]
	var k := 70.0
	while k > 0.0:
		trail.append(tk0.pos(d - k))
		k -= TRAIL_STEP
	trail.append(tk0.pos(d))
	_place()
