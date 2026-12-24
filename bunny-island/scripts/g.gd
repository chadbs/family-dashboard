extends Node
## Globals: the save file, who is playing, input actions, and the voice.

const SAVE_PATH := "user://save.json"

# Who is playing. "little" = Sophie (2): the train drives and steers itself,
# every button toots. "big" = Addison (4): she picks the way at switches
# (with a sparkly hint) and the speed. "grown" = no hints, faster.
var player := "big"

var save := {
	"stars": 0,          # deliveries made, ever; the island grows with them
	"paint": 0,          # engine colour index
	"voice": true,
	"music": true,
	"photos": 0,
}

var voice_index := {}      # spoken text -> res:// mp3 recorded with the family voice
var _voice_player: AudioStreamPlayer
var _tts_voice := ""
var _last_line := ""
var _last_line_t := -10.0

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	_setup_input()
	load_save()
	_voice_player = AudioStreamPlayer.new()
	_voice_player.bus = "Master"
	_voice_player.volume_db = 1.0
	add_child(_voice_player)
	var f := FileAccess.open("res://voice/index.json", FileAccess.READ)
	if f:
		var d = JSON.parse_string(f.get_as_text())
		if d is Dictionary:
			voice_index = d
	if DisplayServer.has_feature(DisplayServer.FEATURE_TEXT_TO_SPEECH):
		var voices := DisplayServer.tts_get_voices_for_language("en")
		if voices.size() > 0:
			_tts_voice = voices[0]

# ---------------------------------------------------------------- input

func _add_key(action: String, keys: Array) -> void:
	for k in keys:
		var e := InputEventKey.new()
		e.physical_keycode = k
		InputMap.action_add_event(action, e)
		var e2 := InputEventKey.new()
		e2.keycode = k
		InputMap.action_add_event(action, e2)

func _add_pad(action: String, buttons: Array) -> void:
	for b in buttons:
		var e := InputEventJoypadButton.new()
		e.button_index = b
		e.device = -1
		InputMap.action_add_event(action, e)

func _add_axis(action: String, axis: int, dir: float) -> void:
	var e := InputEventJoypadMotion.new()
	e.axis = axis
	e.axis_value = dir
	e.device = -1
	InputMap.action_add_event(action, e)

func _setup_input() -> void:
	var acts := {
		"left": [KEY_LEFT, KEY_A],
		"right": [KEY_RIGHT, KEY_D],
		"up": [KEY_UP, KEY_W],
		"down": [KEY_DOWN, KEY_S],
		"ok": [KEY_ENTER, KEY_KP_ENTER, KEY_SPACE, KEY_Z, KEY_MEDIAPLAY],
		"back": [KEY_ESCAPE, KEY_BACKSPACE, KEY_P, KEY_BACK],
		"cam": [KEY_C, KEY_Y, KEY_MENU, KEY_MEDIAPREVIOUS],
		"turbo": [KEY_X, KEY_SHIFT, KEY_MEDIANEXT],
	}
	for a in acts:
		if not InputMap.has_action(a):
			InputMap.add_action(a, 0.45)
		_add_key(a, acts[a])
	_add_pad("left", [JOY_BUTTON_DPAD_LEFT])
	_add_pad("right", [JOY_BUTTON_DPAD_RIGHT])
	_add_pad("up", [JOY_BUTTON_DPAD_UP])
	_add_pad("down", [JOY_BUTTON_DPAD_DOWN])
	_add_pad("ok", [JOY_BUTTON_A, JOY_BUTTON_LEFT_STICK, JOY_BUTTON_RIGHT_STICK])
	_add_pad("back", [JOY_BUTTON_B, JOY_BUTTON_START, JOY_BUTTON_BACK])
	_add_pad("cam", [JOY_BUTTON_Y, JOY_BUTTON_LEFT_SHOULDER])
	_add_pad("turbo", [JOY_BUTTON_X, JOY_BUTTON_RIGHT_SHOULDER])
	_add_axis("left", JOY_AXIS_LEFT_X, -1.0)
	_add_axis("right", JOY_AXIS_LEFT_X, 1.0)
	_add_axis("up", JOY_AXIS_LEFT_Y, -1.0)
	_add_axis("down", JOY_AXIS_LEFT_Y, 1.0)
	_add_axis("turbo", JOY_AXIS_TRIGGER_RIGHT, 1.0)

# ---------------------------------------------------------------- save

func load_save() -> void:
	var f := FileAccess.open(SAVE_PATH, FileAccess.READ)
	if not f:
		return
	var d = JSON.parse_string(f.get_as_text())
	if d is Dictionary:
		for k in d:
			save[k] = d[k]

func write_save() -> void:
	var f := FileAccess.open(SAVE_PATH, FileAccess.WRITE)
	if f:
		f.store_string(JSON.stringify(save))

# ---------------------------------------------------------------- voice

## Say a line. Recorded lines use the family voice (the same "Jessica" clips
## the web game ships); anything else falls back to the device's own voice.
func say(text: String, force := false) -> void:
	if not save.voice:
		return
	var now := Time.get_ticks_msec() / 1000.0
	if text == _last_line and now - _last_line_t < 4.0 and not force:
		return
	_last_line = text
	_last_line_t = now
	if voice_index.has(text):
		var s = load("res://voice/" + str(voice_index[text]))
		if s:
			_voice_player.stream = s
			_voice_player.play()
			_hush_tts()
			return
	if _tts_voice != "":
		_voice_player.stop()
		_hush_tts()
		DisplayServer.tts_speak(text, _tts_voice, 80, 1.15, 1.05)
		_tts_used = true

## The first words a device voice says can hold the game up for half a second,
## so it says a silent one behind the title.
func wake_voice() -> void:
	if save.voice and _tts_voice != "":
		DisplayServer.tts_speak("a", _tts_voice, 0)

var _tts_used := false

## Stopping the device voice can hold the whole game up for a quarter of a
## second, so only do it when that voice is really talking.
func _hush_tts() -> void:
	if _tts_used and DisplayServer.tts_is_speaking():
		DisplayServer.tts_stop()
	_tts_used = false

func is_speaking() -> bool:
	return _voice_player.playing or (_tts_used and DisplayServer.tts_is_speaking())

func little() -> bool:
	return player == "little"

func grown() -> bool:
	return player == "grown"

var _slice_end := -1.0

## Play just a piece of a recorded line (for the rocket countdown, so each
## spoken number lands with the number on screen).
func say_slice(text: String, offset: float, dur: float) -> void:
	if not save.voice or not voice_index.has(text):
		return
	var s = load("res://voice/" + str(voice_index[text]))
	if s == null:
		return
	_voice_player.stream = s
	_voice_player.play(offset)
	_slice_end = Time.get_ticks_msec() / 1000.0 + dur

func _process(_dt: float) -> void:
	if _slice_end > 0.0 and Time.get_ticks_msec() / 1000.0 >= _slice_end:
		_slice_end = -1.0
		_voice_player.stop()

## Lighter graphics on the Shield, phones and the web build.
func low() -> bool:
	return OS.has_feature("mobile") or OS.has_feature("web") or "--low" in OS.get_cmdline_user_args()

## Saved start-up work (the ground and tree meshes) lives in res://baked/.
## tools/bake.sh rebuilds it on the PC; the game itself never does.
func baking() -> bool:
	for a in OS.get_cmdline_user_args():
		if a.begins_with("--bake"):
			return true
	return false
