extends Node
## Globals for Bunny Buggy World: Shield TV/gamepad/keyboard input, Addie & Sophie profiles,
## persistent save, calm TTS voice, warm synthesized WAV SFX & world melodies, and world definitions.

const SAVE_PATH := "user://bunny_buggy_save.json"

var profile := "addie" # "addie" (age 4) or "sophie" (age 2)
var save := {
	"profile": "addie",
	"stars": { "addie": 0, "sophie": 0 },
	"done": { "addie": {}, "sophie": {} },
	"rocket_paint": 0,
	"plane_paint": 0,
	"music": true,
	"sfx": true,
	"voice": true,
}

var _tts_voice := ""
var _last_say := ""
var _last_say_t := -10.0
var _sfx_cache := {}
var _music_player: AudioStreamPlayer
var _sfx_players: Array[AudioStreamPlayer] = []
var _sfx_idx := 0
var _music_song := ""
var _music_step := 0
var _music_acc := 0.0
var _note_cache := {}

const WORLDS := [
	{
		"id": "florida",
		"name": "Florida",
		"subtitle": "Space Coast & Turtle Beach",
		"tag": "BEACH & ROCKET",
		"card": "res://assets/art/card_florida.jpg",
		"sat": { "lat": 28.573, "lon": -80.649, "zoom": 13 },
		"water_y": 0.0,
		"gravity": 30.0,
		"vehicle": "buggy",
		"sky": "day",
		"missions": [
			{ "id": "fl_turtle", "kind": "rescue", "tag": "TURTLE", "model": "turtle", "label": "Baby Sea Turtle", "title": "Help Baby Sea Turtle Home!", "home": Vector2(-12, 10), "target": Vector2(40, 18) },
			{ "id": "fl_parade", "kind": "parade", "tag": "FLAMINGO", "model": "flamingo", "label": "Pink Flamingos", "title": "Start a Flamingo Beach Parade!", "home": Vector2(-12, 10), "spots": [Vector2(36, -14), Vector2(44, 12), Vector2(24, 38)] },
			{ "id": "fl_prize",  "kind": "prize",  "tag": "PRIZE", "model": "prize_crate", "label": "Beach Treasure", "title": "Pop the Palm Cove Prize Chest!", "home": Vector2(-12, 10), "target": Vector2(-38, 32) },
			{ "id": "fl_rocket", "kind": "launch", "tag": "ROCKET", "model": "rocket", "label": "Space Rocket", "title": "Drive to the Launchpad & Blast Off!", "home": Vector2(-12, 10), "target": Vector2(-32, -38) },
		],
	},
	{
		"id": "michigan",
		"name": "Michigan",
		"subtitle": "Great Lakes & Cherry Dunes",
		"tag": "LIGHTHOUSE",
		"card": "res://assets/art/card_michigan.jpg",
		"sat": { "lat": 44.872, "lon": -86.058, "zoom": 13 },
		"water_y": 0.0,
		"gravity": 30.0,
		"vehicle": "buggy",
		"sky": "day",
		"missions": [
			{ "id": "mi_bunny",  "kind": "rescue", "tag": "BUNNY", "model": "bunny", "label": "Baby Bunny", "title": "Find Baby Bunny by the Dunes!", "home": Vector2(0, 4), "target": Vector2(-38, -24) },
			{ "id": "mi_prize",  "kind": "prize",  "tag": "PRIZE", "model": "prize_crate", "label": "Lighthouse Prize", "title": "Open the Lighthouse Treasure!", "home": Vector2(0, 4), "target": Vector2(30, -44) },
			{ "id": "mi_parade", "kind": "parade", "tag": "TURTLES", "model": "turtle", "label": "Lake Turtles", "title": "Great Lakes Turtle Parade!", "home": Vector2(0, 4), "spots": [Vector2(-28, 24), Vector2(18, 36), Vector2(40, -6)] },
		],
	},
	{
		"id": "arizona",
		"name": "Arizona",
		"subtitle": "Red Rock Canyon & Oasis",
		"tag": "CANYON ARCH",
		"card": "res://assets/art/card_arizona.jpg",
		"sat": { "lat": 36.998, "lon": -110.098, "zoom": 13 },
		"water_y": -0.2,
		"gravity": 30.0,
		"vehicle": "buggy",
		"sky": "sunset",
		"missions": [
			{ "id": "az_giraffe", "kind": "rescue", "tag": "GIRAFFE", "model": "giraffe", "label": "Baby Giraffe", "title": "Find Baby Giraffe by the Arch!", "home": Vector2(0, 16), "target": Vector2(32, -36) },
			{ "id": "az_prize",   "kind": "prize",  "tag": "PRIZE", "model": "prize_crate", "label": "Canyon Treasure", "title": "Open the Oasis Prize Chest!", "home": Vector2(0, 16), "target": Vector2(-36, -20) },
			{ "id": "az_parade",  "kind": "parade", "tag": "BUNNIES", "model": "bunny", "label": "Desert Bunnies", "title": "Canyon Bunny Parade!", "home": Vector2(0, 16), "spots": [Vector2(-30, 22), Vector2(30, 26), Vector2(4, -44)] },
		],
	},
	{
		"id": "colorado",
		"name": "Colorado",
		"subtitle": "Fly to Grandma, Grandpa & Cousins!",
		"tag": "AIRPLANE",
		"card": "res://assets/art/card_colorado.jpg",
		"sat": { "lat": 39.606, "lon": -106.355, "zoom": 12 },
		"water_y": -0.15,
		"gravity": 30.0,
		"vehicle": "buggy",
		"sky": "day",
		"missions": [
			{ "id": "co_flight",  "kind": "flight", "tag": "AIRPLANE", "model": "airplane", "label": "Grandma, Grandpa & Cousins", "title": "Fly to Colorado to See Grandma, Grandpa & Cousins!", "home": Vector2(0, 10), "target": Vector2(26, -34) },
			{ "id": "co_cousins", "kind": "parade", "tag": "COUSINS",  "model": "bunny", "label": "Colorado Cousins", "title": "Play Tag with Your Cousins in the Meadow!", "home": Vector2(0, 10), "spots": [Vector2(-30, 18), Vector2(28, 22), Vector2(10, -28)] },
			{ "id": "co_grandma", "kind": "prize",  "tag": "CABIN",    "model": "prize_crate", "label": "Grandma & Grandpa's Surprise", "title": "Open Grandma & Grandpa's Cabin Surprise!", "home": Vector2(0, 10), "target": Vector2(-18, -22) },
		],
	},
	{
		"id": "space",
		"name": "Space",
		"subtitle": "Rocket Launch, Orbit & Moon",
		"tag": "MOON BASE",
		"card": "res://assets/art/card_space.jpg",
		"sat": { "lat": 28.573, "lon": -80.649, "zoom": 5 },
		"water_y": -999.0,
		"gravity": 13.5,
		"vehicle": "moon_rover",
		"sky": "space",
		"missions": [
			{ "id": "sp_crystals", "kind": "parade", "tag": "CRYSTALS", "model": "crystal", "label": "Star Crystals", "title": "Collect 3 Glowing Moon Crystals!", "home": Vector2(0, 12), "spots": [Vector2(-30, -22), Vector2(34, -18), Vector2(6, -46)] },
			{ "id": "sp_turtle",   "kind": "rescue", "tag": "TURTLE", "model": "turtle", "label": "Space Turtle", "title": "Rescue the Floating Space Turtle!", "home": Vector2(0, 12), "target": Vector2(36, 22) },
			{ "id": "sp_prize",    "kind": "prize",  "tag": "PRIZE", "model": "prize_crate", "label": "Starlight Chest", "title": "Pop the Crater Prize Chest!", "home": Vector2(0, 12), "target": Vector2(-36, 26) },
			{ "id": "sp_launch",   "kind": "launch", "tag": "ROCKET", "model": "rocket", "label": "Moon Rocket", "title": "Blast Off & Parachute Home!", "home": Vector2(0, 12), "target": Vector2(0, -30) },
		],
	},
]

