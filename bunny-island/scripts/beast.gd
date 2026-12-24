class_name Beast
extends MultiMeshInstance3D
## One animal's body: a Blender-sculpted mesh drawn in fur layers by
## critter.gdshader. Used by the bunny, turtle and giraffe families (Critter)
## and by the farm and beach animals (Animal).

# where the head, right ear and left arm turn, and the height of the eyes
const RIG := {
	"bunny": [Vector3(0, 1.16, -0.08), Vector3(0.15, 1.76, -0.02), Vector3(0.31, 0.94, -0.22), 1.585],
	"turtle": [Vector3(0, 0.78, -1.02), Vector3.ZERO, Vector3(0.55, 0.30, -0.50), 1.04],
	"giraffe": [Vector3(0, 2.45, -0.62), Vector3(0.16, 2.68, -0.58), Vector3.ZERO, 2.615],
	"sheep": [Vector3(0, 1.08, -0.62), Vector3(0.16, 1.12, -0.66), Vector3.ZERO, 1.13],
	"cow": [Vector3(0, 1.60, -1.0), Vector3(0.17, 1.74, -1.02), Vector3.ZERO, 1.71],
	"chick": [Vector3(0, 0.525, -0.125), Vector3.ZERO, Vector3(0.16, 0.375, 0), 0.66],
	"seaturtle": [Vector3(0, 0.17, -0.95), Vector3.ZERO, Vector3(0.45, 0.12, -0.50), 0.27],
	"crab": [Vector3(0, 0.3, 0), Vector3.ZERO, Vector3(0.30, 0.25, -0.20), 0.46],
}
const LAYERS := {"bunny": 9, "sheep": 9, "chick": 8, "giraffe": 5, "cow": 5, "turtle": 1, "seaturtle": 1, "crab": 1}

static var _mm := {}

var kind := "bunny"
var mat: ShaderMaterial
var _look := 0.0
var _want := 1

static func make(k: String, fur := Color.WHITE, accent := Color.WHITE) -> Beast:
	var b := Beast.new()
	b.kind = k
	if not _mm.has(k):
		var n: Node3D = load("res://models/real/%s.glb" % k).instantiate()
		_mm[k] = n.find_children("*", "MeshInstance3D", true, false)[0].mesh
		n.free()
	var m := MultiMesh.new()
	m.transform_format = MultiMesh.TRANSFORM_3D
	m.mesh = _mm[k]
	m.instance_count = LAYERS[k]
	for i in m.instance_count:
		m.set_instance_transform(i, Transform3D.IDENTITY)
	b.multimesh = m
	b.custom_aabb = m.mesh.get_aabb().grow(0.35)
	b.mat = ShaderMaterial.new()
	b.mat.shader = load("res://scripts/critter.gdshader")
	b.mat.set_shader_parameter("strands", load("res://baked/strands.png"))
	b.mat.set_shader_parameter("fur_tint", fur)
	b.mat.set_shader_parameter("accent", accent)
	b.mat.set_shader_parameter("layers", float(LAYERS[k]))
	var r: Array = RIG[k]
	b.mat.set_shader_parameter("head_at", r[0])
	b.mat.set_shader_parameter("ear_at", r[1])
	b.mat.set_shader_parameter("arm_at", r[2])
	b.mat.set_shader_parameter("eye_y", r[3])
	b.material_override = b.mat
	b.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	b._look = randf() * 0.3
	return b

func pose(ear: float, ear_wave: float, tilt: float, blink: float, arm := 0.0, swing := 0.0, nod := 0.0) -> void:
	mat.set_shader_parameter("pose", Vector4(ear, ear_wave, tilt, blink))
	mat.set_shader_parameter("pose2", Vector4(arm, swing, nod, 0.0))

## Full fur up close, a couple of layers further off, plain in the distance.
func _process(dt: float) -> void:
	_look -= dt
	if _look > 0.0:
		return
	_look = 0.3
	var cam := get_viewport().get_camera_3d()
	if cam == null:
		return
	var d := cam.global_position.distance_to(global_position)
	var full: int = LAYERS[kind]
	var n := full if d < 26.0 else (ceili(full * 0.5) if d < 48.0 else 1)
	if n == _want:
		return
	_want = n
	multimesh.visible_instance_count = n
	mat.set_shader_parameter("layers", float(n))
