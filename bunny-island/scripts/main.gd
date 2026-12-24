extends Node3D
## Bunny Island: the game. Missions, stations, switches, the cargo game,
## animals on the line, satellites overhead, the rocket trip and the island
## growing as you play. Everything else is built by the other scripts.

const STOP_AHEAD := 15.0          # the engine stops this far past a station's middle
const SPEEDS := [7.0, 12.0, 16.0]
const SPECIES := ["bunny", "turtle", "giraffe"]
const CARGO := {
	"carrot": { "from": "farm", "to": "home", "say": "Let's take carrots from the farm to town!" },
	"milk": { "from": "farm", "to": "icecream", "say": "The ice cream shop needs milk! Let's get some from the farm!" },
	"log": { "from": "grandma", "to": "home", "say": "The builders need logs from Grandma's forest!" },
}
const SATS := [
	"Look up! The Space Station is flying over us! Toot to wave hello!",
	"Look up! The Hubble Telescope is flying over us! Toot to wave hello!",
	"Look up! The Tiangong space station is flying over us! Toot to wave hello!",
	"Look up! Vantor's WorldView 3 satellite is flying over us! Toot to wave hello!",
	"Look up! Landsat 9 is flying over us! Toot to wave hello!",
	"Look up! The NOAA weather satellite is flying over us! Toot to wave hello!",
	"Look up! Sentinel 2 is flying over us! Toot to wave hello!",
]
const ROCKET_CLIP := "Rocket launch! Five! Four! Three! Two! One! Blast off!"
const ROCKET_CUES := [[1.0, "5", 0.88, 0.44], [1.8, "4", 1.34, 0.36], [2.6, "3", 1.71, 0.30], [3.4, "2", 2.01, 0.3], [4.2, "1", 2.305, 0.3], [5.0, "GO!", 2.605, 0.72]]

var world: World
var places: Places
var train: Train
var cam: CamRig
var hud: Hud
var sfx: Sfx
var carrots: Carrots
var plane_trip: PlaneTrip
var keeper: Node
var buggy: Buggy

var state := "title"              # title, drive, busy, paused
var paused_from := ""
var job := {}
var job_count := 0
var riders: Array = []
var cargo_items: Array = []
var bubble: MeshInstance3D
var speed_level := 1
var turbo_t := 0.0
var turbo_cd := 0.0
var here := "home"                # the station we were last stopped at
var ok_flag := false
var split_seen = null
var switch_best := -1
var obstacle: Node3D = null
var obstacle_kind := "animal"
var trip_on := false
var trip_bumps := 0
var hearts := 4
var max_hearts := 4
var patience := 60.0
var patience_max := 60.0
const SLOW_OK := 7.6
var obstacle_rem := 0.0
var obstacle_warned := false
var next_obstacle := 45.0
var sat: Node3D = null
var sat_t := 0.0
var sat_waved := false
var next_sat := 120.0
var space_mode := false

## Start-up. The title is on screen from the first frame, with the 3D world
## switched off behind it; the island loads a piece at a time while the kids
## choose. (It used to build everything first, which left the TV black for
## twenty seconds.)
func _ready() -> void:
	if _has_arg("--bake"):
		world = World.new()
		add_child(world)
		world.build_sky()
		var bk := preload("res://scripts/baker.gd").new()
		add_child(bk)
		bk.run(self)
		return
	get_viewport().disable_3d = true
	hud = Hud.new()
	add_child(hud)
	hud.back_pressed.connect(_on_hud_back)
	_update_stars()
	if _open_at == "adventures":
		open_adventures()
	else:
		open_title()
	ResourceLoader.load_threaded_request(World.ISLAND, "", true)
	if _keep.is_empty():
		for f in _later_files():
			if ResourceLoader.load_threaded_request(f) == OK:
				_queue.append(f)
	_load_world()

var _queue: Array[String] = []

## Everything that only turns up later in the game: voices, pictures, models.
## Loading it all behind the title means nothing has to be fetched mid-ride.
func _later_files() -> Array:
	var out := []
	for v in G.voice_index.values():
		out.append("res://voice/" + str(v))
	for i in Icons.IDS:
		out.append("res://baked/icon_%s.png" % i)
		out.append("res://baked/icon_b-%s.png" % i)
	for m in ["bunny", "turtle", "giraffe", "plane", "plane_prop", "rocket", "colorado", "cabin", "snowman", "baubles", "pine1", "pine2", "pine1_far", "pine2_far", "poppies", "daisies"]:
		out.append("res://baked/mesh_%s.res" % m)
	for m in ["gemini/buggy", "gemini/ramp", "gemini/prize_crate", "nature/rock_largeA", "nature/rock_largeC", "nature/stone_largeB", "nature/log_large"]:
		out.append(Kit.baked_path(m))
	for i in Places.GIFTS.size():
		out.append("res://baked/gift_%d.scn" % i)
	for m in ["card_train", "card_florida", "card_rockies", "card_space", "hero_sophie", "hero_addie"]:
		out.append("res://art/%s.jpg" % m)
	out.append_array(["res://baked/colorado_map.png", "res://baked/puff.png"])
	return out

## One of everything that has its own look, shown for a moment behind the
## title so the graphics chip prepares it now and not in the middle of play.
func _showcase(at: Vector3) -> Node3D:
	var n := Node3D.new()
	add_child(n)
	n.global_position = at
	for m in ["gemini/buggy", "gemini/ramp", "gemini/prize_crate", "nature/rock_largeA", "nature/log_large"]:
		Kit.spawn("res://models/%s.glb" % m, n, at, 0.0, 0.5)
	var b := Buggy.new()
	for q in [_rocket_flame(), b._flames(), b._dust(), _parachute(), b.beacon_mesh()]:
		n.add_child(q)
		if q is CPUParticles3D:
			q.preprocess = 0.2
			q.emitting = true
	b.free()
	var puff := MeshInstance3D.new()
	puff.mesh = PlaneTrip.puff_mesh()
	n.add_child(puff)
	var snow := MeshInstance3D.new()
	snow.mesh = QuadMesh.new()
	snow.material_override = PlaneTrip.snow_material()
	n.add_child(snow)
	return n

## The very first start: the graphics chip has to prepare each material once.
## One per frame, so the picture and the loading bar never stand still for long.
func _first_look() -> void:
	var at := Vector3(0, 900, 0)
	cam.set_process(false)
	cam.global_position = at
	cam.look_at(at + Vector3.FORWARD)
	hud.set_loading(0.76)
	await get_tree().process_frame        # the sky by itself
	await get_tree().process_frame
	_step("look sky")
	var beast := Beast.make("bunny", Color.WHITE, Color.WHITE)
	var sea: Material = world.island.get_node("Sea").material_override
	# on a single thing, then on a crowd (which counts as another material)
	var looks := [[Look.fx(), 0], [Look.fx(), 1], [World.prop_material(), 0], [World.prop_material(), 1], [World.plant_material(), 0], [World.plant_material(), 1], [beast.mat, 1], [Terrain.ground_material(), 0], [sea, 0]]
	for i in looks.size():
		var it: GeometryInstance3D
		if looks[i][1] == 1:
			var mm := MultiMesh.new()
			mm.transform_format = MultiMesh.TRANSFORM_3D
			mm.mesh = QuadMesh.new()
			mm.instance_count = 1
			mm.set_instance_transform(0, Transform3D.IDENTITY)
			it = MultiMeshInstance3D.new()
			it.multimesh = mm
		else:
			it = MeshInstance3D.new()
			it.mesh = QuadMesh.new()
		it.material_override = looks[i][0]
		add_child(it)
		it.global_position = at + Vector3(0, 0, -3)
		await get_tree().process_frame
		await get_tree().process_frame
		it.queue_free()
		hud.set_loading(0.76 + 0.015 * (i + 1))
		_step("look %d" % i)
	beast.free()

var ready_3d := false
var _step_t := 0

## Logs how long each loading step took: adb logcat -s godot | grep load
func _step(what: String) -> void:
	var now := Time.get_ticks_msec()
	print("[load] %-9s %5d ms  (at %.1f s)" % [what, now - _step_t, now / 1000.0])
	_step_t = now

