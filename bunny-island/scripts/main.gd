extends Node3D

var world: World
var places: Places
var cam: CamRig
var train: Train

func _ready() -> void:
	var t0 := Time.get_ticks_msec()
	Icons.setup(self)
	world = World.new()
	world.name = "World"
	add_child(world)
	world.build()
	places = Places.new()
	places.name = "Places"
	add_child(places)
	places.build(world)
	world.populate()
	print("[bunny] world built in %d ms" % (Time.get_ticks_msec() - t0))
	train = Train.new()
	add_child(train)
	var home: Dictionary = places.by_id.home
	train.setup(world.tracks, 0, home.d - 60.0)
	train.speed = 10.0
	train.target_speed = 10.0
	cam = CamRig.new()
	add_child(cam)
	cam.train = train
	cam.current = true
	var pf := preload("res://scripts/perf.gd").new()
	add_child(pf)
	pf.apply(world)
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--at="):
			var st: Dictionary = places.by_id[a.substr(5)]
			train.setup(world.tracks, st.track, st.d - 45.0)
	_shots()

func _shots() -> void:
	var args := OS.get_cmdline_user_args()
	for a in args:
		if a.begins_with("--shot="):
			var parts := a.substr(7).split(",")
			for i in parts.size():
				var spec := parts[i].split("@")   # path@seconds@mode
				var secs := float(spec[1]) if spec.size() > 1 else 3.0
				if spec.size() > 2:
					cam.mode = int(spec[2])
				await get_tree().create_timer(secs).timeout
				await RenderingServer.frame_post_draw
				get_viewport().get_texture().get_image().save_png(spec[0])
				print("[bunny] shot ", spec[0], " fps=", Engine.get_frames_per_second())
			get_tree().quit()
