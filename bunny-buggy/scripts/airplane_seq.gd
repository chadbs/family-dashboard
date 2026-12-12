class_name AirplaneSeq
extends Node3D
## Interactive 3D Airplane Flight Mission to Colorado!
## 1. Paint your adventure airplane on the runway (Propeller spinning!)
## 2. Take off & fly through fluffy clouds and golden star rings over snow-capped Rocky Mountains!
##    (Addie steers & does barrel rolls; Sophie auto-flies gently through every ring!)
## 3. Land smoothly at the pine-lined Colorado airstrip beside Grandma & Grandpa's cozy log cabin!
## 4. Big Family Reunion celebration with Grandma, Grandpa, and Cousins!

signal finished(explore_colorado: bool)

const PAINTS := [
	{ "name": "Sky Turquoise",  "col": Color(0.10, 0.72, 0.88) },
	{ "name": "Sunset Coral",   "col": Color(0.98, 0.36, 0.28) },
	{ "name": "Colorado Gold",  "col": Color(1.0, 0.78, 0.16) },
	{ "name": "Bunny Pink",     "col": Color(1.0, 0.44, 0.68) },
]

var phase := "prep" # prep | fly | land | reunion
var paint_idx := 0
var t := 0.0
var fly_t := 0.0
var roll_t := 0.0
var plane_x := 0.0
var plane_y := 6.5
var touch_x := 0.0
var rings_got := 0

var plane: Node3D
var prop_node: Node3D
var sky_root: Node3D
var runway_root: Node3D
var reunion_root: Node3D
var clouds: Array[Node3D] = []
var peaks: Array[Node3D] = []
var rings: Array = [] # { node: Node3D, got: bool }
var family: Array[Node3D] = []
var confetti: CPUParticles3D
var trail_p: CPUParticles3D
var cam: Camera3D

var ui_layer: CanvasLayer
var title_lbl: Label
var sub_lbl: Label
var btn_row: HBoxContainer
var fly_touch: HBoxContainer