signal world_ready

func _load_world() -> void:
	var t0 := Time.get_ticks_msec()
	_step("title")
	await get_tree().process_frame
	await get_tree().process_frame
	sfx = Sfx.new()
	add_child(sfx)
	hud.sfx = sfx
	G.wake_voice()
	_step("sounds")
	await get_tree().process_frame
	world = World.new()
	world.name = "World"
	add_child(world)
	world.build_sky()
	await get_tree().process_frame
	world.read_data()
	_step("data")
	hud.set_loading(0.15)
	var prog := []
	while true:
		var st := ResourceLoader.load_threaded_get_status(World.ISLAND, prog)
		if st != ResourceLoader.THREAD_LOAD_IN_PROGRESS:
			break
		hud.set_loading(0.15 + 0.45 * float(prog[0]))
		await get_tree().process_frame
	_step("file")
	var ps: PackedScene = ResourceLoader.load_threaded_get(World.ISLAND)
	if _keep.is_empty():
		_keep = [ps]
	world.show_island(ps)
	_step("island")
	hud.set_loading(0.65)
	await get_tree().process_frame
	places = Places.new()
	places.name = "Places"
	add_child(places)
	places.build_live(world)
	_step("places")
	_update_stars()
	await get_tree().process_frame
	carrots = Carrots.new()
	add_child(carrots)
	carrots.build(world.tracks)
	_step("carrots")
	plane_trip = PlaneTrip.new()
	plane_trip.setup(self)
	hud.set_loading(0.75)
	await get_tree().process_frame
	train = Train.new()
	add_child(train)
	train.sun_dir = world.sun_dir()
	var home: Dictionary = places.by_id.home
	train.setup(world.tracks, 0, home.d + STOP_AHEAD)
	train.speed = 0.0
	train.target_speed = 0.0
	train.whistle.connect(_on_toot)
	cam = CamRig.new()
	add_child(cam)
	cam.train = train
	cam.current = true
	keeper = preload("res://scripts/perf.gd").new()
	add_child(keeper)
	keeper.start(world)
	_step("train")
	# show every material once behind the title, so nothing stalls mid-ride
	get_viewport().disable_3d = false
	while not _queue.is_empty():
		var f: String = _queue[-1]
		if ResourceLoader.load_threaded_get_status(f) == ResourceLoader.THREAD_LOAD_IN_PROGRESS:
			await get_tree().process_frame
			continue
		_keep.append(ResourceLoader.load_threaded_get(f))
		_queue.pop_back()
	for i in Icons.IDS:
		Icons.tex(i)
		Icons.tex("b:" + i)
	_step("later")
	await _first_look()
	var tour := ["home", "farm", "grandma", "beach", "icecream", "rocket"]
	var fam := []
	for i in 3:
		var c := Critter.make(SPECIES[i], 1.0, "white", Color(1, 0.3, 0.4), i)
		add_child(c)
		c.global_position = home.spots[1 + i]
		fam.append(c)
	var show_all := _showcase(home.platform)
	train.smoke.emitting = true
	if _open_at != "":
		tour = ["home"]      # already warm
	for i in tour.size():
		var st: Dictionary = places.by_id[tour[i]]
		cam.set_process(false)
		cam.global_position = st.pos - st.right * 16.0 - st.fwd * 14.0 + Vector3.UP * 9.0
		cam.look_at(st.platform, Vector3.UP)
		for f in 2:
			await get_tree().process_frame
		hud.set_loading(0.90 + 0.10 * (i + 1) / tour.size())
		_step("see " + tour[i])
	_step("warm-up")
	for c in fam:
		c.queue_free()
	show_all.queue_free()
	cam.set_process(true)
	cam.snap()
	get_viewport().disable_3d = hud.menu.visible
	ready_3d = true
	hud.set_loading(1.0)
	print("[bunny] ready in %.1f s (%d ms since the title)" % [Time.get_ticks_msec() / 1000.0, Time.get_ticks_msec() - t0])
	world_ready.emit()
	_test_start()

## Command-line helpers for testing on the PC.
func _test_start() -> void:
	var args := OS.get_cmdline_user_args()
	if _has_arg("--bench"):
		get_viewport().disable_3d = false
		var b := preload("res://scripts/bench.gd").new()
		add_child(b)
		b.run(self)
		return
	if "--bot" in args and not get_tree().root.has_node("Bot"):
		var bot := preload("res://scripts/bot.gd").new()
		bot.name = "Bot"
		get_tree().root.add_child(bot)
		bot.setup(self)
		return
	if "--bot" in args:
		get_tree().root.get_node("Bot").g = self
		return
	if "--play" in args or (_has_arg("--shot=") and not "--title" in args):
		var m := "train"
		for a in args:
			if a.begins_with("--player="):
				G.player = a.substr(9)
			if a.begins_with("--mode="):
				m = a.substr(7)
		_pick_adventure(m)
	_shots()

func _has_arg(prefix: String) -> bool:
	for a in OS.get_cmdline_user_args():
		if a.begins_with(prefix):
			return true
	return false

# ================================================================== input

func _unhandled_input(e: InputEvent) -> void:
	if e.is_echo():
		return
	if state == "title" or state == "paused":
		if e.is_action_pressed("back") and state == "paused":
			_resume()
			get_viewport().set_input_as_handled()
		return
	if state == "buggy" and buggy:
		if e.is_action_pressed("ok"):
			buggy.hop()
		elif e.is_action_pressed("turbo") or (e.is_action_pressed("cam") and G.little()):
			buggy.boost()
		elif e.is_action_pressed("back"):
			_pause()
			get_viewport().set_input_as_handled()
		return
	if e.is_action_pressed("back"):
		_pause()
		get_viewport().set_input_as_handled()
		return
	if space_mode:
		if e.is_action_pressed("ok"):
			ok_flag = true
		return
	if e.is_action_pressed("ok") or (G.little() and (e.is_action_pressed("turbo") or e.is_action_pressed("cam"))):
		ok_flag = true
		if state == "drive" or state == "busy":
			train.toot()
	if state != "drive":
		return
	if e.is_action_pressed("cam") and not G.little():
		cam.cycle()
		sfx.play("pop", -6.0)
	if e.is_action_pressed("turbo") and not G.little() and turbo_cd <= 0.0:
		turbo_t = 3.0
		turbo_cd = 8.0
		sfx.play("whoosh")
		G.say("Super speed!")
	if e.is_action_pressed("up") and not G.little():
		speed_level = mini(speed_level + 1, 2)
		sfx.play("plop", -4.0, 1.2)
	if e.is_action_pressed("down") and not G.little():
		speed_level = maxi(speed_level - 1, 0)
		sfx.play("plop", -4.0, 0.8)
	if e.is_action_pressed("left"):
		_choose(-1)
	if e.is_action_pressed("right"):
		_choose(1)

func _on_toot() -> void:
	sfx.play("whistle", -2.0)
	places.toot_at(train.engine.global_position)
	if obstacle and obstacle_rem < 70.0:
		_shoo_obstacle()
	if sat and not sat_waved:
		sat_waved = true
		G.say("Hello up there! The satellite saw you wave!", true)
		hud.celebrate("star", false)

# ================================================================== title & pause

func open_title() -> void:
	state = "title"
	get_viewport().disable_3d = ready_3d
	hud.hide_job()
	hud.open_menu("title", "Bunny World", [["Sophie", "res://art/hero_sophie.jpg"], ["Addison", "res://art/hero_addie.jpg"], ["Grown-up", "giraffe"]], true, true)
	for i in hud.menu_items.size():
		hud.menu_items[i].pressed.connect(_pick_player.bind(["little", "big", "grown"][i]))
	hud.select(maxi(["little", "big", "grown"].find(G.player), 0))

