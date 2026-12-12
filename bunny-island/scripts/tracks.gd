class_name Tracks
extends Node3D
## The railway: one big loop round the island plus three branch lines. Every
## branch leaves the loop at a switch and joins it again further on, so each
## switch is a real choice between two places (the loop's station or the
## branch's station) and the train never has to reverse.
##
## Tracks are stored as evenly spaced points (about 1 m apart) with smooth
## heights that follow the land, dive into a tunnel under the mountain and
## cross on bridges where the land drops away.

class Trk:
	var pts := PackedVector3Array()
	var flags := PackedByteArray()   # 0 ground, 1 tunnel, 2 bridge
	var closed := false
	var length := 0.0
	var step := 1.0
	var name := ""

	func count() -> int:
		return pts.size()

	func pos(d: float) -> Vector3:
		var n := pts.size()
		if closed:
			d = fposmod(d, length)
		else:
			d = clampf(d, 0.0, length)
		var f := d / step
		var i := int(f)
		var a := f - i
		if closed:
			return pts[i % n].lerp(pts[(i + 1) % n], a)
		if i >= n - 1:
			return pts[n - 1]
		return pts[i].lerp(pts[i + 1], a)

	func dir(d: float) -> Vector3:
		var v := pos(d + 1.5) - pos(d - 1.5)
		if not closed:
			if d < 1.5:
				v = pos(d + 3.0) - pos(d)
			elif d > length - 1.5:
				v = pos(d) - pos(d - 3.0)
		return v.normalized()

	func flag(d: float) -> int:
		var n := flags.size()
		var i := int((fposmod(d, length) if closed else clampf(d, 0.0, length)) / step)
		return flags[clampi(i, 0, n - 1)] if not closed else flags[i % n]

# Main loop, clockwise seen from above (north is -z).
const MAIN := [
	Vector2(-95, -102), Vector2(-30, -116), Vector2(40, -114), Vector2(105, -92),
	Vector2(150, -48), Vector2(168, 10), Vector2(152, 70), Vector2(100, 108),
	Vector2(30, 122), Vector2(-45, 120), Vector2(-110, 102), Vector2(-152, 60),
	Vector2(-170, 0), Vector2(-160, -55),
]

# Branches: where they leave the loop, the way they go, where they rejoin.
# cap = highest the track may climb (the mountain line stays low: a tunnel).
const BRANCHES := [
	{ "name": "mountain", "from": Vector2(-166, -28), "to": Vector2(130, -70), "cap": 13.0,
	  "via": [Vector2(-176, -90), Vector2(-148, -140), Vector2(-88, -170), Vector2(-15, -182), Vector2(55, -174), Vector2(106, -142)] },
	{ "name": "beach", "from": Vector2(160, -22), "to": Vector2(130, 88), "cap": 99.0,
	  "via": [Vector2(196, -4), Vector2(224, 40), Vector2(206, 94)] },
	{ "name": "cape", "from": Vector2(62, 118), "to": Vector2(-152, 60), "cap": 99.0,
	  "via": [Vector2(22, 152), Vector2(-35, 184), Vector2(-100, 176), Vector2(-150, 128)] },
]

var tr: Array = []        # Trk; 0 is the loop, 1.. are the branches
var splits: Array = []    # {d, to, side, branch, name}
var merges: Array = []    # index = branch track; {d}
var stations: Array = []  # {id, track, d, ...} filled in by the world

# ------------------------------------------------------------------ build

static func _spline(pts: Array, closed: bool, t0 := Vector2.ZERO, t1 := Vector2.ZERO) -> PackedVector2Array:
	var n := pts.size()
	var out := PackedVector2Array()
	var segs := n if closed else n - 1
	for i in segs:
		var p0: Vector2 = pts[i]
		var p1: Vector2 = pts[(i + 1) % n]
		var m0: Vector2
		var m1: Vector2
		if closed:
			m0 = (pts[(i + 1) % n] - pts[(i - 1 + n) % n]) * 0.5
			m1 = (pts[(i + 2) % n] - pts[i]) * 0.5
		else:
			m0 = t0 * p0.distance_to(p1) if i == 0 else (pts[i + 1] - pts[i - 1]) * 0.5
			m1 = t1 * p0.distance_to(p1) if i == n - 2 else (pts[i + 2] - pts[i]) * 0.5
		var steps := int(ceil(p0.distance_to(p1) / 0.25))
		for s in steps:
			var t := float(s) / steps
			var t2 := t * t
			var t3 := t2 * t
			var p := (2 * t3 - 3 * t2 + 1) * p0 + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * p1 + (t3 - t2) * m1
			out.append(p)
	if not closed:
		out.append(pts[n - 1])
	return out

