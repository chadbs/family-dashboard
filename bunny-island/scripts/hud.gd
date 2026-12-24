class_name Hud
extends CanvasLayer
## Everything on screen, all pictures and no reading needed: the mission
## card, stars and the island-gift meter, the which-way chooser at switches,
## the big "press the button" prompt, celebrations, the rocket window and
## camera, and the title and pause menus.

var root: Control
var card: PanelContainer
var card_rider: Icons
var card_arrow: Control
var dim: ColorRect
var card_target: Icons
var card_wait: Icons
var star_label: Label
var star_icon: Icons
var gift_bar: ProgressBar
var gift_icon: Icons
var carrot_label: Label
var chooser: Control
var choice_l: Control
var choice_r: Control
var choice_l_icon: Icons
var choice_r_icon: Icons
var hint_side := 0
var sel_side := 0
var prompt_box: Control
var prompt_icon: Icons
var prompt_label: Label
var big: Icons
var big_label: Label
var fade_rect: ColorRect
var window_rect: TextureRect
var reticle: Control
var photos: HBoxContainer
var confetti: CPUParticles2D
var menu: Control
var menu_items: Array[Button] = []
var menu_title: Label
var splash: TextureRect
var t := 0.0

const W := 1920.0
const H := 1080.0

func _ready() -> void:
	layer = 5
	process_mode = Node.PROCESS_MODE_ALWAYS
	root = Control.new()
	root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(root)
	_build_card()
	_build_stars()
	_build_chooser()
	_build_prompt()
	_build_big()
	_build_window()
	_build_photos()
	fade_rect = ColorRect.new()
	fade_rect.color = Color(1, 1, 1, 0)
	fade_rect.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(fade_rect)
	confetti = CPUParticles2D.new()
	confetti.emitting = false
	confetti.one_shot = true
	confetti.amount = 160
	confetti.lifetime = 2.6
	confetti.explosiveness = 0.9
	confetti.direction = Vector2(0, -1)
	confetti.spread = 70
	confetti.initial_velocity_min = 500
	confetti.initial_velocity_max = 1100
	confetti.gravity = Vector2(0, 900)
	confetti.angular_velocity_min = -300
	confetti.angular_velocity_max = 300
	confetti.scale_amount_min = 10
	confetti.scale_amount_max = 18
	var g := Gradient.new()
	g.offsets = PackedFloat32Array([0.0, 0.2, 0.4, 0.6, 0.8, 1.0])
	g.colors = PackedColorArray([Color(1, 0.3, 0.4), Color(1, 0.8, 0.2), Color(0.3, 0.8, 0.4), Color(0.3, 0.6, 1), Color(0.8, 0.4, 1), Color(1, 0.5, 0.2)])
	confetti.color_initial_ramp = g
	root.add_child(confetti)
	_build_menu()
	_build_loading()
	build_touch()
	get_viewport().size_changed.connect(_fit)
	_fit()

## The menus are laid out on a 1920 x 1080 stage. A phone is wider (or taller)
## than that, so the stage sits in the middle, backgrounds stretch to the edges
## and the touch buttons move out to the corners.
func _fit() -> void:
	var v := get_viewport().get_visible_rect().size
	var o := ((v - Vector2(W, H)) * 0.5).max(Vector2.ZERO)
	root.position = o
	root.size = Vector2(W, H)
	menu.size = Vector2(W, H)
	for c in [fade_rect, dim, splash]:
		c.position = -o
		c.size = v.max(Vector2(W, H))
	for b in touch.get_children():
		var at: Vector2 = b.get_meta("at")
		var push := -1.0 if at.x < W * 0.4 else (1.0 if at.x > W * 0.6 else 0.0)
		b.position = at + o + Vector2(push * maxf(0.0, o.x - 50.0), o.y if at.y > H * 0.4 else 0.0)

## An arrow drawn by hand: phones' browsers have no font with one in it.
func _arrow(dir: float, col: Color, box: Vector2) -> Control:
	var a := Control.new()
	a.custom_minimum_size = box
	a.draw.connect(func():
		var c := a.size * 0.5
		var pts := PackedVector2Array()
		for q in [Vector2(-34, -9), Vector2(2, -9), Vector2(2, -32), Vector2(38, 0), Vector2(2, 32), Vector2(2, 9), Vector2(-34, 9)]:
			pts.append(c + Vector2(q.x * dir, q.y))
		a.draw_colored_polygon(pts, col))
	return a