## Pick an adventure: the train island, the beach buggy, the plane to
## Colorado, or the rocket to space (cards painted by Gemini).
func open_adventures() -> void:
	state = "title"
	get_viewport().disable_3d = ready_3d
	hud.hide_job()
	hud.show_trip(false)
	hud.open_menu("adventures", "Pick an adventure!", [["Train", "res://art/card_train.jpg"], ["Buggy", "res://art/card_florida.jpg"], ["Colorado", "res://art/card_rockies.jpg"], ["Space", "res://art/card_space.jpg"]], true, true)
	var modes := ["train", "buggy", "colorado", "space"]
	for i in hud.menu_items.size():
		hud.menu_items[i].pressed.connect(_pick_adventure.bind(modes[i]))

func _pick_adventure(m: String) -> void:
	if not ready_3d:
		# picked before the island is ready: a short, visible wait
		hud.show_loading_screen()
		await world_ready
	hud.close_menu()
	get_viewport().disable_3d = false
	sfx.play("chime")
	match m:
		"train":
			start_game()
		"buggy":
			start_buggy()
		"colorado":
			_quick_trip("plane")
		"space":
			_quick_trip("rocket")

func start_buggy() -> void:
	state = "buggy"
	cam.cine = false
	buggy = Buggy.new()
	add_child(buggy)
	buggy.setup(self)
	buggy.mission_done.connect(func(_m: String):
		G.save.stars = int(G.save.stars) + 1
		G.write_save()
		hud.celebrate("star")
		hud.bump_star()
		_update_stars()
	)

func _stop_buggy() -> void:
	if buggy and is_instance_valid(buggy):
		buggy.cleanup()
	buggy = null
	cam.current = true

## Straight to the Sky Port: fly to Colorado, or ride the rocket.
func _quick_trip(kind: String) -> void:
	state = "busy"
	_clear_job()
	var st: Dictionary = places.by_id.rocket
	train.teleport(st.track, st.d + STOP_AHEAD)
	here = "rocket"
	job = { "type": kind, "from": "rocket", "to": "rocket", "phase": "deliver", "rider": "bunny", "species": "bunny" }
	_spawn_family("bunny", "rocket", "rocket")
	if bubble:
		bubble.queue_free()
		bubble = null
	hud.show_job("bunny", "plane" if kind == "plane" else "rocket", false)
	await get_tree().create_timer(1.0, false).timeout
	if kind == "plane":
		G.say("Airplane mission! Let's fly to Colorado to see Grandma, Grandpa and the cousins!", true)
		await get_tree().create_timer(2.5, false).timeout
		await plane_trip.run(st)
	else:
		G.say("Space mission! The bunny family wants to go to space!", true)
		await get_tree().create_timer(2.0, false).timeout
		await _rocket_trip(st)
	await _reward(st)
	_clear_job()
	cam.cine = false
	open_adventures()

func _pick_player(p: String) -> void:
	G.player = p
	if sfx:
		sfx.play("chime")
	open_adventures()

func start_game() -> void:
	state = "drive"
	cam.cine = false
	cam.snap()
	speed_level = 1
	var greet := {"little": "Hi Sophie! Where should we go?", "big": "Hi Addison! Where should we go?", "grown": "Hi Grown-up! Where should we go?"}
	G.say(greet[G.player], true)
	await get_tree().create_timer(2.2, false).timeout
	new_job()

func _pause() -> void:
	paused_from = state
	state = "paused"
	get_tree().paused = true
	hud.open_menu("paused", "Paused", [["Keep playing", "star"], ["Paint the train", "heart"], ["Voice: " + ("on" if G.save.voice else "off"), "whistle"], ["Music: " + ("on" if G.save.music else "off"), "question"], ["Adventures", "gift"], ["Who's playing?", "bunny"], ["Quit", "home"]])
	var acts := ["resume", "paint", "voice", "music", "adventures", "player", "quit"]
	for i in hud.menu_items.size():
		hud.menu_items[i].pressed.connect(_menu_act.bind(acts[i]))

func _menu_act(a: String) -> void:
	match a:
		"resume":
			_resume()
		"paint":
			G.save.paint = (int(G.save.paint) + 1) % Train.PAINTS.size()
			G.write_save()
			_repaint()
			_resume()
		"voice":
			G.save.voice = not G.save.voice
			G.write_save()
			_resume()
			_pause()
		"music":
			G.save.music = not G.save.music
			G.write_save()
			sfx.set_music(G.save.music)
			_resume()
			_pause()
		"adventures":
			if paused_from == "busy":
				_start_over("adventures")
				return
			get_tree().paused = false
			hud.close_menu()
			_stop_buggy()
			_clear_job()
			open_adventures()
		"player":
			if paused_from == "busy":
				_start_over("title")
				return
			_stop_buggy()
			get_tree().paused = false
			hud.close_menu()
			_clear_job()
			open_title()
		"quit":
			G.write_save()
			get_tree().quit()

## Leaving in the middle of a flight or a rocket ride: start the scene afresh
## (quick, the island is still in memory), so the old trip truly ends.
static var _open_at := ""
static var _keep: Array = []

func _start_over(menu: String) -> void:
	G.write_save()
	_open_at = menu
	get_tree().paused = false
	get_tree().reload_current_scene()

func _notification(what: int) -> void:
	if what == NOTIFICATION_APPLICATION_PAUSED:
		G.write_save()

func _resume() -> void:
	get_tree().paused = false
	hud.close_menu()
	state = paused_from if paused_from != "" else "drive"

func _repaint() -> void:
	var t := train.t
	var d := train.d
	var spd := train.speed
	var seats_riders := []
	for r in riders:
		if is_instance_valid(r) and r.get_parent() and r.get_parent() in train.seats:
			seats_riders.append([r, train.seats.find(r.get_parent())])
			r.reparent(self)
	var items := []
	for c in cargo_items:
		if is_instance_valid(c):
			items.append(c)
			c.reparent(self)
	var trail := train.trail.duplicate()
	train.queue_free()
	train = Train.new()
	add_child(train)
	train.sun_dir = world.sun_dir()
	train.setup(world.tracks, t, d)
	train.trail = trail
	train.speed = spd
	train.whistle.connect(_on_toot)
	cam.train = train
	for sr in seats_riders:
		sr[0].reparent(train.seats[sr[1]])
		sr[0].position = Vector3.ZERO
		sr[0].rotation = Vector3.ZERO
	for c in items:
		c.reparent(train.cargo_slot)
		c.position = Vector3(randf_range(-0.6, 0.6), randf_range(0.0, 0.4), randf_range(-1.4, 1.4))

# ================================================================== jobs

func new_job() -> void:
	job_count += 1
	_clear_job()
	var others := []
	for st in places.stations:
		if st.id != "rocket":
			others.append(st.id)
	var kind := "trip"
	var seq := ["trip", "trip", "cargo", "plane", "trip", "rocket", "cargo", "trip", "plane", "trip", "rocket"]
	kind = seq[(job_count - 1) % seq.size()]
	if "--plane" in OS.get_cmdline_user_args():
		kind = "plane"
	job = { "type": kind }
	match kind:
		"trip":
			var sp: String = SPECIES[randi() % SPECIES.size()]
			var from: String = here if randf() < 0.55 or job_count == 1 else others[randi() % others.size()]
			var dests := others.filter(func(x): return x != from)
			var to: String = dests[randi() % dests.size()]
			job.merge({ "species": sp, "from": from, "to": to, "phase": "pickup", "rider": sp })
			_spawn_family(sp, from, to)
			G.say("New mission! The %s family wants to go to %s!" % [sp, places.by_id[to].name], true)
		"rocket":
			var sp: String = SPECIES[randi() % SPECIES.size()]
			var from: String = here if here != "rocket" else "home"
			job.merge({ "species": sp, "from": from, "to": "rocket", "phase": "pickup", "rider": sp })
			_spawn_family(sp, from, "rocket")
			G.say("Space mission! The %s family wants to go to space!" % sp, true)
		"plane":
			var from: String = here if here != "rocket" else "home"
			job.merge({ "species": "bunny", "from": from, "to": "rocket", "phase": "pickup", "rider": "bunny" })
			_spawn_family("bunny", from, "rocket")
			if bubble:
				bubble.material_override = Look.fx({"tex": Icons.tex("b:plane"), "face": 1.0})
			G.say("Airplane mission! Let's fly to Colorado to see Grandma, Grandpa and the cousins!", true)
		"cargo":
			var keys := CARGO.keys()
			var c: String = keys[randi() % keys.size()]
			job.merge({ "cargo": c, "from": CARGO[c].from, "to": CARGO[c].to, "phase": "pickup", "rider": c })
			G.say(CARGO[c].say, true)
	_show_job()
	# already standing at the pickup? start boarding straight away
	if job.from == here and train.speed < 0.5:
		await get_tree().create_timer(2.5, false).timeout
		if (state == "drive" or state == "busy") and job.get("phase", "") == "pickup" and job.from == here and train.speed < 0.5:
			station_sequence(places.by_id[here])

