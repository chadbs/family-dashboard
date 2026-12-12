class_name BuggyCtrl
extends Node3D
## Beach Buggy Racing 2-style arcade kart & mission controller!
## Features spinning/steering treaded wheels, twin GPUParticles3D turbo exhaust flames,
## tire dust spray, jump ramps, glowing turbo boost pads, dynamic FOV speed kick,
## Addie (Age 4) full driving + Sophie (Age 2) effortless 1-button auto-pilot!

signal mission_done(msg: String)
signal launch_requested()
signal flight_requested()
signal hud_changed(label: String, stars: int)

var world: WorldBuilder
var mission: Dictionary = {}
var world_def: Dictionary = {}

var pos := Vector3.ZERO
var yaw := PI
var speed := 0.0
var vy := 0.0
var hop_y := 0.0
var boost_t := 0.0
var squash := 1.0
var wheel_spin := 0.0
var steer_vis := 0.0
var t := 0.0
var done := false
var stage := "find" # find -> return (rescue)
var touch_steer := 0.0
var touch_throttle := 0.0

var hero: Node3D
var body_pivot: Node3D
var hero_bunny: Node3D
var hero_turtle: Node3D
var wheels: Array[Node3D] = []
var front_wheels: Array[Node3D] = []
var cam: Camera3D
var beacon: Node3D
var crumbs: Array[MeshInstance3D] = []
var targets: Array = []
var followers: Array[Node3D] = []
var trail: Array[Vector3] = []
var flame_l: CPUParticles3D
var flame_r: CPUParticles3D
var dust_p: CPUParticles3D
var confetti_p: CPUParticles3D
var _ramp_cd := 0.0

func setup(wb: WorldBuilder, wdef: Dictionary, mdef: Dictionary) -> void:
	world = wb
	world_def = wdef
	mission = mdef
	var hp: Vector2 = mdef.home
	pos = Vector3(hp.x, world.height_at(hp.x, hp.y), hp.y + 10.0)
	yaw = PI

	# Camera with dynamic Beach Buggy 2 FOV kick!
	cam = Camera3D.new()
	cam.fov = 58.0
	cam.near = 0.4
	cam.far = 420.0
	add_child(cam)
	cam.make_current()

	# Hero buggy hierarchy
	hero = Node3D.new()
	body_pivot = Node3D.new()
	hero.add_child(body_pivot)
	add_child(hero)

	var veh := G.load_model(str(wdef.vehicle))
	veh.scale = Vector3.ONE * 1.15
	body_pivot.add_child(veh)

	# Locate named WheelFL/FR/RL/RR nodes exported by Blender for live spinning & steering!
	for wn in ["WheelFL", "WheelFR", "WheelRL", "WheelRR"]:
		var w := veh.find_child(wn, true, false)
		if w and w is Node3D:
			wheels.append(w)
			if wn == "WheelFL" or wn == "WheelFR":
				front_wheels.append(w)

	if str(wdef.vehicle) == "buggy":
		hero_bunny = G.load_model("bunny")
		hero_bunny.scale = Vector3.ONE * 0.56
		hero_bunny.position = Vector3(-0.34, 1.16, -0.58)
		body_pivot.add_child(hero_bunny)

		hero_turtle = G.load_model("turtle")
		hero_turtle.scale = Vector3.ONE * 0.52
		hero_turtle.position = Vector3(0.36, 1.20, -0.50)
		body_pivot.add_child(hero_turtle)

	# Twin glowing turbo exhaust flame jets + rear tire sand spray + celebration confetti!
	flame_l = _make_flame_particles()
	flame_l.position = Vector3(-0.48, 0.78, -2.35)
	body_pivot.add_child(flame_l)
	flame_r = _make_flame_particles()
	flame_r.position = Vector3(0.48, 0.78, -2.35)
	body_pivot.add_child(flame_r)

	dust_p = _make_dust_particles()
	dust_p.position = Vector3(0.0, 0.3, -1.6)
	hero.add_child(dust_p)

	confetti_p = _make_confetti_particles()
	add_child(confetti_p)

	_build_beacon_and_crumbs()
	_build_mission_targets()
	hero.position = pos
	cam.position = pos + Vector3(0, 7.5, 16.0)
	_emit_hud()
	G.say(str(mission.title))

