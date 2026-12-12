class_name RocketSeq
extends Node3D
## Interactive 3D Space Rocket Customizer, 5-4-3-2-1 Blast Off, Orbital View & Parachute Splashdown!

signal finished(visit_moon: bool)

const PAINTS := [
	{ "name": "Coral Explorer", "col": Color(0.95, 0.36, 0.26) },
	{ "name": "Starburst Blue", "col": Color(0.20, 0.58, 1.0) },
	{ "name": "Sunshine Gold",  "col": Color(1.0, 0.78, 0.18) },
	{ "name": "Bunny Pink",     "col": Color(1.0, 0.44, 0.68) },
]

var phase := "prep" # prep | countdown | launch | orbit | splash
var paint_idx := 0
var count := 5
var t := 0.0
var rocket: Node3D
var ground: Node3D
var earth: MeshInstance3D
var parachute: MeshInstance3D
var exhaust: GPUParticles3D
var cam: Camera3D
var sky_env: Environment

var ui_layer: CanvasLayer
var title_lbl: Label
var big_lbl: Label
var btn_row: HBoxContainer

func start(start_paint := 0) -> void:
	paint_idx = start_paint % PAINTS.size()
	phase = "prep"
	t = 0.0

	sky_env = Environment.new()
	sky_env.background_mode = Environment.BG_COLOR
	sky_env.background_color = Color(0.24, 0.64, 0.96)
	sky_env.tonemap_mode = Environment.TONE_MAPPER_ACES
	sky_env.glow_enabled = true
	sky_env.glow_intensity = 0.7
	sky_env.glow_bloom = 0.28
	var we := WorldEnvironment.new()
	we.environment = sky_env
	add_child(we)

	var sun := DirectionalLight3D.new()
	sun.light_energy = 2.2
	sun.rotation_degrees = Vector3(-40, 35, 0)
	add_child(sun)

	cam = Camera3D.new()
	cam.fov = 50.0
	cam.position = Vector3(0, 7.2, 22.0)
	add_child(cam)
	cam.make_current()
	cam.look_at(Vector3(0, 5.2, 0), Vector3.UP)

	ground = Node3D.new()
	var pad := MeshInstance3D.new()
	var cm := CylinderMesh.new()
	cm.top_radius = 8.0; cm.bottom_radius = 10.0; cm.height = 1.4
	pad.mesh = cm; pad.position.y = -0.7
	ground.add_child(pad)
	var gpl := MeshInstance3D.new()
	var pm := PlaneMesh.new()
	pm.size = Vector2(200, 200)
	var gmat := StandardMaterial3D.new()
	gmat.albedo_texture = load("res://assets/textures/grass_alb.jpg")
	gmat.uv1_scale = Vector3(18, 18, 18)
	pm.material = gmat
	gpl.mesh = pm; gpl.position.y = -1.4
	ground.add_child(gpl)
	add_child(ground)

	# Glowing Earth for Orbit phase
	earth = MeshInstance3D.new()
	var es := SphereMesh.new()
	es.radius = 28.0; es.height = 56.0
	var em := StandardMaterial3D.new()
	em.albedo_color = Color(0.14, 0.50, 0.92)
	em.emission_enabled = true; em.emission = Color(0.08, 0.30, 0.72); em.emission_energy_multiplier = 0.45
	es.material = em
	earth.mesh = es
	earth.position = Vector3(0, -34, -22)
	earth.visible = false
	add_child(earth)

	rocket = G.load_model("rocket")
	rocket.scale = Vector3.ONE * 1.42
	add_child(rocket)
	_apply_paint()

	# Parachute dome
	parachute = MeshInstance3D.new()
	var ps := SphereMesh.new()
	ps.radius = 4.4; ps.height = 4.4; ps.is_hemisphere = true
	var pmat := StandardMaterial3D.new()
	pmat.albedo_color = Color(1.0, 0.38, 0.58); pmat.cull_mode = BaseMaterial3D.CULL_DISABLED
	ps.material = pmat
	parachute.mesh = ps; parachute.position.y = 9.5; parachute.visible = false
	rocket.add_child(parachute)

	# Fiery volumetric rocket exhaust GPUParticles3D!
	exhaust = GPUParticles3D.new()
	exhaust.amount = 90
	exhaust.lifetime = 0.75
	exhaust.emitting = false
	var epm := ParticleProcessMaterial.new()
	epm.direction = Vector3(0, -1, 0)
	epm.spread = 24.0
	epm.initial_velocity_min = 10.0
	epm.initial_velocity_max = 18.0
	epm.gravity = Vector3(0, -2.0, 0)
	epm.scale_min = 0.8
	epm.scale_max = 2.4
	var grad := Gradient.new()
	grad.set_color(0, Color(1.0, 0.96, 0.55, 1.0))
	grad.add_point(0.35, Color(1.0, 0.45, 0.10, 0.92))
	grad.set_color(1, Color(0.95, 0.95, 0.95, 0.0))
	var gt := GradientTexture1D.new()
	gt.gradient = grad
	epm.color_ramp = gt
	exhaust.process_material = epm
	var puff := SphereMesh.new()
	puff.radius = 0.65; puff.height = 1.3; puff.radial_segments = 10; puff.rings = 6
	var puff_m := StandardMaterial3D.new()
	puff_m.vertex_color_use_as_albedo = true
	puff_m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	puff_m.emission_enabled = true; puff_m.emission = Color(1.0, 0.55, 0.15); puff_m.emission_energy_multiplier = 2.8
	puff_m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	puff.material = puff_m
	exhaust.draw_pass_1 = puff
	exhaust.position = Vector3(0, 0.2, 0)
	rocket.add_child(exhaust)

	_build_ui()
	_refresh_ui()
	G.say("Pick your rocket color, then press Blast Off!")