func target_id() -> String:
	if job.is_empty():
		return ""
	return job.from if job.phase == "pickup" else job.to

func _show_job() -> void:
	if job.is_empty():
		hud.hide_job()
		places.set_target("")
		return
	var tgt: Dictionary = places.by_id[target_id()]
	var ticon: String = tgt.icon
	if job.type == "plane" and job.phase == "deliver":
		ticon = "plane"
	hud.show_job(job.rider, ticon, job.phase == "pickup")
	places.set_target(tgt.id)

func _clear_job() -> void:
	_end_trip()
	for r in riders:
		if is_instance_valid(r):
			r.queue_free()
	riders.clear()
	for c in cargo_items:
		if is_instance_valid(c):
			c.queue_free()
	cargo_items.clear()
	if bubble and is_instance_valid(bubble):
		bubble.queue_free()
	bubble = null
	job = {}

func _spawn_family(sp: String, at: String, dest: String) -> void:
	var st: Dictionary = places.by_id[at]
	var fam := Critter.family(sp, job_count * 31 + randi() % 1000)
	for i in fam.size():
		var c: Critter = fam[i]
		add_child(c)
		var spot: Vector3 = st.spots[1 + i]
		c.global_position = spot
		c.face(st.pos)
		c.rotation.y = c.face_yaw
		riders.append(c)
		c.scale = Vector3.ONE * 0.01
		var tw := create_tween()
		tw.tween_interval(0.15 * i)
		tw.tween_property(c, "scale", Vector3.ONE * c.size, 0.4).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
	bubble = Look.picture(Icons.tex("b:" + places.by_id[dest].icon), 2.05)
	add_child(bubble)
	bubble.global_position = st.spots[2] + Vector3.UP * 3.6

# ================================================================== driving

func _process(dt: float) -> void:
	if state == "title" or not ready_3d:
		return
	if state == "paused" or state == "bench":
		return
	sfx.tick_train(dt, train.speed)
	if bubble and is_instance_valid(bubble):
		bubble.position.y += sin(Time.get_ticks_msec() * 0.004) * 0.004
	var head := train.engine.global_position
	places.train_pos = head
	var got := carrots.collect(head)
	if got > 0:
		G.save.carrots = int(G.save.get("carrots", 0)) + got
		sfx.play("coin", -4.0, randf_range(0.95, 1.1))
		hud.bump_carrot()
		_update_stars()
	turbo_cd = maxf(0.0, turbo_cd - dt)
	_sat_update(dt)
	if state != "drive":
		cam.lift = 0.0
		hud.hide_chooser()
		return
	var want: float = SPEEDS[speed_level] if not G.little() else 11.5
	if G.grown() and speed_level > 0:
		want *= 1.25
	if turbo_t > 0.0:
		turbo_t -= dt
		want = 20.0
	var tid := target_id()
	if tid != "":
		var st: Dictionary = places.by_id[tid]
		var rem := _dist_to_stop(st)
		if rem < 160.0:
			want = minf(want, maxf(sqrt(2.0 * 1.4 * maxf(rem, 0.0)), 1.0))
			turbo_t = 0.0
			if rem <= 0.4:
				train.speed = 0.0
				train.target_speed = 0.0
				station_sequence(st)
				return
	_obstacle_update(dt)
	_trip_tick(dt)
	if obstacle and not challenge():
		want = minf(want, sqrt(2.0 * 2.2 * maxf(obstacle_rem - 13.0, 0.0)))
	train.target_speed = want
	_switch_update()

func _dist_to_stop(st: Dictionary) -> float:
	var tracks := world.tracks
	if train.t == st.track:
		var L: float = tracks.tr[st.track].length
		var fd: float = st.d + STOP_AHEAD - train.d
		if st.track == 0:
			fd = fposmod(fd, L)
			if fd > L - 40.0:
				fd -= L
		return fd
	for e in tracks.ahead(train.t, train.d, 400.0):
		if e.kind == "station" and e.st.id == st.id:
			return e.dist + STOP_AHEAD
	return INF

# ------------------------------------------------------------------ switches

func _switch_update() -> void:
	var tracks := world.tracks
	var s = tracks.next_split(train.t, train.d)
	if s == null:
		hud.hide_chooser()
		cam.lift = 0.0
		split_seen = null
		return
	var dist := fposmod(s.d - train.d, tracks.tr[0].length)
	if dist > 150.0 or dist < 4.0:
		hud.hide_chooser()
		cam.lift = 0.0
		if dist < 4.0:
			if split_seen == s and switch_best != -1 and int(s.branch) != switch_best and challenge():
				G.say("Whoops! Let's go around again!", true)
			switch_best = -1
			split_seen = null
		return
	var best := false
	var has_hint := false
	var tid := target_id()
	if tid != "":
		var r := tracks.route(train.t, train.d, places.by_id[tid])
		if r[0] < INF:
			best = r[1]
			has_hint = true
	if split_seen != s:
		split_seen = s
		sfx.play("chime", -8.0, 1.3)
	if G.little() and has_hint:
		s.branch = best
	var branch_icon := _route_icon(s, true)
	var loop_icon := _route_icon(s, false)
	var side: int = s.side
	var left_icon: String = branch_icon if side < 0 else loop_icon
	var right_icon: String = loop_icon if side < 0 else branch_icon
	var selected: int = side if s.branch else -side
	var hint := 0
	if has_hint and not G.grown():
		hint = side if best else -side
	switch_best = int(best) if has_hint else -1
	hud.show_chooser(left_icon, right_icon, selected, hint)
	cam.lift = 5.0

func _route_icon(s: Dictionary, branch: bool) -> String:
	var tracks := world.tracks
	if branch:
		for st in places.stations:
			if st.track == s.to:
				return st.icon
		return "question"
	var L: float = tracks.tr[0].length
	var span := fposmod(tracks.merges[s.to].d - s.d, L)
	var best := ""
	var bd := INF
	for st in places.stations:
		if st.track == 0:
			var fd := fposmod(st.d - s.d, L)
			if fd < span and fd < bd:
				bd = fd
				best = st.icon
	return best if best != "" else "question"

func _choose(side: int) -> void:
	var tracks := world.tracks
	var s = tracks.next_split(train.t, train.d)
	if s == null:
		return
	var dist := fposmod(s.d - train.d, tracks.tr[0].length)
	if dist > 150.0 or dist < 5.0:
		return
	var want_branch := side == int(s.side)
	if s.branch != want_branch:
		s.branch = want_branch
		sfx.play("pop", -2.0, 1.2 if side > 0 else 0.9)

# ------------------------------------------------------------------ animals on the line

