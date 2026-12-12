shader_type spatial;
render_mode cull_disabled, diffuse_lambert_wrap, specular_disabled;

// Grass and flowers that sway in the breeze (tips move, roots stay put).
uniform sampler2D tex : source_color, filter_linear_mipmap, repeat_disable;
uniform vec4 tint : source_color = vec4(1.0);
uniform float strength = 0.18;

void vertex() {
	vec3 wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
	float h = clamp(VERTEX.y * 2.5, 0.0, 1.0);
	float w = sin(TIME * 1.7 + wp.x * 0.35 + wp.z * 0.21) + 0.5 * sin(TIME * 2.9 + wp.x * 0.9);
	VERTEX.x += w * strength * h;
	VERTEX.z += w * strength * 0.6 * h;
}

void fragment() {
	vec4 c = texture(tex, UV) * tint;
	if (c.a < 0.45) {
		discard;
	}
	ALBEDO = c.rgb;
	ROUGHNESS = 1.0;
	BACKLIGHT = vec3(0.25, 0.3, 0.15);
}
