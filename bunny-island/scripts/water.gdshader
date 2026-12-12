shader_type spatial;
render_mode cull_disabled, specular_schlick_ggx;

// Stylised sea: colour from the depth of the land below (a heightmap of the
// island), soft moving sparkle, and a ring of foam where the waves meet sand.

uniform sampler2D heightmap : filter_linear, repeat_disable;
uniform vec4 bounds = vec4(-330.0, -380.0, 660.0, 660.0);
uniform vec3 deep : source_color = vec3(0.05, 0.36, 0.62);
uniform vec3 shallow : source_color = vec3(0.30, 0.86, 0.86);
uniform vec3 foam_col : source_color = vec3(1.0, 1.0, 1.0);

varying vec3 wpos;

float wave(vec2 p, float t) {
	return sin(p.x * 0.11 + t * 1.1) * 0.5 + sin(p.y * 0.13 - t * 0.9) * 0.5
		+ sin((p.x + p.y) * 0.21 + t * 1.7) * 0.25;
}

void vertex() {
	wpos = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

void fragment() {
	vec2 uv = (wpos.xz - bounds.xy) / bounds.zw;
	float h = -14.0;
	if (uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0) {
		h = texture(heightmap, uv).r;
	}
	float depth = clamp(-h / 9.0, 0.0, 1.0);
	vec3 col = mix(shallow, deep, smoothstep(0.0, 1.0, depth));
	float t = TIME;
	// moving foam lines that hug the shore
	float shore = smoothstep(2.6, 0.0, -h);
	float lines = sin(-h * 3.2 + t * 1.6 + sin(wpos.x * 0.07 + wpos.z * 0.05) * 2.0);
	float foam = shore * smoothstep(0.55, 0.95, lines) * 0.7 + smoothstep(0.7, 0.05, -h) * 0.85;
	// sparkle
	float w = wave(wpos.xz, t);
	float sp = smoothstep(0.97, 1.0, sin(wpos.x * 0.37 + t * 1.3) * sin(wpos.z * 0.31 - t * 1.1)) * (1.0 - shore);
	col = mix(col, foam_col, clamp(foam, 0.0, 1.0));
	col += vec3(sp * 0.12);
	ALBEDO = col;
	float e = 0.6;
	float dx = wave(wpos.xz + vec2(e, 0.0), t) - w;
	float dz = wave(wpos.xz + vec2(0.0, e), t) - w;
	NORMAL = normalize((VIEW_MATRIX * vec4(normalize(vec3(-dx * 0.35, 1.0, -dz * 0.35)), 0.0)).xyz);
	ROUGHNESS = 0.12;
	SPECULAR = 0.7;
	METALLIC = 0.0;
}
