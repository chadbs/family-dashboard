class_name Icons
extends Control
## Picture icons, drawn in code like stickers (thick dark outline, bright
## fill) so a two-year-old can read every sign and card without words.
## Icons.tex(id) gives a texture for 3D signs; Icons.new() + id draws in UI.

const OUT := Color(0.18, 0.12, 0.2)
const IDS := ["home", "farm", "beach", "grandma", "icecream", "rocket", "carrot", "milk", "log",
	"bunny", "turtle", "giraffe", "star", "camera", "gift", "heart", "question", "whistle", "plane", "left", "right", "up", "down", "bolt", "pause"]

static var _tex := {}
static var _holder: Node

var id := "star"

static func setup(holder: Node) -> void:
	_holder = holder
	var all: Array = IDS.duplicate()
	for i in IDS:
		all.append("b:" + i)   # badge: the icon on a round white sign
	for i in all:
		var vp := SubViewport.new()
		vp.size = Vector2i(256, 256)
		vp.transparent_bg = true
		vp.render_target_update_mode = SubViewport.UPDATE_ONCE
		vp.disable_3d = true
		var ic := Icons.new()
		ic.id = i
		ic.size = Vector2(256, 256)
		vp.add_child(ic)
		holder.add_child(vp)
		_tex[i] = vp.get_texture()

static func tex(i: String) -> Texture2D:
	if not _tex.has(i):
		var p := "res://baked/icon_%s.png" % i.replace(":", "-")
		_tex[i] = load(p if ResourceLoader.exists(p) else "res://baked/icon_star.png")
	return _tex[i]

func _init() -> void:
	mouse_filter = Control.MOUSE_FILTER_IGNORE

func set_icon(i: String) -> void:
	id = i
	queue_redraw()

# --- drawing helpers (in a 256 x 256 box, scaled to the control's size) ---

func _poly(pts: PackedVector2Array, col: Color, ow := 9.0) -> void:
	draw_colored_polygon(pts, col)
	var closed := pts.duplicate()
	closed.append(pts[0])
	draw_polyline(closed, OUT, ow, true)

func _circ(c: Vector2, r: float, col: Color, ow := 9.0) -> void:
	draw_circle(c, r + ow * 0.5, OUT)
	draw_circle(c, r - ow * 0.5 + 1.0, col)

func _rect(r: Rect2, col: Color, ow := 9.0) -> void:
	_poly(PackedVector2Array([r.position, Vector2(r.end.x, r.position.y), r.end, Vector2(r.position.x, r.end.y)]), col, ow)

func _ellipse(c: Vector2, rx: float, ry: float, col: Color, ow := 9.0, a0 := 0.0, a1 := TAU) -> void:
	var pts := PackedVector2Array()
	var n := 28
	for i in n + 1:
		var a := a0 + (a1 - a0) * i / n
		pts.append(c + Vector2(cos(a) * rx, sin(a) * ry))
	if a1 - a0 < TAU - 0.01:
		pts.append(c)
	_poly(pts, col, ow)

func _star(c: Vector2, r: float, col: Color) -> void:
	var pts := PackedVector2Array()
	for i in 10:
		var a := -PI * 0.5 + PI * i / 5.0
		var rr := r if i % 2 == 0 else r * 0.45
		pts.append(c + Vector2(cos(a), sin(a)) * rr)
	_poly(pts, col)

func _draw() -> void:
	var s := size.x / 256.0
	var which := id
	if id.begins_with("b:"):
		which = id.substr(2)
		draw_set_transform(Vector2.ZERO, 0.0, Vector2(s, s))
		draw_circle(Vector2(128, 128), 126, OUT)
		draw_circle(Vector2(128, 128), 117, Color(1, 0.62, 0.72))
		draw_circle(Vector2(128, 128), 104, Color(1, 1, 1))
		draw_set_transform(Vector2(128, 128) * s * 0.29, 0.0, Vector2(s, s) * 0.71)
	else:
		draw_set_transform(Vector2.ZERO, 0.0, Vector2(s, s))
	_draw_id(which)
	draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)