static func _resample(src: PackedVector2Array, closed: bool) -> Array:
	# returns [points every ~1 m, step]
	var total := 0.0
	var n := src.size()
	var segs := n if closed else n - 1
	var cum := PackedFloat32Array()
	cum.append(0.0)
	for i in segs:
		total += src[i].distance_to(src[(i + 1) % n])
		cum.append(total)
	var count := maxi(int(round(total / 1.0)), 4)
	var step := total / count
	var out := PackedVector2Array()
	var j := 0
	var limit := count if closed else count + 1
	for k in limit:
		var d := k * step
		while j < segs - 1 and cum[j + 1] < d:
			j += 1
		var segl := cum[j + 1] - cum[j]
		var a := 0.0 if segl <= 0.0 else clampf((d - cum[j]) / segl, 0.0, 1.0)
		out.append(src[j].lerp(src[(j + 1) % n], a))
	return [out, step]

static func _smooth(y: PackedFloat32Array, radius: int, closed: bool, passes := 3) -> PackedFloat32Array:
	var n := y.size()
	var cur := y
	for p in passes:
		var nxt := PackedFloat32Array()
		nxt.resize(n)
		for i in n:
			var s := 0.0
			var c := 0
			for k in range(-radius, radius + 1):
				var j := i + k
				if closed:
					j = posmod(j, n)
				elif j < 0 or j >= n:
					continue
				s += cur[j]
				c += 1
			nxt[i] = s / c
		cur = nxt
	return cur

func nearest_d(t: int, p: Vector2) -> float:
	var tk: Trk = tr[t]
	var best := 1e12
	var bi := 0
	for i in tk.pts.size():
		var q := tk.pts[i]
		var dd := (q.x - p.x) * (q.x - p.x) + (q.z - p.y) * (q.z - p.y)
		if dd < best:
			best = dd
			bi = i
	return bi * tk.step

func build() -> void:
	# the loop
	var loop := Trk.new()
	loop.closed = true
	loop.name = "loop"
	var rs := _resample(_spline(MAIN, true), true)
	var p2: PackedVector2Array = rs[0]
	loop.step = rs[1]
	loop.length = loop.step * p2.size()
	var ys := PackedFloat32Array()
	for q in p2:
		ys.append(maxf(Terrain.h0(q.x, q.y), 1.8))
	ys = _smooth(ys, 22, true)
	for i in p2.size():
		loop.pts.append(Vector3(p2[i].x, ys[i], p2[i].y))
	tr.append(loop)
	# the branches
	for b in BRANCHES:
		var da := nearest_d(0, b.from)
		var db := nearest_d(0, b.to)
		var a3 := loop.pos(da)
		var b3 := loop.pos(db)
		var ta := loop.dir(da)
		var tb := loop.dir(db)
		var pts: Array = [Vector2(a3.x, a3.z)]
		for v in b.via:
			pts.append(v)
		pts.append(Vector2(b3.x, b3.z))
		var r2 := _resample(_spline(pts, false, Vector2(ta.x, ta.z).normalized(), Vector2(tb.x, tb.z).normalized()), false)
		var bp: PackedVector2Array = r2[0]
		var tk := Trk.new()
		tk.name = b.name
		tk.step = r2[1]
		tk.length = tk.step * (bp.size() - 1)
		var by := PackedFloat32Array()
		for q in bp:
			by.append(clampf(Terrain.h0(q.x, q.y), 1.8, b.cap))
		by = _smooth(by, 22, false)
		var n := bp.size()
		for i in n:
			var d := i * tk.step
			var y := by[i]
			y += (a3.y - by[0]) * (1.0 - smoothstep(0.0, 70.0, d))
			y += (b3.y - by[n - 1]) * (1.0 - smoothstep(0.0, 70.0, tk.length - d))
			tk.pts.append(Vector3(bp[i].x, y, bp[i].y))
		var idx := tr.size()
		tr.append(tk)
		# which way does the branch peel off?
		var ahead := tk.pos(30.0) - loop.pos(da)
		var side := -1 if ta.cross(Vector3.UP).dot(ahead) < 0.0 else 1   # +1 = right
		splits.append({ "d": da, "to": idx, "side": side, "branch": false, "name": b.name })
		while merges.size() <= idx:
			merges.append({})
		merges[idx] = { "d": db }
	# tunnels and bridges
	for tk in tr:
		tk.flags.resize(tk.pts.size())
		for i in tk.pts.size():
			var p: Vector3 = tk.pts[i]
			var g := Terrain.h0(p.x, p.z)
			var f := 0
			if g > p.y + 4.5:
				f = 1
			elif g < p.y - 3.2:
				f = 2
			tk.flags[i] = f
		# no tiny flickers of tunnel/bridge
		_debounce(tk.flags, 6)

