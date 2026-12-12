class_name SpyglassOverlay
extends Control
## Real Satellite Spyglass ("Sky Scanner") in native Godot 4.8!
## Fetches live Esri World Imagery satellite tiles over Michigan, Florida, Arizona,
## or Earth Orbit via HTTPRequest (with instant painted fallback offline).
## Glide the spyglass to find the glowing bunny, turtle, giraffe, or golden prize!

signal locked(mission: Dictionary)
signal cancelled()

var world_def: Dictionary = {}
var mission: Dictionary = {}
var cx := 0.5
var cy := 0.5
var tx := 0.65
var ty := 0.38
var t := 0.0
var is_locked := false
var lock_t := 0.0

var sat_tex: ImageTexture
var sat_img: Image
var sat_rect: TextureRect
var title_lbl: Label
var sub_lbl: Label
var lens_box: Control
var btn_lock: Button
var btn_skip: Button

func _ready() -> void:
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	visible = false

	var bg := ColorRect.new()
	bg.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	bg.color = Color(0.04, 0.09, 0.22, 0.92)
	add_child(bg)

	var cc := CenterContainer.new()
	cc.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	add_child(cc)

	var vb := VBoxContainer.new()
	vb.alignment = BoxContainer.ALIGNMENT_CENTER
	vb.add_theme_constant_override("separation", 20)
	cc.add_child(vb)

	title_lbl = Label.new()
	title_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	title_lbl.add_theme_font_size_override("font_size", 46)
	title_lbl.add_theme_color_override("font_color", Color.WHITE)
	vb.add_child(title_lbl)

	sub_lbl = Label.new()
	sub_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	sub_lbl.add_theme_font_size_override("font_size", 26)
	sub_lbl.add_theme_color_override("font_color", Color(0.76, 0.91, 1.0))
	vb.add_child(sub_lbl)

	lens_box = Control.new()
	lens_box.custom_minimum_size = Vector2(460, 460)
	lens_box.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	lens_box.clip_contents = true
	vb.add_child(lens_box)

	sat_rect = TextureRect.new()
	sat_rect.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	sat_rect.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	sat_rect.stretch_mode = TextureRect.STRETCH_SCALE
	sat_rect.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var sh := Shader.new()
	sh.code = """
shader_type canvas_item;
void fragment() {
	vec2 p = UV - vec2(0.5);
	float r = length(p);
	if (r > 0.495) {
		discard;
	}
	if (r > 0.468) {
		COLOR = vec4(0.96, 0.77, 0.28, 1.0);
	} else if (r > 0.456) {
		COLOR = vec4(0.42, 0.28, 0.08, 1.0);
	} else {
		COLOR = texture(TEXTURE, UV);
	}
}
"""
	var sm := ShaderMaterial.new()
	sm.shader = sh
	sat_rect.material = sm
	lens_box.add_child(sat_rect)

	var overlay := Control.new()
	overlay.name = "ReticleOverlay"
	overlay.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	overlay.draw.connect(_draw_lens)
	overlay.gui_input.connect(_on_lens_input)
	lens_box.add_child(overlay)

	var hb := HBoxContainer.new()
	hb.alignment = BoxContainer.ALIGNMENT_CENTER
	hb.add_theme_constant_override("separation", 24)
	vb.add_child(hb)

	btn_lock = Button.new()
	btn_lock.text = "LOCK ON!"
	btn_lock.custom_minimum_size = Vector2(240, 66)
	btn_lock.add_theme_font_size_override("font_size", 28)
	btn_lock.pressed.connect(snap)
	hb.add_child(btn_lock)

	btn_skip = Button.new()
	btn_skip.text = "DRIVE NOW >"
	btn_skip.custom_minimum_size = Vector2(210, 66)
	btn_skip.add_theme_font_size_override("font_size", 24)
	btn_skip.pressed.connect(func():
		visible = false
		locked.emit(mission)
	)
	hb.add_child(btn_skip)

