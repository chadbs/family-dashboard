extends SceneTree
## Shrinks big textures in the model folders (Shield-friendly): at most 1024 px,
## normal maps at most 512 px. Run: godot --path . --script res://tools/shrink_textures.gd

func _shrink_dir(dir: String) -> void:
	for f in DirAccess.get_files_at(dir):
		var ext := f.get_extension().to_lower()
		if ext != "png" and ext != "jpg":
			continue
		var path := ProjectSettings.globalize_path(dir.path_join(f))
		var img := Image.load_from_file(path)
		if img == null:
			continue
		var lim := 512 if f.to_lower().contains("normal") else 1024
		if img.get_width() <= lim and img.get_height() <= lim:
			continue
		var s := float(lim) / maxf(img.get_width(), img.get_height())
		img.resize(int(img.get_width() * s), int(img.get_height() * s), Image.INTERPOLATE_LANCZOS)
		if ext == "png":
			img.save_png(path)
		else:
			img.save_jpg(path, 0.88)
		print("shrunk ", f, " -> ", img.get_width())

func _initialize() -> void:
	for d in ["res://models/trees", "res://models/animals", "res://models/train/Textures", "res://models/town/Textures"]:
		if DirAccess.dir_exists_absolute(d):
			_shrink_dir(d)
	quit()