func _style(col: Color, radius := 36, border := Color(0.18, 0.12, 0.2), bw := 6) -> StyleBoxFlat:
	var sb := StyleBoxFlat.new()
	sb.bg_color = col
	sb.set_corner_radius_all(radius)
	sb.border_color = border
	sb.set_border_width_all(bw)
	sb.shadow_color = Color(0, 0, 0, 0.18)
	sb.shadow_size = 10
	sb.shadow_offset = Vector2(0, 6)
	sb.content_margin_left = 22
	sb.content_margin_right = 22
	sb.content_margin_top = 14
	sb.content_margin_bottom = 14
	return sb

func _icon(id: String, sz: float) -> Icons:
	var ic := Icons.new()
	ic.id = id
	ic.custom_minimum_size = Vector2(sz, sz)
	ic.size = Vector2(sz, sz)
	ic.pivot_offset = Vector2(sz, sz) * 0.5
	return ic

func _label(text: String, sz: int, col := Color(0.18, 0.12, 0.2)) -> Label:
	var l := Label.new()
	l.text = text
	l.add_theme_font_size_override("font_size", sz)
	l.add_theme_color_override("font_color", col)
	l.add_theme_color_override("font_outline_color", Color(1, 1, 1))
	l.add_theme_constant_override("outline_size", 10)
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	return l

# ------------------------------------------------------------------ card

func _build_card() -> void:
	card = PanelContainer.new()
	card.add_theme_stylebox_override("panel", _style(Color(1, 1, 1, 0.94)))
	card.position = Vector2(40, 34)
	var hb := HBoxContainer.new()
	hb.add_theme_constant_override("separation", 14)
	card.add_child(hb)
	var rider_box := Control.new()
	rider_box.custom_minimum_size = Vector2(130, 130)
	hb.add_child(rider_box)
	card_rider = _icon("bunny", 130)
	rider_box.add_child(card_rider)
	card_wait = _icon("home", 64)
	card_wait.position = Vector2(76, 76)
	rider_box.add_child(card_wait)
	card_arrow = _arrow(1.0, Color(1, 0.55, 0.2), Vector2(80, 130))
	hb.add_child(card_arrow)
	card_target = _icon("beach", 150)
	hb.add_child(card_target)
	card.visible = false
	root.add_child(card)
	# hearts and the passengers' patience, under the card
	trip_box = PanelContainer.new()
	trip_box.add_theme_stylebox_override("panel", _style(Color(1, 1, 1, 0.9), 30))
	trip_box.position = Vector2(40, 230)
	var vb := VBoxContainer.new()
	trip_box.add_child(vb)
	hearts_row = HBoxContainer.new()
	vb.add_child(hearts_row)
	var pr := HBoxContainer.new()
	vb.add_child(pr)
	mood = _icon("bunny", 64)
	pr.add_child(mood)
	patience_bar = ProgressBar.new()
	patience_bar.custom_minimum_size = Vector2(300, 30)
	patience_bar.show_percentage = false
	patience_bar.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	var bg := StyleBoxFlat.new()
	bg.bg_color = Color(0.9, 0.9, 0.95)
	bg.set_corner_radius_all(15)
	patience_fill = StyleBoxFlat.new()
	patience_fill.bg_color = Color(0.4, 0.85, 0.45)
	patience_fill.set_corner_radius_all(15)
	patience_bar.add_theme_stylebox_override("background", bg)
	patience_bar.add_theme_stylebox_override("fill", patience_fill)
	pr.add_child(patience_bar)
	trip_box.visible = false
	root.add_child(trip_box)

var trip_box: PanelContainer
var hearts_row: HBoxContainer
var mood: Icons
var patience_bar: ProgressBar
var patience_fill: StyleBoxFlat

func show_trip(on: bool) -> void:
	trip_box.visible = on

func set_hearts(n: int, mx: int) -> void:
	for c in hearts_row.get_children():
		c.queue_free()
	for i in mx:
		var h := _icon("heart", 60)
		h.modulate = Color(1, 1, 1) if i < n else Color(0.3, 0.3, 0.35, 0.35)
		hearts_row.add_child(h)

