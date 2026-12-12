class_name Carrots
extends MultiMeshInstance3D
## Golden carrot trails floating over the rails. The train scoops them up
## as it goes; they grow back a while later. More of them on the branches,
## so there's a treat for exploring.

var pts: Array[Vector3] = []
var alive: Array[bool] = []
var regrow: Array[float] = []
var t := 0.0

func build(tracks: Tracks) -> void:
	var m := MB.new()
	m.cone(Vector3(0, -0.15, 0), 0.32, 1.2, Color(1.0, 0.62, 0.12), 8, Vector3(PI, 0, 0))
	m.ball(Vector3(0, 0.55, 0), Vector3(0.28, 0.5, 0.28), Color(0.35, 0.8, 0.3), 6, Vector3(0, 0, 0.4))
	m.ball(Vector3(0.1, 0.55, 0), Vector3(0.28, 0.5, 0.28), Color(0.4, 0.85, 0.35), 6, Vector3(0, 0, -0.4))
	var mat := MB.material().duplicate() as StandardMaterial3D
	mat.emission_enabled = true
	mat.emission = Color(1.0, 0.55, 0.1)
	mat.emission_energy_multiplier = 0.35
	var mesh := m.mesh(mat)
	for ti in tracks.tr.size():
		var tk: Tracks.Trk = tracks.tr[ti]
		var gap := 150.0 if ti == 0 else 75.0
		var d := 40.0
		while d < tk.length - 30.0:
			if tk.flag(d) != 1:
				var wav := randf() < 0.5
				for k in 6:
					var dd := d + k * 3.2
					var p := tk.pos(dd) + Vector3.UP * (1.7 + (sin(k * 0.9) * 0.8 if wav else 0.0))
					pts.append(p)
					alive.append(true)
					regrow.append(0.0)
			d += gap
	multimesh = MultiMesh.new()
	multimesh.transform_format = MultiMesh.TRANSFORM_3D
	multimesh.mesh = mesh
	multimesh.instance_count = pts.size()
	cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	_update()

func _update() -> void:
	for i in pts.size():
		if alive[i]:
			var b := Basis(Vector3.UP, t * 2.0 + i * 0.5).scaled(Vector3.ONE * 1.1)
			multimesh.set_instance_transform(i, Transform3D(b, pts[i] + Vector3.UP * sin(t * 3.0 + i) * 0.15))
		else:
			multimesh.set_instance_transform(i, Transform3D(Basis.from_scale(Vector3.ONE * 0.001), pts[i]))

## Returns how many carrots the engine (at head) picked up this frame.
func collect(head: Vector3) -> int:
	var got := 0
	for i in pts.size():
		if alive[i] and pts[i].distance_squared_to(head + Vector3.UP * 1.7) < 6.5:
			alive[i] = false
			regrow[i] = 80.0
			got += 1
	return got

func _process(dt: float) -> void:
	t += dt
	for i in pts.size():
		if not alive[i]:
			regrow[i] -= dt
			if regrow[i] <= 0.0:
				alive[i] = true
	_update()
