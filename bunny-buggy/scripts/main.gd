extends Node3D
## Main Game Director for Bunny Buggy World (Godot 4.8).
## Unites Pixar-illustrated Title & World Hub, Satellite Spyglass, Beach Buggy 2 3D Gameplay,
## Rocket Launchpad & Space Suite, and full Shield TV D-pad + Touch controls.

var mode := "title" # title | worlds | spyglass | play | rocket | win
var cur_world: Dictionary = {}
var cur_mission_idx := 0

var stage_root: Node3D
var world_builder: WorldBuilder
var buggy: BuggyCtrl
var rocket_seq: RocketSeq
var airplane_seq: AirplaneSeq

var ui: CanvasLayer
var scr_title: Control
var scr_worlds: Control
var scr_hud: Control
var scr_win: Control
var spyglass: SpyglassOverlay

var hud_mission: Label
var hud_stars: Label
var btn_hud_launch: Button
var btn_act: Button
var btn_boost: Button
var touch_box: Control
var win_msg: Label
var win_stars: Label
var win_next_btn: Button
var _win_visit_moon := false

var _nav_btns: Array[Button] = []
var _nav_idx := 0

func _ready() -> void:
	stage_root = Node3D.new()
	add_child(stage_root)

	ui = CanvasLayer.new()
	add_child(ui)

	_build_title_screen()
	_build_worlds_screen()
	_build_hud_screen()
	_build_win_screen()

	spyglass = SpyglassOverlay.new()
	spyglass.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	spyglass.locked.connect(_on_spyglass_locked)
	spyglass.cancelled.connect(show_worlds)
	ui.add_child(spyglass)
	_apply_btn_style(spyglass.btn_lock, Color(0.98, 0.78, 0.16), Color(0.16, 0.12, 0.04), 30)
	_apply_btn_style(spyglass.btn_skip, Color(0.16, 0.72, 0.42), Color.WHITE, 30)

	show_title()

# ------------------------------------------------------------------ Styling helpers

func _style_box(bg: Color, radius := 24, border_w := 0, border_col := Color.TRANSPARENT) -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = bg
	s.set_corner_radius_all(radius)
	if border_w > 0:
		s.set_border_width_all(border_w)
		s.border_color = border_col
	s.content_margin_left = 18; s.content_margin_right = 18
	s.content_margin_top = 10; s.content_margin_bottom = 10
	s.shadow_color = Color(0, 0, 0, 0.28)
	s.shadow_size = 10
	return s

func _apply_btn_style(btn: Button, bg := Color(1, 1, 1, 0.94), fg := Color(0.12, 0.15, 0.30), radius := 28) -> void:
	btn.add_theme_color_override("font_color", fg)
	btn.add_theme_color_override("font_hover_color", fg)
	btn.add_theme_color_override("font_focus_color", fg)
	btn.add_theme_color_override("font_pressed_color", fg)
	btn.add_theme_stylebox_override("normal", _style_box(bg, radius))
	btn.add_theme_stylebox_override("hover", _style_box(bg.lightened(0.08), radius, 4, Color(1.0, 0.88, 0.32)))
	btn.add_theme_stylebox_override("focus", _style_box(bg.lightened(0.08), radius, 6, Color(1.0, 0.88, 0.25)))
	btn.add_theme_stylebox_override("pressed", _style_box(bg.darkened(0.08), radius, 4, Color.WHITE))

func _set_nav(btns: Array[Button], start_i := 0) -> void:
	_nav_btns = btns
	_nav_idx = clampi(start_i, 0, maxi(0, btns.size() - 1))
	if _nav_btns.size() > 0:
		_nav_btns[_nav_idx].grab_focus()

func _clear_stage() -> void:
	for c in stage_root.get_children():
		c.queue_free()
	world_builder = null
	buggy = null
	rocket_seq = null
	airplane_seq = null

func _show_only(ctrl: Control) -> void:
	for s in [scr_title, scr_worlds, scr_hud, scr_win]:
		s.visible = (s == ctrl)

# ------------------------------------------------------------------ Screens