func set_patience(frac: float, rider: String) -> void:
	patience_bar.value = frac * 100.0
	patience_fill.bg_color = Color(0.95, 0.35, 0.3).lerp(Color(0.4, 0.85, 0.45), clampf(frac * 1.6 - 0.2, 0.0, 1.0))
	mood.set_icon(rider)
	mood.rotation = sin(t * 18.0) * 0.15 if frac < 0.25 else 0.0

func ouch() -> void:
	trip_box.pivot_offset = trip_box.size * 0.5
	trip_box.scale = Vector2(1.3, 1.3)
	var tw := create_tween()
	tw.tween_property(trip_box, "scale", Vector2.ONE, 0.4).set_trans(Tween.TRANS_ELASTIC).set_ease(Tween.EASE_OUT)

## rider: icon id of who/what; target: where to go now; waiting_at: when we
## still have to fetch them, the station they wait at (shown small).
func show_job(rider: String, target: String, waiting: bool) -> void:
	card.visible = true
	card_rider.set_icon(rider)
	card_target.set_icon(target)
	card_wait.visible = waiting
	card_rider.modulate = Color(1, 1, 1, 0.55) if waiting else Color(1, 1, 1)
	card_wait.set_icon(target)
	card.scale = Vector2(0.6, 0.6)
	var tw := create_tween()
	tw.tween_property(card, "scale", Vector2.ONE, 0.35).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)

func hide_job() -> void:
	card.visible = false

# ------------------------------------------------------------------ stars

func _build_stars() -> void:
	var p := PanelContainer.new()
	p.add_theme_stylebox_override("panel", _style(Color(1, 1, 1, 0.94)))
	p.position = Vector2(W - 430, 34)
	p.custom_minimum_size = Vector2(390, 0)
	var vb := VBoxContainer.new()
	p.add_child(vb)
	var hb := HBoxContainer.new()
	hb.alignment = BoxContainer.ALIGNMENT_CENTER
	vb.add_child(hb)
	star_icon = _icon("star", 96)
	hb.add_child(star_icon)
	star_label = _label("0", 72)
	star_label.custom_minimum_size = Vector2(90, 96)
	hb.add_child(star_label)
	var ci := _icon("carrot", 70)
	hb.add_child(ci)
	carrot_label = _label("0", 56)
	carrot_label.custom_minimum_size = Vector2(80, 96)
	hb.add_child(carrot_label)
	var gb := HBoxContainer.new()
	vb.add_child(gb)
	gift_bar = ProgressBar.new()
	gift_bar.custom_minimum_size = Vector2(270, 34)
	gift_bar.show_percentage = false
	var bg := StyleBoxFlat.new()
	bg.bg_color = Color(0.9, 0.9, 0.95)
	bg.set_corner_radius_all(17)
	var fg := StyleBoxFlat.new()
	fg.bg_color = Color(1, 0.55, 0.75)
	fg.set_corner_radius_all(17)
	gift_bar.add_theme_stylebox_override("background", bg)
	gift_bar.add_theme_stylebox_override("fill", fg)
	gift_bar.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	gb.add_child(gift_bar)
	gift_icon = _icon("gift", 64)
	gb.add_child(gift_icon)
	root.add_child(p)

func set_stars(n: int, progress: float, carrots: int) -> void:
	star_label.text = str(n)
	carrot_label.text = str(carrots)
	var tw := create_tween()
	tw.tween_property(gift_bar, "value", progress * 100.0, 0.6)

func bump_star() -> void:
	star_icon.scale = Vector2(1.6, 1.6)
	var tw := create_tween()
	tw.tween_property(star_icon, "scale", Vector2.ONE, 0.5).set_trans(Tween.TRANS_ELASTIC).set_ease(Tween.EASE_OUT)

func bump_carrot() -> void:
	carrot_label.scale = Vector2(1.4, 1.4)
	carrot_label.pivot_offset = carrot_label.size * 0.5
	var tw := create_tween()
	tw.tween_property(carrot_label, "scale", Vector2.ONE, 0.3)

# ------------------------------------------------------------------ chooser