func start(start_paint := 0) -> void:
	paint_idx = start_paint % PAINTS.size()
	phase = "prep"
	t = 0.0
	fly_t = 0.0
	roll_t = 0.0
	plane_x = 0.0
	plane_y = 0.0
	rings_got = 0

	var is_web := OS.has_feature("web")
	var is_compat := is_web or RenderingServer.get_current_rendering_method() == "gl_compatibility"
	if is_web and get_viewport():
		get_viewport().msaa_3d = Viewport.MSAA_DISABLED
		get_viewport().scaling_3d_scale = 0.72

	var env := Environment.new()
	env.background_mode = Environment.BG_SKY
	var sky := Sky.new()
	sky.process_mode = Sky.PROCESS_MODE_QUALITY
	sky.radiance_size = Sky.RADIANCE_SIZE_64 if is_web else Sky.RADIANCE_SIZE_128
	var sm := ShaderMaterial.new()
	sm.shader = load("res://shaders/sky_day.gdshader")
	sm.set_shader_parameter("zenith_col", Color(0.08, 0.36, 0.84))
	sm.set_shader_parameter("horizon_col", Color(0.46, 0.78, 0.96))
	sky.sky_material = sm
	env.sky = sky
	env.ambient_light_source = Environment.AMBIENT_SOURCE_SKY
	env.ambient_light_energy = 0.28 if is_compat else 0.44
	env.tonemap_mode = Environment.TONE_MAPPER_ACES
	env.tonemap_exposure = 0.76 if is_compat else 0.98
	env.glow_enabled = not is_web
	env.fog_enabled = true
	env.fog_density = 0.0014
	env.fog_light_color = Color(0.54, 0.80, 0.96)
	var we := WorldEnvironment.new()
	we.environment = env
	add_child(we)

	var sun := DirectionalLight3D.new()
	sun.light_color = Color(1.0, 0.94, 0.82)
	sun.light_energy = 0.88 if is_compat else 1.38
	sun.rotation_degrees = Vector3(-42, 34, 0)
	sun.shadow_enabled = not is_web
	add_child(sun)

	cam = Camera3D.new()
	cam.fov = 56.0
	cam.far = 360.0
	cam.position = Vector3(6.5, 4.4, 12.5)
	add_child(cam)
	cam.make_current()
	cam.look_at(Vector3(0, 1.8, 0), Vector3.UP)

	# Runway for takeoff
	runway_root = Node3D.new()
	add_child(runway_root)
	var grass_m := PlaneMesh.new()
	grass_m.size = Vector2(240, 240)
	var gmat := StandardMaterial3D.new()
	gmat.albedo_texture = load("res://assets/textures/grass_alb.jpg")
	gmat.uv1_scale = Vector3(22, 22, 22)
	grass_m.material = gmat
	var gmi := MeshInstance3D.new()
	gmi.mesh = grass_m
	runway_root.add_child(gmi)

	var strip_m := BoxMesh.new()
	strip_m.size = Vector3(11.0, 0.12, 130.0)
	var smat := StandardMaterial3D.new()
	smat.albedo_color = Color(0.28, 0.30, 0.35)
	smat.roughness = 0.85
	strip_m.material = smat
	var smi := MeshInstance3D.new()
	smi.mesh = strip_m; smi.position = Vector3(0, 0.04, -30)
	runway_root.add_child(smi)

	var dash_mat := StandardMaterial3D.new()
	dash_mat.albedo_color = Color(1.0, 0.90, 0.35)
	for i in 12:
		var dm := MeshInstance3D.new()
		var bm := BoxMesh.new()
		bm.size = Vector3(0.45, 0.14, 4.5); bm.material = dash_mat
		dm.mesh = bm; dm.position = Vector3(0, 0.05, 16.0 - i * 10.0)
		runway_root.add_child(dm)

	# Flight Sky Root (mountains, fluffy clouds, golden star rings!)
	sky_root = Node3D.new()
	sky_root.visible = false
	add_child(sky_root)
	_build_flight_scenery()

	# Colorado Family Reunion Root (Grandma & Grandpa's cozy cabin + Grandma, Grandpa & 3 Cousins!)
	reunion_root = Node3D.new()
	reunion_root.visible = false
	add_child(reunion_root)
	_build_reunion_stage()

	# Hero Airplane with spinning Propeller + Bunny & Turtle riding inside!
	plane = G.load_model("airplane")
	plane.scale = Vector3.ONE * 1.15
	plane.rotation.y = PI # face -Z down the runway / into the mountains!
	add_child(plane)
	prop_node = plane.find_child("Propeller", true, false)
	_apply_paint()

	# Fluffy white sky contrail + celebration confetti (CPUParticles3D for zero WebGL2 stall!)
	trail_p = CPUParticles3D.new()
	trail_p.amount = 24
	trail_p.lifetime = 0.65
	trail_p.emitting = false
	trail_p.direction = Vector3(0, 0, -1)
	trail_p.spread = 12.0
	trail_p.initial_velocity_min = 4.0
	trail_p.initial_velocity_max = 7.0
	trail_p.gravity = Vector3.ZERO
	trail_p.scale_amount_min = 0.35
	trail_p.scale_amount_max = 0.85
	var tmesh := SphereMesh.new()
	tmesh.radius = 0.32; tmesh.height = 0.64; tmesh.radial_segments = 8; tmesh.rings = 4
	var tmat := StandardMaterial3D.new()
	tmat.albedo_color = Color(1.0, 1.0, 1.0, 0.72)
	tmat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	tmat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	tmesh.material = tmat
	trail_p.mesh = tmesh
	trail_p.position = Vector3(0, 1.2, -2.2)
	plane.add_child(trail_p)

	confetti = CPUParticles3D.new()
	confetti.amount = 48
	confetti.lifetime = 1.6
	confetti.one_shot = true
	confetti.explosiveness = 0.9
	confetti.emitting = false
	confetti.direction = Vector3(0, 1, 0)
	confetti.spread = 70.0
	confetti.initial_velocity_min = 7.0
	confetti.initial_velocity_max = 15.0
	confetti.gravity = Vector3(0, -11.0, 0)
	confetti.scale_amount_min = 0.28
	confetti.scale_amount_max = 0.58
	confetti.hue_variation_min = -1.0
	confetti.hue_variation_max = 1.0
	var cbm := BoxMesh.new()
	cbm.size = Vector3(0.45, 0.45, 0.08)
	var cmat := StandardMaterial3D.new()
	cmat.albedo_color = Color(1.0, 0.45, 0.68)
	cmat.vertex_color_use_as_albedo = true
	cmat.emission_enabled = true; cmat.emission = Color(1.0, 0.85, 0.4); cmat.emission_energy_multiplier = 0.9
	cbm.material = cmat
	confetti.mesh = cbm
	add_child(confetti)

	_build_ui()
	_refresh_ui()
	G.say("All aboard! Pick your airplane color and let's fly to Colorado to see Grandma, Grandpa, and your cousins!", true)

