class_name Sfx
extends Node
## Every sound was synthesised by synth() (run while baking): a
## two-note steam whistle, chuffs, bells, chimes, pops, a camera click, a
## rocket rumble, and a gentle marimba tune that loops.

const RATE := 22050

var streams := {}
var pool: Array[AudioStreamPlayer] = []
var music: AudioStreamPlayer
var rumble: AudioStreamPlayer
var chuff_acc := 0.0
const NAMES := ["whistle", "chuff", "chime", "tada", "coin", "pop", "boing", "click", "bell", "whoosh", "plop", "rumble", "music"]

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	for i in 10:
		var p := AudioStreamPlayer.new()
		add_child(p)
		pool.append(p)
	for k in NAMES:
		streams[k] = load("res://baked/snd_%s.res" % k)
	rumble = AudioStreamPlayer.new()
	rumble.stream = streams.rumble
	rumble.volume_db = -6.0
	add_child(rumble)
	music = AudioStreamPlayer.new()
	music.volume_db = -13.0
	add_child(music)
	_music_ready(streams.music)

## (Baking.) Work out every sound and the tune.
func synth() -> void:
	streams.whistle = _wav(_whistle())
	streams.chuff = _wav(_chuff())
	streams.chime = _wav(_arp([1046.5, 1318.5, 1568.0], 0.09, 0.9))
	streams.tada = _wav(_arp([523.25, 659.25, 783.99, 1046.5, 1318.5], 0.08, 1.4))
	streams.coin = _wav(_arp([987.8, 1318.5], 0.06, 0.35, 0.5))
	streams.pop = _wav(_sweep(700.0, 180.0, 0.14))
	streams.boing = _wav(_sweep(180.0, 520.0, 0.25))
	streams.click = _wav(_click())
	streams.bell = _wav(_arp([1567.98, 1567.98], 0.22, 0.9))
	streams.whoosh = _wav(_whoosh(1.1))
	streams.plop = _wav(_sweep(420.0, 260.0, 0.09))
	streams.rumble = _wav(_rumble(2.0), true)
	streams.music = _make_music()

func play(name: String, vol_db := 0.0, pitch := 1.0) -> void:
	if not streams.has(name):
		return
	for p in pool:
		if not p.playing:
			p.stream = streams[name]
			p.volume_db = vol_db
			p.pitch_scale = pitch
			p.play()
			return

func set_music(on: bool) -> void:
	if on and music.stream and not music.playing:
		music.play()
	elif not on:
		music.stop()

## Chuff in time with the wheels.
func tick_train(dt: float, speed: float) -> void:
	if speed < 0.3:
		return
	chuff_acc += dt * speed * 0.42
	if chuff_acc >= 1.0:
		chuff_acc = 0.0
		play("chuff", -16.0 + minf(speed, 14.0) * 0.3, randf_range(0.92, 1.08))

# ------------------------------------------------------------------ synth

func _wav(s: PackedFloat32Array, loop := false) -> AudioStreamWAV:
	var data := PackedByteArray()
	data.resize(s.size() * 2)
	for i in s.size():
		data.encode_s16(i * 2, int(clampf(s[i], -1.0, 1.0) * 32000.0))
	var w := AudioStreamWAV.new()
	w.format = AudioStreamWAV.FORMAT_16_BITS
	w.mix_rate = RATE
	w.stereo = false
	w.data = data
	if loop:
		w.loop_mode = AudioStreamWAV.LOOP_FORWARD
		w.loop_begin = 0
		w.loop_end = s.size()
	return w

func _env(i: int, n: int, att: float, rel: float) -> float:
	var t := float(i) / RATE
	var total := float(n) / RATE
	return minf(1.0, t / att) * minf(1.0, (total - t) / rel)

func _whistle() -> PackedFloat32Array:
	var n := int(RATE * 1.1)
	var s := PackedFloat32Array()
	s.resize(n)
	var ph1 := 0.0
	var ph2 := 0.0
	var ph3 := 0.0
	var lp := 0.0
	for i in n:
		var t := float(i) / RATE
		var bend := 1.0 - 0.06 * exp(-t * 9.0)
		var vib := 1.0 + 0.004 * sin(t * 34.0)
		ph1 += TAU * 698.5 * bend * vib / RATE
		ph2 += TAU * 880.0 * bend * vib / RATE
		ph3 += TAU * 1046.5 * bend * vib / RATE
		lp += (randf_range(-1, 1) - lp) * 0.3
		var v := sin(ph1) * 0.32 + sin(ph2) * 0.28 + sin(ph3) * 0.18 + lp * 0.08
		s[i] = v * _env(i, n, 0.06, 0.25) * 0.8
	return s

func _chuff() -> PackedFloat32Array:
	var n := int(RATE * 0.2)
	var s := PackedFloat32Array()
	s.resize(n)
	var lp := 0.0
	for i in n:
		var t := float(i) / RATE
		lp += (randf_range(-1, 1) - lp) * 0.12
		s[i] = lp * exp(-t * 22.0) * 1.6
	return s