func _build_title_screen() -> void:
	scr_title = Control.new()
	scr_title.set_anchors_preset(Control.PRESET_FULL_RECT)
	ui.add_child(scr_title)

	var splash := TextureRect.new()
	splash.set_anchors_preset(Control.PRESET_FULL_RECT)
	splash.texture = load("res://assets/art/title_splash.jpg")
	splash.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	splash.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	scr_title.add_child(splash)

	var shade := ColorRect.new()
	shade.set_anchors_preset(Control.PRESET_FULL_RECT)
	shade.color = Color(0.05, 0.11, 0.26, 0.42)
	scr_title.add_child(shade)

	var cc := CenterContainer.new()
	cc.set_anchors_preset(Control.PRESET_FULL_RECT)
	scr_title.add_child(cc)

	var vb := VBoxContainer.new()
	vb.alignment = BoxContainer.ALIGNMENT_CENTER
	vb.add_theme_constant_override("separation", 22)
	cc.add_child(vb)

	var title := Label.new()
	title.text = "Bunny Buggy World"
	title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	title.add_theme_font_size_override("font_size", 76)
	title.add_theme_color_override("font_color", Color.WHITE)
	title.add_theme_color_override("font_shadow_color", Color(0.06, 0.12, 0.30, 0.85))
	title.add_theme_constant_override("shadow_offset_y", 6)
	vb.add_child(title)

	var sub := Label.new()
	sub.text = "FLORIDA  •  MICHIGAN  •  ARIZONA  •  COLORADO  •  OUTER SPACE"
	sub.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	sub.add_theme_font_size_override("font_size", 24)
	sub.add_theme_color_override("font_color", Color(1.0, 0.96, 0.80))
	vb.add_child(sub)

	var cards := HBoxContainer.new()
	cards.alignment = BoxContainer.ALIGNMENT_CENTER
	cards.add_theme_constant_override("separation", 38)
	vb.add_child(cards)

	for p in [
		{ "id": "addie", "name": "Addie", "role": "Big Driver (Age 4)", "img": "res://assets/art/hero_addie.jpg", "tint": Color(1.0, 0.94, 0.95) },
		{ "id": "sophie", "name": "Sophie", "role": "Little Driver (Age 2)", "img": "res://assets/art/hero_sophie.jpg", "tint": Color(0.92, 1.0, 0.98) },
	]:
		var btn := Button.new()
		btn.name = "Card_" + p.id
		btn.custom_minimum_size = Vector2(310, 390)
		_apply_btn_style(btn, p.tint, Color(0.12, 0.15, 0.30), 30)
		var cv := VBoxContainer.new()
		cv.set_anchors_preset(Control.PRESET_FULL_RECT)
		cv.offset_left = 16; cv.offset_right = -16; cv.offset_top = 16; cv.offset_bottom = -16
		cv.alignment = BoxContainer.ALIGNMENT_CENTER
		cv.mouse_filter = Control.MOUSE_FILTER_IGNORE
		cv.add_theme_constant_override("separation", 8)
		btn.add_child(cv)

		var tr := TextureRect.new()
		tr.texture = load(p.img)
		tr.custom_minimum_size = Vector2(240, 240)
		tr.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
		tr.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
		tr.mouse_filter = Control.MOUSE_FILTER_IGNORE
		cv.add_child(tr)

		var nl := Label.new()
		nl.text = p.name
		nl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		nl.add_theme_font_size_override("font_size", 36)
		nl.add_theme_color_override("font_color", Color(0.12, 0.15, 0.30))
		cv.add_child(nl)

		var rl := Label.new()
		rl.text = p.role
		rl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		rl.add_theme_font_size_override("font_size", 20)
		rl.add_theme_color_override("font_color", Color(0.28, 0.32, 0.48))
		cv.add_child(rl)

		var pid: String = p.id
		btn.pressed.connect(func():
			G.profile = pid
			G.write_save()
			G.play_sfx("fanfare")
			G.say("Hi %s! Let's pick an adventure!" % ("Sophie" if pid == "sophie" else "Addie"), true)
			show_worlds()
		)
		cards.add_child(btn)

	var arow := HBoxContainer.new()
	arow.name = "AudioRow"
	arow.alignment = BoxContainer.ALIGNMENT_CENTER
	arow.add_theme_constant_override("separation", 18)
	vb.add_child(arow)

	for spec in [
		["music", "Music: ON", "Music: OFF"],
		["sfx", "Sounds: ON", "Sounds: OFF"],
		["voice", "Voice: ON", "Voice: OFF"],
	]:
		var b := Button.new()
		b.name = "Tog_" + spec[0]
		b.custom_minimum_size = Vector2(185, 56)
		b.add_theme_font_size_override("font_size", 22)
		_apply_btn_style(b)
		var key: String = spec[0]
		b.pressed.connect(func():
			G.save[key] = not bool(G.save[key])
			if key == "voice" and not G.save.voice:
				G.stop_voice()
			G.write_save()
			G.play_sfx("click")
			_sync_toggles()
		)
		b.set_meta("on_lbl", spec[1])
		b.set_meta("off_lbl", spec[2])
		arow.add_child(b)

