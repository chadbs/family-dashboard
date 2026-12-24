class_name Buggy
extends Node3D
## Beach-buggy mode, adapted from Gemini's Bunny Buggy World (bunny-buggy/
## scripts/buggy_ctrl.gd) to drive anywhere on Bunny Island: spinning and
## steering wheels, turbo flames, tyre dust, hops, jump ramps and boost pads,
## glowing breadcrumbs to the goal, and Sophie's one-button auto-pilot.
## Missions: rescue a lost baby, gather a sheep parade, pop a prize chest.

signal mission_done(msg: String)

var g                        # the game (main.gd)
var pos := Vector3.ZERO
var yaw := 0.0
var speed := 0.0
var vy := 0.0
var hop_y := 0.0
var boost_t := 0.0
var squash := 1.0
var wheel_spin := 0.0
var steer_vis := 0.0
var t := 0.0
var done := false
var stage := "find"
var mission := {}
var mission_n := 0
var home := Vector3.ZERO

var hero: Node3D
var body_pivot: Node3D
var wheels: Array[Node3D] = []
var front_wheels: Array[Node3D] = []
var cam: Camera3D
var beacon: Node3D
var crumbs: Array[MeshInstance3D] = []
var targets: Array = []
var followers: Array[Node3D] = []
var trail: Array[Vector3] = []
var props: Array[Node3D] = []
var ramps: Array[Vector3] = []
var pads: Array[Vector3] = []
var flame_l: CPUParticles3D
var flame_r: CPUParticles3D
var dust: CPUParticles3D
var _ramp_cd := 0.0
var rng := RandomNumberGenerator.new()

func setup(game) -> void:
	g = game
	rng.randomize()
	var st: Dictionary = g.places.by_id.home
	home = st.platform + st.right * 10.0
	home.y = Terrain.height(home.x, home.z)
	pos = home + st.fwd * 6.0
	yaw = atan2(st.fwd.x, st.fwd.z)
	cam = Camera3D.new()
	cam.fov = 60.0
	cam.near = 0.4
	cam.far = 2600.0
	add_child(cam)
	cam.make_current()
	hero = Node3D.new()
	body_pivot = Node3D.new()
	hero.add_child(body_pivot)
	add_child(hero)
	var veh: Node3D = Kit.scene("res://models/gemini/buggy.glb").instantiate()
	veh.scale = Vector3.ONE * 1.2
	Kit.fix_materials(veh)
	body_pivot.add_child(veh)
	for wn in ["WheelFL", "WheelFR", "WheelRL", "WheelRR"]:
		var w := veh.find_child(wn, true, false)
		if w is Node3D:
			wheels.append(w)
			if wn.ends_with("FL") or wn.ends_with("FR"):
				front_wheels.append(w)
	var bun := Critter.make("bunny", 0.55, "white", Color(1, 0.3, 0.35), 41)
	bun.position = Vector3(-0.4, 1.2, 0.0)
	bun.rotation.y = PI
	body_pivot.add_child(bun)
	var tur := Critter.make("turtle", 0.45, "white", Color(0.3, 0.6, 1.0), 42)
	tur.position = Vector3(0.42, 1.2, 0.1)
	tur.rotation.y = PI
	body_pivot.add_child(tur)
	flame_l = _flames()
	flame_l.position = Vector3(-0.5, 0.8, -2.4)
	body_pivot.add_child(flame_l)
	flame_r = _flames()
	flame_r.position = Vector3(0.5, 0.8, -2.4)
	body_pivot.add_child(flame_r)
	dust = _dust()
	dust.position = Vector3(0, 0.3, -1.6)
	hero.add_child(dust)
	_beacon_and_crumbs()
	_ramps_and_pads()
	cam.position = pos + Vector3(0, 7.5, -16.0)
	next_mission()

func _land_point(near: Vector3, rmin: float, rmax: float) -> Vector3:
	for i in 60:
		var a := rng.randf() * TAU
		var d := rng.randf_range(rmin, rmax)
		var p := near + Vector3(cos(a) * d, 0, sin(a) * d)
		var h := Terrain.height(p.x, p.z)
		if h > 1.5 and h < 28.0:
			p.y = h
			return p
	return near