func open(wdef: Dictionary, mdef: Dictionary) -> void:
	world_def = wdef
	mission = mdef
	cx = 0.5; cy = 0.5
	var ang := float(mdef.id.hash() % 360) * PI / 180.0
	var rad := 0.18 if G.is_sophie() else 0.25
	tx = 0.5 + cos(ang) * rad
	ty = 0.5 + sin(ang) * rad
	t = 0.0
	is_locked = false
	lock_t = 0.0

	title_lbl.text = "SATELLITE SPYGLASS  -  %s" % str(wdef.name).to_upper()
	sub_lbl.text = "Tap or press OK to spot %s!" % str(mdef.label) if G.is_sophie() else "Move the spyglass onto %s, then press OK!" % str(mdef.label)
	_make_fallback_sat()
	_fetch_esri_tiles()
	visible = true
	G.say("Look through the satellite spyglass! Let's spot %s in %s!" % [str(mdef.label), str(wdef.name)])

func _make_fallback_sat() -> void:
	sat_img = Image.create(512, 512, false, Image.FORMAT_RGB8)
	var wid: String = world_def.id
	var c0 := Color(0.16, 0.52, 0.42)
	var c1 := Color(0.08, 0.32, 0.58)
	if wid == "arizona": c0 = Color(0.76, 0.40, 0.24); c1 = Color(0.46, 0.20, 0.14)
	elif wid == "space": c0 = Color(0.14, 0.24, 0.54); c1 = Color(0.05, 0.08, 0.24)
	for y in 512:
		for x in 512:
			var d := Vector2(float(x) / 512.0 - 0.5, float(y) / 512.0 - 0.5).length()
			sat_img.set_pixel(x, y, c0.lerp(c1, clampf(d * 1.6, 0.0, 1.0)))
	sat_tex = ImageTexture.create_from_image(sat_img)
	sat_rect.texture = sat_tex

func _fetch_esri_tiles() -> void:
	var lat: float = world_def.sat.lat
	var lon: float = world_def.sat.lon
	var z: int = int(world_def.sat.zoom)
	var n := pow(2.0, float(z))
	var cx_t := int(floor((lon + 180.0) / 360.0 * n))
	var rad := deg_to_rad(lat)
	var cy_t := int(floor((1.0 - log(tan(rad) + 1.0 / cos(rad)) / PI) / 2.0 * n))

	for dy in [-1, 0]:
		for dx in [-1, 0]:
			var req := HTTPRequest.new()
			add_child(req)
			var url := "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/%d/%d/%d" % [z, cy_t + dy, cx_t + dx]
			req.request_completed.connect(func(_res, code, _hdrs, body: PackedByteArray):
				req.queue_free()
				if code != 200 or body.is_empty():
					return
				var tile := Image.new()
				if tile.load_jpg_from_buffer(body) == OK or tile.load_png_from_buffer(body) == OK:
					tile.convert(Image.FORMAT_RGB8)
					sat_img.blit_rect(tile, Rect2i(0, 0, mini(256, tile.get_width()), mini(256, tile.get_height())), Vector2i((dx + 1) * 256, (dy + 1) * 256))
					sat_tex.update(sat_img)
			)
			req.request(url)

func _on_lens_input(ev: InputEvent) -> void:
	if not visible or is_locked:
		return
	if ev is InputEventMouseButton and ev.pressed:
		var sz := lens_box.size
		cx = clampf(ev.position.x / sz.x, 0.14, 0.86)
		cy = clampf(ev.position.y / sz.y, 0.14, 0.86)
		if Vector2(cx - tx, cy - ty).length() < 0.18 or G.is_sophie():
			snap()
	elif ev is InputEventMouseMotion and (ev.button_mask & MOUSE_BUTTON_MASK_LEFT) != 0:
		var sz := lens_box.size
		cx = clampf(ev.position.x / sz.x, 0.14, 0.86)
		cy = clampf(ev.position.y / sz.y, 0.14, 0.86)