func _make_flame_particles() -> CPUParticles3D:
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
	grad.add_point(0.35, Color(1.0, 0.85, 0.20, 0.95))
	grad.set_color(1, Color(1.0, 0.30, 0.08, 0.0))
	p.color_ramp = grad
	var sm := SphereMesh.new()
	sm.radius = 0.30; sm.height = 0.60; sm.radial_segments = 8; sm.rings = 4
	var mat := StandardMaterial3D.new()
	mat.vertex_color_use_as_albedo = true
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.emission_enabled = true
	mat.emission = Color(1.0, 0.72, 0.22)
	mat.emission_energy_multiplier = 2.4
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	sm.material = mat
	p.mesh = sm
	return p

func _make_dust_particles() -> CPUParticles3D:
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
	p.scale_amount_max = 0.60
	var sm := SphereMesh.new()
	sm.radius = 0.34; sm.height = 0.68; sm.radial_segments = 8; sm.rings = 4
	var mat := StandardMaterial3D.new()
	var col := Color(0.95, 0.84, 0.62, 0.55)
	if str(world_def.id) == "arizona": col = Color(0.92, 0.56, 0.36, 0.58)
	elif str(world_def.id) == "space": col = Color(0.76, 0.78, 0.94, 0.55)
	mat.albedo_color = col
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	sm.material = mat
	p.mesh = sm
	return p

func _make_confetti_particles() -> CPUParticles3D:
	var p := CPUParticles3D.new()
	p.amount = 36
	p.lifetime = 1.35
	p.one_shot = true
	p.explosiveness = 0.92
	p.emitting = false
	p.direction = Vector3(0, 1, 0)
	p.spread = 68.0
	p.initial_velocity_min = 7.5
	p.initial_velocity_max = 14.5
	p.gravity = Vector3(0, -14.0, 0)
	p.scale_amount_min = 0.25
	p.scale_amount_max = 0.52
	p.hue_variation_min = -1.0
	p.hue_variation_max = 1.0
	var bm := BoxMesh.new()
	bm.size = Vector3(0.42, 0.42, 0.08)
	var mat := StandardMaterial3D.new()
	mat.albedo_color = Color(1.0, 0.45, 0.68)
	mat.vertex_color_use_as_albedo = true
	mat.emission_enabled = true
	mat.emission = Color(1.0, 0.85, 0.4)
	mat.emission_energy_multiplier = 0.9
	bm.material = mat
	p.mesh = bm
	return p

func burst_confetti(at: Vector3) -> void:
	confetti_p.position = at + Vector3(0, 1.8, 0)
	confetti_p.restart()
	confetti_p.emitting = true

func _build_beacon_and_crumbs() -> void:
	beacon = Node3D.new()
	var bmat := StandardMaterial3D.new()
	bmat.albedo_color = Color(0.25, 0.94, 1.0, 0.24)
	bmat.emission_enabled = true
	bmat.emission = Color(0.25, 0.94, 1.0)
	bmat.emission_energy_multiplier = 2.0
	bmat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	bmat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	bmat.cull_mode = BaseMaterial3D.CULL_DISABLED
	var cyl := CylinderMesh.new()
	cyl.top_radius = 1.1; cyl.bottom_radius = 2.0; cyl.height = 24.0; cyl.cap_top = false; cyl.cap_bottom = false
	cyl.material = bmat
	var bmi := MeshInstance3D.new()
	bmi.mesh = cyl; bmi.position.y = 12.0
	beacon.add_child(bmi)

	var rmat := StandardMaterial3D.new()
	rmat.albedo_color = Color(1.0, 0.88, 0.22)
	rmat.emission_enabled = true; rmat.emission = Color(1.0, 0.84, 0.15); rmat.emission_energy_multiplier = 2.4
	var tm := TorusMesh.new()
	tm.inner_radius = 2.4; tm.outer_radius = 2.8; tm.material = rmat
	var rmi := MeshInstance3D.new()
	rmi.mesh = tm; rmi.position.y = 0.4
	beacon.add_child(rmi)
	add_child(beacon)

	var cmat := StandardMaterial3D.new()
	cmat.albedo_color = Color(1.0, 0.92, 0.35)
	cmat.emission_enabled = true; cmat.emission = Color(1.0, 0.85, 0.22); cmat.emission_energy_multiplier = 2.2
	var sm := SphereMesh.new()
	sm.radius = 0.36; sm.height = 0.72; sm.material = cmat
	for i in 8:
		var m := MeshInstance3D.new()
		m.mesh = sm
		add_child(m)
		crumbs.append(m)

