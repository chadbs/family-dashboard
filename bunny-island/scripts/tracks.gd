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

# ------------------------------------------------------------------ saving

## Everything the game needs to run trains, without rebuilding the railway.
func dump() -> Dictionary:
	var out := {"tr": [], "splits": splits, "merges": merges}
	for tk in tr:
		out.tr.append({"pts": tk.pts, "flags": tk.flags, "closed": tk.closed, "length": tk.length, "step": tk.step, "name": tk.name})
	return out

func restore(d: Dictionary) -> void:
	for x in d.tr:
		var tk := Trk.new()
		tk.pts = x.pts
		tk.flags = x.flags
		tk.closed = x.closed
		tk.length = x.length
		tk.step = x.step
		tk.name = x.name
		tr.append(tk)
	splits = d.splits
	merges = d.merges

# ------------------------------------------------------------------ meshes (baker only)

## A mesh in the shared "prop" format (see prop.gdshader).
class Strip:
	var v := PackedVector3Array()
	var n := PackedVector3Array()
	var c := PackedColorArray()
	var u := PackedVector2Array()
	var u2 := PackedVector2Array()
	var i := PackedInt32Array()

	func quad(p: Array, uv: Array, col: Color, layer: int, rough: float, metal := false) -> void:
		var nn: Vector3 = (p[2] - p[0]).cross(p[1] - p[0]).normalized()
		var b := v.size()
		for k in 4:
			v.append(p[k])
			n.append(nn)
			c.append(col)
			u.append(uv[k])
			u2.append(Vector2(layer, rough + (2.0 if metal else 0.0)))
		for k in [0, 1, 2, 0, 2, 3]:
			i.append(b + k)

	func box(xf: Transform3D, s: Vector3, col: Color, layer: int, rough: float, metal := false, bottom := false) -> void:
		var h := s * 0.5
		var faces := [[Vector3(0, 1, 0), Vector3(1, 0, 0)], [Vector3(1, 0, 0), Vector3(0, 0, 1)], [Vector3(-1, 0, 0), Vector3(0, 0, 1)], [Vector3(0, 0, 1), Vector3(1, 0, 0)], [Vector3(0, 0, -1), Vector3(1, 0, 0)]]
		if bottom:
			faces.append([Vector3(0, -1, 0), Vector3(1, 0, 0)])
		for f in faces:
			var nn: Vector3 = f[0]
			var a: Vector3 = f[1]
			var b := nn.cross(a)
			var pa: float = absf(a.dot(h))
			var pb: float = absf(b.dot(h))
			var o: Vector3 = nn * absf(nn.dot(h))
			var pts := [o - a * pa - b * pb, o - a * pa + b * pb, o + a * pa + b * pb, o + a * pa - b * pb]
			var uv := [Vector2(-pa, -pb), Vector2(-pa, pb), Vector2(pa, pb), Vector2(pa, -pb)]
			var shade := 1.0 if nn.y > 0.5 else 0.72
			quad([xf * pts[0], xf * pts[1], xf * pts[2], xf * pts[3]], uv, Color(col.r, col.g, col.b, shade), layer, rough, metal)

	func node(nm: String) -> MeshInstance3D:
		var a := []
		a.resize(Mesh.ARRAY_MAX)
		a[Mesh.ARRAY_VERTEX] = v
		a[Mesh.ARRAY_NORMAL] = n
		a[Mesh.ARRAY_COLOR] = c
		a[Mesh.ARRAY_TEX_UV] = u
		a[Mesh.ARRAY_TEX_UV2] = u2
		a[Mesh.ARRAY_INDEX] = i
		var m := ArrayMesh.new()
		m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, a)
		m.surface_set_material(0, World.prop_material())
		var mi := MeshInstance3D.new()
		mi.mesh = m
		mi.name = nm
		return mi

