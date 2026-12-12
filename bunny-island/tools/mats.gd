extends SceneTree
func _initialize() -> void:
	for f in OS.get_cmdline_user_args():
		var s = load(f).instantiate()
		for mi in s.find_children("*", "MeshInstance3D", true, false):
			for i in mi.mesh.get_surface_count():
				var m = mi.mesh.surface_get_material(i)
				var arr = mi.mesh.surface_get_arrays(i)
				print(f.get_file(), " ", mi.name, " s", i, " ", m.resource_name if m else "-", " albedo=", m.albedo_color if m else "", " tex=", m.albedo_texture != null if m else "", " vcol=", arr[Mesh.ARRAY_COLOR] != null, " use_vc=", m.vertex_color_use_as_albedo if m else "")
	quit()