func _apply_paint() -> void:
	var col: Color = PAINTS[paint_idx].col
	for node in rocket.find_children("*", "MeshInstance3D", true, false):
		var mi := node as MeshInstance3D
		if not mi or not mi.mesh:
			continue
		for s in mi.mesh.get_surface_count():
			var m := mi.get_active_material(s)
			if m and "RocketCoral" in m.resource_name:
				var nm := m.duplicate() as StandardMaterial3D
				if nm:
					nm.albedo_color = col
					mi.set_surface_override_material(s, nm)

func _build_ui() -> void:
	ui_layer = CanvasLayer.new()
	add_child(ui_layer)
	var root := Control.new()
	root.set_anchors_preset(Control.PRESET_FULL_RECT)
	ui_layer.add_child(root)

	title_lbl = Label.new()
	title_lbl.set_anchors_preset(Control.PRESET_TOP_WIDE)
	title_lbl.offset_top = 24
	title_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	title_lbl.add_theme_font_size_override("font_size", 42)
	title_lbl.add_theme_color_override("font_color", Color.WHITE)
	root.add_child(title_lbl)

	big_lbl = Label.new()
	big_lbl.set_anchors_preset(Control.PRESET_CENTER)
	big_lbl.offset_left = -220; big_lbl.offset_right = 220
	big_lbl.offset_top = -120; big_lbl.offset_bottom = 120
	big_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	big_lbl.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	big_lbl.add_theme_font_size_override("font_size", 140)
	big_lbl.add_theme_color_override("font_color", Color(1.0, 0.90, 0.30))
	root.add_child(big_lbl)

	btn_row = HBoxContainer.new()
	btn_row.set_anchors_preset(Control.PRESET_BOTTOM_WIDE)
	btn_row.offset_top = -110; btn_row.offset_bottom = -28
	btn_row.alignment = BoxContainer.ALIGNMENT_CENTER
	btn_row.add_theme_constant_override("separation", 20)
	root.add_child(btn_row)

func _refresh_ui() -> void:
	for c in btn_row.get_children():
		c.queue_free()
	big_lbl.text = ""
	if phase == "prep":
		title_lbl.text = "%s  -  PICK COLOR & LAUNCH!" % str(PAINTS[paint_idx].name).to_upper()
		var bc := Button.new()
		bc.text = "CHANGE COLOR"
		bc.custom_minimum_size = Vector2(230, 68)
		bc.add_theme_font_size_override("font_size", 24)
		bc.pressed.connect(func():
			paint_idx = (paint_idx + 1) % PAINTS.size()
			_apply_paint()
			G.play_sfx("click")
			_refresh_ui()
		)
		var bg := Button.new()
		bg.text = "BLAST OFF!"
		bg.custom_minimum_size = Vector2(270, 68)
		bg.add_theme_font_size_override("font_size", 28)
		bg.pressed.connect(_start_countdown)
		btn_row.add_child(bc)
		btn_row.add_child(bg)
	elif phase == "countdown":
		title_lbl.text = "GET READY FOR LIFTOFF!"
		big_lbl.text = str(count)
	elif phase == "launch":
		title_lbl.text = "BLAST OFF!!"
		big_lbl.text = "GO!"
	elif phase == "orbit":
		title_lbl.text = "FLOATING IN OUTER SPACE!"
		var bm := Button.new()
		bm.text = "VISIT MOON BASE!"
		bm.custom_minimum_size = Vector2(270, 68)
		bm.add_theme_font_size_override("font_size", 26)
		bm.pressed.connect(func(): _end(true))
		var bs := Button.new()
		bs.text = "PARACHUTE SPLASHDOWN!"
		bs.custom_minimum_size = Vector2(310, 68)
		bs.add_theme_font_size_override("font_size", 24)
		bs.pressed.connect(_start_splash)
		btn_row.add_child(bm)
		btn_row.add_child(bs)
	elif phase == "splash":
		title_lbl.text = "RAINBOW PARACHUTE SPLASHDOWN!"
		big_lbl.text = "SPLASH!"