func _sync_toggles() -> void:
	var arow := scr_title.find_child("AudioRow", true, false)
	if not arow:
		return
	for key in ["music", "sfx", "voice"]:
		var b: Button = arow.get_node_or_null("Tog_" + key)
		if b:
			var on := bool(G.save[key])
			b.text = str(b.get_meta("on_lbl")) if on else str(b.get_meta("off_lbl"))
			b.modulate.a = 1.0 if on else 0.55

func show_title() -> void:
	_clear_stage()
	spyglass.visible = false
	mode = "title"
	_show_only(scr_title)
	G.play_music("menu")
	_sync_toggles()
	var c_addie: Button = scr_title.find_child("Card_addie", true, false)
	var c_sophie: Button = scr_title.find_child("Card_sophie", true, false)
	var bm: Button = scr_title.find_child("Tog_music", true, false)
	var bs: Button = scr_title.find_child("Tog_sfx", true, false)
	var bv: Button = scr_title.find_child("Tog_voice", true, false)
	_set_nav([c_addie, c_sophie, bm, bs, bv], 1 if G.is_sophie() else 0)

func _build_worlds_screen() -> void:
	scr_worlds = Control.new()
	scr_worlds.set_anchors_preset(Control.PRESET_FULL_RECT)
	ui.add_child(scr_worlds)

	var bg := ColorRect.new()
	bg.set_anchors_preset(Control.PRESET_FULL_RECT)
	bg.color = Color(0.08, 0.19, 0.44, 1.0)
	scr_worlds.add_child(bg)

	var vb := VBoxContainer.new()
	vb.set_anchors_preset(Control.PRESET_FULL_RECT)
	vb.offset_left = 44; vb.offset_right = -44
	vb.offset_top = 24; vb.offset_bottom = -24
	vb.add_theme_constant_override("separation", 18)
	scr_worlds.add_child(vb)

	var top := HBoxContainer.new()
	top.add_theme_constant_override("separation", 16)
	vb.add_child(top)

	var bback := Button.new()
	bback.name = "BtnBackTitle"
	bback.text = "< Players"
	bback.custom_minimum_size = Vector2(180, 56)
	bback.add_theme_font_size_override("font_size", 22)
	_apply_btn_style(bback)
	bback.pressed.connect(show_title)
	top.add_child(bback)

	var who := Label.new()
	who.name = "WorldWho"
	who.add_theme_font_size_override("font_size", 28)
	who.add_theme_color_override("font_color", Color.WHITE)
	top.add_child(who)

	var spacer := Control.new()
	spacer.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	top.add_child(spacer)

	var st := Label.new()
	st.name = "WorldStars"
	st.add_theme_font_size_override("font_size", 30)
	st.add_theme_color_override("font_color", Color(1.0, 0.88, 0.30))
	top.add_child(st)

	var heading := Label.new()
	heading.text = "Where should we drive today?"
	heading.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	heading.add_theme_font_size_override("font_size", 42)
	heading.add_theme_color_override("font_color", Color.WHITE)
	vb.add_child(heading)

	var grid := GridContainer.new()
	grid.name = "WorldGrid"
	grid.columns = 3
	grid.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	grid.size_flags_vertical = Control.SIZE_EXPAND_FILL
	grid.add_theme_constant_override("h_separation", 22)
	grid.add_theme_constant_override("v_separation", 20)
	vb.add_child(grid)