func _build_mission_targets() -> void:
	var kind: String = mission.kind
	if kind == "rescue":
		var tp: Vector2 = mission.target
		var baby := G.load_model(str(mission.model))
		baby.scale = Vector3.ONE * (1.05 if str(mission.model) == "giraffe" else 1.25)
		baby.position = Vector3(tp.x, world.height_at(tp.x, tp.y), tp.y)
		add_child(baby)
		targets.append({ "node": baby, "pos": tp, "got": false })
		var hp: Vector2 = mission.home
		for sx in [-2.0, 2.0]:
			var par := G.load_model(str(mission.model))
			par.scale = Vector3.ONE * (1.35 if str(mission.model) == "giraffe" else 1.55)
			par.position = Vector3(hp.x + sx, world.height_at(hp.x + sx, hp.y - 1.5), hp.y - 1.5)
			add_child(par)
	elif kind == "prize":
		var tp: Vector2 = mission.target
		var crate := G.load_model("prize_crate")
		crate.scale = Vector3.ONE * 1.55
		crate.position = Vector3(tp.x, world.height_at(tp.x, tp.y), tp.y)
		add_child(crate)
		targets.append({ "node": crate, "pos": tp, "got": false })
	elif kind == "parade":
		for sp in mission.spots:
			var f := G.load_model(str(mission.model))
			f.scale = Vector3.ONE * (1.45 if str(mission.model) == "crystal" else 1.25)
			f.position = Vector3(sp.x, world.height_at(sp.x, sp.y), sp.y)
			add_child(f)
			targets.append({ "node": f, "pos": sp, "got": false })
	elif kind == "launch":
		var tp: Vector2 = mission.target
		targets.append({ "node": world.pad_rocket, "pos": tp, "got": false })
	elif kind == "flight":
		var tp: Vector2 = mission.target
		targets.append({ "node": world.pad_plane, "pos": tp, "got": false })

func _active_goal() -> Vector3:
	if str(mission.kind) == "rescue" and stage == "return":
		var hp: Vector2 = mission.home
		return Vector3(hp.x, world.height_at(hp.x, hp.y), hp.y + 3.0)
	var best_d := 1e9
	var best_v := Vector3(0, -999, 0)
	for tg in targets:
		if tg.got:
			continue
		var tp: Vector2 = tg.pos
		var d := Vector2(tp.x - pos.x, tp.y - pos.z).length()
		if d < best_d:
			best_d = d
			best_v = Vector3(tp.x, world.height_at(tp.x, tp.y), tp.y)
	return best_v

func do_hop() -> void:
	if done:
		return
	if hop_y <= 0.12:
		vy = 14.5 if str(world_def.id) == "space" else 13.0
		squash = 1.26
		G.play_sfx("hop")
	else:
		G.play_sfx("toot")
	if G.is_sophie():
		boost_t = maxf(boost_t, 1.6)
	burst_confetti(pos)

func do_boost() -> void:
	if done:
		return
	boost_t = 2.6
	G.play_sfx("boost")
	burst_confetti(pos)

func _emit_hud() -> void:
	var tot := targets.size()
	var got := 0
	for tg in targets:
		if tg.got:
			got += 1
	var lbl := str(mission.title)
	if str(mission.kind) == "rescue" and stage == "return":
		lbl = "HOME: Bring %s to Mommy & Daddy!" % str(mission.label)
	elif str(mission.kind) == "parade":
		lbl = "%s: %d / %d" % [str(mission.label), got, tot]
	hud_changed.emit(lbl, int(G.save.stars.get(G.profile, 0)))