func _build_chooser() -> void:
	chooser = Control.new()
	chooser.position = Vector2(W * 0.5, H - 200)
	root.add_child(chooser)
	var made := []
	for side in [-1, 1]:
		var b := PanelContainer.new()
		b.add_theme_stylebox_override("panel", _style(Color(1, 1, 1, 0.95), 90))
		var hb := HBoxContainer.new()
		hb.add_theme_constant_override("separation", 6)
		b.add_child(hb)
		var arrow := _arrow(side, Color(0.3, 0.55, 1.0), Vector2(84, 130))
		var ic := _icon("home", 130)
		if side < 0:
			hb.add_child(arrow)
			hb.add_child(ic)
		else:
			hb.add_child(ic)
			hb.add_child(arrow)
		b.position = Vector2(-430 if side < 0 else 70, -80)
		b.pivot_offset = Vector2(180, 80)
		chooser.add_child(b)
		made.append([b, ic])
	choice_l = made[0][0]
	choice_l_icon = made[0][1]
	choice_r = made[1][0]
	choice_r_icon = made[1][1]
	chooser.visible = false

func show_chooser(left_icon: String, right_icon: String, selected: int, hint: int) -> void:
	if not chooser.visible:
		chooser.visible = true
		chooser.scale = Vector2(0.3, 0.3)
		var tw := create_tween()
		tw.tween_property(chooser, "scale", Vector2.ONE, 0.3).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
	choice_l_icon.set_icon(left_icon)
	choice_r_icon.set_icon(right_icon)
	sel_side = selected
	hint_side = hint

func hide_chooser() -> void:
	chooser.visible = false

# ------------------------------------------------------------------ prompt & big

func _build_prompt() -> void:
	prompt_box = PanelContainer.new()
	prompt_box.add_theme_stylebox_override("panel", _style(Color(1, 0.95, 0.6, 0.96), 80))
	var hb := HBoxContainer.new()
	prompt_box.add_child(hb)
	prompt_icon = _icon("whistle", 150)
	hb.add_child(prompt_icon)
	prompt_label = _label("", 80)
	prompt_label.custom_minimum_size = Vector2(0, 150)
	hb.add_child(prompt_label)
	prompt_box.position = Vector2(W * 0.5 - 180, H - 300)
	prompt_box.visible = false
	root.add_child(prompt_box)

func show_prompt(icon: String, text := "") -> void:
	prompt_box.visible = true
	prompt_icon.set_icon(icon)
	prompt_label.text = text
	prompt_label.visible = text != ""
	prompt_box.reset_size()
	prompt_box.position = Vector2(W * 0.5 - prompt_box.size.x * 0.5, H - 300)

func hide_prompt() -> void:
	prompt_box.visible = false

func _build_big() -> void:
	big = _icon("star", 420)
	big.position = Vector2(W * 0.5 - 210, H * 0.5 - 260)
	big.visible = false
	root.add_child(big)
	big_label = _label("", 260, Color(1, 0.45, 0.3))
	big_label.add_theme_constant_override("outline_size", 30)
	big_label.position = Vector2(W * 0.5 - 300, H * 0.5 - 200)
	big_label.size = Vector2(600, 400)
	big_label.pivot_offset = Vector2(300, 200)
	big_label.visible = false
	root.add_child(big_label)

func celebrate(icon: String, with_confetti := true) -> void:
	big.set_icon(icon)
	big.visible = true
	big.scale = Vector2(0.1, 0.1)
	big.rotation = -0.3
	big.modulate.a = 1.0
	var tw := create_tween()
	tw.tween_property(big, "scale", Vector2.ONE, 0.45).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
	tw.parallel().tween_property(big, "rotation", 0.0, 0.45)
	tw.tween_interval(1.3)
	tw.tween_property(big, "modulate:a", 0.0, 0.35)
	tw.tween_callback(func(): big.visible = false)
	if with_confetti:
		confetti.position = Vector2(W * 0.5, H * 0.75)
		confetti.restart()

func number(text: String) -> void:
	big_label.text = text
	big_label.visible = true
	big_label.scale = Vector2(1.8, 1.8)
	big_label.modulate.a = 1.0
	var tw := create_tween()
	tw.tween_property(big_label, "scale", Vector2.ONE, 0.3).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
	tw.tween_interval(0.45)
	tw.tween_property(big_label, "modulate:a", 0.0, 0.2)