func build_meshes() -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 8
	var stone := Color(0.62, 0.58, 0.52)
	for tk in tr:
		var n: int = tk.pts.size()
		var last := n if tk.closed else n - 1
		var s := Strip.new()
		var prev := []
		var count := 0
		for i in range(0, last + 1):
			var ii: int = i % n
			var d: float = i * tk.step
			var p: Vector3 = tk.pts[ii]
			var f: Vector3 = tk.dir(d)
			var r := f.cross(Vector3.UP).normalized()
			var up := Vector3.UP
			var flag: int = tk.flags[ii]
			var rot := Basis(r, up, -f)
			var bed := [p - r * 2.25 - up * 0.62, p - r * 1.42 + up * 0.05, p + r * 1.42 + up * 0.05, p + r * 2.25 - up * 0.62]
			var rails := []
			for sx: float in [-0.72, 0.72]:
				var c := p + r * sx
				rails.append([c - r * 0.075 + up * 0.10, c - r * 0.035 + up * 0.17, c - r * 0.04 + up * 0.27, c + r * 0.04 + up * 0.27, c + r * 0.035 + up * 0.17, c + r * 0.075 + up * 0.10])
			if not prev.is_empty():
				var a: Array = prev[0]
				if flag != 2:
					var acr := [0.0, 1.07, 3.9, 4.97]
					for k in 3:
						s.quad([a[k], bed[k], bed[k + 1], a[k + 1]], [Vector2(acr[k], d - tk.step), Vector2(acr[k], d), Vector2(acr[k + 1], d), Vector2(acr[k + 1], d - tk.step)], Color(0.78, 0.74, 0.68, 0.9 if k == 1 else 0.7), 8, 0.95)
				for k in 2:
					var ra: Array = prev[1][k]
					var rb: Array = rails[k]
					for q in 5:
						var top := q == 2
						s.quad([ra[q], rb[q], rb[q + 1], ra[q + 1]], [Vector2.ZERO, Vector2.ZERO, Vector2.ZERO, Vector2.ZERO], Color(0.80, 0.81, 0.84) if top else Color(0.30, 0.19, 0.13, 0.85), 0, 0.22 if top else 0.75, top)
				count += 1
			prev = [bed, rails]
			if fmod(d, 0.72) < tk.step:
				var tone := rng.randf_range(0.42, 0.62)
				var xf := Transform3D(rot * Basis(up, rng.randf_range(-0.03, 0.03)), p + up * 0.04 + f * rng.randf_range(-0.03, 0.03))
				s.box(xf, Vector3(2.45, 0.16, 0.25), Color(tone, tone * 0.82, tone * 0.66), 5, 0.85)
			if flag == 2:
				# a timber trestle on stone piers
				var deck := Transform3D(rot, p - up * 0.12)
				s.box(deck, Vector3(3.6, 0.14, tk.step * 1.02), Color(0.62, 0.50, 0.38), 5, 0.8, false, true)
				for sx: float in [-1.35, 1.35]:
					s.box(Transform3D(rot, p + r * sx - up * 0.38), Vector3(0.3, 0.4, tk.step * 1.02), Color(0.42, 0.32, 0.24), 5, 0.85, false, true)
				for sx: float in [-1.75, 1.75]:
					s.box(Transform3D(rot, p + r * sx + up * 0.92), Vector3(0.09, 0.09, tk.step * 1.02), Color(0.92, 0.90, 0.84), 5, 0.6, false, true)
					s.box(Transform3D(rot, p + r * sx + up * 0.50), Vector3(0.05, 0.06, tk.step * 1.02), Color(0.92, 0.90, 0.84), 5, 0.6, false, true)
					if i % 2 == 0:
						s.box(Transform3D(rot, p + r * sx + up * 0.42), Vector3(0.11, 1.02, 0.11), Color(0.92, 0.90, 0.84), 5, 0.6)
				if i % 7 == 0:
					var g := Terrain.h0(p.x, p.z)
					var bottom := minf(g, -1.0) - 1.0
					var hgt := p.y - 0.55 - bottom
					s.box(Transform3D(rot, Vector3(p.x, bottom + hgt * 0.5, p.z)), Vector3(2.4, hgt, 1.0), Color(0.95, 0.92, 0.86), 4, 0.9)
					s.box(Transform3D(rot, p - up * 0.62), Vector3(3.3, 0.24, 1.3), Color(0.88, 0.85, 0.78), 4, 0.9, false, true)
			if count >= 90 or i == last:
				var mi := s.node("Rail_%s_%d" % [tk.name, i])
				mi.visibility_range_end = 380.0
				add_child(mi)
				s = Strip.new()
				count = 0
		_build_tunnels(tk)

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
		var s := Strip.new()
		var a0 := maxi(i - 4, 0)
		var a1 := mini(j + 4, n - 1)
		var prev := []
		var segs := 12
		for k in range(a0, a1 + 1):
			var d: float = k * tk.step
			var p: Vector3 = tk.pts[k]
			var f: Vector3 = tk.dir(d)
			var r := f.cross(Vector3.UP).normalized()
			var ring := []
			for q in segs + 1:
				var ang := PI * float(q) / segs
				ring.append(p + r * cos(ang) * 3.1 + Vector3.UP * (sin(ang) * 4.6 - 0.6))
			if not prev.is_empty():
				# brick lining; daylight fades with the distance from the portals
				var edge := minf(k - a0, a1 - k)
				var lamp := 0.35 * exp(-pow(fposmod(k - a0 - 12.0, 24.0) - 12.0, 2.0) * 0.0 - pow(minf(fposmod(k - a0 - 12.0, 24.0), 24.0 - fposmod(k - a0 - 12.0, 24.0)) / 4.0, 2.0))
				var light := clampf(0.14 + 0.86 * exp(-edge / 5.0) + lamp, 0.0, 1.0)
				for q in segs:
					var tone := Color(light, light * 0.93, light * 0.84)
					s.quad([prev[q + 1], ring[q + 1], ring[q], prev[q]], [Vector2(d - tk.step, (q + 1) * 0.95), Vector2(d, (q + 1) * 0.95), Vector2(d, q * 0.95), Vector2(d - tk.step, q * 0.95)], tone, 3, 0.95)
			prev = ring
			if (k - a0) % 24 == 12:
				var bulb := MB.new()
				bulb.ball(p + Vector3.UP * 3.75, Vector3(0.34, 0.22, 0.34), Color(1, 0.85, 0.5), 8)
				add_child(bulb.node(MB.glow_material(), false))
		# dressed-stone portals with a parapet
		for e in [a0, a1]:
			var d: float = e * tk.step
			var p: Vector3 = tk.pts[e]
			var f: Vector3 = tk.dir(d)
			var r := f.cross(Vector3.UP).normalized()
			var rot := Basis(r, Vector3.UP, -f)
			for sx in [-1.0, 1.0]:
				s.box(Transform3D(rot, p + r * sx * 4.2 + Vector3.UP * 1.3), Vector3(2.2, 5.4, 1.5), Color(0.95, 0.92, 0.86), 4, 0.9)
				s.box(Transform3D(rot, p + r * sx * 5.0 + Vector3.UP * 3.0), Vector3(0.9, 9.0, 1.9), Color(0.86, 0.83, 0.77), 4, 0.9)
			for q in 11:
				var ang := PI * float(q) / 10.0
				var c := p + r * cos(ang) * 3.55 + Vector3.UP * (sin(ang) * 5.0 - 0.6)
				s.box(Transform3D(rot * Basis(Vector3(0, 0, 1), ang - PI * 0.5), c), Vector3(1.15, 0.95, 1.75), Color(1, 0.97, 0.9) if q == 5 else Color(0.9, 0.87, 0.8), 4, 0.85, false, true)
			for sx in [-1.0, 1.0]:
				s.box(Transform3D(rot, p + r * sx * 3.1 + Vector3.UP * 4.3), Vector3(1.6, 1.9, 1.4), Color(0.92, 0.89, 0.82), 4, 0.9)
				s.box(Transform3D(rot, p + r * sx * 1.95 + Vector3.UP * 4.7), Vector3(1.1, 1.0, 1.4), Color(0.92, 0.89, 0.82), 4, 0.9)
			s.box(Transform3D(rot, p + Vector3.UP * 5.5), Vector3(9.2, 1.2, 1.42), Color(0.92, 0.89, 0.82), 4, 0.9)
			s.box(Transform3D(rot, p + Vector3.UP * 6.3), Vector3(11.0, 0.6, 1.9), Color(0.98, 0.95, 0.88), 4, 0.85)
		add_child(s.node("Tunnel_%s_%d" % [tk.name, i]))
		i = j