func _ramps_and_pads() -> void:
	var pm := MB.new()
	pm.cyl(Vector3(0, 0.08, 0), 2.6, 0.16, Color(0.3, 1.0, 0.9), 20)
	for k in 3:
		pm.cone(Vector3(0, 0.2, 0.9 - k * 0.9), 0.9, 0.5, Color(1, 1, 1), 3, Vector3(PI * 0.5, 0, 0))
	var pad_mesh := pm.mesh(MB.glow_material())
	for i in 8:
		var p := _land_point(Vector3.ZERO, 30.0, 170.0)
		var r := Kit.spawn("res://models/gemini/ramp.glb", self, p, rng.randf() * TAU, 0.9)
		props.append(r)
		ramps.append(p)
		var q := _land_point(Vector3.ZERO, 30.0, 170.0)
		var mi := MeshInstance3D.new()
		mi.mesh = pad_mesh
		add_child(mi)
		mi.global_position = q + Vector3.UP * 0.05
		mi.rotation.y = rng.randf() * TAU
		props.append(mi)
		pads.append(q)

func _flames() -> CPUParticles3D:
	var p := CPUParticles3D.new()
	p.amount = 20
	p.lifetime = 0.26
	p.emitting = false
	p.direction = Vector3(0, 0.15, -1)
	p.spread = 16.0
	p.initial_velocity_min = 6.0
	p.initial_velocity_max = 11.5
	p.gravity = Vector3.ZERO
	p.scale_amount_min = 0.25
	p.scale_amount_max = 0.55
	var grad := Gradient.new()
	grad.set_color(0, Color(0.25, 0.92, 1.0, 1.0))
	grad.add_point(0.35, Color(1.0, 0.85, 0.2, 0.95))
	grad.set_color(1, Color(1.0, 0.3, 0.08, 0.0))
	p.color_ramp = grad
	var sm := SphereMesh.new()
	sm.radius = 0.3
	sm.height = 0.6
	sm.radial_segments = 8
	sm.rings = 4
	var mat := StandardMaterial3D.new()
	mat.vertex_color_use_as_albedo = true
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	sm.material = mat
	p.mesh = sm
	return p

func _dust() -> CPUParticles3D:
	var p := CPUParticles3D.new()
	p.amount = 18
	p.lifetime = 0.42
	p.emitting = false
	p.emission_shape = CPUParticles3D.EMISSION_SHAPE_BOX
	p.emission_box_extents = Vector3(1.1, 0.1, 0.3)
	p.direction = Vector3(0, 0.6, -1)
	p.spread = 28.0
	p.initial_velocity_min = 2.0
	p.initial_velocity_max = 4.5
	p.gravity = Vector3(0, -4.0, 0)
	p.scale_amount_min = 0.25
	p.scale_amount_max = 0.6
	var sm := SphereMesh.new()
	sm.radius = 0.34
	sm.height = 0.68
	sm.radial_segments = 8
	sm.rings = 4
	var mat := StandardMaterial3D.new()
	mat.albedo_color = Color(0.85, 0.76, 0.58, 0.5)
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	sm.material = mat
	p.mesh = sm
	return p

func beacon_mesh() -> MeshInstance3D:
	var bmat := StandardMaterial3D.new()
	bmat.albedo_color = Color(0.25, 0.94, 1.0, 0.24)
	bmat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	bmat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	bmat.cull_mode = BaseMaterial3D.CULL_DISABLED
	var cyl := CylinderMesh.new()
	cyl.top_radius = 1.1
	cyl.bottom_radius = 2.0
	cyl.height = 30.0
	cyl.cap_top = false
	cyl.cap_bottom = false
	cyl.material = bmat
	var bmi := MeshInstance3D.new()
	bmi.mesh = cyl
	bmi.position.y = 15.0
	bmi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	return bmi