const SONGS := {
	"menu":     { "step": 0.28, "notes": [60, 64, 67, 72, 67, 64, 62, 67, 65, 69, 72, 69, 67, 64, 62, 60] },
	"florida":  { "step": 0.25, "notes": [60, 64, 67, 69, 72, 69, 67, 64, 65, 69, 72, 74, 72, 69, 67, 64] },
	"michigan": { "step": 0.27, "notes": [62, 66, 69, 74, 71, 69, 66, 69, 67, 71, 74, 71, 69, 66, 64, 62] },
	"arizona":  { "step": 0.29, "notes": [64, 67, 71, 74, 71, 67, 69, 71, 67, 64, 62, 67, 69, 67, 64, 62] },
	"colorado": { "step": 0.26, "notes": [65, 69, 72, 77, 74, 72, 69, 72, 67, 70, 74, 72, 69, 67, 65, 60] },
	"space":    { "step": 0.32, "notes": [72, 76, 79, 84, 79, 76, 74, 79, 76, 81, 84, 81, 79, 76, 74, 72] },
}

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	_setup_input()
	load_save()
	profile = str(save.get("profile", "addie"))
	if DisplayServer.has_feature(DisplayServer.FEATURE_TEXT_TO_SPEECH):
		var vs := DisplayServer.tts_get_voices_for_language("en")
		if vs.size() > 0:
			_tts_voice = vs[0]
	_music_player = AudioStreamPlayer.new()
	_music_player.volume_db = -14.0
	add_child(_music_player)
	for i in 6:
		var p := AudioStreamPlayer.new()
		p.volume_db = -5.0
		add_child(p)
		_sfx_players.append(p)
	_build_sfx()

