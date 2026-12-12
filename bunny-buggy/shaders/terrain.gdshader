shader_type spatial;
render_mode blend_mix, depth_draw_opaque, cull_back, diffuse_burley, specular_schlick_ggx;

// Beach Buggy Racing 2-style 4-layer hand-painted PBR splat terrain shader.
// Vertex COLOR weights: r = base/sand, g = meadow/grass, b = coastal road, a = steep rock/cliff.

uniform sampler2D tex_base : source_color, filter_linear_mipmap, repeat_enable;
uniform sampler2D nrm_base : hint_normal, filter_linear_mipmap, repeat_enable;
uniform sampler2D tex_grass : source_color, filter_linear_mipmap, repeat_enable;
uniform sampler2D nrm_grass : hint_normal, filter_linear_mipmap, repeat_enable;
uniform sampler2D tex_road : source_color, filter_linear_mipmap, repeat_enable;
uniform sampler2D nrm_road : hint_normal, filter_linear_mipmap, repeat_enable;
uniform sampler2D tex_rock : source_color, filter_linear_mipmap, repeat_enable;
uniform sampler2D nrm_rock : hint_normal, filter_linear_mipmap, repeat_enable;

uniform float uv_scale = 0.09;
uniform float water_level = 0.0;
uniform float has_water = 1.0;
uniform vec3 tint_base : source_color = vec3(1.0);
uniform vec3 tint_grass : source_color = vec3(1.0);
uniform vec3 tint_road : source_color = vec3(1.0);
uniform vec3 tint_rock : source_color = vec3(1.0);

varying vec3 v_world;
varying vec4 v_splat;

void vertex() {
	v_world = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
	v_splat = COLOR;
}

void fragment() {
	vec2 uv = v_world.xz * uv_scale;
	vec2 uv_rock = v_world.xz * (uv_scale * 0.72) + vec2(0.0, v_world.y * 0.08);

	vec4 w = max(v_splat, vec4(0.0));
	float wsum = max(w.r + w.g + w.b + w.a, 0.001);
	w /= wsum;

	vec3 alb = vec3(0.0);
	vec3 nrm = vec3(0.0, 0.0, 0.001);
	if (w.r > 0.01) {
		alb += texture(tex_base, uv).rgb * tint_base * w.r;
		nrm += texture(nrm_base, uv).rgb * w.r;
	}
	if (w.g > 0.01) {
		alb += texture(tex_grass, uv * 1.15).rgb * tint_grass * w.g;
		nrm += texture(nrm_grass, uv * 1.15).rgb * w.g;
	}
	if (w.b > 0.01) {
		alb += texture(tex_road, uv * 1.25).rgb * tint_road * w.b;
		nrm += texture(nrm_road, uv * 1.25).rgb * w.b;
	}
	if (w.a > 0.01) {
		alb += texture(tex_rock, uv_rock).rgb * tint_rock * w.a;
		nrm += texture(nrm_rock, uv_rock).rgb * w.a;
	}
	nrm = normalize(nrm);

	// Soft large-scale sunlit color variation so terrain feels richly painted
	float macro = sin(v_world.x * 0.035) * cos(v_world.z * 0.035) * 0.07;
	alb *= (1.0 + macro);

	// Wet glossy darkened sand right where ocean waves kiss the beach!
	float wet = has_water * smoothstep(water_level + 1.15, water_level - 0.15, v_world.y);
	alb = mix(alb, alb * vec3(0.68, 0.66, 0.62), wet * 0.72);

	ALBEDO = alb;
	NORMAL_MAP = nrm;
	NORMAL_MAP_DEPTH = 0.85;
	ROUGHNESS = mix(0.84 - w.b * 0.12, 0.14, wet);
	SPECULAR = mix(0.32, 0.72, wet);
}