func fade(to_alpha: float, secs: float, col := Color(1, 1, 1)) -> void:
	fade_rect.color = Color(col.r, col.g, col.b, fade_rect.color.a)
	var tw := create_tween()
	tw.tween_property(fade_rect, "color:a", to_alpha, secs)

# ------------------------------------------------------------------ rocket window & photos

func _build_window() -> void:
	# a round porthole: dark outside, clear circle in the middle
	var img := Image.create(512, 512, false, Image.FORMAT_RGBA8)
	for y in 512:
		for x in 512:
			var d := Vector2(x - 256, y - 256).length() / 256.0
			var a := smoothstep(0.86, 0.9, d)
			var rim := smoothstep(0.84, 0.87, d) * (1.0 - smoothstep(0.9, 0.95, d))
			var c := Color(0.08, 0.1, 0.2, a)
			if rim > 0.0:
				c = Color(0.75, 0.78, 0.85, maxf(a, rim))
			img.set_pixel(x, y, c)
	window_rect = TextureRect.new()
	window_rect.texture = ImageTexture.create_from_image(img)
	window_rect.stretch_mode = TextureRect.STRETCH_SCALE
	window_rect.position = Vector2(W * 0.5 - H * 0.7, H * 0.5 - H * 0.7)
	window_rect.size = Vector2(H * 1.4, H * 1.4)
	window_rect.mouse_filter = Control.MOUSE_FILTER_IGNORE
	window_rect.visible = false
	root.add_child(window_rect)
	for side in [-1, 1]:
		var bar := ColorRect.new()
		bar.color = Color(0.08, 0.1, 0.2)
		bar.size = Vector2(W * 0.5, H)
		bar.position = Vector2(-W * 0.5 + 100 if side < 0 else W * 0.5 + H * 0.7 - 2, 0)
		bar.mouse_filter = Control.MOUSE_FILTER_IGNORE
		window_rect.add_child(bar)
		bar.position = Vector2((-W * 0.5 + 2) if side < 0 else H * 1.4 - 2, -H * 0.5)
		bar.size = Vector2(W * 0.5, H * 2.4)
	reticle = Control.new()
	reticle.size = Vector2(220, 220)
	reticle.pivot_offset = Vector2(110, 110)
	reticle.draw.connect(func():
		reticle.draw_arc(Vector2(110, 110), 100, 0, TAU, 48, Color(1, 1, 1), 10, true)
		reticle.draw_arc(Vector2(110, 110), 100, 0, TAU, 48, Color(1, 0.4, 0.6, 0.6), 4, true)
		for k in 4:
			var a := TAU * k / 4.0
			reticle.draw_line(Vector2(110, 110) + Vector2(cos(a), sin(a)) * 70, Vector2(110, 110) + Vector2(cos(a), sin(a)) * 125, Color(1, 1, 1), 8)
	)
	reticle.visible = false
	root.add_child(reticle)

func show_window(on: bool) -> void:
	window_rect.visible = on
	if touch:
		touch.layer = 6 if on else 4      # keep the buttons in front of the porthole
	reticle.visible = on

func set_reticle(p: Vector2, locked: bool) -> void:
	reticle.position = p - Vector2(110, 110)
	reticle.modulate = Color(0.6, 1, 0.6) if locked else Color(1, 1, 1)

func _build_photos() -> void:
	photos = HBoxContainer.new()
	photos.position = Vector2(W - 900, H - 300)
	photos.add_theme_constant_override("separation", -40)
	root.add_child(photos)

func add_photo(tex: Texture2D) -> void:
	var frame := PanelContainer.new()
	var sb := StyleBoxFlat.new()
	sb.bg_color = Color(1, 1, 1)
	sb.content_margin_left = 14
	sb.content_margin_right = 14
	sb.content_margin_top = 14
	sb.content_margin_bottom = 46
	sb.shadow_color = Color(0, 0, 0, 0.3)
	sb.shadow_size = 12
	frame.add_theme_stylebox_override("panel", sb)
	var tr := TextureRect.new()
	tr.texture = tex
	tr.custom_minimum_size = Vector2(220, 220)
	tr.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	tr.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	frame.add_child(tr)
	frame.rotation = randf_range(-0.15, 0.15)
	frame.pivot_offset = Vector2(124, 140)
	frame.scale = Vector2(2.5, 2.5)
	photos.add_child(frame)
	var tw := create_tween()
	tw.tween_property(frame, "scale", Vector2.ONE, 0.5).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)