static func _debounce(f: PackedByteArray, minrun: int) -> void:
	var n := f.size()
	var i := 0
	while i < n:
		var j := i
		while j < n and f[j] == f[i]:
			j += 1
		if f[i] != 0 and j - i < minrun:
			for k in range(i, j):
				f[k] = 0
		i = j

func carve_samples() -> Array:
	var out := []
	for tk in tr:
		var i := 0
		while i < tk.pts.size():
			out.append([tk.pts[i], tk.flags[i]])
			i += 2
	return out

# ------------------------------------------------------------------ moving

## Move a position (t, d) forward by ds, following the switches.
func advance(t: int, d: float, ds: float) -> Array:
	var tk: Trk = tr[t]
	if t == 0:
		for s in splits:
			if s.branch:
				var fd := fposmod(s.d - d, tk.length)
				if fd < ds and fd >= 0.0:
					return advance(s.to, 0.0, ds - fd)
		return [0, fposmod(d + ds, tk.length)]
	var nd := d + ds
	if nd >= tk.length:
		return advance(0, merges[t].d, nd - tk.length)
	return [t, nd]

func pos(t: int, d: float) -> Vector3:
	return tr[t].pos(d)

func dir(t: int, d: float) -> Vector3:
	return tr[t].dir(d)

## What's coming up along the current route: switches and stations.
func ahead(t: int, d: float, maxd: float) -> Array:
	var res := []
	var acc := 0.0
	var ct := t
	var cd := d
	for guard in 8:
		var tk: Trk = tr[ct]
		var nexts := []
		if ct == 0:
			for s in splits:
				nexts.append([fposmod(s.d - cd, tk.length), "split", s])
		else:
			nexts.append([tk.length - cd, "end", merges[ct]])
		for st in stations:
			if st.track == ct:
				var fd: float = fposmod(st.d - cd, tk.length) if ct == 0 else st.d - cd
				if fd >= 0.0:
					nexts.append([fd, "station", st])
		nexts.sort_custom(func(a, b): return a[0] < b[0])
		var moved := false
		for e in nexts:
			if acc + e[0] > maxd:
				return res
			if e[1] == "station":
				res.append({ "kind": "station", "dist": acc + e[0], "st": e[2] })
			elif e[1] == "split":
				res.append({ "kind": "split", "dist": acc + e[0], "s": e[2] })
				if e[2].branch:
					acc += e[0]
					ct = e[2].to
					cd = 0.0
					moved = true
					break
			else:
				acc += e[0]
				ct = 0
				cd = e[2].d + 0.01
				moved = true
				break
		if not moved:
			break
	return res

## Shortest distance to a station from (t, d) choosing the best way at every
## switch. Returns [distance, take_branch_at_next_switch].
func route(t: int, d: float, st: Dictionary) -> Array:
	return _rd(t, d, st, 0, 0.0, true)

func _rd(ct: int, cd: float, st: Dictionary, depth: int, acc: float, first: bool) -> Array:
	if depth > 6 or acc > 4000.0:
		return [INF, false]
	var tk: Trk = tr[ct]
	var tfd := INF
	if st.track == ct:
		var fd: float = fposmod(st.d - cd, tk.length) if ct == 0 else st.d - cd
		if fd >= 0.0:
			tfd = fd
	if ct != 0:
		var endd := tk.length - cd
		if tfd <= endd:
			return [acc + tfd, false]
		return [_rd(0, merges[ct].d + 0.01, st, depth + 1, acc + endd, false)[0], false]
	# on the loop: find the next switch
	var ns = null
	var nfd := INF
	for s in splits:
		var fd := fposmod(s.d - cd, tk.length)
		if fd < nfd:
			nfd = fd
			ns = s
	if tfd <= nfd:
		return [acc + tfd, false]
	var via_loop: float = _rd(0, ns.d + 0.01, st, depth + 1, acc + nfd, false)[0]
	var via_branch: float = _rd(ns.to, 0.0, st, depth + 1, acc + nfd, false)[0]
	if via_branch < via_loop:
		return [via_branch, true]
	return [via_loop, false]

