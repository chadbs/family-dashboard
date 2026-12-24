// The game's own daylight: one sun and the sky around it. Godot's general
// lighting handles every kind of lamp and shadow, and that made the TV spend
// several seconds per material preparing it the first time the game ran.
// The numbers were measured from Godot's own lighting of this sky (world.gd);
// if the sun or the sky there changes, change them here too.

const vec3 SUN_DIR = vec3(-0.411958, 0.743145, 0.527282);
const vec3 SUN = vec3(1.15, 1.081, 0.943);

// at: where the camera is. Colorado (plane.gd) lies past z = 4000, and snow
// throws light everywhere.
vec3 skylight(vec3 n, vec3 at) {
	float gain = 1.0 + 0.55 * smoothstep(2600.0, 4000.0, at.z);
	return mix(vec3(0.50, 0.54, 0.565), vec3(0.55, 0.615, 0.73), n.y * 0.5 + 0.5) * gain;
}

// bright whites ease off instead of turning into flat paper
vec3 soft(vec3 c) {
	return mix(c, 1.0 - 0.28 * exp(-(c - 0.72) / 0.28), step(0.72, c));
}

// blurry reflection of the sky plus the sun's glint; r = roughness, f0 = how
// much is mirrored head-on
vec3 shine_of(vec3 n, vec3 v, float r, vec3 f0) {
	vec3 l = reflect(-v, n);
	vec3 sky = l.y > 0.0 ? mix(vec3(0.42, 0.55, 0.68), vec3(0.14, 0.34, 0.64), smoothstep(0.0, 0.8, l.y)) : mix(vec3(0.42, 0.55, 0.68), vec3(0.05, 0.22, 0.35), smoothstep(0.0, 0.6, -l.y));
	float nv = clamp(dot(n, v), 0.0, 1.0);
	float edge = pow(1.0 - nv, 5.0) * (1.0 - r) * (1.0 - r);
	vec3 c = sky * (f0 * (1.0 - 0.35 * r) + edge * 0.6);
	vec3 h = normalize(SUN_DIR + v);
	float a = max(r * r, 0.01);
	float nh = clamp(dot(n, h), 0.0, 1.0);
	float lh = clamp(dot(SUN_DIR, h), 0.1, 1.0);
	float d = nh * nh * (a * a - 1.0) + 1.0;
	float g = a * a / (d * d * 4.0 * lh * lh * (r + 0.5));
	return c + SUN * f0 * min(g, 12.0) * clamp(dot(n, SUN_DIR), 0.0, 1.0);
}