func clear_photos() -> void:
	for c in photos.get_children():
		c.queue_free()

# ------------------------------------------------------------------ menus

func _build_menu() -> void:
	menu = Control.new()
	menu.visible = false
	root.add_child(menu)
	dim = ColorRect.new()
	dim.color = Color(0.1, 0.15, 0.3, 0.28)
	menu.add_child(dim)
	splash = TextureRect.new()
	splash.texture = load("res://art/title_splash.jpg")
	splash.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	splash.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	splash.visible = false
	menu.add_child(splash)
	menu.move_child(splash, 0)
	menu_title = _label("Bunny World", 130, Color(1, 0.45, 0.6))
	menu_title.add_theme_constant_override("outline_size", 28)
	menu_title.position = Vector2(0, 90)
	menu_title.size = Vector2(W, 200)
	menu.add_child(menu_title)

## items: Array of [label, icon]. Choosing one emits that button's `pressed`.
func open_menu(id: String, title: String, items: Array, horizontal := false, with_splash := false) -> void:
	menu_name = id
	menu_across = horizontal
	loading_pic.visible = false
	for b in menu_items:
		b.queue_free()
	menu_items.clear()
	menu_title.text = title
	if touch:
		touch.visible = false
	splash.visible = with_splash
	menu.visible = true
	var n := items.size()
	for i in n:
		var b := Button.new()
		b.text = items[i][0]
		b.add_theme_font_size_override("font_size", 50 if horizontal else 46)
		b.add_theme_color_override("font_color", Color(0.18, 0.12, 0.2))
		b.add_theme_color_override("font_focus_color", Color(0.18, 0.12, 0.2))
		b.add_theme_color_override("font_hover_color", Color(0.18, 0.12, 0.2))
		b.add_theme_stylebox_override("normal", _style(Color(1, 1, 1, 0.92), 40))
		b.add_theme_stylebox_override("hover", _style(Color(1, 1, 1, 0.92), 40))
		b.add_theme_stylebox_override("pressed", _style(Color(1, 0.9, 0.5), 40))
		b.add_theme_stylebox_override("focus", _style(Color(1, 0.88, 0.45), 40, Color(1, 0.45, 0.6), 12))
		if horizontal and items[i].size() > 1:
			# a big portrait card: picture on top, name underneath
			b.text = ""
			var pic: Control
			var src: String = items[i][1]
			if src.begins_with("res://"):
				var tr := TextureRect.new()
				tr.texture = load(src)
				tr.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
				tr.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
				pic = tr
			else:
				pic = _icon(src, 280)
			pic.position = Vector2(30, 24)
			pic.size = Vector2(320, 290)
			pic.mouse_filter = Control.MOUSE_FILTER_IGNORE
			b.add_child(pic)
			var nl := _label(items[i][0], 52)
			nl.position = Vector2(0, 318)
			nl.size = Vector2(380, 70)
			b.add_child(nl)
		elif items[i].size() > 1 and items[i][1] != "":
			var ic := _icon(items[i][1], 200 if horizontal else 80)
			b.icon = load(items[i][1]) if String(items[i][1]).begins_with("res://") else Icons.tex(items[i][1])
			b.expand_icon = true
			b.add_theme_constant_override("icon_max_width", 200 if horizontal else 80)
			b.vertical_icon_alignment = VERTICAL_ALIGNMENT_TOP if horizontal else VERTICAL_ALIGNMENT_CENTER
			ic.queue_free()
		if horizontal:
			b.custom_minimum_size = Vector2(380, 400)
			b.position = Vector2(W * 0.5 - n * 215 + i * 430 + 25, 560)
		else:
			b.custom_minimum_size = Vector2(760, 110)
			b.position = Vector2(W * 0.5 - 380, 330 + i * 130)
		b.focus_mode = Control.FOCUS_NONE
		b.pivot_offset = b.custom_minimum_size * 0.5
		menu.add_child(b)
		menu_items.append(b)
	select(0)
	menu_since = Time.get_ticks_msec()

var menu_name := ""
var menu_across := false
var menu_sel := 0
var menu_since := 0
var _stick := Vector2.ZERO
var sfx: Sfx

