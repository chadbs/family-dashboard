shader_type spatial;
render_mode diffuse_lambert, specular_disabled, cull_disabled;

// Used only while baking: paints the island at full quality, lit by the sun
// and seven sky lights that all cast shadows.

uniform sampler2D grass : source_color, filter_linear_mipmap, repeat_enable;
uniform sampler2D sand : source_color, filter_linear_mipmap, repeat_enable;
uniform sampler2D rock : source_color, filter_linear_mipmap, repeat_enable;
uniform sampler2D gravel : source_color, filter_linear_mipmap, repeat_enable;
uniform sampler2D noise : filter_linear_mipmap, repeat_enable;

varying vec3 wp;
varying vec3 wn;

void vertex() {
	wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
	wn = NORMAL;
}

void fragment() {
	vec2 p = wp.xz;
	float n1 = texture(noise, p * 0.0031).r;
	float n2 = texture(noise, p * 0.017 + 0.3).r;
	float n3 = texture(noise, p * 0.09 + 0.7).r;
	float n4 = texture(noise, p * 0.31).r;
	float h = wp.y;
	// meadow: lush hollows, drier crowns, clover patches, worn spots
	vec3 g = mix(texture(grass, p / 2.4).rgb, texture(grass, p / 9.7 + 0.37).rgb, 0.4);
	float dry = smoothstep(0.42, 0.72, n1 * 0.55 + n2 * 0.45 + (h - 6.0) * 0.008);
	g *= mix(vec3(0.86, 0.98, 0.80), vec3(1.42, 1.18, 0.92), dry);
	g *= 0.72 + 0.62 * n3;
	g = mix(g, g * vec3(0.72, 0.92, 0.80), smoothstep(0.56, 0.70, n2));
	g = mix(g, vec3(0.30, 0.23, 0.13), smoothstep(0.71, 0.80, n4 * 0.5 + n3 * 0.5) * 0.45);
	vec3 s = mix(texture(sand, p / 3.0).rgb, texture(sand, p.yx / 11.0).rgb, 0.4) * (0.86 + 0.28 * n2);
	s *= mix(vec3(0.62, 0.56, 0.50), vec3(1.0), smoothstep(0.15, 0.95, h + (n2 - 0.5) * 0.7));
	vec3 r = mix(texture(rock, vec2(p.x + p.y, h * 1.3) / 9.0).rgb, texture(rock, p / 17.0).rgb, 0.45) * (0.72 + 0.6 * n2);
	vec3 v = texture(gravel, p / 1.6).rgb * vec3(0.95, 0.88, 0.76) * (0.75 + 0.4 * n3);
	float up = normalize(wn).y;
	float wr = smoothstep(0.88, 0.74, up + (n3 - 0.5) * 0.22);
	wr = max(wr, smoothstep(30.0, 44.0, h + (n2 - 0.5) * 22.0));
	float ws = 1.0 - smoothstep(0.7, 1.7, h + (n2 - 0.5) * 1.5 + (n4 - 0.5) * 0.5);
	float wv = smoothstep(0.30, 0.62, COLOR.b + (n3 - 0.5) * 0.75 + (n4 - 0.5) * 0.25);
	vec3 c = mix(g, r, wr);
	c = mix(c, s, ws);
	c = mix(c, v, wv * (1.0 - ws * 0.6));
	float sn = smoothstep(46.0, 53.0, h + (n2 - 0.5) * 16.0) * smoothstep(0.52, 0.72, up + (n3 - 0.5) * 0.2);
	c = mix(c, vec3(0.90, 0.93, 0.98), sn);
	// under the sea: blue-green sand with ribbons of weed
	c = mix(c, mix(s * vec3(0.78, 0.92, 0.84), vec3(0.10, 0.20, 0.13), smoothstep(0.56, 0.68, n2) * 0.7), smoothstep(0.0, -2.0, h));
	ALBEDO = c;
	ROUGHNESS = 1.0;
}