func show_worlds() -> void:
	_clear_stage()
	spyglass.visible = false
	G.stop_voice()
	mode = "worlds"
	_show_only(scr_worlds)
	G.play_music("menu")

	var who: Label = scr_worlds.find_child("WorldWho", true, false)
	var st: Label = scr_worlds.find_child("WorldStars", true, false)
	who.text = "Sophie (Little Driver)" if G.is_sophie() else "Addie (Big Driver)"
	st.text = "STARS: %d" % int(G.save.stars.get(G.profile, 0))

	var grid: GridContainer = scr_worlds.find_child("WorldGrid", true, false)
	for c in grid.get_children():
		c.queue_free()

	var nav_list: Array[Button] = []
	for w in G.WORLDS:
		var done_n := 0
		for m in w.missions:
			if G.save.done.get(G.profile, {}).has(m.id):
				done_n += 1
		var btn := Button.new()
		btn.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		btn.size_flags_vertical = Control.SIZE_EXPAND_FILL
		_apply_btn_style(btn, Color(1, 1, 1, 0.95), Color(0.12, 0.15, 0.30), 26)
		var cv := VBoxContainer.new()
		cv.set_anchors_preset(Control.PRESET_FULL_RECT)
		cv.offset_left = 12; cv.offset_right = -12; cv.offset_top = 12; cv.offset_bottom = -12
		cv.mouse_filter = Control.MOUSE_FILTER_IGNORE
		cv.add_theme_constant_override("separation", 6)
		btn.add_child(cv)

		var tr := TextureRect.new()
		tr.texture = load(str(w.card))
		tr.size_flags_vertical = Control.SIZE_EXPAND_FILL
		tr.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
		tr.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
		tr.mouse_filter = Control.MOUSE_FILTER_IGNORE
		cv.add_child(tr)

		var row := HBoxContainer.new()
		row.mouse_filter = Control.MOUSE_FILTER_IGNORE
		cv.add_child(row)

		var nl := Label.new()
		nl.text = "%s - %s" % [str(w.name), str(w.subtitle)]
		nl.add_theme_font_size_override("font_size", 20)
		nl.add_theme_color_override("font_color", Color(0.12, 0.15, 0.30))
		nl.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		nl.clip_text = true
		row.add_child(nl)

		var badge := Label.new()
		badge.text = "%d/%d" % [done_n, w.missions.size()]
		badge.add_theme_font_size_override("font_size", 19)
		badge.add_theme_color_override("font_color", Color(0.75, 0.45, 0.0))
		row.add_child(badge)

		var wid: String = w.id
		btn.pressed.connect(func(): enter_world(wid))
		grid.add_child(btn)
		nav_list.append(btn)

	nav_list.append(scr_worlds.find_child("BtnBackTitle", true, false))
	_set_nav(nav_list, 0)