## Highlight one choice.
func select(i: int) -> void:
	if menu_items.is_empty():
		return
	menu_sel = posmod(i, menu_items.size())
	for k in menu_items.size():
		var on := k == menu_sel
		var b := menu_items[k]
		b.add_theme_stylebox_override("normal", _style(Color(1, 0.88, 0.45) if on else Color(1, 1, 1, 0.92), 40, Color(1, 0.45, 0.6) if on else Color(0.18, 0.12, 0.2), 12 if on else 6))
		b.scale = Vector2.ONE * (1.06 if on else 1.0)

## Menus listen to the remote, controller or keyboard themselves, so a press
## always counts, whatever the engine thinks has focus.
func _input(e: InputEvent) -> void:
	if not menu.visible or menu_items.is_empty() or e.is_echo():
		return
	var step := 0
	if e is InputEventJoypadMotion:
		# a stick has to come back to the middle before it moves again
		var m := e as InputEventJoypadMotion
		if m.axis == JOY_AXIS_LEFT_X or m.axis == JOY_AXIS_LEFT_Y:
			var horizontal := m.axis == JOY_AXIS_LEFT_X
			var was := _stick.x if horizontal else _stick.y
			var now := signf(m.axis_value) if absf(m.axis_value) > 0.55 else (0.0 if absf(m.axis_value) < 0.35 else was)
			if horizontal:
				_stick.x = now
			else:
				_stick.y = now
			if now != was and now != 0.0 and horizontal == menu_across:
				step = int(now)
		if step == 0:
			return
	elif e.is_action_pressed("left") or e.is_action_pressed("up"):
		step = -1
	elif e.is_action_pressed("right") or e.is_action_pressed("down"):
		step = 1
	elif e.is_action_pressed("ok"):
		get_viewport().set_input_as_handled()
		if Time.get_ticks_msec() - menu_since > 180:
			var b := menu_items[menu_sel]
			b.scale = Vector2.ONE * 0.95
			b.pressed.emit()
		return
	elif e.is_action_pressed("back"):
		get_viewport().set_input_as_handled()
		if Time.get_ticks_msec() - menu_since > 180:
			back_pressed.emit()
		return
	if step != 0:
		get_viewport().set_input_as_handled()
		select(menu_sel + step)
		if sfx:
			sfx.play("plop", -6.0, 1.1 + menu_sel * 0.08)

# ------------------------------------------------------------------ loading

var load_bar: ProgressBar
var first_note: Label
const PREPARED := 40      # raise with each version whose shaders changed
var loading_pic: Control

func _build_loading() -> void:
	load_bar = ProgressBar.new()
	load_bar.show_percentage = false
	load_bar.size = Vector2(620, 26)
	load_bar.position = Vector2(W * 0.5 - 310, H - 62)
	var bg := StyleBoxFlat.new()
	bg.bg_color = Color(1, 1, 1, 0.55)
	bg.set_corner_radius_all(13)
	var fg := StyleBoxFlat.new()
	fg.bg_color = Color(1, 0.55, 0.2)
	fg.set_corner_radius_all(13)
	load_bar.add_theme_stylebox_override("background", bg)
	load_bar.add_theme_stylebox_override("fill", fg)
	menu.add_child(load_bar)
	if int(G.save.get("prepared", 0)) != PREPARED:
		first_note = Label.new()
		first_note.text = "Getting everything ready, just this once..."
		first_note.add_theme_font_size_override("font_size", 30)
		first_note.add_theme_color_override("font_outline_color", Color(0.2, 0.25, 0.35))
		first_note.add_theme_constant_override("outline_size", 10)
		first_note.size = Vector2(900, 40)
		first_note.position = Vector2(W * 0.5 - 450, H - 112)
		first_note.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		menu.add_child(first_note)
	loading_pic = _icon("bunny", 260)
	loading_pic.position = Vector2(W * 0.5 - 130, H * 0.5 - 40)
	loading_pic.visible = false
	menu.add_child(loading_pic)

func set_loading(f: float) -> void:
	load_bar.value = f * 100.0
	load_bar.visible = f < 1.0
	if f >= 1.0 and first_note:
		first_note.queue_free()
		first_note = null
		G.save.prepared = PREPARED
		G.write_save()

## They chose before the island was ready: a hopping bunny until it is.
func show_loading_screen() -> void:
	for b in menu_items:
		b.queue_free()
	menu_items.clear()
	menu_title.text = "Here we go!"
	loading_pic.visible = true