func _obstacle_update(dt: float) -> void:
	if obstacle:
		obstacle_rem -= train.speed * dt
		var animal := obstacle_kind == "animal"
		if obstacle_rem < 55.0 and not obstacle_warned:
			obstacle_warned = true
			if animal:
				G.say("A %s is walking on the tracks! Watch out!" % (obstacle as Animal).kind, true)
				hud.show_prompt("whistle")
			else:
				G.say("Rocks on the track! Slow down!" if obstacle_kind == "rock" else "A log on the track! Slow down!", true)
				hud.show_prompt("turtle", "⬇")
		if not animal and obstacle_rem < 30.0 and train.speed <= SLOW_OK:
			hud.show_prompt("turtle", "👍")
		if obstacle_rem <= 3.0:
			if animal:
				_bump()
			elif train.speed > SLOW_OK and challenge():
				_bump()
			else:
				_nudge_obstacle()
		return
	next_obstacle -= dt
	if next_obstacle > 0.0:
		return
	var busy_trip: bool = challenge() and not job.is_empty() and job.phase == "deliver"
	next_obstacle = randf_range(16.0, 26.0) if busy_trip else randf_range(45.0, 80.0)
	var tid := target_id()
	if tid != "" and _dist_to_stop(places.by_id[tid]) < 200.0:
		return
	var tracks := world.tracks
	var s = tracks.next_split(train.t, train.d)
	if s != null and fposmod(s.d - train.d, tracks.tr[0].length) < 150.0:
		return
	for e in tracks.ahead(train.t, train.d, 130.0):
		if e.kind == "station":
			return
	var ahead_m := 110.0
	var np := tracks.advance(train.t, train.d, ahead_m)
	if tracks.tr[np[0]].flag(np[1]) != 0:
		return
	var p := tracks.pos(np[0], np[1])
	var dv := tracks.dir(np[0], np[1])
	var roll := randf()
	if roll < 0.5 or not challenge():
		var a := Animal.new()
		a.kind = ["sheep", "cow", "sheep"][randi() % 3]
		a.home = p
		a.roam = 0.0
		places.add_child(a)
		a.global_position = p
		a.rotation.y = atan2(dv.x, dv.z) + PI * 0.5
		obstacle = a
		obstacle_kind = "animal"
	else:
		var holder := Node3D.new()
		places.add_child(holder)
		holder.global_position = p
		if roll < 0.75:
			var rocks := ["res://models/nature/rock_largeA.glb", "res://models/nature/rock_largeC.glb", "res://models/nature/stone_largeB.glb"]
			for k in 3:
				Kit.spawn(rocks[k], holder, p + Vector3(randf_range(-1.2, 1.2), 0, randf_range(-1.5, 1.5)), randf() * TAU, randf_range(1.6, 2.4))
			obstacle_kind = "rock"
		else:
			Kit.spawn("res://models/nature/log_large.glb", holder, p, atan2(dv.x, dv.z) + PI * 0.5, 3.0)
			obstacle_kind = "log"
		obstacle = holder
	obstacle_rem = ahead_m
	obstacle_warned = false

func challenge() -> bool:
	return not G.little()

## Toot cleared an animal off the line.
func _shoo_obstacle() -> void:
	if obstacle_kind != "animal":
		return
	var a := obstacle as Animal
	obstacle = null
	hud.hide_prompt()
	var side := train.engine.global_transform.basis.x * (1.0 if randf() < 0.5 else -1.0)
	var to := a.global_position + side * 9.0
	to.y = Terrain.height(to.x, to.z)
	a.home = to
	a.roam = 4.0
	a.react()
	a.target = to
	sfx.play("boing")
	places.animals.append(a)

## Going slowly, the train gently pushes rocks or a log off the line.
func _nudge_obstacle() -> void:
	var o := obstacle
	obstacle = null
	hud.hide_prompt()
	sfx.play("pop", 0.0, 0.7)
	var side := train.engine.global_transform.basis.x * (1.0 if randf() < 0.5 else -1.0)
	var tw := create_tween()
	tw.tween_property(o, "global_position", o.global_position + side * 6.0 + Vector3.DOWN * 0.5, 0.8).set_trans(Tween.TRANS_QUAD).set_ease(Tween.EASE_OUT)
	tw.tween_interval(6.0)
	tw.tween_callback(o.queue_free)

func _fly_off(a: float, o: Node3D, start: Vector3, side: Vector3) -> void:
	if is_instance_valid(o):
		o.global_position = start + side * 14.0 * a + Vector3.UP * sin(a * PI) * 6.0
		o.rotation.z = a * 6.0

func _settle_animal(o: Node3D) -> void:
	if is_instance_valid(o):
		(o as Animal).home = o.global_position
		(o as Animal).roam = 4.0
		o.rotation.z = 0.0
		places.animals.append(o)

## Crash! Lose a heart; everything goes flying.
func _bump() -> void:
	var o := obstacle
	obstacle = null
	hud.hide_prompt()
	sfx.play("boing", 2.0, 0.6)
	sfx.play("plop", 0.0, 0.5)
	cam.shake = 1.2
	train.speed = 1.5
	trip_bumps += 1
	var side := train.engine.global_transform.basis.x * (1.0 if randf() < 0.5 else -1.0)
	var tw := o.create_tween()
	tw.tween_method(_fly_off.bind(o, o.global_position, side), 0.0, 1.0, 0.9)
	if o is Animal:
		tw.tween_callback(_settle_animal.bind(o))
	else:
		tw.tween_interval(5.0)
		tw.tween_callback(o.queue_free)
	if not trip_on:
		G.say("Bump! Careful!", true)
		return
	hearts -= 1
	hud.set_hearts(hearts, max_hearts)
	hud.ouch()
	for r in riders:
		if is_instance_valid(r):
			(r as Critter).cheer(0.6)
	if hearts <= 0:
		_fail("Oh no! Out of hearts! Let’s try again!")
	else:
		G.say("Bump! Careful!", true)

# ------------------------------------------------------------------ trips: hearts, patience, trying again

func _start_trip() -> void:
	trip_on = challenge()
	trip_bumps = 0
	if not trip_on:
		hud.show_trip(false)
		return
	max_hearts = 3 if G.grown() else 4
	hearts = max_hearts
	var r := world.tracks.route(train.t, train.d, places.by_id[job.to])
	var dist: float = r[0] if r[0] < INF else 600.0
	var cruise: float = SPEEDS[1] * (1.25 if G.grown() else 1.0)
	patience_max = dist / cruise * (1.5 if G.grown() else 2.0) + 30.0
	patience = patience_max
	hud.set_hearts(hearts, max_hearts)
	hud.set_patience(1.0, job.rider)
	hud.show_trip(true)

func _trip_tick(dt: float) -> void:
	if not trip_on or job.is_empty() or job.phase != "deliver":
		return
	patience -= dt
	hud.set_patience(patience / patience_max, job.rider)
	if patience <= 0.0:
		_fail("Oh no! They got tired of waiting! Let's try again!")

func _end_trip() -> void:
	trip_on = false
	hud.show_trip(false)

## The trip didn't work out: back to where the family waits, and go again.
func _fail(line: String) -> void:
	if state != "drive":
		return
	state = "busy"
	_end_trip()
	hud.hide_chooser()
	hud.hide_prompt()
	if obstacle:
		obstacle.queue_free()
		obstacle = null
	G.say(line, true)
	sfx.play("boing", 0.0, 0.5)
	train.target_speed = 0.0
	await get_tree().create_timer(2.6, false).timeout
	hud.fade(1.0, 0.6)
	await get_tree().create_timer(0.7, false).timeout
	var st: Dictionary = places.by_id[job.from]
	for i in riders.size():
		var c: Critter = riders[i]
		if is_instance_valid(c):
			c.reparent(self)
			c.global_position = st.spots[1 + i % 3]
			c.face(st.pos)
			c.rotation.y = c.face_yaw
	for it in cargo_items:
		if is_instance_valid(it):
			it.queue_free()
	cargo_items.clear()
	for s in world.tracks.splits:
		s.branch = false
	train.teleport(st.track, st.d + STOP_AHEAD)
	cam.snap()
	job.phase = "pickup"
	_show_job()
	hud.fade(0.0, 0.6)
	await get_tree().create_timer(0.8, false).timeout
	state = "drive"
	station_sequence(st)

# ------------------------------------------------------------------ satellites

func _sat_update(dt: float) -> void:
	if sat == null:
		next_sat -= dt
		if next_sat <= 0.0 and state == "drive":
			next_sat = randf_range(150.0, 240.0)
			sat = _make_satellite()
			add_child(sat)
			sat_t = 0.0
			sat_waved = false
			G.say(SATS[randi() % SATS.size()], true)
		return
	sat_t += dt
	var e := train.engine.global_transform
	var r := e.basis.x
	var f := -e.basis.z
	var c := e.origin + f * 60.0 + Vector3.UP * 55.0
	sat.global_position = c + r * lerpf(-160.0, 160.0, sat_t / 22.0)
	sat.rotation.z += dt * 0.3
	if sat_t > 22.0:
		sat.queue_free()
		sat = null