func _build_hud_screen() -> void:
	scr_hud = Control.new()
	scr_hud.set_anchors_preset(Control.PRESET_FULL_RECT)
	scr_hud.mouse_filter = Control.MOUSE_FILTER_IGNORE
	ui.add_child(scr_hud)

	var top := HBoxContainer.new()
	top.set_anchors_preset(Control.PRESET_TOP_WIDE)
	top.offset_left = 22; top.offset_right = -22; top.offset_top = 18; top.offset_bottom = 78
	top.add_theme_constant_override("separation", 14)
	scr_hud.add_child(top)

	var bw := Button.new()
	bw.text = "< Worlds"
	bw.custom_minimum_size = Vector2(150, 56)
	bw.add_theme_font_size_override("font_size", 22)
	_apply_btn_style(bw)
	bw.pressed.connect(show_worlds)
	top.add_child(bw)

	var mp := PanelContainer.new()
	mp.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	mp.add_theme_stylebox_override("panel", _style_box(Color(1, 1, 1, 0.92), 28))
	hud_mission = Label.new()
	hud_mission.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	hud_mission.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	hud_mission.add_theme_font_size_override("font_size", 26)
	hud_mission.add_theme_color_override("font_color", Color(0.12, 0.15, 0.30))
	mp.add_child(hud_mission)
	top.add_child(mp)

	var sp := PanelContainer.new()
	sp.add_theme_stylebox_override("panel", _style_box(Color(1.0, 0.88, 0.32, 0.96), 28))
	hud_stars = Label.new()
	hud_stars.text = "STARS: 0"
	hud_stars.add_theme_font_size_override("font_size", 24)
	hud_stars.add_theme_color_override("font_color", Color(0.35, 0.20, 0.0))
	sp.add_child(hud_stars)
	top.add_child(sp)

	var bspy := Button.new()
	bspy.text = "Spyglass"
	bspy.custom_minimum_size = Vector2(155, 56)
	bspy.add_theme_font_size_override("font_size", 22)
	_apply_btn_style(bspy)
	bspy.pressed.connect(func():
		if mode == "play":
			open_spyglass(cur_world, cur_world.missions[cur_mission_idx])
	)
	top.add_child(bspy)

	btn_hud_launch = Button.new()
	btn_hud_launch.text = "LAUNCH!"
	btn_hud_launch.custom_minimum_size = Vector2(165, 56)
	btn_hud_launch.add_theme_font_size_override("font_size", 22)
	_apply_btn_style(btn_hud_launch, Color(0.96, 0.34, 0.30), Color.WHITE)
	btn_hud_launch.pressed.connect(func():
		if str(cur_world.get("id", "")) == "colorado":
			start_airplane()
		else:
			start_rocket()
	)
	top.add_child(btn_hud_launch)

	# Bottom touch/action controls
	var bot := HBoxContainer.new()
	bot.set_anchors_preset(Control.PRESET_BOTTOM_WIDE)
	bot.offset_left = 26; bot.offset_right = -26; bot.offset_top = -156; bot.offset_bottom = -22
	bot.mouse_filter = Control.MOUSE_FILTER_IGNORE
	scr_hud.add_child(bot)

	touch_box = HBoxContainer.new()
	touch_box.add_theme_constant_override("separation", 14)
	bot.add_child(touch_box)
	for spec in [["<", -1.0, 0.7], ["GO", 0.0, 1.0], [">", 1.0, 0.7]]:
		var tb := Button.new()
		tb.text = spec[0]
		tb.custom_minimum_size = Vector2(96, 96)
		tb.add_theme_font_size_override("font_size", 32)
		_apply_btn_style(tb, Color(0.24, 0.80, 0.45) if spec[0] == "GO" else Color(1, 1, 1, 0.90), Color.WHITE if spec[0] == "GO" else Color(0.12, 0.15, 0.30), 48)
		var st_v: float = spec[1]; var th_v: float = spec[2]
		tb.button_down.connect(func():
			if buggy: buggy.touch_steer = st_v; buggy.touch_throttle = th_v
		)
		tb.button_up.connect(func():
			if buggy: buggy.touch_steer = 0.0; buggy.touch_throttle = 0.0
		)
		touch_box.add_child(tb)

	var mid := Control.new()
	mid.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	mid.mouse_filter = Control.MOUSE_FILTER_IGNORE
	bot.add_child(mid)

	btn_boost = Button.new()
	btn_boost.text = "TURBO"
	btn_boost.custom_minimum_size = Vector2(114, 96)
	btn_boost.add_theme_font_size_override("font_size", 24)
	_apply_btn_style(btn_boost, Color(0.46, 0.28, 0.98), Color.WHITE, 48)
	btn_boost.pressed.connect(func(): if buggy: buggy.do_boost())
	bot.add_child(btn_boost)

	btn_act = Button.new()
	btn_act.text = "HOP!"
	btn_act.custom_minimum_size = Vector2(134, 134)
	btn_act.add_theme_font_size_override("font_size", 30)
	_apply_btn_style(btn_act, Color(1.0, 0.78, 0.14), Color(0.38, 0.18, 0.0), 67)
	btn_act.pressed.connect(func(): if buggy: buggy.do_hop())
	bot.add_child(btn_act)