func _arp(freqs: Array, gap: float, dur: float, vol := 0.6) -> PackedFloat32Array:
	var n := int(RATE * (dur + gap * freqs.size()))
	var s := PackedFloat32Array()
	s.resize(n)
	for k in freqs.size():
		var f: float = freqs[k]
		var start := int(RATE * gap * k)
		for i in range(start, n):
			var t := float(i - start) / RATE
			var e := exp(-t * 5.0) * minf(1.0, t * 400.0)
			s[i] += (sin(TAU * f * t) + 0.3 * sin(TAU * f * 2.76 * t) * exp(-t * 12.0)) * e * vol * 0.4
	return s

func _sweep(f0: float, f1: float, dur: float) -> PackedFloat32Array:
	var n := int(RATE * dur)
	var s := PackedFloat32Array()
	s.resize(n)
	var ph := 0.0
	for i in n:
		var a := float(i) / n
		ph += TAU * lerpf(f0, f1, a) / RATE
		s[i] = sin(ph) * (1.0 - a) * 0.6
	return s

func _click() -> PackedFloat32Array:
	var n := int(RATE * 0.12)
	var s := PackedFloat32Array()
	s.resize(n)
	for i in n:
		var t := float(i) / RATE
		var burst := exp(-t * 90.0) + 0.6 * exp(-maxf(t - 0.05, 0.0) * 120.0) * (1.0 if t > 0.05 else 0.0)
		s[i] = randf_range(-1, 1) * burst * 0.7
	return s

func _whoosh(dur: float) -> PackedFloat32Array:
	var n := int(RATE * dur)
	var s := PackedFloat32Array()
	s.resize(n)
	var lp := 0.0
	for i in n:
		var a := float(i) / n
		var k := lerpf(0.02, 0.35, a)
		lp += (randf_range(-1, 1) - lp) * k
		s[i] = lp * sin(a * PI) * 0.9
	return s

func _rumble(dur: float) -> PackedFloat32Array:
	var n := int(RATE * dur)
	var s := PackedFloat32Array()
	s.resize(n)
	var lp := 0.0
	var lp2 := 0.0
	for i in n:
		lp += (randf_range(-1, 1) - lp) * 0.05
		lp2 += (lp - lp2) * 0.1
		s[i] = lp2 * 3.0
	# crossfade the ends so it loops without a click
	var f := int(RATE * 0.1)
	for i in f:
		var a := float(i) / f
		s[i] = s[i] * a + s[n - f + i] * (1.0 - a)
	return s

# A gentle tune: I - V - vi - IV in C, marimba melody on the pentatonic
# scale, soft bass. Made on a thread so the game starts straight away.
func _make_music() -> AudioStreamWAV:
	var bpm := 96.0
	var beat := 60.0 / bpm
	var bars := 16
	var n := int(RATE * beat * 4 * bars)
	var s := PackedFloat32Array()
	s.resize(n)
	var r := RandomNumberGenerator.new()
	r.seed = 2026
	var chords := [[0, 4, 7], [7, 11, 14], [9, 12, 16], [5, 9, 12]]
	var penta := [0, 2, 4, 7, 9, 12, 14, 16]
	var note_idx := 3
	for bar in bars:
		var ch: Array = chords[bar % 4]
		# bass on beats 1 and 3
		for b in [0, 2]:
			_note(s, int(RATE * beat * (bar * 4 + b)), 130.81 * pow(2.0, ch[0] / 12.0) * 0.5, beat * 1.8, 0.22, 2.0)
		# soft chord on beat 2 and 4
		for b in [1, 3]:
			for k in ch:
				_note(s, int(RATE * beat * (bar * 4 + b)), 261.63 * pow(2.0, k / 12.0), beat * 0.9, 0.05, 6.0)
		# melody in eighths, resting sometimes
		for e in 8:
			if r.randf() < (0.35 if bar % 8 >= 6 else 0.22):
				continue
			note_idx = clampi(note_idx + r.randi_range(-2, 2), 0, penta.size() - 1)
			var semis: int = penta[note_idx]
			if e % 2 == 0 and r.randf() < 0.6:
				semis = ch[r.randi() % 3] + 12
			_note(s, int(RATE * beat * (bar * 4 + e * 0.5)), 523.25 * pow(2.0, (semis - 12) / 12.0), beat * 0.8, 0.13, 7.0)
	var mx := 0.001
	for v in s:
		mx = maxf(mx, absf(v))
	for i in n:
		s[i] = s[i] / mx * 0.8
	return _wav(s, true)

func _note(s: PackedFloat32Array, start: int, f: float, dur: float, vol: float, decay: float) -> void:
	var len_s := mini(int(RATE * dur), s.size() - start)
	for i in len_s:
		var t := float(i) / RATE
		var e := exp(-t * decay) * minf(1.0, t * 300.0)
		s[start + i] += (sin(TAU * f * t) + 0.25 * sin(TAU * f * 4.0 * t) * exp(-t * 20.0)) * e * vol

func _music_ready(w: AudioStreamWAV) -> void:
	music.stream = w
	if G.save.music:
		music.play()