func _process(dt: float) -> void:
	dt = minf(dt, 0.05)
	t += dt
	if _ramp_cd > 0.0:
		_ramp_cd -= dt
	world.tick(dt)

	var goal := _active_goal()
	var has_goal := goal.y > -500.0 and not done

	var steer := touch_steer
	var throttle := touch_throttle
	if absf(steer) < 0.05:
		steer = Input.get_axis("left", "right")
	if absf(throttle) < 0.05:
		throttle = Input.get_axis("down", "up")

	if G.is_sophie() and has_goal:
		var want_yaw := atan2(goal.x - pos.x, goal.z - pos.z)
		var diff := wrapf(want_yaw - yaw, -PI, PI)
		steer = clampf(diff * 1.9, -1.0, 1.0)
		throttle = 0.78
	elif not G.is_sophie() and not done:
		if boost_t > 0.0 and throttle <= 0.0:
			throttle = 1.0
		if absf(steer) > 0.1 and absf(throttle) < 0.05:
			throttle = 0.62

	if boost_t > 0.0:
		boost_t -= dt

	var max_sp := (16.5 if G.is_sophie() else 23.5) * (1.48 if boost_t > 0.0 else 1.0)
	var tgt_sp := 0.0 if done else throttle * max_sp
	speed = lerpf(speed, tgt_sp, minf(1.0, dt * 5.2))
	steer_vis = lerpf(steer_vis, steer, minf(1.0, dt * 10.0))

	var turn_rate := 2.45 * (1.0 if speed >= -0.5 else -1.0)
	yaw -= steer * turn_rate * dt

	var nx := pos.x + sin(yaw) * speed * dt
	var nz := pos.z + cos(yaw) * speed * dt
	var nr := Vector2(nx, nz).length()
	if nr < 82.0:
		var ny := world.height_at(nx, nz)
		if float(world_def.water_y) < -50.0 or ny > float(world_def.water_y) - 0.1:
			pos.x = nx
			pos.z = nz
		else:
			pos.x *= 0.985
			pos.z *= 0.985
	else:
		pos.x = (nx / nr) * 81.5
		pos.z = (nz / nr) * 81.5

	# Check Beach Buggy 2 Jump Ramps & Glowing Boost Pads!
	if _ramp_cd <= 0.0 and speed > 6.0:
		for rp in world.ramps:
			if Vector2(rp.pos.x - pos.x, rp.pos.z - pos.z).length() < 4.8 and hop_y < 1.2:
				vy = 16.5 if str(world_def.id) == "space" else 15.2
				boost_t = maxf(boost_t, 1.8)
				squash = 1.3
				_ramp_cd = 1.2
				G.play_sfx("boost", 1.15)
				burst_confetti(pos)
	for bp in world.boost_pads:
		if Vector2(bp.pos.x - pos.x, bp.pos.z - pos.z).length() < 4.2 and boost_t < 1.8:
			boost_t = 2.4
			G.play_sfx("boost")

	# Vertical spring/hop gravity
	vy -= float(world_def.gravity) * dt
	hop_y += vy * dt
	if hop_y <= 0.0:
		if vy < -4.0:
			squash = 0.80
		hop_y = 0.0
		vy = 0.0
	squash = lerpf(squash, 1.0, minf(1.0, dt * 10.0))

	var gy := world.height_at(pos.x, pos.z)
	pos.y = gy + hop_y

	# Terrain slope pitch & Beach Buggy body roll!
	var fwd_y := world.height_at(pos.x + sin(yaw) * 2.0, pos.z + cos(yaw) * 2.0)
	var slope_pitch := clampf(-atan2(fwd_y - gy, 2.0) - clampf(vy * 0.025, -0.35, 0.35), -0.45, 0.45)

	hero.position = pos
	hero.rotation = Vector3(slope_pitch, yaw, -steer_vis * 0.14 * minf(1.0, absf(speed) / 14.0))
	var bob := sin(t * 16.0) * 0.035 if absf(speed) > 1.0 and hop_y <= 0.05 else 0.0
	body_pivot.scale = Vector3(1.0 / sqrt(squash), squash + bob, 1.0 / sqrt(squash))

	# Spin all 4 Blender wheels & steer front wheels!
	wheel_spin += speed * dt * 1.45
	for w in wheels:
		w.rotation.x = wheel_spin
	for fw in front_wheels:
		fw.rotation.y = -steer_vis * 0.42

	if hero_bunny:
		hero_bunny.position.y = 1.16 + sin(t * 7.5) * 0.05
		hero_bunny.rotation.y = -steer_vis * 0.5
	if hero_turtle:
		hero_turtle.position.y = 1.20 + cos(t * 7.0) * 0.05
		hero_turtle.rotation.y = -steer_vis * 0.5

	# Turbo flames & tire sand spray!
	var flaming := boost_t > 0.0 or speed > 18.0
	flame_l.emitting = flaming
	flame_r.emitting = flaming
	dust_p.emitting = absf(speed) > 5.0 and hop_y <= 0.1

	# Collect golden star coins!
	for c in world.coins:
		if not c.active:
			continue
		if Vector2(c.pos.x - pos.x, c.pos.z - pos.z).length() < 4.5:
			c.active = false
			c.node.visible = false
			c.respawn = 16.0
			G.add_stars(1)
			G.play_sfx("sparkle", 0.95 + fmod(t, 0.3))
			_emit_hud()

	# Parade breadcrumb trail
	if trail.is_empty() or trail[0].distance_to(pos) > 1.5:
		trail.push_front(pos)
		if trail.size() > 64:
			trail.resize(64)
	for idx in followers.size():
		var f := followers[idx]
		var ti := mini(trail.size() - 1, (idx + 1) * 4)
		var tp := trail[ti]
		f.position = f.position.lerp(tp, minf(1.0, dt * 7.5))
		f.position.y = world.height_at(f.position.x, f.position.z) + absf(sin(t * 6.5 + idx)) * 0.75
		f.rotation.y = atan2(pos.x - f.position.x, pos.z - f.position.z)

	# Animate & test mission targets
	for tg in targets:
		if tg.got:
			continue
		var tp: Vector2 = tg.pos
		if tg.node and str(mission.kind) != "launch" and str(mission.kind) != "flight":
			tg.node.rotation.y += dt * (1.3 if str(mission.kind) == "prize" else 0.75)
			tg.node.position.y = world.height_at(tp.x, tp.y) + absf(sin(t * 3.4 + tp.x)) * (1.15 if str(world_def.id) == "space" else 0.5)
		if Vector2(tp.x - pos.x, tp.y - pos.z).length() < (10.0 if (str(mission.kind) == "launch" or str(mission.kind) == "flight") else 5.8):
			_hit_target(tg)

	if str(mission.kind) == "rescue" and stage == "return" and not done:
		var hp: Vector2 = mission.home
		if Vector2(hp.x - pos.x, hp.y + 3.0 - pos.z).length() < 6.8:
			_finish("Hooray! %s is home safe!" % str(mission.label))

	# Update mission beacon & floating golden breadcrumbs
	if has_goal:
		beacon.visible = true
		beacon.position = goal
		beacon.rotation.y = t * 1.5
		for i in crumbs.size():
			var u := fmod(float(i) + fmod(t * 0.8, 1.0), float(crumbs.size())) / float(crumbs.size())
			var cx := lerpf(pos.x, goal.x, u)
			var cz := lerpf(pos.z, goal.z, u)
			crumbs[i].visible = true
			crumbs[i].position = Vector3(cx, world.height_at(cx, cz) + 1.3 + sin(t * 4.5 + i) * 0.25, cz)
	else:
		beacon.visible = false
		for c in crumbs:
			c.visible = false

	# Beach Buggy 2 dynamic chase camera + Speed FOV kick!
	var want_fov := 58.0 + clampf(absf(speed) / 28.0, 0.0, 1.0) * 8.0 + (7.5 if boost_t > 0.0 else 0.0)
	cam.fov = lerpf(cam.fov, want_fov, minf(1.0, dt * 5.0))
	var back_d := 13.8 + (2.0 if boost_t > 0.0 else 0.0)
	var cam_tgt := Vector3(
		pos.x - sin(yaw) * back_d,
		gy + 6.4 + hop_y * 0.42,
		pos.z - cos(yaw) * back_d
	)
	cam.position = cam.position.lerp(cam_tgt, minf(1.0, dt * 5.8))
	var look_pt := Vector3(pos.x + sin(yaw) * 7.0, pos.y + 2.1, pos.z + cos(yaw) * 7.0)
	cam.look_at(look_pt, Vector3.UP)