func _build_flight_scenery() -> void:
	# Snow-capped Rocky Mountain peaks scrolling below the plane
	var rock_m := StandardMaterial3D.new()
	rock_m.albedo_color = Color(0.32, 0.40, 0.54); rock_m.roughness = 0.88
	var snow_m := StandardMaterial3D.new()
	snow_m.albedo_color = Color(0.96, 0.98, 1.0); snow_m.roughness = 0.48
	var mtn_mesh := CylinderMesh.new()
	mtn_mesh.top_radius = 0.2; mtn_mesh.bottom_radius = 16.0; mtn_mesh.height = 26.0; mtn_mesh.radial_segments = 7
	mtn_mesh.material = rock_m
	var cap_mesh := CylinderMesh.new()
	cap_mesh.top_radius = 0.15; cap_mesh.bottom_radius = 6.8; cap_mesh.height = 11.2; cap_mesh.radial_segments = 7
	cap_mesh.material = snow_m

	for i in 14:
		var pk := Node3D.new()
		var base := MeshInstance3D.new(); base.mesh = mtn_mesh; pk.add_child(base)
		var cap := MeshInstance3D.new(); cap.mesh = cap_mesh; cap.position.y = 7.6; pk.add_child(cap)
		var side := -1.0 if i % 2 == 0 else 1.0
		pk.position = Vector3(side * (16.0 + fmod(i * 11.3, 26.0)), -16.0 + fmod(i * 3.7, 7.0), -25.0 - i * 19.0)
		var scl := 0.85 + fmod(i * 0.37, 0.75)
		pk.scale = Vector3(scl, scl * 1.15, scl)
		sky_root.add_child(pk)
		peaks.append(pk)

	# Fluffy white clouds drifting past
	var cmat := StandardMaterial3D.new()
	cmat.albedo_color = Color(0.98, 0.99, 1.0); cmat.roughness = 0.9
	var csph := SphereMesh.new()
	csph.radius = 2.6; csph.height = 3.2; csph.radial_segments = 10; csph.rings = 6; csph.material = cmat
	for i in 12:
		var cl := Node3D.new()
		for off in [Vector3(-2.1, 0, 0), Vector3(0, 0.7, 0), Vector3(2.1, 0.1, 0)]:
			var mi := MeshInstance3D.new(); mi.mesh = csph; mi.position = off; cl.add_child(mi)
		cl.position = Vector3(-26.0 + fmod(i * 19.7, 52.0), 4.0 + fmod(i * 5.3, 12.0), -24.0 - i * 22.0)
		sky_root.add_child(cl)
		clouds.append(cl)

	# 5 Glowing Golden Sky Rings to fly through!
	var rmat := StandardMaterial3D.new()
	rmat.albedo_color = Color(1.0, 0.86, 0.18)
	rmat.emission_enabled = true; rmat.emission = Color(1.0, 0.78, 0.12); rmat.emission_energy_multiplier = 1.6
	rmat.metallic = 0.65; rmat.roughness = 0.2
	var tm := TorusMesh.new()
	tm.inner_radius = 4.2; tm.outer_radius = 4.9; tm.rings = 20; tm.ring_segments = 10; tm.material = rmat
	var xs := [0.0, -7.5, 7.0, -5.5, 0.0]
	for i in xs.size():
		var rn := MeshInstance3D.new()
		rn.mesh = tm
		rn.rotation.x = PI * 0.5
		rn.position = Vector3(xs[i], 6.5 + sin(i * 1.4) * 1.8, -42.0 - i * 38.0)
		sky_root.add_child(rn)
		rings.append({ "node": rn, "got": false })