func _beacon_and_crumbs() -> void:
	beacon = Node3D.new()
	beacon.add_child(beacon_mesh())
	add_child(beacon)
	var cm := MB.new()
	cm.ball(Vector3.ZERO, Vector3.ONE * 0.7, Color(1.0, 0.85, 0.3), 10)
	var cmesh := cm.mesh(MB.glow_material())
	for i in 10:
		var m := MeshInstance3D.new()
		m.mesh = cmesh
		m.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		add_child(m)
		crumbs.append(m)

# ------------------------------------------------------------------ missions

func next_mission() -> void:
	for tg in targets:
		if tg.node and is_instance_valid(tg.node) and not (tg.node in followers):
			tg.node.queue_free()
	for f in followers:
		if is_instance_valid(f):
			f.queue_free()
	followers.clear()
	targets.clear()
	done = false
	stage = "find"
	var kinds := ["rescue", "parade", "prize"]
	var kind: String = kinds[mission_n % kinds.size()]
	mission_n += 1
	match kind:
		"rescue":
			var sp: String = ["bunny", "turtle", "giraffe"][rng.randi() % 3]
			var p := _land_point(home, 90.0, 190.0)
			var baby := Critter.make(sp, 0.55, ["white", "cream", "brown"][rng.randi() % 3], Color(1, 0.6, 0.2), rng.randi() % 999)
			add_child(baby)
			baby.global_position = p
			targets.append({ "node": baby, "pos": p, "got": false })
			for k in 2:
				var par := Critter.make(sp, 1.0, "white", Color(1, 0.6, 0.2), rng.randi() % 999)
				add_child(par)
				par.global_position = home + Vector3(k * 2.4 - 1.2, 0, 0)
				props.append(par)
			mission = { "kind": "rescue", "label": "baby " + sp, "icon": sp }
			G.say("Mission! Baby %s is lost! Let's take baby home to Mommy and Daddy!" % sp, true)
		"parade":
			var c := _land_point(home, 60.0, 140.0)
			for k in 4:
				var p := _land_point(c, 8.0, 40.0)
				var a := Animal.new()
				a.kind = "sheep"
				a.home = p
				a.roam = 0.0
				add_child(a)
				a.global_position = p
				targets.append({ "node": a, "pos": p, "got": false })
			mission = { "kind": "parade", "label": "sheep parade", "icon": "farm" }
			G.say("Let's start a sheep parade! Find all the sheep!", true)
		"prize":
			var p := _land_point(home, 110.0, 220.0)
			var crate := Kit.spawn("res://models/gemini/prize_crate.glb", self, p, 0.0, 1.6)
			targets.append({ "node": crate, "pos": p, "got": false })
			mission = { "kind": "prize", "label": "prize chest", "icon": "gift" }
			G.say("Find the prize chest! Follow the sparkles!", true)
	g.hud.show_job(mission.icon, "gift" if kind == "prize" else ("home" if kind == "rescue" else "star"), true)

func _goal() -> Vector3:
	if mission.get("kind", "") == "rescue" and stage == "return":
		return home
	var best := Vector3(0, -999, 0)
	var bd := INF
	for tg in targets:
		if tg.got:
			continue
		var d := pos.distance_to(tg.pos)
		if d < bd:
			bd = d
			best = tg.pos
	return best

func hop() -> void:
	if hop_y <= 0.15:
		vy = 13.0
		squash = 1.26
		g.sfx.play("boing", -2.0, 1.2)
	else:
		g.sfx.play("whistle", -6.0)
	if G.little():
		boost_t = maxf(boost_t, 1.6)

func boost() -> void:
	boost_t = 2.6
	g.sfx.play("whoosh")