func _make_satellite() -> Node3D:
	var m := MB.new()
	m.box(Vector3.ZERO, Vector3(2.0, 2.0, 3.0), Color(1, 0.85, 0.35))
	for sx in [-1.0, 1.0]:
		m.box(Vector3(sx * 4.2, 0, 0), Vector3(5.5, 0.12, 2.4), Color(0.25, 0.4, 0.85))
		m.rod(Vector3(sx * 1.0, 0, 0), Vector3(sx * 1.6, 0, 0), 0.1, Color(0.8, 0.8, 0.85), 4)
	m.cyl(Vector3(0, 0, -2.0), 0.7, 0.6, Color(0.9, 0.9, 0.95), 10, Vector3(PI * 0.5, 0, 0))
	var n := m.node(MB.glow_material(), false)
	n.scale = Vector3.ONE * 1.6
	return n

# ================================================================== stations

func station_sequence(st: Dictionary) -> void:
	state = "busy"
	here = st.id
	hud.hide_chooser()
	sfx.play("bell", -4.0)
	if job.is_empty():
		state = "drive"
		return
	var at_pickup: bool = job.phase == "pickup" and job.from == st.id
	var at_drop: bool = job.phase == "deliver" and job.to == st.id
	if at_pickup or (at_drop and job.type != "rocket" and job.type != "plane"):
		_station_cam(st)
	if at_pickup:
		if job.type == "cargo":
			await _load_cargo(st)
		else:
			await _board(st)
		job.phase = "deliver"
		_start_trip()
		_show_job()
		if job.type == "plane":
			G.say("All aboard! Next stop, the airport!", true)
		else:
			G.say("All aboard! Next stop, %s!" % places.by_id[job.to].name, true)
		await get_tree().create_timer(1.6, false).timeout
	elif at_drop:
		_end_trip()
		if job.type == "plane":
			await plane_trip.run(st)
		elif job.type == "rocket":
			await _rocket_trip(st)
		elif job.type == "cargo":
			await _unload_cargo(st)
		else:
			await _alight(st)
		await _reward(st)
		await get_tree().create_timer(1.0, false).timeout
		cam.cine = false
		state = "drive"
		new_job()
		return
	cam.cine = false
	state = "drive"

## Swing round to watch the platform while everyone hops on or off.
func _station_cam(st: Dictionary) -> void:
	cam.cine = true
	cam.cine_rate = 1.8
	var p: Vector3 = st.pos - st.right * 11.0 - st.fwd * 7.0 + Vector3.UP * 6.5
	p.y = maxf(p.y, Terrain.height(p.x, p.z) + 3.0)
	cam.cine_pos = p
	cam.cine_look = st.platform - st.right * 1.5 + st.fwd * 2.0

func _seat_for(i: int) -> Node3D:
	return train.seats[i % train.seats.size()]

func _board(st: Dictionary) -> void:
	if bubble and is_instance_valid(bubble):
		var b := bubble
		var tw := create_tween()
		tw.tween_property(b, "scale", Vector3.ONE * 0.01, 0.3)
		tw.tween_callback(b.queue_free)
		bubble = null
	var n := riders.size()
	for i in n:
		var c: Critter = riders[i]
		var seat := _seat_for(i)
		var sp := seat.global_position
		var edge: Vector3 = sp + st.right * 2.4
		edge.y = st.platform.y
		c.hop_path([edge, sp + Vector3.UP * 0.1], 0.38, 0.9)
		c.arrived.connect(_seat_rider.bind(c, seat), CONNECT_ONE_SHOT)
		sfx.play("boing", -10.0, 1.3)
		await get_tree().create_timer(0.35, false).timeout
	await get_tree().create_timer(1.2, false).timeout

func _seat_rider(c: Critter, seat: Node3D) -> void:
	c.reparent(seat)
	c.position = Vector3.ZERO
	c.face_yaw = 0.0
	c.rotation = Vector3.ZERO
	c.wave(1.0)

func _alight(st: Dictionary) -> void:
	var into: Vector3 = st.platform + st.right * 9.0
	into.y = Terrain.height(into.x, into.z)
	for i in riders.size():
		var c: Critter = riders[i]
		if not is_instance_valid(c):
			continue
		c.reparent(self)
		var spot: Vector3 = st.spots[1 + i % 3]
		var far: Vector3 = into + st.fwd * (i * 2.0 - 2.0)
		far.y = Terrain.height(far.x, far.z)
		c.hop_path([spot, spot.lerp(far, 0.5), far], 0.4, 0.9)
		c.arrived.connect(func(): c.cheer(3.0), CONNECT_ONE_SHOT)
		await get_tree().create_timer(0.3, false).timeout
	G.say("Mission complete! Have fun at %s!" % st.name, true)
	await get_tree().create_timer(1.6, false).timeout
	var leaving := riders.duplicate()
	riders.clear()
	_fade_out_later(leaving, 4.0)

func _fade_out_later(nodes: Array, secs: float) -> void:
	await get_tree().create_timer(secs, false).timeout
	for c in nodes:
		if is_instance_valid(c):
			var tw := create_tween()
			tw.tween_property(c, "scale", Vector3.ONE * 0.01, 0.4)
			tw.tween_callback(c.queue_free)

# ------------------------------------------------------------------ cargo

func _cargo_mesh(kind: String) -> ArrayMesh:
	var m := MB.new()
	match kind:
		"carrot":
			m.cone(Vector3.ZERO, 0.2, 0.8, Color(1, 0.52, 0.1), 7, Vector3(PI * 0.5, 0, 0))
			m.ball(Vector3(0, 0, 0.45), Vector3(0.2, 0.2, 0.35), Color(0.35, 0.8, 0.3), 5)
		"milk":
			m.cyl(Vector3(0, 0.3, 0), 0.25, 0.6, Color(0.95, 0.95, 1), 8)
			m.cyl(Vector3(0, 0.66, 0), 0.14, 0.14, Color(0.3, 0.55, 1), 6)
		"log":
			m.cyl(Vector3.ZERO, 0.2, 1.6, Color(0.6, 0.4, 0.25), 7, Vector3(PI * 0.5, 0, 0))
			m.cyl(Vector3(0, 0, 0.81), 0.17, 0.02, Color(0.95, 0.8, 0.55), 7, Vector3(PI * 0.5, 0, 0))
	return m.mesh()

func _load_cargo(st: Dictionary) -> void:
	var kind: String = job.cargo
	var mesh := _cargo_mesh(kind)
	var need := 8
	var loaded := 0
	ok_flag = false
	hud.show_prompt(kind, "0/%d" % need)
	G.say("Press the button to load the train!" if not G.little() else "Press the button! Load it up!", true)
	var idle := 0.0
	while loaded < need:
		await get_tree().process_frame
		if state == "paused":
			continue
		idle += get_process_delta_time()
		var go := ok_flag or (G.little() and idle > 0.9) or idle > 7.0
		if not go:
			continue
		ok_flag = false
		idle = 0.0
		var it := MeshInstance3D.new()
		it.mesh = mesh
		add_child(it)
		var from: Vector3 = st.platform + st.right * 1.0 + st.fwd * 6.0 + Vector3.UP * 1.0
		it.global_position = from
		var dest := train.cargo_slot.global_position + Vector3(randf_range(-0.6, 0.6), 0.2 + loaded * 0.06, randf_range(-1.3, 1.3))
		var tw := create_tween()
		tw.tween_method(_toss.bind(it, from, dest, 3.0), 0.0, 1.0, 0.5)
		tw.tween_callback(_land_cargo.bind(it, loaded))
		cargo_items.append(it)
		loaded += 1
		hud.show_prompt(kind, "%d/%d" % [loaded, need])
		sfx.play("pop", -6.0, 1.0 + loaded * 0.05)
	await get_tree().create_timer(0.6, false).timeout
	hud.hide_prompt()
	hud.celebrate(kind, false)
	sfx.play("chime")

