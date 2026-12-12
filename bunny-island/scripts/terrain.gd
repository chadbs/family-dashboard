class_name Terrain
extends RefCounted
## The island's shape: a height for any (x, z), the ground mesh painted with
## vertex colours (sand, meadow, rock, snow), and a heightmap the water
## shader uses for its shoreline foam. Water level is y = 0.

const MIN_X := -330.0
const MIN_Z := -380.0
const SIZE := 660.0
const RES := 200                    # vertices per side (3.3 m cells)
const MOUNTAIN := Vector2(10, -235) # the snowy peak in the north

static var _n: FastNoiseLite
static var _n2: FastNoiseLite
static var _coast: FastNoiseLite
static var heights := PackedFloat32Array()   # final ground, RES x RES
static var corridor := PackedFloat32Array()  # 1 near a track, 0 away

static func _init_noise() -> void:
	if _n:
		return
	_n = FastNoiseLite.new()
	_n.seed = 7
	_n.frequency = 0.006
	_n.fractal_octaves = 4
	_n2 = FastNoiseLite.new()
	_n2.seed = 21
	_n2.frequency = 0.03
	_coast = FastNoiseLite.new()
	_coast.seed = 3
	_coast.frequency = 0.9

## Distance from the centre to the coast in direction theta.
static func coast_r(theta: float) -> float:
	_init_noise()
	var r := 225.0
	# north is bigger (room for the mountain), south has a cape for the rocket
	r += 85.0 * maxf(0.0, -sin(theta)) * maxf(0.0, -sin(theta))
	r += 30.0 * exp(-pow(wrapf(theta - 1.2, -PI, PI) / 0.25, 2.0))   # rocket cape (south-south-east)
	r += 18.0 * exp(-pow(wrapf(theta - 0.05, -PI, PI) / 0.5, 2.0))   # beach bulge (east)
	r += 16.0 * _coast.get_noise_2d(cos(theta) * 2.0, sin(theta) * 2.0)
	return r

## The raw land: hills, the mountain, the sea floor.
static func h0(x: float, z: float) -> float:
	_init_noise()
	var r := Vector2(x, z).length()
	var th := atan2(z, x)
	var t := r / coast_r(th)
	var land := smoothstep(1.06, 0.80, t)
	var hills := 3.4 + 4.0 * (_n.get_noise_2d(x, z) + 0.35)
	hills += 2.0 * smoothstep(0.6, 0.2, t)
	var md := Vector2(x, z).distance_to(MOUNTAIN)
	var m := 78.0 * exp(-md * md / (2.0 * 62.0 * 62.0))
	m += 14.0 * exp(-md * md / (2.0 * 22.0 * 22.0))
	m *= 0.85 + 0.3 * absf(_n2.get_noise_2d(x * 0.6, z * 0.6))
	# a second, smaller hill in the west behind the farm
	var w := Vector2(x, z).distance_to(Vector2(-215, -60))
	m += 22.0 * exp(-w * w / (2.0 * 38.0 * 38.0))
	var h := lerpf(-9.0, hills + m, land)
	if t > 1.0:
		h -= (t - 1.0) * 40.0
	return h

static func idx(i: int, j: int) -> int:
	return j * RES + i

static func cell() -> float:
	return SIZE / float(RES - 1)

## Final ground height (after the tracks were carved in), bilinear.
static func height(x: float, z: float) -> float:
	if heights.is_empty():
		return h0(x, z)
	var fx := (x - MIN_X) / cell()
	var fz := (z - MIN_Z) / cell()
	if fx < 0.0 or fz < 0.0 or fx >= RES - 1 or fz >= RES - 1:
		return h0(x, z)
	var i := int(fx)
	var j := int(fz)
	var ax := fx - i
	var az := fz - j
	var a := lerpf(heights[idx(i, j)], heights[idx(i + 1, j)], ax)
	var b := lerpf(heights[idx(i, j + 1)], heights[idx(i + 1, j + 1)], ax)
	return lerpf(a, b, az)

static func near_track(x: float, z: float) -> float:
	if corridor.is_empty():
		return 0.0
	var i := clampi(int(round((x - MIN_X) / cell())), 0, RES - 1)
	var j := clampi(int(round((z - MIN_Z) / cell())), 0, RES - 1)
	return corridor[idx(i, j)]

## Carve the track corridors into the land. samples: Array of
## [Vector3 point, flag] where flag 1 = tunnel (leave the hill), 2 = bridge.
static func carve(samples: Array) -> void:
	_init_noise()
	heights.resize(RES * RES)
	corridor.resize(RES * RES)
	var c := cell()
	for j in RES:
		for i in RES:
			heights[idx(i, j)] = h0(MIN_X + i * c, MIN_Z + j * c)
			corridor[idx(i, j)] = 0.0
	# bucket the samples into 16 m cells
	var grid := {}
	for s in samples:
		var p: Vector3 = s[0]
		var key := Vector2i(floori(p.x / 16.0), floori(p.z / 16.0))
		if not grid.has(key):
			grid[key] = []
		grid[key].append(s)
	for j in RES:
		for i in RES:
			var x := MIN_X + i * c
			var z := MIN_Z + j * c
			var k := Vector2i(floori(x / 16.0), floori(z / 16.0))
			var best := 1e9
			var by := 0.0
			var bflag := 0
			for dz in range(-1, 2):
				for dx in range(-1, 2):
					var kk := Vector2i(k.x + dx, k.y + dz)
					if not grid.has(kk):
						continue
					for s in grid[kk]:
						var p: Vector3 = s[0]
						var dd := (p.x - x) * (p.x - x) + (p.z - z) * (p.z - z)
						if dd < best:
							best = dd
							by = p.y
							bflag = s[1]
			if best > 18.0 * 18.0:
				continue
			var d := sqrt(best)
			var h := heights[idx(i, j)]
			corridor[idx(i, j)] = smoothstep(9.0, 3.0, d)
			if bflag == 1 and h > by + 5.0:
				continue   # inside the mountain: leave it, the train goes through
			if bflag == 2 and h < by - 3.0:
				continue   # under a bridge: leave the valley / water alone
			var bed := by - 0.35
			var wgt := smoothstep(17.0, 4.5, d)
			heights[idx(i, j)] = lerpf(h, bed, wgt)