func _hit(tg: Dictionary) -> void:
	tg.got = true
	g.sfx.play("chime")
	g.hud.confetti.restart()
	match mission.kind:
		"rescue":
			stage = "return"
			var n: Node3D = tg.node
			n.reparent(body_pivot, false)
			n.position = Vector3(0, 1.5, -1.3)
			n.rotation = Vector3(0, PI, 0)
			G.say("Yay! You found the %s! Let's race them home!" % mission.label, true)
			g.hud.show_job(mission.icon, "home", false)
		"prize":
			var n: Node3D = tg.node
			var tw := create_tween()
			tw.tween_property(n, "scale", Vector3.ONE * 2.4, 0.25)
			tw.tween_property(n, "scale", Vector3.ONE * 0.01, 0.2)
			_finish("Woohoo! You popped the prize chest!")
		"parade":
			followers.append(tg.node)
			var left := 0
			for x in targets:
				if not x.got:
					left += 1
			if left == 0:
				_finish("Awesome! What a fun sheep parade!")
			else:
				g.sfx.play("pop", 0.0, 1.0 + (4 - left) * 0.1)

func _finish(msg: String) -> void:
	if done:
		return
	done = true
	g.sfx.play("tada")
	G.say(msg, true)
	mission_done.emit(msg)
	await get_tree().create_timer(4.0, false).timeout
	if is_inside_tree():
		next_mission()

# ------------------------------------------------------------------ driving