func _process(dt: float) -> void:
	if not save.music or _music_song == "" or not SONGS.has(_music_song):
		return
	var spec: Dictionary = SONGS[_music_song]
	_music_acc += dt
	if _music_acc >= spec.step:
		_music_acc -= spec.step
		var notes: Array = spec.notes
		var midi: int = notes[_music_step % notes.size()]
		_music_step += 1
		if not _note_cache.has(midi):
			var freq := 440.0 * pow(2.0, float(midi - 69) / 12.0)
			_note_cache[midi] = _synth_tone(freq, freq * 1.003, 0.24, 0.22, true)
		_music_player.stream = _note_cache[midi]
		_music_player.play()

func play_music(song_id: String) -> void:
	if _music_song == song_id:
		return
	_music_song = song_id
	_music_step = 0
	_music_acc = 0.0

func _setup_input() -> void:
	var keys := {
		"left": [KEY_LEFT, KEY_A],
		"right": [KEY_RIGHT, KEY_D],
		"up": [KEY_UP, KEY_W],
		"down": [KEY_DOWN, KEY_S],
		"ok": [KEY_ENTER, KEY_KP_ENTER, KEY_SPACE, KEY_Z, KEY_MEDIAPLAY],
		"back": [KEY_ESCAPE, KEY_BACKSPACE, KEY_P, KEY_BACK],
		"boost": [KEY_X, KEY_SHIFT, KEY_MEDIANEXT],
		"spyglass": [KEY_C, KEY_M, KEY_MENU, KEY_MEDIAPREVIOUS],
	}
	for act in keys:
		if not InputMap.has_action(act):
			InputMap.add_action(act, 0.35)
		for k in keys[act]:
			var e := InputEventKey.new()
			e.keycode = k
			InputMap.action_add_event(act, e)
	_add_pad("left", [JOY_BUTTON_DPAD_LEFT])
	_add_pad("right", [JOY_BUTTON_DPAD_RIGHT])
	_add_pad("up", [JOY_BUTTON_DPAD_UP])
	_add_pad("down", [JOY_BUTTON_DPAD_DOWN])
	_add_pad("ok", [JOY_BUTTON_A])
	_add_pad("back", [JOY_BUTTON_B, JOY_BUTTON_START])
	_add_pad("boost", [JOY_BUTTON_X, JOY_BUTTON_RIGHT_SHOULDER])
	_add_pad("spyglass", [JOY_BUTTON_Y, JOY_BUTTON_LEFT_SHOULDER])
	_add_axis("left", JOY_AXIS_LEFT_X, -1.0)
	_add_axis("right", JOY_AXIS_LEFT_X, 1.0)
	_add_axis("up", JOY_AXIS_LEFT_Y, -1.0)
	_add_axis("down", JOY_AXIS_LEFT_Y, 1.0)
	_add_axis("boost", JOY_AXIS_TRIGGER_RIGHT, 1.0)

