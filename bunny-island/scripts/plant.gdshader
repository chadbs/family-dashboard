shader_type spatial;
render_mode unshaded, cull_disabled;

#include "daylight.gdshaderinc"

// Every tree, bush, flower and blade of grass: one sheet, one material.
// COLOR.rgb = baked shade, COLOR.a = how far the wind moves this point.

uniform sampler2D sheet : source_color, filter_linear_mipmap, repeat_disable;
uniform float sway = 0.13;

varying vec3 world_n;

void vertex() {
	vec3 w = MODEL_MATRIX[3].xyz;
	float t = TIME * 1.4 + w.x * 0.21 + w.z * 0.17;
	float s = (sin(t + VERTEX.y * 0.4) + 0.4 * sin(t * 2.7 + VERTEX.x * 2.0)) * sway * COLOR.a;
	VERTEX.x += s;
	VERTEX.z += s * 0.6;
	world_n = mat3(MODEL_MATRIX) * NORMAL;
}

void fragment() {
	vec4 c = texture(sheet, UV);
	// keep leaves full in the distance, where mipmaps would thin them out
	vec2 px = UV * vec2(textureSize(sheet, 0));
	float lod = max(0.0, 0.5 * log2(max(dot(dFdx(px), dFdx(px)), dot(dFdy(px), dFdy(px)))));
	if (c.a * (1.0 + lod * 0.22) < 0.42) {
		discard;
	}
	vec3 t = c.rgb * COLOR.rgb;
	vec3 n = normalize(FRONT_FACING ? world_n : -world_n);
	float d = max(0.0, (dot(n, SUN_DIR) + 1.0) * 0.25);
	// the last part is sunlight glowing through the leaves
	ALBEDO = t * 1.9 * (skylight(n, CAMERA_POSITION_WORLD) + SUN * (d + (1.0 - d) * t * vec3(0.55, 0.6, 0.25)));
}