func _process(dt: float) -> void:
	dt = minf(dt, 0.05)
	t += dt
	if g.state == "paused":
		return
	_ramp_cd = maxf(0.0, _ramp_cd - dt)
	var goal := _goal()
	var has_goal := goal.y > -500.0 and not done
	var steer := Input.get_axis("left", "right")
	var throttle := Input.get_axis("down", "up")
	if G.little() and has_goal:
		var want := atan2(goal.x - pos.x, goal.z - pos.z)
		steer = clampf(-wrapf(want - yaw, -PI, PI) * 1.9, -1.0, 1.0)
		throttle = 0.8
	else:
		if boost_t > 0.0 and throttle <= 0.0:
			throttle = 1.0
		if absf(steer) > 0.1 and absf(throttle) < 0.05:
			throttle = 0.6
	boost_t = maxf(0.0, boost_t - dt)
	var max_sp := (17.0 if G.little() else 24.0) * (1.5 if boost_t > 0.0 else 1.0)
	speed = lerpf(speed, throttle * max_sp, minf(1.0, dt * 5.0))
	steer_vis = lerpf(steer_vis, steer, minf(1.0, dt * 10.0))
	yaw -= steer * 2.3 * dt * (1.0 if speed >= -0.5 else -1.0)
	var nx := pos.x + sin(yaw) * speed * dt
	var nz := pos.z + cos(yaw) * speed * dt
	var nh := Terrain.height(nx, nz)
	if nh > 0.6:
		pos.x = nx
		pos.z = nz
	else:
		speed *= 0.4     # the sea: bump softly back
	# ramps and boost pads
	if _ramp_cd <= 0.0 and speed > 6.0:
		for rp in ramps:
			if Vector2(rp.x - pos.x, rp.z - pos.z).length() < 4.5 and hop_y < 1.2:
				vy = 15.0
				boost_t = maxf(boost_t, 1.8)
				squash = 1.3
				_ramp_cd = 1.2
				g.sfx.play("whoosh", 0.0, 1.2)
	for bp in pads:
		if Vector2(bp.x - pos.x, bp.z - pos.z).length() < 3.8 and boost_t < 1.8:
			boost_t = 2.4
			g.sfx.play("whoosh")
	vy -= 30.0 * dt
	hop_y += vy * dt
	if hop_y <= 0.0:
		if vy < -4.0:
			squash = 0.8
		hop_y = 0.0
		vy = 0.0
	squash = lerpf(squash, 1.0, minf(1.0, dt * 10.0))
	var gy := Terrain.height(pos.x, pos.z)
	pos.y = gy + hop_y
	var fy := Terrain.height(pos.x + sin(yaw) * 2.0, pos.z + cos(yaw) * 2.0)
	var pitch := clampf(-atan2(fy - gy, 2.0) - clampf(vy * 0.025, -0.35, 0.35), -0.45, 0.45)
	hero.position = pos
	hero.rotation = Vector3(pitch, yaw, -steer_vis * 0.14 * minf(1.0, absf(speed) / 14.0))
	var bob := sin(t * 16.0) * 0.035 if absf(speed) > 1.0 and hop_y <= 0.05 else 0.0
	body_pivot.scale = Vector3(1.0 / sqrt(squash), squash + bob, 1.0 / sqrt(squash))
	wheel_spin += speed * dt * 1.45
	for w in wheels:
		w.rotation.x = wheel_spin
	for fw in front_wheels:
		fw.rotation.y = -steer_vis * 0.42
	var flaming := boost_t > 0.0 or speed > 19.0
	flame_l.emitting = flaming
	flame_r.emitting = flaming
	dust.emitting = absf(speed) > 5.0 and hop_y <= 0.1
	# golden carrots on the rails count here too
	var got: int = g.carrots.collect(pos - Vector3.UP * 0.2)
	if got > 0:
		G.save.carrots = int(G.save.get("carrots", 0)) + got
		g.sfx.play("coin", -4.0)
		g.hud.bump_carrot()
		g._update_stars()
	# parade followers
	if trail.is_empty() or trail[0].distance_to(pos) > 1.5:
		trail.push_front(pos)
		if trail.size() > 64:
			trail.resize(64)
	for i in followers.size():
		var f := followers[i]
		var tp := trail[mini(trail.size() - 1, (i + 1) * 4)]
		f.global_position = f.global_position.lerp(tp, minf(1.0, dt * 7.5))
		f.global_position.y = Terrain.height(f.global_position.x, f.global_position.z) + absf(sin(t * 6.5 + i)) * 0.6
		f.rotation.y = atan2(pos.x - f.global_position.x, pos.z - f.global_position.z)
	for tg in targets:
		if tg.got:
			continue
		var n: Node3D = tg.node
		if mission.kind == "prize" and is_instance_valid(n):
			n.rotation.y += dt * 1.3
		if Vector2(tg.pos.x - pos.x, tg.pos.z - pos.z).length() < 5.5:
			_hit(tg)
	if mission.get("kind", "") == "rescue" and stage == "return" and not done:
		if Vector2(home.x - pos.x, home.z - pos.z).length() < 7.0:
			for tg in targets:
				var n: Node3D = tg.node
				if is_instance_valid(n):
					n.reparent(self)
					n.global_position = home + Vector3(0, 0, 1.5)
					(n as Critter).cheer(3.0)
			_finish("Hooray! The %s is home safe!" % mission.label)
	if has_goal:
		beacon.visible = true
		beacon.global_position = goal
		for i in crumbs.size():
			var u := fmod(float(i) + fmod(t * 0.8, 1.0), float(crumbs.size())) / float(crumbs.size())
			var cx := lerpf(pos.x, goal.x, u)
			var cz := lerpf(pos.z, goal.z, u)
			crumbs[i].visible = true
			crumbs[i].global_position = Vector3(cx, Terrain.height(cx, cz) + 1.4 + sin(t * 4.5 + i) * 0.25, cz)
	else:
		beacon.visible = false
		for c in crumbs:
			c.visible = false
	var want_fov := 60.0 + clampf(absf(speed) / 28.0, 0.0, 1.0) * 8.0 + (7.0 if boost_t > 0.0 else 0.0)
	cam.fov = lerpf(cam.fov, want_fov, minf(1.0, dt * 5.0))
	var back := 13.5 + (2.0 if boost_t > 0.0 else 0.0)
	var ct := Vector3(pos.x - sin(yaw) * back, gy + 6.4 + hop_y * 0.4, pos.z - cos(yaw) * back)
	ct.y = maxf(ct.y, Terrain.height(ct.x, ct.z) + 2.0)
	cam.position = cam.position.lerp(ct, minf(1.0, dt * 5.8))
	cam.look_at(Vector3(pos.x + sin(yaw) * 7.0, pos.y + 2.1, pos.z + cos(yaw) * 7.0), Vector3.UP)

func cleanup() -> void:
	for p in props:
		if is_instance_valid(p):
			p.queue_free()
	queue_free()