func _start_countdown() -> void:
	if phase != "prep":
		return
	G.save.rocket_paint = paint_idx
	G.write_save()
	phase = "countdown"
	count = 5
	for i in range(5, 0, -1):
		if not is_inside_tree(): return
		count = i
		_refresh_ui()
		G.play_sfx("countdown", 0.9 + (5 - i) * 0.08)
		G.say(str(i), true)
		await get_tree().create_timer(0.8).timeout
	if not is_inside_tree(): return
	phase = "launch"
	t = 0.0
	exhaust.emitting = true
	G.play_sfx("blast")
	G.play_sfx("roar")
	G.say("Blast off!", true)
	_refresh_ui()
	await get_tree().create_timer(3.2).timeout
	if not is_inside_tree(): return
	phase = "orbit"
	t = 0.0
	exhaust.emitting = false
	ground.visible = false
	earth.visible = true
	rocket.position = Vector3(0, 2.0, 0)
	rocket.rotation = Vector3(0.15, 0, -0.35)
	cam.position = Vector3(0, 4.5, 19.0)
	cam.look_at(Vector3(0, 2.0, 0), Vector3.UP)
	G.play_sfx("fanfare")
	G.say("We are in outer space! Visit the Moon Base or ride the parachute home!")
	_refresh_ui()

func _start_splash() -> void:
	phase = "splash"
	t = 0.0
	earth.visible = false
	parachute.visible = true
	rocket.rotation = Vector3.ZERO
	rocket.position = Vector3(0, 6.0, 0)
	sky_env.background_color = Color(0.28, 0.72, 0.98)
	G.play_sfx("fanfare")
	G.say("Here comes the rainbow parachute! Splashdown!")
	_refresh_ui()
	await get_tree().create_timer(2.4).timeout
	if is_inside_tree():
		_end(false)

func _end(visit_moon: bool) -> void:
	finished.emit(visit_moon)

func _process(dt: float) -> void:
	t += dt
	if phase == "prep":
		rocket.rotation.y += dt * 0.7
		if Input.is_action_just_pressed("left") or Input.is_action_just_pressed("right"):
			paint_idx = (paint_idx + 1) % PAINTS.size()
			_apply_paint()
			G.play_sfx("click")
			_refresh_ui()
		elif Input.is_action_just_pressed("ok"):
			_start_countdown()
	elif phase == "countdown":
		rocket.position = Vector3(randf_range(-0.14, 0.14), 0.0, randf_range(-0.14, 0.14))
	elif phase == "launch":
		var climb := t * t * 5.2
		rocket.position = Vector3(randf_range(-0.12, 0.12), climb, 0.0)
		cam.position = Vector3(0, 7.2 + climb * 0.85, 22.0 + t * 2.4)
		cam.look_at(Vector3(0, climb + 4.8, 0), Vector3.UP)
		sky_env.background_color = Color(0.24, 0.64, 0.96).lerp(Color(0.03, 0.05, 0.16), clampf(t / 2.6, 0.0, 1.0))
	elif phase == "orbit":
		rocket.position.y = 2.0 + sin(t * 1.8) * 0.6
		rocket.rotation.y += dt * 0.45
		earth.rotation.y += dt * 0.08
		if Input.is_action_just_pressed("ok"):
			_end(true)
	elif phase == "splash":
		rocket.position.y = maxf(-2.0, 6.0 - t * 2.5)
		rocket.rotation.z = sin(t * 2.8) * 0.16
