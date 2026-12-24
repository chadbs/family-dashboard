shader_type spatial;
render_mode unshaded;

#include "daylight.gdshaderinc"

// Every animal. The same mesh is drawn a few times, each copy a little
// further out (a MultiMesh), and only the strands that reach that far are
// kept: real fur, in one draw. Heads, ears, arms and eyes move here too.
// What the numbers in the mesh mean: tools/blender/critters.py

uniform sampler2D strands : filter_linear_mipmap, repeat_enable;
uniform vec3 fur_tint : source_color = vec3(1.0);
uniform vec3 accent : source_color = vec3(1.0, 0.3, 0.4);
uniform float layers = 8.0;
uniform vec4 pose = vec4(0.0);        // ear swing, ear wave, head tilt, blink (0 open, 1 shut)
uniform vec4 pose2 = vec4(0.0);       // arm wave, arm swing, head nod
uniform vec3 head_at = vec3(0.0, 1.0, 0.0);
uniform vec3 ear_at = vec3(0.15, 1.8, 0.0);
uniform vec3 arm_at = vec3(0.3, 0.9, 0.0);
uniform float eye_y = 1.5;

varying flat float h;
varying flat float mask;
varying float shine;
varying float fur;
varying vec3 world_n;
varying vec3 eye;

mat2 rot(float a) { return mat2(vec2(cos(a), sin(a)), vec2(-sin(a), cos(a))); }

void vertex() {
	h = float(INSTANCE_ID) / max(layers - 1.0, 1.0);
	fur = CUSTOM0.x;
	shine = CUSTOM0.y;
	mask = floor(UV2.y + 0.5);
	float part = floor(UV2.x + 0.5);
	vec3 v = VERTEX + NORMAL * fur * h;
	v.y -= fur * h * h * 0.4;
	vec3 n = NORMAL;
	if (part > 4.5 && part < 5.5) {
		v.y = eye_y + (v.y - eye_y) * (1.0 - 0.9 * pose.w);
	}
	if (part > 1.5 && part < 3.5) {
		vec3 p = ear_at * vec3(part < 2.5 ? -1.0 : 1.0, 1.0, 1.0);
		float z = part < 2.5 ? pose.x * 0.4 : pose.y;
		v -= p;
		v.yz = rot(part < 2.5 ? pose.x : pose.x * 0.7) * v.yz;
		v.xy = rot(-z) * v.xy;
		v += p;
	}
	if ((part > 3.5 && part < 4.5) || part > 5.5) {
		float s = part > 5.5 ? 1.0 : -1.0;
		vec3 p = arm_at * vec3(s, 1.0, 1.0);
		float up = part > 5.5 ? pose2.x : pose2.x * 0.0;
		v -= p;
		v.yz = rot(up * 1.7 + pose2.y * s) * v.yz;
		n.yz = rot(up * 1.7 + pose2.y * s) * n.yz;
		v.xy = rot(up * 0.5) * v.xy;
		v += p;
	}
	if (part > 0.5 && part < 5.5 && !(part > 3.5 && part < 4.5)) {
		v -= head_at;
		v.xy = rot(pose.z) * v.xy;
		v.yz = rot(pose2.z) * v.yz;
		n.xy = rot(pose.z) * n.xy;
		n.yz = rot(pose2.z) * n.yz;
		v += head_at;
	}
	VERTEX = v;
	NORMAL = n;
	world_n = normalize(mat3(MODEL_MATRIX) * NORMAL);
	eye = CAMERA_POSITION_WORLD - (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

void fragment() {
	float s = texture(strands, UV * 2.0).r;
	if (h > 0.0 && (s < h || fur < 0.005)) {
		discard;
	}
	vec3 c = COLOR.rgb;
	c *= mask > 1.5 ? accent : (mask > 0.5 ? fur_tint : vec3(1.0));
	float furry = smoothstep(0.004, 0.03, fur);
	c *= mix(1.0, mix(0.80, 1.28, h) * (0.88 + 0.3 * s), furry);
	vec3 n = normalize(world_n);
	vec3 v = normalize(eye);
	float r = mix(0.85, 0.08, shine);
	// light wraps softly round the coat
	float wrap = max(0.0, (dot(n, SUN_DIR) + r) / ((1.0 + r) * (1.0 + r)));
	vec3 o = c * mix(0.5, 1.08, COLOR.a) * (skylight(n, CAMERA_POSITION_WORLD) + SUN * wrap);
	if (shine > 0.02) {
		o += shine_of(n, v, r, vec3(mix(0.004, 0.058, shine)));
	}
	// daylight catching the edges of the coat
	float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);
	ALBEDO = soft(o + c * rim * furry * 0.35);
}
