extends SceneTree
## Renders the app icon and the Android TV banner from the game's own icon
## drawings. Run: godot --path bunny-island --script res://tools/make_art.gd

func _make(sz: Vector2i, banner: bool, path: String) -> void:
	var vp := SubViewport.new()
	vp.size = sz
	vp.transparent_bg = not banner
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	vp.disable_3d = true
	root.add_child(vp)
	if banner:
		var bg := ColorRect.new()
		bg.size = Vector2(sz)
		bg.color = Color(0.55, 0.82, 0.98)
		vp.add_child(bg)
		var hill := ColorRect.new()
		hill.size = Vector2(sz.x, sz.y * 0.28)
		hill.position = Vector2(0, sz.y * 0.72)
		hill.color = Color(0.45, 0.76, 0.35)
		vp.add_child(hill)
		var ic := Icons.new()
		ic.id = "b:bunny"
		ic.size = Vector2(sz.y * 0.8, sz.y * 0.8)
		ic.position = Vector2(sz.y * 0.1, sz.y * 0.1)
		vp.add_child(ic)
		var l := Label.new()
		l.text = "Bunny\nIsland"
		l.add_theme_font_override("font", load("res://assets/Fredoka.woff2"))
		l.add_theme_font_size_override("font_size", int(sz.y * 0.27))
		l.add_theme_color_override("font_color", Color(1, 0.45, 0.6))
		l.add_theme_color_override("font_outline_color", Color(1, 1, 1))
		l.add_theme_constant_override("outline_size", int(sz.y * 0.06))
		l.add_theme_constant_override("line_spacing", -int(sz.y * 0.06))
		l.position = Vector2(sz.y * 0.95, sz.y * 0.08)
		l.size = Vector2(sz.x - sz.y, sz.y * 0.84)
		l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
		vp.add_child(l)
	else:
		var ic := Icons.new()
		ic.id = "b:bunny"
		ic.size = Vector2(sz)
		vp.add_child(ic)
	for i in 4:
		await process_frame
	await RenderingServer.frame_post_draw
	vp.get_texture().get_image().save_png(path)
	print("wrote ", path)

func _initialize() -> void:
	await _make(Vector2i(512, 512), false, "res://assets/icon.png")
	await _make(Vector2i(640, 360), true, "res://assets/banner.png")
	quit()