func _hit_target(tg: Dictionary) -> void:
	tg.got = true
	burst_confetti(pos)
	G.play_sfx("sparkle", 1.1)
	var kind: String = mission.kind
	if kind == "rescue":
		stage = "return"
		if tg.node:
			tg.node.get_parent().remove_child(tg.node)
			tg.node.position = Vector3(0.0, 1.38, -1.22)
			tg.node.scale *= 0.52
			tg.node.rotation = Vector3.ZERO
			body_pivot.add_child(tg.node)
		G.play_sfx("fanfare")
		G.say("Yay! You found %s! Let's race them home!" % str(mission.label))
		_emit_hud()
	elif kind == "prize":
		if tg.node:
			tg.node.visible = false
		_finish("Woohoo! You popped the %s!" % str(mission.label))
	elif kind == "parade":
		if str(mission.model) == "crystal":
			if tg.node:
				tg.node.visible = false
		elif tg.node:
			followers.append(tg.node)
		_emit_hud()
		var rem := 0
		for x in targets:
			if not x.got:
				rem += 1
		if rem == 0:
			_finish("Awesome! What a fun %s!" % str(mission.label))
		else:
			G.play_sfx("toot")
	elif kind == "launch":
		done = true
		launch_requested.emit()
	elif kind == "flight":
		done = true
		flight_requested.emit()

func _finish(msg: String) -> void:
	if done:
		return
	done = true
	burst_confetti(pos)
	G.play_sfx("fanfare")
	G.say(msg, true)
	await get_tree().create_timer(1.15).timeout
	if is_inside_tree():
		mission_done.emit(msg)
