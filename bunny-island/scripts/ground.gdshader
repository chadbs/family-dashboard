shader_type spatial;
render_mode diffuse_burley, specular_schlick_ggx;

// Painted ground: grass, sand, rock, dirt and snow textures blended by
// weights baked into the vertex colours (r sand, g rock, b dirt, a snow),
// with two texture scales mixed by a noise so the tiling never shows, and
// baked ambient occlusion in UV.x.

uniform sampler2D grass_tex : source_color, filter_linear_mipmap_anisotropic, repeat_enable;
uniform sampler2D sand_tex : source_color, filter_linear_mipmap_anisotropic, repeat_enable;
uniform sampler2D rock_tex : source_color, filter_linear_mipmap_anisotropic, repeat_enable;
uniform sampler2D dirt_tex : source_color, filter_linear_mipmap_anisotropic, repeat_enable;
uniform sampler2D grass_nrm : hint_normal, filter_linear_mipmap, repeat_enable;
uniform sampler2D noise_tex : filter_linear, repeat_enable;
uniform vec3 rock_tint : source_color = vec3(0.78, 0.74, 0.72);

varying vec3 wp;

void vertex() {
	wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

vec3 two_scale(sampler2D t, vec2 p, float n) {
	vec3 a = texture(t, p).rgb;
	vec3 b = texture(t, p * 0.31 + vec2(0.37, 0.71)).rgb;
	return mix(a, b, 0.35 + 0.3 * n);
}

void fragment() {
	float n = texture(noise_tex, wp.xz * 0.006).r;
	float n2 = texture(noise_tex, wp.xz * 0.03 + vec2(0.5)).r;
	vec2 uv = wp.xz * 0.11;
	vec3 grass = two_scale(grass_tex, uv, n) * mix(0.82, 1.12, n2);
	grass = mix(grass, grass * vec3(1.08, 1.04, 0.82), smoothstep(0.55, 0.8, n) * 0.6);
	vec3 sand = two_scale(sand_tex, uv * 0.8, n);
	vec3 rock = two_scale(rock_tex, wp.xz * 0.05 + vec2(wp.y * 0.05, 0.0), n) * rock_tint;
	vec3 dirt = two_scale(dirt_tex, uv * 0.7, n);
	vec4 w = COLOR;
	vec3 col = grass;
	col = mix(col, sand, smoothstep(0.0, 1.0, w.r));
	col = mix(col, rock, smoothstep(0.0, 1.0, w.g));
	col = mix(col, dirt, smoothstep(0.0, 1.0, w.b) * 0.85);
	col = mix(col, vec3(0.95, 0.97, 1.0) * mix(0.9, 1.0, n2), smoothstep(0.0, 1.0, w.a));
	// under water: darker, bluer sand
	float under = smoothstep(0.3, -4.0, wp.y);
	col = mix(col, col * vec3(0.55, 0.75, 0.8), under);
	float ao = UV.x;
	ALBEDO = col * mix(0.55, 1.0, ao);
	ROUGHNESS = 0.92;
	SPECULAR = 0.2;
	vec3 nm = texture(grass_nrm, uv).rgb;
	NORMAL_MAP = mix(vec3(0.5, 0.5, 1.0), nm, (1.0 - w.r) * (1.0 - w.a) * 0.7);
}