func _toss(a: float, it: Node3D, from: Vector3, dest: Vector3, h: float) -> void:
	if is_instance_valid(it):
		it.global_position = from.lerp(dest, a) + Vector3.UP * sin(a * PI) * h
		it.rotation = Vector3(a * 6.0, a * 3.0, 0)

func _land_cargo(it: Node3D, n: int) -> void:
	if is_instance_valid(it):
		it.reparent(train.cargo_slot)
		sfx.play("plop", -2.0, 0.9 + n * 0.06)

func _unload_cargo(st: Dictionary) -> void:
	var pile: Vector3 = st.platform + st.right * 1.2 - st.fwd * 8.0
	var i := 0
	for it in cargo_items:
		if not is_instance_valid(it):
			continue
		var from: Vector3 = it.global_position
		it.reparent(self)
		var dest := pile + Vector3(randf_range(-0.8, 0.8), 0.2 + i * 0.05, randf_range(-0.8, 0.8))
		var tw := create_tween()
		tw.tween_method(_toss.bind(it, from, dest, 2.5), 0.0, 1.0, 0.45)
		sfx.play("plop", -4.0, 1.0 + i * 0.05)
		i += 1
		await get_tree().create_timer(0.18, false).timeout
	var fans := Critter.family("bunny", randi() % 999)
	for k in fans.size():
		var c: Critter = fans[k]
		add_child(c)
		c.global_position = st.spots[k + 1]
		c.face(st.pos)
		c.rotation.y = c.face_yaw
		c.cheer(3.0)
	G.say("Delivery complete! Thank you!", true)
	await get_tree().create_timer(2.5, false).timeout
	_fade_out_later(fans + cargo_items.duplicate(), 2.0)
	cargo_items.clear()

# ------------------------------------------------------------------ reward & the island growing

func _reward(_st: Dictionary) -> void:
	G.save.stars = int(G.save.stars) + 1
	if challenge() and trip_bumps == 0 and job.get("type", "") != "":
		G.save.stars = int(G.save.stars) + 1
		G.say("Three stars! You are a super star engineer!", true)
	G.write_save()
	sfx.play("tada")
	hud.celebrate("star")
	hud.bump_star()
	_update_stars()
	await get_tree().create_timer(2.4, false).timeout
	var gi := places.next_gift_index()
	if gi >= 0 and int(G.save.stars) >= Places.GIFT_AT[gi]:
		await _gift(gi)

func _update_stars() -> void:
	var s := int(G.save.stars)
	var gi := places.next_gift_index() if places else -1
	var prog := 1.0
	if gi >= 0:
		var prev: int = 0 if gi == 0 else Places.GIFT_AT[gi - 1]
		prog = clampf(float(s - prev) / float(Places.GIFT_AT[gi] - prev), 0.0, 1.0)
	hud.set_stars(s, prog, int(G.save.get("carrots", 0)))

func _gift(gi: int) -> void:
	var at := places.build_gift(gi, false)
	var node: Node3D = places.gifts_built[gi]
	node.scale = Vector3.ONE * 0.01
	cam.cine = true
	cam.cine_rate = 1.6
	var view := at + Vector3(28, 18, 28)
	if at.y > 30.0:
		view = at + Vector3(40, -6, 40)
	view.y = maxf(view.y, Terrain.height(view.x, view.z) + 6.0)
	cam.cine_pos = view
	cam.cine_look = at + Vector3.UP * 4.0
	hud.celebrate("gift")
	G.say("Look! The island is growing!", true)
	await get_tree().create_timer(1.3, false).timeout
	var tw := create_tween()
	tw.tween_property(node, "scale", Vector3.ONE * 1.15, 0.5).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
	tw.tween_property(node, "scale", Vector3.ONE, 0.25)
	sfx.play("tada", 0.0, 1.2)
	hud.confetti.restart()
	await get_tree().create_timer(3.2, false).timeout
	cam.cine = false
	_update_stars()

# ------------------------------------------------------------------ the rocket

func _rocket_trip(st: Dictionary) -> void:
	var rocket := places.rocket_node
	var seat: Node3D = rocket.get_node("Seat")
	var pad := places.rocket_pad
	cam.cine = true
	cam.cine_rate = 2.0
	var side: Vector3 = st.fwd
	cam.cine_pos = pad + side * 22.0 - st.right * 6.0 + Vector3.UP * 7.0
	cam.cine_look = pad + Vector3.UP * 5.0
	for i in riders.size():
		var c: Critter = riders[i]
		c.reparent(self)
		var spot: Vector3 = st.spots[1 + i % 3]
		var foot := pad + (spot - pad).normalized() * 6.0
		foot.y = pad.y + 1.1
		var top := seat.global_position + Vector3((i - 1) * 0.55, 0, 0)
		c.hop_path([spot, foot, foot.lerp(top, 0.5) + Vector3.UP * 2.0, top], 0.45, 1.0)
		c.arrived.connect(_into_rocket.bind(c, seat), CONNECT_ONE_SHOT)
		await get_tree().create_timer(0.35, false).timeout
	await get_tree().create_timer(2.4, false).timeout
	# countdown, synced to the recorded voice
	cam.cine_pos = pad + side * 30.0 + Vector3.UP * 4.0
	cam.cine_look = pad + Vector3.UP * 8.0
	var t0 := Time.get_ticks_msec() / 1000.0
	G.say_slice(ROCKET_CLIP, 0.04, 0.8)
	var k := 0
	for cue in ROCKET_CUES:
		var at: float = cue[0]
		while Time.get_ticks_msec() / 1000.0 - t0 < at:
			await get_tree().process_frame
		hud.number(cue[1])
		G.say_slice(ROCKET_CLIP, cue[2], cue[3])
		sfx.play("chime", -6.0, 0.8 + k * 0.06)
		k += 1
	# blast off!
	var flame := _rocket_flame()
	rocket.add_child(flame)
	sfx.rumble.play()
	cam.shake = 2.0
	var start := rocket.global_position
	var tl := 0.0
	while tl < 4.5:
		await get_tree().process_frame
		var dt := get_process_delta_time()
		tl += dt
		rocket.global_position = start + Vector3.UP * (2.0 * tl + 4.5 * tl * tl)
		cam.cine_look = rocket.global_position + Vector3.UP * 4.0
		cam.cine_pos = cam.cine_pos.lerp(rocket.global_position + side * 26.0 + Vector3.UP * -4.0, dt * 0.6)
	hud.fade(1.0, 0.5)
	await get_tree().create_timer(0.6, false).timeout
	sfx.rumble.stop()
	await _space(st)
	# parachute home
	flame.queue_free()
	var chute := _parachute()
	rocket.add_child(chute)
	rocket.global_position = pad + Vector3.UP * 90.0
	cam.cine_rate = 3.0
	cam.cine_pos = pad + side * 34.0 + Vector3.UP * 30.0
	cam.cine_look = rocket.global_position
	cam.snap()
	hud.fade(0.0, 0.6)
	G.say("Time to go home! Here comes the parachute!", true)
	var y := 90.0
	while y > 1.1:
		await get_tree().process_frame
		var dt := get_process_delta_time()
		y = maxf(1.1, y - dt * maxf(6.0, y * 0.35))
		var sway := minf(1.0, y / 20.0)
		rocket.global_position = pad + Vector3.UP * y + Vector3(sin(y * 0.1) * 1.5 * sway, 0, 0)
		rocket.rotation.z = sin(Time.get_ticks_msec() * 0.002) * 0.08 * sway
		cam.cine_look = rocket.global_position + Vector3.UP * 3.0
		cam.cine_pos = cam.cine_pos.lerp(pad + side * 26.0 + Vector3.UP * (6.0 + y * 0.3), dt)
	rocket.global_position = pad + Vector3.UP * 1.1
	rocket.rotation = Vector3.ZERO
	sfx.play("boing")
	var tw := create_tween()
	tw.tween_property(chute, "scale", Vector3(1.4, 0.01, 1.4), 0.6)
	tw.tween_callback(chute.queue_free)
	for i in riders.size():
		var c: Critter = riders[i]
		c.reparent(self)
		var spot: Vector3 = st.spots[1 + i % 3]
		var foot := pad + (spot - pad).normalized() * 6.0
		foot.y = pad.y + 1.1
		c.visible = true
		c.hop_path([foot, spot], 0.45, 1.6)
		c.arrived.connect(func(): c.cheer(3.0), CONNECT_ONE_SHOT)
		await get_tree().create_timer(0.3, false).timeout
	G.say("Welcome home, space explorers! Mission complete!", true)
	await get_tree().create_timer(2.4, false).timeout
	cam.cine = false
	var leaving := riders.duplicate()
	riders.clear()
	_fade_out_later(leaving, 3.0)

