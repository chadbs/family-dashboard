shader_type spatial;
render_mode unshaded, cull_disabled, fog_disabled, depth_draw_opaque;

// The one material for light, smoke, dust, soft shadows and picture signs.

uniform sampler2D tex : source_color, hint_default_white, filter_linear_mipmap, repeat_disable;
uniform vec4 tint : source_color = vec4(1.0);
uniform float face = 0.0;        // 1 = always faces you, 2 = and turns (smoke)
uniform float near_fade = 0.0;   // fade out when closer than this

void vertex() {
	if (face > 0.5) {
		vec2 s = vec2(length(MODEL_MATRIX[0].xyz), length(MODEL_MATRIX[1].xyz));
		float a = face > 1.5 ? INSTANCE_CUSTOM.x : 0.0;
		VERTEX = vec3(mat2(vec2(cos(a), sin(a)), vec2(-sin(a), cos(a))) * (VERTEX.xy * s), 0.0);
		MODELVIEW_MATRIX = VIEW_MATRIX * mat4(INV_VIEW_MATRIX[0], INV_VIEW_MATRIX[1], INV_VIEW_MATRIX[2], MODEL_MATRIX[3]);
	}
}

void fragment() {
	vec4 c = texture(tex, UV) * tint * COLOR;
	if (near_fade > 0.0) {
		c.a *= clamp((-VERTEX.z - near_fade * 0.15) / near_fade, 0.0, 1.0);
	}
	ALBEDO = c.rgb;
	ALPHA = c.a;
}
