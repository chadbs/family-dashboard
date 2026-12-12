extends SceneTree
## Makes green versions of the autumn leaf textures (Quaternius pack ships them red/yellow).
func _green(src: String, dst: String, hue: float, sat_mul: float, val_mul: float) -> void:
	var img := Image.load_from_file(ProjectSettings.globalize_path(src))
	img.convert(Image.FORMAT_RGBA8)
	for y in img.get_height():
		for x in img.get_width():
			var c := img.get_pixel(x, y)
			if c.a < 0.02:
				continue
			var h := hue + (c.h - 0.08) * 0.25
			img.set_pixel(x, y, Color.from_hsv(fposmod(h, 1.0), clampf(c.s * sat_mul, 0.0, 1.0), clampf(c.v * val_mul, 0.0, 1.0), c.a))
	img.save_png(ProjectSettings.globalize_path(dst))
	print("wrote ", dst)
func _initialize() -> void:
	_green("res://models/trees/MapleTree_Leaves.png", "res://models/trees/MapleTree_Leaves_Green.png", 0.27, 0.95, 0.82)
	_green("res://models/trees/BirchTree_Leaves.png", "res://models/trees/BirchTree_Leaves_Green.png", 0.23, 0.9, 0.9)
	quit()