func _add_pad(act: String, btns: Array) -> void:
	for b in btns:
		var e := InputEventJoypadButton.new()
		e.button_index = b
		e.device = -1
		InputMap.action_add_event(act, e)

func _add_axis(act: String, axis: int, val: float) -> void:
	var e := InputEventJoypadMotion.new()
	e.axis = axis
	e.axis_value = val
	e.device = -1
	InputMap.action_add_event(act, e)

func is_sophie() -> bool:
	return profile == "sophie"

func world_by_id(id: String) -> Dictionary:
	for w in WORLDS:
		if w.id == id:
			return w
	return WORLDS[0]

func add_stars(n: int) -> void:
	save.stars[profile] = int(save.stars.get(profile, 0)) + n
	write_save()

func mark_done(mid: String) -> void:
	if not save.done.has(profile):
		save.done[profile] = {}
	var first: bool = not save.done[profile].has(mid)
	save.done[profile][mid] = true
	add_stars(3 if first else 1)

func load_save() -> void:
	var f := FileAccess.open(SAVE_PATH, FileAccess.READ)
	if not f:
		return
	var d = JSON.parse_string(f.get_as_text())
	if d is Dictionary:
		for k in d:
			save[k] = d[k]

func write_save() -> void:
	save["profile"] = profile
	var f := FileAccess.open(SAVE_PATH, FileAccess.WRITE)
	if f:
		f.store_string(JSON.stringify(save))

func say(text: String, force := false) -> void:
	if not save.voice or text.is_empty():
		return
	var now := Time.get_ticks_msec() / 1000.0
	if not force and text == _last_say and now - _last_say_t < 4.5:
		return
	_last_say = text
	_last_say_t = now
	if _tts_voice != "":
		DisplayServer.tts_stop()
		DisplayServer.tts_speak(text, _tts_voice, 82, 1.14, 1.02)

func stop_voice() -> void:
	if _tts_voice != "":
		DisplayServer.tts_stop()

# ------------------------------------------------------------------ procedural warm SFX

func _synth_tone(f0: float, f1: float, dur: float, amp := 0.35, warm := false) -> AudioStreamWAV:
	var sr := 22050
	var n := int(sr * dur)
	var data := PackedByteArray()
	data.resize(n * 2)
	var phase := 0.0
	for i in n:
		var t := float(i) / float(n)
		var f := lerpf(f0, f1, t)
		phase += TAU * f / float(sr)
		var env := minf(t * 28.0, 1.0) * pow(1.0 - t, 1.7)
		var s := sin(phase)
		if warm:
			s = s * 0.78 + sin(phase * 2.0) * 0.18 + sin(phase * 0.5) * 0.12
		var v := clampi(int(s * env * amp * 32767.0), -32767, 32767)
		data[i * 2] = v & 0xFF
		data[i * 2 + 1] = (v >> 8) & 0xFF
	var w := AudioStreamWAV.new()
	w.format = AudioStreamWAV.FORMAT_16_BITS
	w.mix_rate = sr
	w.data = data
	return w

