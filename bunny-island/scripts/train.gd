class_name Train
extends Node3D
## The bunny steam train, modelled in Blender (tools/blender/train.py): a
## tank engine with a bunny driver, a tender of carrots, two open-top coaches
## (so you can see who is riding) and a cargo wagon. It runs on the Tracks, carrying a breadcrumb trail of where
## the engine has been so every car follows exactly, across switches too.

signal whistle

const TRAIL_STEP := 0.5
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
var mats: Array[ShaderMaterial] = []
var shades: Array[Node3D] = []
var smoke: CPUParticles3D
var steam: CPUParticles3D
var seats: Array[Node3D] = []      # where riders sit
var cargo_slot: Node3D             # where cargo goes
var driver: Node3D
var bob := 0.0
var travel := 0.0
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
	# wheels turn at the right speed for their size; the rods swing with them
	travel += ds
	if ds > 0.0:
		for m in mats:
			m.set_shader_parameter("travel", fmod(travel, 3518.584))
	smoke.emitting = speed > 0.3 or toot_t > 0.0
	toot_t = maxf(0.0, toot_t - delta)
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
	_place_shades()

func forward() -> Vector3:
	return -engine.global_transform.basis.z

func in_tunnel() -> bool:
	return tracks.tr[t].flag(d) == 1

# ------------------------------------------------------------------ building the train

const ENGINE_LEN := 6.3
# engine paint, coach paint
const PAINTS := [
	[Color(0.52, 0.035, 0.03), Color(0.03, 0.10, 0.24)],    # crimson & navy
	[Color(0.02, 0.13, 0.36), Color(0.52, 0.035, 0.03)],    # royal blue & crimson
	[Color(0.03, 0.20, 0.09), Color(0.50, 0.30, 0.03)],     # racing green & gold
	[Color(0.26, 0.06, 0.36), Color(0.60, 0.16, 0.32)],     # purple & rose
	[Color(0.78, 0.24, 0.02), Color(0.03, 0.20, 0.09)],     # carrot orange & green
]

## One car, one mesh (baked by merge_model), one material per paint.
func _real(nm: String, parent: Node3D, col: Color) -> void:
	var mi := MeshInstance3D.new()
	mi.mesh = load("res://baked/%s.res" % nm)
	mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	mi.material_override = _mat(col)
	parent.add_child(mi)

func _mat(col: Color) -> ShaderMaterial:
	for m in mats:
		if m.get_shader_parameter("paint") == col:
			return m
	var m := ShaderMaterial.new()
	m.shader = load("res://scripts/train.gdshader")
	m.set_shader_parameter("tex", load("res://textures/real/surfaces.png"))
	m.set_shader_parameter("paint", col)
	mats.append(m)
	return m

## (Baking.) Join a car, its wheels and rods, noting where each one turns.
static func merge_model(nm: String) -> ArrayMesh:
	var n: Node3D = load("res://models/real/%s.glb" % nm).instantiate()
	var v := PackedVector3Array()
	var nn := PackedVector3Array()
	var c := PackedColorArray()
	var u := PackedVector2Array()
	var u2 := PackedVector2Array()
	var cu := PackedFloat32Array()
	var ix := PackedInt32Array()
	for mi in n.find_children("*", "MeshInstance3D", true, false):
		var a: Array = mi.mesh.surface_get_arrays(0)
		var o: Vector3 = mi.position
		var kind := 1.0 if String(mi.name).begins_with("wheel") else (2.0 if String(mi.name).begins_with("rod") else 0.0)
		var third := o.y if kind == 1.0 else (PI * 0.5 if String(mi.name).begins_with("rod_r") else 0.0)
		var base := v.size()
		for i in a[Mesh.ARRAY_VERTEX].size():
			v.append(a[Mesh.ARRAY_VERTEX][i] + o)
			cu.append_array(PackedFloat32Array([o.y, o.z, third, kind]))
		nn.append_array(a[Mesh.ARRAY_NORMAL])
		c.append_array(a[Mesh.ARRAY_COLOR])
		u.append_array(a[Mesh.ARRAY_TEX_UV])
		u2.append_array(a[Mesh.ARRAY_TEX_UV2])
		for i in a[Mesh.ARRAY_INDEX]:
			ix.append(base + i)
	n.free()
	var arr := []
	arr.resize(Mesh.ARRAY_MAX)
	arr[Mesh.ARRAY_VERTEX] = v
	arr[Mesh.ARRAY_NORMAL] = nn
	arr[Mesh.ARRAY_COLOR] = c
	arr[Mesh.ARRAY_TEX_UV] = u
	arr[Mesh.ARRAY_TEX_UV2] = u2
	arr[Mesh.ARRAY_CUSTOM0] = cu
	arr[Mesh.ARRAY_INDEX] = ix
	var m := ArrayMesh.new()
	m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arr, [], {}, Mesh.ARRAY_CUSTOM_RGBA_FLOAT << Mesh.ARRAY_FORMAT_CUSTOM0_SHIFT)
	return m

func _shade(parent: Node3D, w: float, l: float) -> void:
	var s := Kit.shadow(w, l, false)
	parent.add_child(s)
	shades.append(s)