func _into_rocket(c: Critter, seat: Node3D) -> void:
	c.visible = false   # inside the rocket
	c.reparent(seat)
	c.face_yaw = 0.0
	c.wave(2.0)

func _rocket_flame() -> CPUParticles3D:
	var p := CPUParticles3D.new()
	var sm := SphereMesh.new()
	sm.radius = 0.6
	sm.height = 1.2
	sm.radial_segments = 8
	sm.rings = 4
	sm.material = Look.fx()
	p.mesh = sm
	p.amount = 60
	p.lifetime = 1.4
	p.direction = Vector3.DOWN
	p.spread = 14
	p.initial_velocity_min = 10
	p.initial_velocity_max = 16
	p.scale_amount_min = 1.0
	p.scale_amount_max = 2.6
	p.position = Vector3.UP * 0.2
	var g := Gradient.new()
	g.offsets = PackedFloat32Array([0.0, 0.15, 0.5, 1.0])
	g.colors = PackedColorArray([Color(1, 1, 0.7), Color(1, 0.6, 0.15), Color(1, 1, 1, 0.8), Color(1, 1, 1, 0)])
	p.color_ramp = g
	return p

func _parachute() -> Node3D:
	var m := MB.new()
	var cols := [Color(1, 0.35, 0.4), Color(1, 1, 1)]
	for k in 10:
		var a := TAU * k / 10.0
		m.ball(Vector3(cos(a) * 3.2, 15.0, sin(a) * 3.2), Vector3(3.0, 2.2, 3.0), cols[k % 2], 8)
	m.ball(Vector3(0, 15.6, 0), Vector3(5.5, 2.6, 5.5), Color(1, 0.35, 0.4), 12)
	for k in 6:
		var a := TAU * k / 6.0
		m.rod(Vector3(cos(a) * 1.4, 8.3, sin(a) * 1.4), Vector3(cos(a) * 4.0, 14.5, sin(a) * 4.0), 0.04, Color(1, 1, 1), 3)
	return m.node(null, false)

## Up in space: look down at the island through the porthole and snap
## pictures of friends (the train, the town, the beach...).
func _space(_st: Dictionary) -> void:
	space_mode = true
	world.env.fog_density = 0.0        # (switching fog off would mean preparing every material again)
	world.env.background_mode = Environment.BG_COLOR
	world.env.background_color = Color(0.02, 0.03, 0.1)
	var stars := _star_field()
	add_child(stars)
	cam.cine = true
	cam.cine_rate = 20.0
	cam.cine_pos = Vector3(0, 620, 120)
	cam.cine_look = Vector3(0, 0, -20)
	cam.snap()
	hud.hide_job()
	hud.show_window(true)
	hud.fade(0.0, 0.8)
	G.say("We are in space! Put our friends in the circle and press the button!" if not G.little() else "We are in space! Press the button to take a picture!", true)
	var targets := [train.engine.global_position, places.by_id.home.platform, places.by_id.beach.platform, places.by_id.farm.platform, places.by_id.icecream.platform, places.by_id.grandma.platform]
	var ret := Vector2(960, 540)
	var shots := 0
	ok_flag = false
	var idle := 0.0
	var drift := 0.0
	while shots < 3:
		await get_tree().process_frame
		if state == "paused":
			continue
		var dt := get_process_delta_time()
		idle += dt
		drift += dt
		cam.cine_pos = Vector3(sin(drift * 0.1) * 40.0, 620, 120 + cos(drift * 0.1) * 30.0)
		var mv := Vector2(Input.get_axis("left", "right"), Input.get_axis("up", "down"))
		ret += mv * 620.0 * dt
		ret = ret.clamp(Vector2(400, 150), Vector2(1520, 930))
		var vp_scale := get_viewport().get_visible_rect().size / Vector2(1920, 1080)
		var best := ret
		var bd := INF
		for tp in targets:
			if cam.is_position_behind(tp):
				continue
			var sp := cam.unproject_position(tp) / vp_scale
			var dd := sp.distance_to(ret)
			if dd < bd:
				bd = dd
				best = sp
		if G.little() or mv == Vector2.ZERO:
			ret = ret.lerp(best, dt * (3.0 if G.little() else 0.8))
		hud.set_reticle(ret, bd < 110.0)
		if ok_flag or (G.little() and idle > 4.0):
			ok_flag = false
			idle = 0.0
			sfx.play("click")
			await RenderingServer.frame_post_draw
			var img := get_viewport().get_texture().get_image()
			var s := img.get_size()
			var cx := int(ret.x * s.x / 1920.0)
			var cy := int(ret.y * s.y / 1080.0)
			var half := int(170.0 * s.y / 1080.0)
			var rect := Rect2i(clampi(cx - half, 0, s.x - half * 2), clampi(cy - half, 0, s.y - half * 2), half * 2, half * 2)
			hud.fade(0.9, 0.05)
			hud.add_photo(ImageTexture.create_from_image(img.get_region(rect)))
			await get_tree().create_timer(0.08, false).timeout
			hud.fade(0.0, 0.4)
			G.say("Click! Say cheese!" if shots == 0 else ("Click! Got it!" if shots == 1 else "Click! A picture from space! Great job!"), true)
			shots += 1
			G.save.photos = int(G.save.photos) + 1
			await get_tree().create_timer(1.4, false).timeout
	await get_tree().create_timer(1.6, false).timeout
	hud.fade(1.0, 0.5)
	await get_tree().create_timer(0.6, false).timeout
	hud.show_window(false)
	hud.clear_photos()
	stars.queue_free()
	world.env.fog_density = 0.00105
	world.env.background_mode = Environment.BG_SKY
	space_mode = false
	_show_job()

func _star_field() -> MultiMeshInstance3D:
	var m := MB.new()
	m.ball(Vector3.ZERO, Vector3.ONE * 6.0, Color(1, 1, 1), 4)
	var mm := MultiMesh.new()
	mm.transform_format = MultiMesh.TRANSFORM_3D
	mm.mesh = m.mesh(MB.glow_material())
	mm.instance_count = 500
	for i in 500:
		var dir := Vector3(randf_range(-1, 1), randf_range(-0.2, 1), randf_range(-1, 1)).normalized()
		mm.set_instance_transform(i, Transform3D(Basis.from_scale(Vector3.ONE * randf_range(0.5, 1.6)), Vector3(0, 620, 120) + dir * 1800.0))
	var mi := MultiMeshInstance3D.new()
	mi.multimesh = mm
	mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	return mi

# ================================================================== screenshots (testing)

func _shots() -> void:
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--shot="):
			var parts := a.substr(7).split(",")
			for i in parts.size():
				var spec := parts[i].split("@")   # path@seconds@cammode
				var secs := float(spec[1]) if spec.size() > 1 else 3.0
				if spec.size() > 2:
					cam.mode = int(spec[2])
				await get_tree().create_timer(secs, false).timeout
				await RenderingServer.frame_post_draw
				get_viewport().get_texture().get_image().save_png(spec[0])
				print("[bunny] shot ", spec[0], " fps=", Engine.get_frames_per_second(), " state=", state, " job=", job.get("type", ""), "/", job.get("phase", ""), " target=", target_id())
			get_tree().quit()

func _on_hud_back() -> void:
	if state == "paused":
		_resume()
	elif state == "title":
		if hud.menu_name == "title":
			G.write_save()
			get_tree().quit()
		else:
			open_title()