func snap() -> void:
	if not visible or is_locked:
		return
	if Vector2(cx - tx, cy - ty).length() > 0.18 and not G.is_sophie():
		cx = lerpf(cx, tx, 0.5)
		cy = lerpf(cy, ty, 0.5)
		G.play_sfx("click")
		return
	cx = tx; cy = ty
	is_locked = true
	lock_t = 0.0
	G.play_sfx("shutter")
	G.play_sfx("fanfare")
	G.say("Found %s! Zooming in!" % str(mission.label), true)
	await get_tree().create_timer(0.95).timeout
	if visible:
		visible = false
		locked.emit(mission)

func _process(dt: float) -> void:
	if not visible:
		return
	t += dt
	if is_locked:
		lock_t += dt
	else:
		if Input.is_action_just_pressed("ok"):
			snap()
		elif Input.is_action_just_pressed("back"):
			visible = false
			cancelled.emit()
		if G.is_sophie():
			cx = lerpf(cx, tx, minf(1.0, dt * 1.5))
			cy = lerpf(cy, ty, minf(1.0, dt * 1.5))
		else:
			var sx := Input.get_axis("left", "right")
			var sy := Input.get_axis("up", "down")
			cx = clampf(cx + sx * dt * 0.48, 0.14, 0.86)
			cy = clampf(cy + sy * dt * 0.48, 0.14, 0.86)
			if Vector2(cx - tx, cy - ty).length() < 0.14:
				cx = lerpf(cx, tx, dt * 3.0)
				cy = lerpf(cy, ty, dt * 3.0)
	var ov := lens_box.get_node("ReticleOverlay") as Control
	if ov:
		ov.queue_redraw()

func _draw_lens() -> void:
	var ov := lens_box.get_node("ReticleOverlay") as Control
	if not ov:
		return
	var sz := ov.size
	var center := sz * 0.5
	var R := minf(sz.x, sz.y) * 0.45

	# Glowing pulsing target beacon
	var tp := center + Vector2(tx - 0.5, ty - 0.5) * (R * 1.75)
	var hot := Vector2(cx - tx, cy - ty).length() < 0.16 or is_locked
	var pulse := fmod(t * (3.2 if hot else 1.7), 1.0)
	ov.draw_arc(tp, 18.0 + pulse * 34.0, 0.0, TAU, 32, Color(1.0, 0.88, 0.25, 1.0 - pulse) if hot else Color(0.35, 0.94, 1.0, 0.85 - pulse * 0.85), 4.0, true)
	ov.draw_circle(tp, 22.0 if hot else 17.0, Color(1.0, 0.90, 0.30, 0.94) if hot else Color(1, 1, 1, 0.88))
	ov.draw_circle(tp, 9.0 if hot else 7.0, Color(0.95, 0.30, 0.42))
	ov.draw_string(ThemeDB.fallback_font, tp + Vector2(-28, -28), str(mission.get("tag", "TARGET")), HORIZONTAL_ALIGNMENT_CENTER, 56, 14, Color.WHITE)

	# Spyglass reticle crosshair
	var cp := center + Vector2(cx - 0.5, cy - 0.5) * (R * 1.75)
	var rc := Color(1.0, 0.90, 0.30) if hot else Color.WHITE
	ov.draw_arc(cp, 34.0, 0.0, TAU, 36, rc, 4.5 if hot else 3.0, true)
	for d in [Vector2.RIGHT, Vector2.LEFT, Vector2.UP, Vector2.DOWN]:
		ov.draw_line(cp + d * 24.0, cp + d * 44.0, rc, 3.5)

	# Camera shutter flash
	if is_locked and lock_t < 0.35:
		ov.draw_circle(center, R, Color(1, 1, 1, (1.0 - lock_t / 0.35) * 0.85))
