class_name Carrots
extends MultiMeshInstance3D
## Golden carrot trails floating over the rails. The train scoops them up as it
## goes; they grow back a while later. More of them on the branches, so there's
## a treat for exploring. They bob and spin in the shader, so a whole island of
## carrots costs the processor nothing.

const SPIN := """
shader_type spatial;
render_mode diffuse_lambert, specular_schlick_ggx;
varying float up;
void vertex() {
	float a = TIME * 2.0 + float(INSTANCE_ID) * 0.5;
	mat2 r = mat2(vec2(cos(a), sin(a)), vec2(-sin(a), cos(a)));
	VERTEX.xz = r * VERTEX.xz;
	NORMAL.xz = r * NORMAL.xz;
	VERTEX.y += sin(TIME * 3.0 + float(INSTANCE_ID)) * 0.14;
}
void fragment() {
	ALBEDO = COLOR.rgb;
	ROUGHNESS = 0.35;
	EMISSION = COLOR.rgb * 0.28;
}
"""

var pts := PackedVector3Array()
var gone := {}          # index -> seconds until it grows back
var cells := {}         # 20 m squares -> indices, so only nearby ones are checked

func build(tracks: Tracks) -> void:
	var m := MB.new()
	# one smooth, ringed root from tip to shoulder
	var prof := [[0.0, -0.95], [0.035, -0.86], [0.10, -0.56], [0.145, -0.34], [0.138, -0.32], [0.20, -0.04], [0.19, -0.02], [0.25, 0.20], [0.285, 0.36], [0.26, 0.47], [0.12, 0.53], [0.0, 0.52]]
	for k in prof.size() - 1:
		for q in 12:
			var a0 := TAU * q / 12.0
			var a1 := TAU * (q + 1) / 12.0
			var c0 := Vector3(cos(a0), 0, sin(a0))
			var c1 := Vector3(cos(a1), 0, sin(a1))
			var lo: Array = prof[k]
			var hi: Array = prof[k + 1]
			var nrm: Vector3 = ((c0 + c1).normalized() * (hi[1] - lo[1]) + Vector3.UP * (lo[0] - hi[0])).normalized()
			m.quad(c0 * lo[0] + Vector3.UP * lo[1], c1 * lo[0] + Vector3.UP * lo[1], c1 * hi[0] + Vector3.UP * hi[1], c0 * hi[0] + Vector3.UP * hi[1], Color(0.98, 0.56 if k % 3 else 0.50, 0.10), nrm)
	for k in 7:
		var a := TAU * k / 7.0
		m.rod(Vector3(0, 0.44, 0), Vector3(cos(a) * 0.26, 0.98 - 0.12 * (k % 2), sin(a) * 0.26), 0.035, Color(0.36, 0.66, 0.20), 4)
	var mat := ShaderMaterial.new()
	mat.shader = Shader.new()
	mat.shader.code = SPIN
	var col := m.C
	for i in col.size():
		col[i] = col[i].srgb_to_linear()
	m.C = col
	for ti in tracks.tr.size():
		var tk: Tracks.Trk = tracks.tr[ti]
		var gap := 110.0 if ti == 0 else 62.0
		var d := 40.0
		while d < tk.length - 30.0:
			if tk.flag(d) != 1:
				var wav := randf() < 0.5
				for k in 6:
					pts.append(tk.pos(d + k * 3.2) + Vector3.UP * (1.9 + (sin(k * 0.9) * 0.8 if wav else 0.0)))
			d += gap
	multimesh = MultiMesh.new()
	multimesh.transform_format = MultiMesh.TRANSFORM_3D
	multimesh.mesh = m.mesh(mat)
	multimesh.instance_count = pts.size()
	cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	for i in pts.size():
		multimesh.set_instance_transform(i, Transform3D(Basis.IDENTITY, pts[i]))
		var c := Vector2i(floori(pts[i].x / 20.0), floori(pts[i].z / 20.0))
		if not cells.has(c):
			cells[c] = PackedInt32Array()
		cells[c].append(i)

## Returns how many carrots the engine (at head) picked up this frame.
func collect(head: Vector3) -> int:
	var got := 0
	var c := Vector2i(floori(head.x / 20.0), floori(head.z / 20.0))
	for dx in range(-1, 2):
		for dz in range(-1, 2):
			for i in cells.get(c + Vector2i(dx, dz), PackedInt32Array()):
				if not gone.has(i) and pts[i].distance_squared_to(head + Vector3.UP * 1.9) < 6.5:
					gone[i] = 80.0
					multimesh.set_instance_transform(i, Transform3D(Basis.from_scale(Vector3.ONE * 0.0001), pts[i]))
					got += 1
	return got

func _process(dt: float) -> void:
	for i in gone.keys():
		gone[i] -= dt
		if gone[i] <= 0.0:
			gone.erase(i)
			multimesh.set_instance_transform(i, Transform3D(Basis.IDENTITY, pts[i]))