static func ground_color(x: float, z: float, h: float, ny: float, track: float) -> Color:
	var n := _n2.get_noise_2d(x * 1.7, z * 1.7)
	var n2 := _n.get_noise_2d(x * 3.0 + 50.0, z * 3.0)
	var sand := Color(0.97, 0.88, 0.66)
	var wet := Color(0.86, 0.76, 0.56)
	var grass := Color(0.36, 0.64, 0.26).lerp(Color(0.5, 0.74, 0.3), 0.5 + 0.5 * n)
	grass = grass.lerp(Color(0.7, 0.8, 0.36), clampf(n2 * 1.4 - 0.25, 0.0, 0.4))
	var rock := Color(0.58, 0.54, 0.52).lerp(Color(0.68, 0.62, 0.58), 0.5 + 0.5 * n)
	var snow := Color(0.97, 0.98, 1.0)
	var col: Color
	if h < 0.4:
		col = wet.lerp(Color(0.62, 0.72, 0.62), clampf(-h / 6.0, 0.0, 1.0))
	elif h < 1.7 + n * 0.6:
		col = sand
	else:
		col = grass
		var steep := smoothstep(0.86, 0.66, ny)
		col = col.lerp(rock, steep)
		col = col.lerp(Color(0.36, 0.6, 0.30), smoothstep(22.0, 38.0, h) * 0.5)
		col = col.lerp(rock, smoothstep(34.0, 46.0, h) * 0.7)
		col = col.lerp(snow, smoothstep(50.0 + n * 6.0, 56.0 + n * 6.0, h))
	if track > 0.0 and h > 0.5:
		col = col.lerp(Color(0.74, 0.64, 0.5), track * 0.7)
	return col

## The ground mesh, cut into tiles so the camera only draws what it sees.
static func build_mesh(parent: Node3D) -> void:
	var c := cell()
	var tiles := 8
	var per := (RES - 1) / tiles + 1
	var normals := PackedVector3Array()
	normals.resize(RES * RES)
	for j in RES:
		for i in RES:
			var hl := heights[idx(maxi(i - 1, 0), j)]
			var hr := heights[idx(mini(i + 1, RES - 1), j)]
			var hd := heights[idx(i, maxi(j - 1, 0))]
			var hu := heights[idx(i, mini(j + 1, RES - 1))]
			normals[idx(i, j)] = Vector3(hl - hr, 2.0 * c, hd - hu).normalized()
	for tj in tiles:
		for ti in tiles:
			var i0 := ti * (per - 1)
			var j0 := tj * (per - 1)
			var i1 := mini(i0 + per, RES)
			var j1 := mini(j0 + per, RES)
			var V := PackedVector3Array()
			var N := PackedVector3Array()
			var C := PackedColorArray()
			var I := PackedInt32Array()
			var w := i1 - i0
			var any_land := false
			for j in range(j0, j1):
				for i in range(i0, i1):
					var x := MIN_X + i * c
					var z := MIN_Z + j * c
					var h := heights[idx(i, j)]
					if h > -2.0:
						any_land = true
					V.append(Vector3(x, h, z))
					var nn := normals[idx(i, j)]
					N.append(nn)
					C.append(ground_color(x, z, h, nn.y, corridor[idx(i, j)]))
			if not any_land:
				continue
			for j in range(j1 - j0 - 1):
				for i in range(w - 1):
					var a := j * w + i
					I.append(a); I.append(a + 1); I.append(a + w)
					I.append(a + 1); I.append(a + w + 1); I.append(a + w)
			var arr := []
			arr.resize(Mesh.ARRAY_MAX)
			arr[Mesh.ARRAY_VERTEX] = V
			arr[Mesh.ARRAY_NORMAL] = N
			arr[Mesh.ARRAY_COLOR] = C
			arr[Mesh.ARRAY_INDEX] = I
			var m := ArrayMesh.new()
			m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arr)
			m.surface_set_material(0, ground_material())
			var mi := MeshInstance3D.new()
			mi.mesh = m
			mi.name = "Ground%d_%d" % [ti, tj]
			parent.add_child(mi)

static var _ground_mat: StandardMaterial3D
static func ground_material() -> StandardMaterial3D:
	if _ground_mat == null:
		_ground_mat = StandardMaterial3D.new()
		_ground_mat.vertex_color_use_as_albedo = true
		_ground_mat.vertex_color_is_srgb = true
		_ground_mat.roughness = 0.95
	return _ground_mat

## Heightmap texture for the water shader (foam where land meets sea).
static func height_texture() -> ImageTexture:
	var img := Image.create(RES, RES, false, Image.FORMAT_RF)
	for j in RES:
		for i in RES:
			img.set_pixel(i, j, Color(heights[idx(i, j)], 0, 0))
	return ImageTexture.create_from_image(img)