func _build_reunion_stage() -> void:
	# Cozy Colorado Mountain Meadow + Cabin + Grandma, Grandpa & 3 Cousins cheering!
	var gm := PlaneMesh.new(); gm.size = Vector2(220, 220)
	var gmat := StandardMaterial3D.new()
	gmat.albedo_texture = load("res://assets/textures/grass_alb.jpg")
	gmat.uv1_scale = Vector3(20, 20, 20)
	gm.material = gmat
	var gmi := MeshInstance3D.new(); gmi.mesh = gm
	reunion_root.add_child(gmi)

	var cab := G.load_model("cabin")
	cab.position = Vector3(0, 0, -14.0)
	cab.scale = Vector3.ONE * 1.45
	reunion_root.add_child(cab)

	# Snow-capped Rockies backdrop right behind Grandma & Grandpa's cabin
	var rock_m := StandardMaterial3D.new(); rock_m.albedo_color = Color(0.32, 0.40, 0.54); rock_m.roughness = 0.88
	var snow_m := StandardMaterial3D.new(); snow_m.albedo_color = Color(0.96, 0.98, 1.0); snow_m.roughness = 0.48
	for spec in [[-32, -62, 22, 34], [0, -72, 26, 42], [34, -64, 24, 36]]:
		var base := MeshInstance3D.new()
		var cm := CylinderMesh.new(); cm.top_radius = 0.2; cm.bottom_radius = float(spec[2]); cm.height = float(spec[3]); cm.radial_segments = 7; cm.material = rock_m
		base.mesh = cm; base.position = Vector3(float(spec[0]), float(spec[3]) * 0.45, float(spec[1]))
		reunion_root.add_child(base)
		var cap := MeshInstance3D.new()
		var cm2 := CylinderMesh.new(); cm2.top_radius = 0.15; cm2.bottom_radius = float(spec[2]) * 0.43; cm2.height = float(spec[3]) * 0.43; cm2.radial_segments = 7; cm2.material = snow_m
		cap.mesh = cm2; cap.position = Vector3(float(spec[0]), float(spec[3]) * 0.74, float(spec[1]))
		reunion_root.add_child(cap)

	for pos in [Vector3(-12, 0, -16), Vector3(-15, 0, -8), Vector3(12, 0, -15), Vector3(15, 0, -7), Vector3(-8, 0, -24), Vector3(9, 0, -24)]:
		var tr := G.load_model("tree_pine")
		tr.position = pos; tr.scale = Vector3.ONE * 1.35
		reunion_root.add_child(tr)

	# Grandma, Grandpa & 3 excited Cousins waiting in front of the cabin!
	var fam_specs := [
		{ "model": "bunny",  "x": -3.6, "z": -6.8, "s": 1.48 }, # Grandma
		{ "model": "bunny",  "x": -1.4, "z": -7.2, "s": 1.56 }, # Grandpa
		{ "model": "bunny",  "x":  1.5, "z": -6.4, "s": 0.98 }, # Cousin 1
		{ "model": "turtle", "x":  3.4, "z": -6.8, "s": 0.95 }, # Cousin 2
		{ "model": "bunny",  "x":  5.0, "z": -6.2, "s": 0.88 }, # Cousin 3
	]
	for sp in fam_specs:
		var fn := G.load_model(str(sp.model))
		fn.position = Vector3(float(sp.x), 0.0, float(sp.z))
		fn.scale = Vector3.ONE * float(sp.s)
		reunion_root.add_child(fn)
		family.append(fn)

func _apply_paint() -> void:
	var col: Color = PAINTS[paint_idx].col
	for node in plane.find_children("*", "MeshInstance3D", true, false):
		var mi := node as MeshInstance3D
		if not mi or not mi.mesh:
			continue
		for s in mi.mesh.get_surface_count():
			var m := mi.get_active_material(s)
			if m and "PlanePaint" in m.resource_name:
				var nm := m.duplicate() as StandardMaterial3D
				if nm:
					nm.albedo_color = col
					mi.set_surface_override_material(s, nm)