func _draw_id(which: String) -> void:
	match which:
		"home":
			_rect(Rect2(58, 118, 140, 104), Color(1.0, 0.78, 0.82))
			_poly(PackedVector2Array([Vector2(40, 124), Vector2(128, 44), Vector2(216, 124)]), Color(0.95, 0.3, 0.3))
			_rect(Rect2(110, 160, 36, 62), Color(0.6, 0.38, 0.25))
			_rect(Rect2(72, 140, 28, 26), Color(0.6, 0.85, 1.0), 7)
			_rect(Rect2(156, 140, 28, 26), Color(0.6, 0.85, 1.0), 7)
			_circ(Vector2(128, 100), 12, Color(1, 0.9, 0.3), 6)
		"farm":
			_rect(Rect2(56, 110, 144, 112), Color(0.88, 0.22, 0.2))
			_poly(PackedVector2Array([Vector2(44, 116), Vector2(80, 60), Vector2(176, 60), Vector2(212, 116)]), Color(0.7, 0.15, 0.15))
			_rect(Rect2(98, 150, 60, 72), Color(1, 1, 1))
			draw_line(Vector2(98, 150), Vector2(158, 222), OUT, 7)
			draw_line(Vector2(158, 150), Vector2(98, 222), OUT, 7)
			_rect(Rect2(112, 82, 32, 22), Color(1, 1, 1), 6)
		"beach":
			_ellipse(Vector2(128, 230), 120, 50, Color(0.98, 0.86, 0.55), 8, PI, TAU)
			_poly(PackedVector2Array([Vector2(8, 200), Vector2(248, 200), Vector2(248, 230), Vector2(8, 230)]), Color(0.35, 0.75, 0.95), 8)
			draw_line(Vector2(128, 90), Vector2(140, 214), OUT, 10)
			_ellipse(Vector2(128, 100), 92, 62, Color(1, 0.35, 0.4), 9, PI, TAU)
			_poly(PackedVector2Array([Vector2(128, 100), Vector2(98, 42), Vector2(158, 42)]), Color(1, 1, 1), 6)
			_circ(Vector2(206, 50), 22, Color(1, 0.85, 0.2), 7)
		"grandma":
			_circ(Vector2(128, 70), 34, Color(0.92, 0.92, 0.95))
			_circ(Vector2(128, 140), 72, Color(1.0, 0.88, 0.78))
			_ellipse(Vector2(128, 90), 74, 30, Color(0.92, 0.92, 0.95), 8, PI, TAU)
			_circ(Vector2(100, 140), 18, Color(1, 1, 1, 0.3), 6)
			_circ(Vector2(156, 140), 18, Color(1, 1, 1, 0.3), 6)
			draw_line(Vector2(118, 140), Vector2(138, 140), OUT, 6)
			draw_circle(Vector2(100, 140), 6, OUT)
			draw_circle(Vector2(156, 140), 6, OUT)
			draw_circle(Vector2(84, 170), 11, Color(1, 0.6, 0.65))
			draw_circle(Vector2(172, 170), 11, Color(1, 0.6, 0.65))
			draw_arc(Vector2(128, 168), 22, 0.3, PI - 0.3, 16, OUT, 6)
		"icecream":
			_poly(PackedVector2Array([Vector2(84, 126), Vector2(172, 126), Vector2(128, 244)]), Color(0.92, 0.7, 0.4))
			draw_line(Vector2(100, 150), Vector2(150, 200), OUT, 4)
			draw_line(Vector2(156, 150), Vector2(110, 200), OUT, 4)
			_circ(Vector2(128, 104), 50, Color(1.0, 0.6, 0.75))
			_circ(Vector2(108, 64), 30, Color(0.65, 0.9, 1.0))
			_circ(Vector2(150, 60), 28, Color(1.0, 0.95, 0.7))
			_circ(Vector2(132, 26), 13, Color(0.95, 0.15, 0.25), 6)
		"rocket":
			_poly(PackedVector2Array([Vector2(96, 196), Vector2(160, 196), Vector2(128, 238)]), Color(1, 0.7, 0.15))
			_poly(PackedVector2Array([Vector2(86, 150), Vector2(56, 206), Vector2(96, 196)]), Color(0.95, 0.25, 0.3))
			_poly(PackedVector2Array([Vector2(170, 150), Vector2(200, 206), Vector2(160, 196)]), Color(0.95, 0.25, 0.3))
			_ellipse(Vector2(128, 128), 44, 78, Color(0.97, 0.97, 1.0))
			_ellipse(Vector2(128, 72), 34, 30, Color(0.95, 0.25, 0.3), 8, PI, TAU)
			_circ(Vector2(128, 120), 22, Color(0.5, 0.82, 1.0), 8)
		"carrot":
			_poly(PackedVector2Array([Vector2(86, 90), Vector2(170, 90), Vector2(132, 240)]), Color(1.0, 0.55, 0.12))
			draw_line(Vector2(104, 130), Vector2(124, 130), OUT, 5)
			draw_line(Vector2(130, 170), Vector2(146, 170), OUT, 5)
			_ellipse(Vector2(110, 56), 16, 40, Color(0.35, 0.78, 0.3), 7)
			_ellipse(Vector2(146, 56), 16, 40, Color(0.35, 0.78, 0.3), 7)
			_ellipse(Vector2(128, 48), 16, 44, Color(0.42, 0.84, 0.35), 7)
		"milk":
			_poly(PackedVector2Array([Vector2(86, 100), Vector2(106, 60), Vector2(150, 60), Vector2(170, 100), Vector2(170, 230), Vector2(86, 230)]), Color(1, 1, 1))
			_rect(Rect2(102, 30, 52, 34), Color(0.3, 0.6, 1.0), 8)
			_rect(Rect2(86, 130, 84, 56), Color(0.5, 0.75, 1.0), 7)
			_circ(Vector2(128, 158), 14, Color(1, 1, 1), 5)
		"log":
			_rect(Rect2(40, 96, 160, 80), Color(0.66, 0.44, 0.28))
			_ellipse(Vector2(200, 136), 30, 40, Color(0.92, 0.76, 0.52))
			draw_arc(Vector2(200, 136), 16, 0, TAU, 20, OUT, 5)
			draw_line(Vector2(60, 120), Vector2(150, 120), OUT, 5)
			draw_line(Vector2(80, 150), Vector2(170, 150), OUT, 5)
			_ellipse(Vector2(110, 84), 16, 22, Color(0.4, 0.8, 0.35), 6)
		"bunny":
			_ellipse(Vector2(96, 70), 22, 58, Color(1, 1, 1))
			_ellipse(Vector2(160, 70), 22, 58, Color(1, 1, 1))
			_ellipse(Vector2(96, 72), 9, 40, Color(1, 0.72, 0.8), 0.1)
			_ellipse(Vector2(160, 72), 9, 40, Color(1, 0.72, 0.8), 0.1)
			_circ(Vector2(128, 160), 72, Color(1, 1, 1))
			draw_circle(Vector2(102, 150), 11, OUT)
			draw_circle(Vector2(154, 150), 11, OUT)
			draw_circle(Vector2(106, 146), 4, Color(1, 1, 1))
			draw_circle(Vector2(158, 146), 4, Color(1, 1, 1))
			draw_circle(Vector2(128, 172), 9, Color(1, 0.5, 0.62))
			draw_circle(Vector2(86, 182), 12, Color(1, 0.7, 0.75))
			draw_circle(Vector2(170, 182), 12, Color(1, 0.7, 0.75))
		"turtle":
			_ellipse(Vector2(206, 150), 32, 28, Color(0.62, 0.86, 0.5))
			_ellipse(Vector2(70, 196), 22, 18, Color(0.62, 0.86, 0.5))
			_ellipse(Vector2(176, 200), 22, 18, Color(0.62, 0.86, 0.5))
			_ellipse(Vector2(120, 170), 92, 76, Color(0.32, 0.68, 0.36), 9, PI, TAU)
			_circ(Vector2(120, 132), 20, Color(0.25, 0.55, 0.3), 6)
			_circ(Vector2(80, 152), 14, Color(0.25, 0.55, 0.3), 6)
			_circ(Vector2(160, 152), 14, Color(0.25, 0.55, 0.3), 6)
			draw_circle(Vector2(214, 142), 7, OUT)
		"giraffe":
			_poly(PackedVector2Array([Vector2(100, 240), Vector2(112, 110), Vector2(148, 110), Vector2(150, 240)]), Color(1, 0.82, 0.4))
			_ellipse(Vector2(140, 84), 56, 40, Color(1, 0.82, 0.4))
			_ellipse(Vector2(176, 96), 26, 22, Color(1, 0.92, 0.65), 7)
			draw_line(Vector2(122, 46), Vector2(118, 18), OUT, 8)
			draw_line(Vector2(146, 44), Vector2(150, 16), OUT, 8)
			draw_circle(Vector2(118, 16), 9, Color(0.75, 0.48, 0.25))
			draw_circle(Vector2(150, 14), 9, Color(0.75, 0.48, 0.25))
			draw_circle(Vector2(140, 74), 8, OUT)
			draw_circle(Vector2(126, 160), 12, Color(0.78, 0.5, 0.26))
			draw_circle(Vector2(132, 205), 13, Color(0.78, 0.5, 0.26))
		"star":
			_star(Vector2(128, 136), 110, Color(1.0, 0.85, 0.2))
			draw_circle(Vector2(108, 130), 8, OUT)
			draw_circle(Vector2(148, 130), 8, OUT)
			draw_arc(Vector2(128, 150), 16, 0.4, PI - 0.4, 12, OUT, 5)
		"camera":
			_rect(Rect2(36, 84, 184, 124), Color(0.3, 0.35, 0.45))
			_rect(Rect2(90, 60, 70, 30), Color(0.3, 0.35, 0.45), 7)
			_circ(Vector2(128, 146), 44, Color(0.6, 0.85, 1.0))
			_circ(Vector2(128, 146), 20, Color(0.2, 0.25, 0.35), 5)
			draw_circle(Vector2(190, 108), 9, Color(1, 0.85, 0.3))
		"gift":
			_rect(Rect2(52, 110, 152, 120), Color(0.45, 0.65, 1.0))
			_rect(Rect2(40, 84, 176, 36), Color(0.55, 0.75, 1.0))
			_rect(Rect2(116, 84, 24, 146), Color(1, 0.4, 0.5), 6)
			_ellipse(Vector2(102, 70), 28, 18, Color(1, 0.4, 0.5), 7)
			_ellipse(Vector2(154, 70), 28, 18, Color(1, 0.4, 0.5), 7)
		"heart":
			var pts := PackedVector2Array()
			for i in 40:
				var tt := TAU * i / 40.0
				var x := 16.0 * pow(sin(tt), 3.0)
				var y := -(13.0 * cos(tt) - 5.0 * cos(2 * tt) - 2.0 * cos(3 * tt) - cos(4 * tt))
				pts.append(Vector2(128, 120) + Vector2(x, y) * 6.2)
			_poly(pts, Color(1, 0.35, 0.5))
		"question":
			_circ(Vector2(128, 128), 100, Color(1, 1, 1))
			draw_arc(Vector2(128, 100), 34, PI, TAU + 0.6, 20, OUT, 18)
			draw_line(Vector2(150, 126), Vector2(128, 150), OUT, 18)
			draw_circle(Vector2(128, 190), 12, OUT)
		"left", "right", "up", "down":
			var a := {"left": PI, "right": 0.0, "up": -PI * 0.5, "down": PI * 0.5}[which] as float
			var pts := PackedVector2Array()
			for v in [Vector2(92, 0), Vector2(-20, -84), Vector2(-20, -40), Vector2(-88, -40), Vector2(-88, 40), Vector2(-20, 40), Vector2(-20, 84)]:
				pts.append(Vector2(128, 128) + (v as Vector2).rotated(a))
			_poly(pts, Color(0.35, 0.62, 1.0), 11)
		"bolt":
			_poly(PackedVector2Array([Vector2(150, 20), Vector2(60, 140), Vector2(120, 140), Vector2(96, 236), Vector2(200, 104), Vector2(138, 104)]), Color(1, 0.82, 0.2), 11)
		"pause":
			_rect(Rect2(66, 50, 44, 156), Color(1, 1, 1))
			_rect(Rect2(146, 50, 44, 156), Color(1, 1, 1))
		"plane":
			_ellipse(Vector2(128, 140), 100, 30, Color(1.0, 0.5, 0.45))
			_poly(PackedVector2Array([Vector2(110, 140), Vector2(70, 60), Vector2(100, 60), Vector2(160, 140)]), Color(1, 0.96, 0.88))
			_poly(PackedVector2Array([Vector2(110, 140), Vector2(70, 220), Vector2(100, 220), Vector2(160, 140)]), Color(1, 0.96, 0.88))
			_poly(PackedVector2Array([Vector2(36, 140), Vector2(20, 96), Vector2(46, 96), Vector2(64, 132)]), Color(0.3, 0.6, 1.0))
			_circ(Vector2(186, 132), 12, Color(0.6, 0.85, 1.0), 6)
			_circ(Vector2(150, 132), 10, Color(0.6, 0.85, 1.0), 6)
			draw_line(Vector2(232, 104), Vector2(232, 176), OUT, 10)
		"whistle":
			_ellipse(Vector2(140, 150), 70, 54, Color(1, 0.82, 0.3))
			_rect(Rect2(40, 108, 90, 34), Color(1, 0.82, 0.3))
			for i in 3:
				draw_arc(Vector2(200, 80), 24 + i * 20, -1.2, 0.2, 10, OUT, 7)
	draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)
