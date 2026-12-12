extends SceneTree
func _p(n: Node, d: int) -> void:
	var extra := ""
	if n is MeshInstance3D:
		extra = " mesh surfaces=%d" % n.mesh.get_surface_count()
	if n is Node3D:
		extra += " pos=%s" % str(n.position)
	print("  ".repeat(d), n.name, " [", n.get_class(), "]", extra)
	for c in n.get_children():
		_p(c, d + 1)
func _initialize() -> void:
	for f in OS.get_cmdline_user_args():
		print("== ", f)
		var s = load(f).instantiate()
		_p(s, 0)
	quit()