func _build_win_screen() -> void:
	scr_win = Control.new()
	scr_win.set_anchors_preset(Control.PRESET_FULL_RECT)
	ui.add_child(scr_win)

	var bg := ColorRect.new()
	bg.set_anchors_preset(Control.PRESET_FULL_RECT)
	bg.color = Color(0.05, 0.11, 0.28, 0.74)
	scr_win.add_child(bg)

	var cc := CenterContainer.new()
	cc.set_anchors_preset(Control.PRESET_FULL_RECT)
	scr_win.add_child(cc)

	var card := PanelContainer.new()
	card.custom_minimum_size = Vector2(720, 360)
	card.add_theme_stylebox_override("panel", _style_box(Color(1, 1, 1, 0.96), 34))
	cc.add_child(card)

	var vb := VBoxContainer.new()
	vb.alignment = BoxContainer.ALIGNMENT_CENTER
	vb.add_theme_constant_override("separation", 18)
	card.add_child(vb)

	var em := Label.new()
	em.text = "MISSION COMPLETE!"
	em.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	em.add_theme_font_size_override("font_size", 42)
	em.add_theme_color_override("font_color", Color(1.0, 0.44, 0.18))
	vb.add_child(em)

	win_msg = Label.new()
	win_msg.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	win_msg.autowrap_mode = TextServer.AUTOWRAP_WORD
	win_msg.add_theme_font_size_override("font_size", 30)
	win_msg.add_theme_color_override("font_color", Color(0.12, 0.15, 0.30))
	vb.add_child(win_msg)

	win_stars = Label.new()
	win_stars.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	win_stars.add_theme_font_size_override("font_size", 26)
	win_stars.add_theme_color_override("font_color", Color(0.75, 0.45, 0.0))
	vb.add_child(win_stars)

	var hb := HBoxContainer.new()
	hb.alignment = BoxContainer.ALIGNMENT_CENTER
	hb.add_theme_constant_override("separation", 20)
	vb.add_child(hb)

	win_next_btn = Button.new()
	win_next_btn.text = "NEXT MISSION >"
	win_next_btn.custom_minimum_size = Vector2(260, 66)
	win_next_btn.add_theme_font_size_override("font_size", 26)
	_apply_btn_style(win_next_btn, Color(1.0, 0.28, 0.54), Color.WHITE, 33)
	win_next_btn.pressed.connect(func():
		if _win_visit_moon:
			enter_world("space")
		else:
			cur_mission_idx = (cur_mission_idx + 1) % cur_world.missions.size()
			open_spyglass(cur_world, cur_world.missions[cur_mission_idx])
	)
	hb.add_child(win_next_btn)

	var bw := Button.new()
	bw.name = "BtnWinWorlds"
	bw.text = "PICK A WORLD"
	bw.custom_minimum_size = Vector2(230, 66)
	bw.add_theme_font_size_override("font_size", 24)
	_apply_btn_style(bw)
	bw.pressed.connect(show_worlds)
	hb.add_child(bw)

# ------------------------------------------------------------------ Flow

func enter_world(wid: String) -> void:
	G.play_sfx("sparkle")
	cur_world = G.world_by_id(wid)
	cur_mission_idx = 0
	for i in cur_world.missions.size():
		if not G.save.done.get(G.profile, {}).has(cur_world.missions[i].id):
			cur_mission_idx = i
			break
	open_spyglass(cur_world, cur_world.missions[cur_mission_idx])

func open_spyglass(wdef: Dictionary, mdef: Dictionary) -> void:
	_clear_stage()
	mode = "spyglass"
	_show_only(null)
	spyglass.open(wdef, mdef)

func _on_spyglass_locked(mdef: Dictionary) -> void:
	if str(mdef.kind) == "flight":
		start_airplane()
		return
	start_mission_3d(cur_world, mdef)

