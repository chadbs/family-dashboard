extends SceneTree
## Contact sheet of a model folder: godot --path . --script res://tools/gallery.gd -- res://models/train out.png [filter]

func _aabb(n: Node) -> AABB:
	var box := AABB()
	var first := true
	for c in n.find_children("*", "MeshInstance3D", true, false):
		var mi := c as MeshInstance3D
		var b := mi.global_transform * mi.get_aabb()
		if first:
			box = b
			first = false
		else:
			box = box.merge(b)
	return box

func _initialize() -> void:
	await process_frame
	var args := OS.get_cmdline_user_args()
	var dir := args[0]
	var out := args[1]
	var filt := args[2] if args.size() > 2 else ""
	var root3 := Node3D.new()
	root.add_child(root3)
	var we := WorldEnvironment.new()
	var env := Environment.new()
	env.background_mode = Environment.BG_COLOR
	env.background_color = Color(0.75, 0.85, 0.95)
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color(0.8, 0.85, 0.95)
	env.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	we.environment = env
	root3.add_child(we)
	var sun := DirectionalLight3D.new()
	sun.rotation = Vector3(-0.9, -0.6, 0)
	sun.shadow_enabled = true
	root3.add_child(sun)
	var files := []
	for f in DirAccess.get_files_at(dir):
		if (f.ends_with(".glb") or f.ends_with(".gltf")) and (filt == "" or f.contains(filt)):
			files.append(f)
	var cols := int(ceil(sqrt(files.size())))
	var cell := 0.0
	var nodes := []
	for f in files:
		var ps = load(dir.path_join(f))
		if ps == null:
			continue
		var n: Node3D = ps.instantiate()
		root3.add_child(n)
		var b := _aabb(n)
		print("%s size %.2f x %.2f x %.2f  pos %s" % [f, b.size.x, b.size.y, b.size.z, b.position])
		cell = maxf(cell, maxf(b.size.x, b.size.z))
		nodes.append([n, f])
	cell *= 1.3
	for i in nodes.size():
		var n: Node3D = nodes[i][0]
		n.position = Vector3((i % cols) * cell, 0, (i / cols) * cell)
		var l := Label3D.new()
		l.text = nodes[i][1].get_basename()
		l.pixel_size = cell * 0.004
		l.position = n.position + Vector3(0, 0, cell * 0.45)
		l.rotation.x = -PI / 2
		l.modulate = Color(0, 0, 0)
		root3.add_child(l)
	var cam := Camera3D.new()
	root3.add_child(cam)
	var span := cols * cell
	cam.position = Vector3(span * 0.5 - cell * 0.5, span * 0.75, span * 1.05)
	cam.look_at(Vector3(span * 0.5 - cell * 0.5, 0, span * 0.42))
	cam.fov = 50
	cam.current = true
	print("cam ", cam.global_position, " nodes ", nodes.size(), " cell ", cell, " cols ", cols)
	for i in 6:
		await process_frame
	await RenderingServer.frame_post_draw
	root.get_texture().get_image().save_png(out)
	quit()