func close_menu() -> void:
	if touch:
		touch.visible = true
	menu.visible = false
	for b in menu_items:
		b.queue_free()
	menu_items.clear()

func gameplay_visible(on: bool) -> void:
	card.visible = on and card.visible
	for c in [chooser, prompt_box]:
		if not on:
			c.visible = false

# ------------------------------------------------------------------ animate

func _process(dt: float) -> void:
	t += dt
	if loading_pic.visible:
		loading_pic.position.y = H * 0.5 - 40 - absf(sin(t * 5.0)) * 90.0
	if card.visible:
		card_target.scale = Vector2.ONE * (1.0 + sin(t * 4.0) * 0.06)
	if chooser.visible:
		for pair in [[choice_l, -1], [choice_r, 1]]:
			var b: Control = pair[0]
			var side: int = pair[1]
			var chosen := sel_side == side
			var s := 1.12 if chosen else 0.85
			if hint_side == side:
				s += sin(t * 7.0) * 0.06
			b.scale = b.scale.lerp(Vector2(s, s), 1.0 - exp(-dt * 12.0))
			b.modulate = Color(1, 1, 1, 1.0 if chosen else 0.7)
			var sb: StyleBoxFlat = b.get_theme_stylebox("panel")
			sb.border_color = Color(1, 0.45, 0.6) if chosen else Color(0.18, 0.12, 0.2)
			sb.bg_color = Color(1, 0.95, 0.6, 0.97) if chosen else Color(1, 1, 1, 0.9)
	if prompt_box.visible:
		prompt_icon.scale = Vector2.ONE * (1.0 + absf(sin(t * 6.0)) * 0.12)
	if reticle.visible:
		reticle.rotation = sin(t * 2.0) * 0.1
		reticle.queue_redraw()

signal back_pressed

# ------------------------------------------------------------------ touch buttons (phones & tablets)

var touch: CanvasLayer

## Big multi-touch buttons, only shown on touch screens: steer (◀ ▶), speed
## (▲ ▼), the whistle (OK), super speed (⚡) and pause. Each one presses the
## same input action as the TV remote, so the game needs nothing special.
func build_touch() -> void:
	touch = CanvasLayer.new()
	touch.layer = 4
	add_child(touch)
	var spec := [
		["left", "left", Vector2(40, H - 270), 230.0],
		["right", "right", Vector2(300, H - 270), 230.0],
		["up", "up", Vector2(170, H - 500), 170.0],
		["down", "down", Vector2(170, H - 110 - 60), 0.0],
		["whistle", "ok", Vector2(W - 330, H - 320), 290.0],
		["bolt", "turbo", Vector2(W - 560, H - 230), 190.0],
		["up", "up", Vector2(W - 330, H - 560), 0.0],
		["pause", "back", Vector2(W * 0.5 - 65, 22), 130.0],
	]
	for sp in spec:
		var size: float = sp[3]
		if size <= 0.0:
			continue
		var b := TouchScreenButton.new()
		b.texture_normal = Icons.tex("b:" + String(sp[0]))
		b.action = sp[1]
		b.visibility_mode = TouchScreenButton.VISIBILITY_ALWAYS if "--touch" in OS.get_cmdline_user_args() else TouchScreenButton.VISIBILITY_TOUCHSCREEN_ONLY
		b.position = sp[2]
		b.scale = Vector2.ONE * size / 256.0
		b.modulate = Color(1, 1, 1, 0.85)
		var shape := CircleShape2D.new()
		shape.radius = 128.0
		b.shape = shape
		b.shape_centered = true
		b.set_meta("at", sp[2])
		touch.add_child(b)
	var down := TouchScreenButton.new()
	down.texture_normal = Icons.tex("b:down")
	down.action = "down"
	down.visibility_mode = TouchScreenButton.VISIBILITY_ALWAYS if "--touch" in OS.get_cmdline_user_args() else TouchScreenButton.VISIBILITY_TOUCHSCREEN_ONLY
	down.position = Vector2(560, H - 210)
	down.scale = Vector2.ONE * 150.0 / 256.0
	down.modulate = Color(1, 1, 1, 0.85)
	down.set_meta("at", down.position)
	touch.add_child(down)