func _style(bg: Color, r := 30) -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = bg; s.set_corner_radius_all(r)
	s.content_margin_left = 22; s.content_margin_right = 22
	s.content_margin_top = 12; s.content_margin_bottom = 12
	return s

func _make_btn(txt: String, bg: Color, fg := Color.WHITE) -> Button:
	var b := Button.new()
	b.text = txt
	b.custom_minimum_size = Vector2(220, 68)
	b.add_theme_font_size_override("font_size", 26)
	b.add_theme_color_override("font_color", fg)
	b.add_theme_color_override("font_hover_color", fg)
	b.add_theme_color_override("font_focus_color", fg)
	b.add_theme_color_override("font_pressed_color", fg)
	b.add_theme_stylebox_override("normal", _style(bg))
	b.add_theme_stylebox_override("hover", _style(bg.lightened(0.08)))
	var fs := _style(bg.lightened(0.10))
	fs.set_border_width_all(5); fs.border_color = Color(1.0, 0.90, 0.25)
	b.add_theme_stylebox_override("focus", fs)
	b.add_theme_stylebox_override("pressed", _style(bg.darkened(0.08)))
	return b

func _build_ui() -> void:
	ui_layer = CanvasLayer.new()
	add_child(ui_layer)
	var root := Control.new()
	root.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	ui_layer.add_child(root)

	var top_c := CenterContainer.new()
	top_c.set_anchors_preset(Control.PRESET_TOP_WIDE)
	top_c.offset_top = 18; top_c.offset_bottom = 128
	root.add_child(top_c)

	var banner := PanelContainer.new()
	banner.add_theme_stylebox_override("panel", _style(Color(0.05, 0.11, 0.28, 0.78), 26))
	top_c.add_child(banner)

	var top := VBoxContainer.new()
	top.alignment = BoxContainer.ALIGNMENT_CENTER
	top.add_theme_constant_override("separation", 2)
	banner.add_child(top)

	title_lbl = Label.new()
	title_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	title_lbl.add_theme_font_size_override("font_size", 38)
	title_lbl.add_theme_color_override("font_color", Color.WHITE)
	top.add_child(title_lbl)

	sub_lbl = Label.new()
	sub_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	sub_lbl.add_theme_font_size_override("font_size", 22)
	sub_lbl.add_theme_color_override("font_color", Color(1.0, 0.92, 0.52))
	top.add_child(sub_lbl)

	btn_row = HBoxContainer.new()
	btn_row.set_anchors_preset(Control.PRESET_BOTTOM_WIDE)
	btn_row.offset_top = -110; btn_row.offset_bottom = -28
	btn_row.alignment = BoxContainer.ALIGNMENT_CENTER
	btn_row.add_theme_constant_override("separation", 20)
	root.add_child(btn_row)

	# Simple touch steer controls during flight for Addie
	fly_touch = HBoxContainer.new()
	fly_touch.set_anchors_preset(Control.PRESET_BOTTOM_LEFT)
	fly_touch.offset_left = 28; fly_touch.offset_top = -124; fly_touch.offset_right = 260; fly_touch.offset_bottom = -28
	fly_touch.add_theme_constant_override("separation", 14)
	fly_touch.visible = false
	for sp in [["<", -1.0], [">", 1.0]]:
		var tb := _make_btn(sp[0], Color(1, 1, 1, 0.90), Color(0.12, 0.15, 0.30))
		tb.custom_minimum_size = Vector2(92, 92)
		var sv: float = sp[1]
		tb.button_down.connect(func(): touch_x = sv)
		tb.button_up.connect(func(): touch_x = 0.0)
		fly_touch.add_child(tb)
	root.add_child(fly_touch)