func _synth_chord(freqs: Array, dur: float, amp := 0.25) -> AudioStreamWAV:
	var sr := 22050
	var n := int(sr * dur)
	var data := PackedByteArray()
	data.resize(n * 2)
	for i in n:
		var t := float(i) / float(n)
		var env := minf(t * 24.0, 1.0) * pow(1.0 - t, 1.4)
		var s := 0.0
		for f in freqs:
			s += sin(TAU * float(f) * float(i) / float(sr))
		s /= maxf(float(freqs.size()), 1.0)
		var v := clampi(int(s * env * amp * 32767.0), -32767, 32767)
		data[i * 2] = v & 0xFF
		data[i * 2 + 1] = (v >> 8) & 0xFF
	var w := AudioStreamWAV.new()
	w.format = AudioStreamWAV.FORMAT_16_BITS
	w.mix_rate = sr
	w.data = data
	return w

func _synth_roar(dur: float) -> AudioStreamWAV:
	var sr := 22050
	var n := int(sr * dur)
	var data := PackedByteArray()
	data.resize(n * 2)
	var lp := 0.0
	var rng := RandomNumberGenerator.new()
	rng.seed = 42
	for i in n:
		var t := float(i) / float(n)
		var env := minf(t * 5.0, 1.0) * pow(1.0 - t, 0.9)
		var white := rng.randf_range(-1.0, 1.0)
		lp = lerpf(lp, white, 0.06 + t * 0.08)
		var rumble := sin(TAU * (58.0 + t * 28.0) * float(i) / float(sr)) * 0.35
		var v := clampi(int((lp * 1.9 + rumble) * env * 0.45 * 32767.0), -32767, 32767)
		data[i * 2] = v & 0xFF
		data[i * 2 + 1] = (v >> 8) & 0xFF
	var w := AudioStreamWAV.new()
	w.format = AudioStreamWAV.FORMAT_16_BITS
	w.mix_rate = sr
	w.data = data
	return w

func _build_sfx() -> void:
	_sfx_cache["click"] = _synth_tone(520.0, 740.0, 0.07, 0.32, true)
	_sfx_cache["hop"] = _synth_tone(240.0, 620.0, 0.18, 0.40, true)
	_sfx_cache["boost"] = _synth_tone(320.0, 960.0, 0.32, 0.38, true)
	_sfx_cache["toot"] = _synth_chord([392.0, 493.88, 587.33], 0.24, 0.42)
	_sfx_cache["sparkle"] = _synth_tone(880.0, 1320.0, 0.16, 0.34, true)
	_sfx_cache["shutter"] = _synth_tone(1100.0, 520.0, 0.09, 0.34, false)
	_sfx_cache["countdown"] = _synth_tone(520.0, 520.0, 0.18, 0.38, true)
	_sfx_cache["blast"] = _synth_tone(784.0, 1046.0, 0.36, 0.42, true)
	_sfx_cache["roar"] = _synth_roar(2.4)
	_sfx_cache["fanfare"] = _synth_chord([523.25, 659.25, 783.99, 1046.5], 0.55, 0.42)

func play_sfx(name: String, pitch := 1.0) -> void:
	if not save.sfx or not _sfx_cache.has(name):
		return
	var p := _sfx_players[_sfx_idx % _sfx_players.size()]
	_sfx_idx += 1
	p.stream = _sfx_cache[name]
	p.pitch_scale = pitch
	p.play()

func load_model(name: String) -> Node3D:
	var path := "res://assets/models/%s.glb" % name
	if ResourceLoader.exists(path):
		var sc: PackedScene = load(path)
		if sc:
			return sc.instantiate()
	var fallback := MeshInstance3D.new()
	fallback.mesh = SphereMesh.new()
	return fallback