func next_split(t: int, d: float, maxd := 1e9):
	if t != 0:
		return null
	var best = null
	var bd := maxd
	for s in splits:
		var fd := fposmod(s.d - d, tr[0].length)
		if fd < bd:
			bd = fd
			best = s
	return best

# ------------------------------------------------------------------ meshes

func build_meshes() -> void:
	var gravel := Color(0.64, 0.6, 0.56)
	var gravel2 := Color(0.56, 0.53, 0.5)
	var steel := Color(0.5, 0.5, 0.56)
	var shine := Color(0.86, 0.86, 0.9)
	var wood := Color(0.56, 0.38, 0.24)
	var stone := Color(0.78, 0.72, 0.64)
	var sleeper_xf: Array[Transform3D] = []
	for tk in tr:
		var n: int = tk.pts.size()
		var last := n if tk.closed else n - 1
		var chunk := MB.new()
		var count := 0
		var prev := []
		for i in range(0, last + 1):
			var ii: int = i % n
			var d: float = i * tk.step
			var p: Vector3 = tk.pts[ii]
			var f: Vector3 = tk.dir(d)
			var r := f.cross(Vector3.UP).normalized()
			var up := Vector3.UP
			var flag: int = tk.flags[ii]
			var prof := [
				p - r * 2.3 - up * 0.6, p - r * 1.45 + up * 0.08, p + r * 1.45 + up * 0.08, p + r * 2.3 - up * 0.6,
			]
			if flag == 2:
				prof = [p - r * 1.9 - up * 0.5, p - r * 1.9 + up * 0.08, p + r * 1.9 + up * 0.08, p + r * 1.9 - up * 0.5]
			var rails := []
			for sx: float in [-0.72, 0.72]:
				var c := p + r * sx
				rails.append([c - r * 0.07 + up * 0.08, c - r * 0.06 + up * 0.27, c + r * 0.06 + up * 0.27, c + r * 0.07 + up * 0.08])
			if not prev.is_empty():
				var a: Array = prev[0]
				var gc := gravel if (i / 3) % 2 == 0 else gravel2
				if flag == 2:
					gc = Color(0.62, 0.45, 0.3)
				chunk.quad(a[0], prof[0], prof[1], a[1], gc * 0.9)
				chunk.quad(a[1], prof[1], prof[2], a[2], gc)
				chunk.quad(a[2], prof[2], prof[3], a[3], gc * 0.9)
				for k in 2:
					var ra: Array = prev[1][k]
					var rb: Array = rails[k]
					chunk.quad(ra[0], rb[0], rb[1], ra[1], steel)
					chunk.quad(ra[1], rb[1], rb[2], ra[2], shine)
					chunk.quad(ra[2], rb[2], rb[3], ra[3], steel)
				count += 1
			prev = [prof, rails]
			# sleepers every ~0.9 m
			if i % 1 == 0 and fmod(d, 0.9) < tk.step:
				var bas := Basis(r, up, -f)
				sleeper_xf.append(Transform3D(bas, p + up * 0.13))
			# bridge piers and railings
			if flag == 2 and i % 7 == 0:
				var g := Terrain.h0(p.x, p.z)
				var bottom := minf(g, -1.0) - 1.0
				var hgt := p.y - 0.4 - bottom
				chunk.box(Vector3(p.x, bottom + hgt * 0.5, p.z), Vector3(1.4, hgt, 1.4), stone, Vector3(0, atan2(f.x, f.z), 0))
				chunk.box(p - up * 0.45, Vector3(4.2, 0.35, 1.8), stone * 0.95, Vector3(0, atan2(f.x, f.z), 0))
			if flag == 2:
				for sx in [-2.0, 2.0]:
					if i % 3 == 0:
						chunk.box(p + r * sx + up * 0.55, Vector3(0.14, 1.0, 0.14), Color(0.95, 0.45, 0.3))
				if count > 0 and i % 1 == 0:
					var pp: Vector3 = tk.pts[(i - 1 + n) % n] if i > 0 else p
					for sx in [-2.0, 2.0]:
						chunk.rod(pp + r * sx + up * 1.0, p + r * sx + up * 1.0, 0.07, Color(1.0, 0.82, 0.3), 4)
			if count >= 90 or i == last:
				var mi := chunk.node(null, false)
				mi.name = "Rail_%s_%d" % [tk.name, i]
				add_child(mi)
				chunk = MB.new()
				count = 0
		_build_tunnels(tk)
	# sleepers: one MultiMesh for the whole railway
	var sm := MB.new()
	sm.box(Vector3.ZERO, Vector3(2.5, 0.14, 0.34), wood)
	var mm := MultiMesh.new()
	mm.transform_format = MultiMesh.TRANSFORM_3D
	mm.mesh = sm.mesh()
	mm.instance_count = sleeper_xf.size()
	for i in sleeper_xf.size():
		mm.set_instance_transform(i, sleeper_xf[i])
	var mmi := MultiMeshInstance3D.new()
	mmi.multimesh = mm
	mmi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	mmi.name = "Sleepers"
	add_child(mmi)