func _refresh_ui() -> void:
	for c in btn_row.get_children():
		c.queue_free()
	fly_touch.visible = (phase == "fly" and not G.is_sophie())

	if phase == "prep":
		title_lbl.text = "AIRPLANE TO COLORADO!"
		sub_lbl.text = "Going to see Grandma, Grandpa & Cousins!"
		var bp := _make_btn("PAINT: %s" % PAINTS[paint_idx].name, Color(1, 1, 1, 0.94), Color(0.12, 0.15, 0.30))
		bp.pressed.connect(func():
			paint_idx = (paint_idx + 1) % PAINTS.size()
			G.save["plane_paint"] = paint_idx
			G.write_save()
			_apply_paint()
			G.play_sfx("sparkle")
			_refresh_ui()
		)
		var bg := _make_btn("TAKE OFF! >", Color(0.16, 0.74, 0.42), Color.WHITE)
		bg.pressed.connect(_start_flight)
		btn_row.add_child(bp)
		btn_row.add_child(bg)
		bg.grab_focus()
	elif phase == "fly":
		title_lbl.text = "FLYING OVER THE ROCKY MOUNTAINS!"
		sub_lbl.text = "Steer through the golden rings! Rings: %d / %d" % [rings_got, rings.size()]
		var bl := _make_btn("BARREL ROLL!", Color(1.0, 0.62, 0.14), Color.WHITE)
		bl.pressed.connect(_do_barrel_roll)
		var bs := _make_btn("LAND NOW >", Color(0.22, 0.56, 0.96), Color.WHITE)
		bs.pressed.connect(_start_landing)
		btn_row.add_child(bl)
		btn_row.add_child(bs)
		bl.grab_focus()
	elif phase == "land":
		title_lbl.text = "LANDING IN COLORADO!"
		sub_lbl.text = "Look! There's Grandma & Grandpa's Mountain Cabin!"
	elif phase == "reunion":
		title_lbl.text = "WELCOME TO COLORADO!"
		sub_lbl.text = "Grandma, Grandpa & Cousins are SO happy to see you!"
		var b_go := _make_btn("EXPLORE COLORADO! >", Color(1.0, 0.28, 0.54), Color.WHITE)
		b_go.pressed.connect(func(): finished.emit(true))
		btn_row.add_child(b_go)
		b_go.grab_focus()

func _start_flight() -> void:
	if phase != "prep":
		return
	phase = "fly"
	fly_t = 0.0
	plane_x = 0.0
	plane_y = 6.5
	runway_root.visible = false
	sky_root.visible = true
	trail_p.emitting = true
	G.play_sfx("boost")
	G.say("Up, up, and away! Flying over the Rocky Mountains to see Grandma, Grandpa, and your cousins!", true)
	_refresh_ui()

func _do_barrel_roll() -> void:
	if phase != "fly":
		return
	roll_t = 0.75
	G.play_sfx("hop")
	confetti.position = plane.position
	confetti.restart()
	confetti.emitting = true

func _start_landing() -> void:
	if phase == "land" or phase == "reunion":
		return
	phase = "land"
	fly_t = 0.0
	sky_root.visible = false
	reunion_root.visible = true
	trail_p.emitting = false
	G.play_sfx("sparkle")
	G.say("Touchdown in Colorado! Look, Grandma, Grandpa, and your cousins are waving!", true)
	_refresh_ui()

func _start_reunion() -> void:
	if phase == "reunion":
		return
	phase = "reunion"
	fly_t = 0.0
	G.play_sfx("fanfare")
	confetti.position = Vector3(0, 3.0, -5.5)
	confetti.restart()
	confetti.emitting = true
	G.say("Hugs for Grandma, Grandpa, and all your cousins! Welcome to Colorado!", true)
	_refresh_ui()

func _unhandled_input(ev: InputEvent) -> void:
	if phase == "prep" and ev.is_action_pressed("ok"):
		_start_flight()
	elif phase == "fly" and ev.is_action_pressed("ok"):
		_do_barrel_roll()
	elif phase == "reunion" and ev.is_action_pressed("ok"):
		finished.emit(true)
	elif ev.is_action_pressed("back"):
		finished.emit(false)