func _build() -> void:
	var p: Array = PAINTS[paint]
	engine = Node3D.new()
	add_child(engine)
	_real("loco", engine, p[0])
	_shade(engine, 3.6, 7.0)
	# a bunny engineer at the cab window
	driver = Node3D.new()
	driver.position = Vector3(0.45, 1.12, 1.75)
	engine.add_child(driver)
	driver.add_child(Critter.make("bunny", 0.72, "white", Color(0.10, 0.25, 0.65), 7, false))
	smoke = _puffs(Color(0.97, 0.97, 0.98, 0.55), 2.3, 2.6, 34)
	smoke.position = Vector3(0, 3.85, -2.42)
	engine.add_child(smoke)
	steam = _puffs(Color(1, 1, 1, 0.6), 1.2, 0.8, 16)
	steam.position = Vector3(0.3, 3.2, 0.45)
	steam.emitting = false
	steam.one_shot = true
	engine.add_child(steam)
	var tender := Node3D.new()
	add_child(tender)
	_real("tender", tender, p[0])
	_shade(tender, 3.3, 4.0)
	cars.append(tender)
	car_offsets.append(3.9)
	for c in 2:
		var car := Node3D.new()
		add_child(car)
		_real("coach", car, p[1])
		_shade(car, 3.2, 5.6)
		for z in [-1.5, 0.1, 1.7]:
			for sx in [-0.52, 0.52]:
				var seat := Node3D.new()
				seat.position = Vector3(sx, 1.33, z)
				car.add_child(seat)
				seats.append(seat)
		cars.append(car)
		car_offsets.append(5.5)
	var wag := Node3D.new()
	add_child(wag)
	_real("wagon", wag, p[1])
	_shade(wag, 3.2, 4.8)
	cargo_slot = Node3D.new()
	cargo_slot.position = Vector3(0, 1.05, 0)
	wag.add_child(cargo_slot)
	cars.append(wag)
	car_offsets.append(4.7)

static var _puff_tex: Texture2D

## Soft round smoke: a few big sprites that grow and fade.
func _puffs(col: Color, size: float, life: float, amount: int) -> CPUParticles3D:
	if _puff_tex == null:
		var n := FastNoiseLite.new()
		n.frequency = 0.035
		n.fractal_octaves = 4
		var im := Image.create(96, 96, true, Image.FORMAT_RGBA8)
		for y in 96:
			for x in 96:
				var q := Vector2(x - 47.5, y - 47.5) / 48.0
				var e := 1.0 - q.length() + n.get_noise_2d(x, y) * 0.55
				var light := clampf(0.80 - q.y * 0.22 + n.get_noise_2d(x + 200, y) * 0.35, 0.0, 1.0)
				im.set_pixel(x, y, Color(light, light, minf(light + 0.02, 1.0), smoothstep(0.05, 0.55, e) * smoothstep(1.0, 0.8, q.length())))
		im.generate_mipmaps()
		_puff_tex = ImageTexture.create_from_image(im)
	var p := CPUParticles3D.new()
	var qm := QuadMesh.new()
	qm.size = Vector2.ONE
	var mat := StandardMaterial3D.new()
	mat.vertex_color_use_as_albedo = true
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.billboard_mode = BaseMaterial3D.BILLBOARD_PARTICLES
	mat.billboard_keep_scale = true
	mat.albedo_texture = _puff_tex
	qm.material = mat
	p.mesh = qm
	p.amount = amount
	p.lifetime = life
	p.local_coords = false
	p.direction = Vector3(0, 1, 0)
	p.spread = 12.0
	p.initial_velocity_min = 2.4
	p.initial_velocity_max = 3.6
	p.gravity = Vector3(0.5, 0.5, 0.2)
	p.damping_min = 0.8
	p.damping_max = 1.6
	p.angle_min = -180.0
	p.angle_max = 180.0
	p.angular_velocity_min = -25.0
	p.angular_velocity_max = 25.0
	p.scale_amount_min = size * 0.7
	p.scale_amount_max = size * 1.2
	var curve := Curve.new()
	curve.max_value = 2.0
	curve.add_point(Vector2(0, 0.28))
	curve.add_point(Vector2(0.35, 1.0))
	curve.add_point(Vector2(1, 1.8))
	p.scale_amount_curve = curve
	var g := Gradient.new()
	g.offsets = PackedFloat32Array([0.0, 0.12, 0.5, 1.0])
	g.colors = PackedColorArray([Color(col.r * 0.8, col.g * 0.8, col.b * 0.82, col.a), col, Color(col.r, col.g, col.b, col.a * 0.45), Color(1, 1, 1, 0)])
	p.color_ramp = g
	return p

## Where each car's shadow falls: pushed away from the sun, on the ballast.
var sun_dir := Vector3(0.41, 0.74, 0.53)

func _place_shades() -> void:
	var off := Vector3(sun_dir.x, 0, sun_dir.z) / sun_dir.y * -0.95
	for s in shades:
		var par := s.get_parent() as Node3D
		s.global_position = par.global_position + off + Vector3.UP * 0.045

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
