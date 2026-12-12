extends SceneTree
func _initialize() -> void:
	for f in OS.get_cmdline_user_args():
		var m := Kit.merged(f)
		var tris := 0
		for s in m.get_surface_count():
			var arr := m.surface_get_arrays(s)
			var idx = arr[Mesh.ARRAY_INDEX]
			tris += (idx.size() if idx != null else arr[Mesh.ARRAY_VERTEX].size()) / 3
		print(f.get_file(), " tris=", tris, " surfaces=", m.get_surface_count())
	quit()