func start_mission_3d(wdef: Dictionary, mdef: Dictionary) -> void:
	_clear_stage()
	spyglass.visible = false
	mode = "play"
	_show_only(scr_hud)
	G.play_music(str(wdef.id))

	var is_sophie := G.is_sophie()
	touch_box.visible = not is_sophie
	btn_boost.visible = not is_sophie
	var wid := str(wdef.id)
	btn_hud_launch.visible = (wid == "florida" or wid == "space" or wid == "colorado")
	btn_hud_launch.text = "FLY PLANE!" if wid == "colorado" else "LAUNCH!"
	btn_act.text = "HOP!" if not is_sophie else "PARTY HOP!"

	world_builder = WorldBuilder.new()
	stage_root.add_child(world_builder)
	world_builder.build(wdef)

	buggy = BuggyCtrl.new()
	stage_root.add_child(buggy)
	buggy.hud_changed.connect(func(lbl: String, st: int):
		hud_mission.text = lbl
		hud_stars.text = "STARS: %d" % st
	)
	buggy.launch_requested.connect(start_rocket)
	buggy.flight_requested.connect(start_airplane)
	buggy.mission_done.connect(func(msg: String):
		G.mark_done(str(mdef.id))
		show_win(msg, false)
	)
	buggy.setup(world_builder, wdef, mdef)

func start_airplane() -> void:
	_clear_stage()
	spyglass.visible = false
	mode = "airplane"
	_show_only(null)
	G.play_music("colorado")

	airplane_seq = AirplaneSeq.new()
	stage_root.add_child(airplane_seq)
	airplane_seq.finished.connect(func(explore_colorado: bool):
		G.mark_done("co_flight")
		if explore_colorado:
			cur_world = G.world_by_id("colorado")
			cur_mission_idx = 1 # Jump right into playing tag with your Cousins in Colorado!
			start_mission_3d(cur_world, cur_world.missions[cur_mission_idx])
		else:
			show_worlds()
	)
	airplane_seq.start(int(G.save.get("plane_paint", 0)))

func start_rocket() -> void:
	_clear_stage()
	spyglass.visible = false
	mode = "rocket"
	_show_only(null)
	G.play_music("space")

	rocket_seq = RocketSeq.new()
	stage_root.add_child(rocket_seq)
	rocket_seq.finished.connect(func(visit_moon: bool):
		var m: Dictionary = cur_world.missions[cur_mission_idx]
		G.mark_done(str(m.id))
		show_win("Amazing Space Mission! Welcome back, Space Explorer!", visit_moon and str(cur_world.id) != "space")
	)
	rocket_seq.start(int(G.save.get("rocket_paint", 0)))

func show_win(msg: String, visit_moon := false) -> void:
	_clear_stage()
	mode = "win"
	_win_visit_moon = visit_moon
	_show_only(scr_win)
	win_msg.text = msg
	win_stars.text = "%d Total Stars" % int(G.save.stars.get(G.profile, 0))
	win_next_btn.text = "VISIT MOON BASE!" if visit_moon else "NEXT MISSION >"
	_set_nav([win_next_btn, scr_win.find_child("BtnWinWorlds", true, false)], 0)

func _unhandled_input(ev: InputEvent) -> void:
	if mode == "play" and buggy:
		if ev.is_action_pressed("ok"):
			buggy.do_hop()
		elif ev.is_action_pressed("boost"):
			buggy.do_boost()
		elif ev.is_action_pressed("spyglass"):
			open_spyglass(cur_world, cur_world.missions[cur_mission_idx])
		elif ev.is_action_pressed("back"):
			show_worlds()
		elif G.is_sophie() and (ev.is_action_pressed("left") or ev.is_action_pressed("right") or ev.is_action_pressed("up") or ev.is_action_pressed("down")):
			buggy.do_hop()
		return

	if mode == "title" or mode == "worlds" or mode == "win":
		if ev.is_action_pressed("back"):
			if mode == "worlds" or mode == "win":
				show_worlds() if mode == "win" else show_title()
			elif mode == "title":
				get_tree().quit()
		elif ev.is_action_pressed("left") or ev.is_action_pressed("up"):
			if _nav_btns.size() > 0:
				_nav_idx = (_nav_idx - 1 + _nav_btns.size()) % _nav_btns.size()
				_nav_btns[_nav_idx].grab_focus()
				G.play_sfx("click")
		elif ev.is_action_pressed("right") or ev.is_action_pressed("down"):
			if _nav_btns.size() > 0:
				_nav_idx = (_nav_idx + 1) % _nav_btns.size()
				_nav_btns[_nav_idx].grab_focus()
				G.play_sfx("click")
		elif ev.is_action_pressed("ok"):
			if _nav_btns.size() > 0:
				_nav_btns[_nav_idx].pressed.emit()
