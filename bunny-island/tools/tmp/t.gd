extends SceneTree
func _init():
	var r := Node3D.new(); root.add_child(r)
	var cam := Camera3D.new(); cam.position = Vector3(0, 0, 6); r.add_child(cam); cam.make_current()
	var sun := DirectionalLight3D.new(); r.add_child(sun)
	var we := WorldEnvironment.new(); we.environment = Environment.new(); we.environment.background_mode = Environment.BG_COLOR
	we.environment.fog_enabled = true; we.environment.ambient_light_source = 2; r.add_child(we)
	for i in 5: await process_frame
	var tag := str(Time.get_ticks_usec()) + str(randi())
	for f in ["", "prop", "fx", "ground", "critter", "plant", "water", "sky"]:
		var mi := MeshInstance3D.new(); mi.mesh = QuadMesh.new()
		var t := Time.get_ticks_msec()
		if f == "sky":
			var sk := Sky.new(); var m := ShaderMaterial.new(); m.shader = Shader.new(); m.shader.code = FileAccess.get_file_as_string("res://scripts/sky.gdshader") + "\n// x" + tag
			sk.sky_material = m; we.environment.sky = sk; we.environment.background_mode = 2
		elif f != "":
			var p := "res://scripts/%s.gdshader" % f
			if not FileAccess.file_exists(p): print("none ", f); continue
			var m := ShaderMaterial.new(); m.shader = Shader.new()
			var code := FileAccess.get_file_as_string(p); var at := code.find("void ")
			m.shader.code = code.insert(at, "const float zz = %f;\nuniform float zq%s = 1.0;\n" % [randf(), tag])
			mi.material_override = m
		if f != "sky": r.add_child(mi)
		for i in 4:
			var t2 := Time.get_ticks_msec()
			await process_frame
			await RenderingServer.frame_post_draw
			if Time.get_ticks_msec() - t2 > 50: print("   frame ", i, " ", Time.get_ticks_msec() - t2)
		print("%-8s %d ms" % [f, Time.get_ticks_msec() - t])
		mi.queue_free()
	quit()