func _process(dt: float) -> void:
	dt = minf(dt, 0.05)
	t += dt
	if prop_node:
		var pspd := 6.0 if phase == "prep" else (34.0 if phase == "fly" else (18.0 if phase == "land" else 4.0))
		prop_node.rotation.z += dt * pspd

	if phase == "prep":
		plane.position = Vector3(0, 0.0, 0)
		plane.rotation = Vector3(0, PI, 0)
		cam.position = Vector3(sin(t * 0.45) * 9.5, 4.2 + sin(t * 0.7) * 0.4, cos(t * 0.45) * 9.5 + 1.5)
		cam.look_at(Vector3(0, 1.6, 0), Vector3.UP)

	elif phase == "fly":
		fly_t += dt
		var steer := touch_x
		if absf(steer) < 0.05:
			steer = Input.get_axis("left", "right")
		if G.is_sophie():
			# Auto-guide gently toward the next upcoming golden ring!
			var tgt_x := 0.0
			for r in rings:
				if not r.got and r.node.position.z < 4.0:
					tgt_x = r.node.position.x
					break
			plane_x = lerpf(plane_x, tgt_x, minf(1.0, dt * 2.2))
			steer = clampf((tgt_x - plane_x) * 0.25, -1.0, 1.0)
		else:
			plane_x = clampf(plane_x + steer * dt * 13.5, -12.0, 12.0)

		var roll_extra := 0.0
		if roll_t > 0.0:
			roll_t = maxf(0.0, roll_t - dt)
			roll_extra = (1.0 - roll_t / 0.75) * TAU

		plane.position = Vector3(plane_x, plane_y + sin(t * 2.4) * 0.55, 0.0)
		plane.rotation = Vector3(sin(t * 1.8) * 0.06, PI - steer * 0.18, -steer * 0.42 + roll_extra)

		cam.position = cam.position.lerp(Vector3(plane_x * 0.65, plane_y + 3.4, 13.5), minf(1.0, dt * 5.0))
		cam.look_at(Vector3(plane_x * 0.85, plane_y + 0.4, -14.0), Vector3.UP)

		# Scroll mountains, clouds, and golden rings smoothly past!
		for pk in peaks:
			pk.position.z += dt * 22.0
			if pk.position.z > 30.0:
				pk.position.z -= 266.0
		for cl in clouds:
			cl.position.z += dt * 28.0
			if cl.position.z > 25.0:
				cl.position.z -= 264.0
		for r in rings:
			r.node.position.z += dt * 24.0
			r.node.rotation.y += dt * 1.2
			if not r.got and absf(r.node.position.z) < 3.6 and absf(r.node.position.x - plane_x) < 5.4:
				r.got = true
				r.node.visible = false
				rings_got += 1
				G.add_stars(1)
				G.play_sfx("sparkle", 1.0 + rings_got * 0.08)
				confetti.position = plane.position
				confetti.restart()
				confetti.emitting = true
				sub_lbl.text = "Awesome flying! Rings: %d / %d" % [rings_got, rings.size()]

		if fly_t > 10.5:
			_start_landing()

	elif phase == "land":
		fly_t += dt
		var u := clampf(fly_t / 2.6, 0.0, 1.0)
		var ease_u := 1.0 - pow(1.0 - u, 2.2)
		plane.position = Vector3(lerpf(-6.0, 0.0, ease_u), lerpf(11.0, 0.0, ease_u), lerpf(24.0, 3.0, ease_u))
		plane.rotation = Vector3(lerpf(-0.14, 0.0, ease_u), PI, lerpf(-0.18, 0.0, ease_u))
		cam.position = cam.position.lerp(Vector3(8.5, 4.8, 12.0), minf(1.0, dt * 3.5))
		cam.look_at(Vector3(0, 2.2, -5.0), Vector3.UP)
		for idx in family.size():
			family[idx].position.y = absf(sin(t * 6.5 + idx * 0.7)) * 0.7
		if u >= 1.0:
			_start_reunion()

	elif phase == "reunion":
		fly_t += dt
		plane.position = Vector3(-4.5, 0.0, 2.8)
		plane.rotation = Vector3(0, PI * 0.72, 0)
		cam.position = Vector3(sin(fly_t * 0.35) * 6.5, 4.4, 7.8)
		cam.look_at(Vector3(0.4, 2.0, -7.2), Vector3.UP)
		for idx in family.size():
			family[idx].position.y = absf(sin(t * 7.2 + idx * 0.9)) * 0.95
			family[idx].rotation.y = sin(t * 3.0 + idx) * 0.35