func _build_tunnels(tk) -> void:
	var n: int = tk.pts.size()
	var i := 0
	while i < n:
		if tk.flags[i] != 1:
			i += 1
			continue
		var j := i
		while j < n and tk.flags[j] == 1:
			j += 1
		# tube from i-3 to j+3, arch radius 3.4
		var mb := MB.new()
		var a0 := maxi(i - 4, 0)
		var a1 := mini(j + 4, n - 1)
		var rock := Color(0.38, 0.33, 0.3)
		var prev := []
		var segs := 9
		for k in range(a0, a1 + 1):
			var d: float = k * tk.step
			var p: Vector3 = tk.pts[k]
			var f: Vector3 = tk.dir(d)
			var r := f.cross(Vector3.UP).normalized()
			var ring := []
			for s in segs + 1:
				var ang := PI * float(s) / segs
				ring.append(p + r * cos(ang) * 3.6 + Vector3.UP * (sin(ang) * 4.2 - 0.6 + 0.6 * (1.0 - absf(cos(ang)))))
			if not prev.is_empty():
				for s in segs:
					var mid: Vector3 = (ring[s] + ring[s + 1]) * 0.5
					var nrm := (p + Vector3.UP * 1.0 - mid).normalized()
					var shade := rock * (0.85 + 0.15 * sin(k * 0.9 + s))
					mb.quad(prev[s], ring[s], ring[s + 1], prev[s + 1], shade, nrm)
			prev = ring
			if (k - a0) % 24 == 12:
				var lamp := MB.new()
				lamp.ball(p + Vector3.UP * 3.9, Vector3(0.5, 0.3, 0.5), Color(1, 0.85, 0.5))
				add_child(lamp.node(MB.glow_material(), false))
		# portals: a friendly stone arch at each end
		for e in [a0, a1]:
			var d: float = e * tk.step
			var p: Vector3 = tk.pts[e]
			var f: Vector3 = tk.dir(d)
			var yaw := atan2(f.x, f.z)
			var arch := MB.new()
			var stone := Color(0.82, 0.74, 0.62)
			for sx in [-1, 1]:
				arch.box(p + f.cross(Vector3.UP).normalized() * sx * 4.3 + Vector3.UP * 1.6, Vector3(1.6, 5.0, 1.8), stone, Vector3(0, yaw, 0))
			for s in 9:
				var ang := PI * float(s) / 8.0
				var rr := f.cross(Vector3.UP).normalized()
				var q := p + rr * cos(ang) * 4.2 + Vector3.UP * (sin(ang) * 4.6 + 0.2)
				arch.box(q, Vector3(1.5, 1.2, 1.9), stone * (0.92 + 0.08 * (s % 2)), Vector3(0, yaw, -ang + PI * 0.5) if false else Vector3(0, yaw, 0))
			arch.ball(p + Vector3.UP * 6.3, Vector3(1.4, 1.4, 0.5), Color(1.0, 0.55, 0.65), 10, Vector3(0, yaw, 0))
			add_child(arch.node())
		add_child(mb.node(null, false))
		i = j
