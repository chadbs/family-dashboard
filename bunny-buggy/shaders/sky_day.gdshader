shader_type sky;

// Radiant Beach Buggy 2 daytime sky shader with animated sunlit cumulus clouds
// and real-time sun glow feeding Godot 4.8 IBL environment reflections!

uniform vec3 zenith_col : source_color = vec3(0.11, 0.50, 0.95);
uniform vec3 horizon_col : source_color = vec3(0.72, 0.93, 1.00);
uniform vec3 ground_col : source_color = vec3(0.18, 0.54, 0.74);
uniform vec3 sun_col : source_color = vec3(1.0, 0.96, 0.82);

float hash21(vec2 p) {
	p = fract(p * vec2(123.34, 456.21));
	p += dot(p, p + 45.32);
	return fract(p.x * p.y);
}

float vnoise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	vec2 u = f * f * (3.0 - 2.0 * f);
	return mix(
		mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
		mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
		u.y
	);
}

float fbm(vec2 p) {
	float s = vnoise(p) * 0.56;
	p = p * 2.07 + vec2(13.1, 7.7);
	s += vnoise(p) * 0.30;
	p = p * 2.07 + vec2(13.1, 7.7);
	s += vnoise(p) * 0.14;
	return s;
}

void sky() {
	vec3 d = normalize(EYEDIR);
	float y = d.y;
	vec3 col = mix(horizon_col, zenith_col, pow(clamp(y, 0.0, 1.0), 0.58));
	if (y < 0.0) {
		col = mix(horizon_col, ground_col, clamp(-y * 3.0, 0.0, 1.0));
	}

	if (y > 0.03) {
		vec2 cuv = d.xz / (y + 0.24) * 1.15 + vec2(TIME * 0.012, TIME * 0.005);
		float n = fbm(cuv);
		float cloud = smoothstep(0.49, 0.72, n) * smoothstep(0.03, 0.22, y) * smoothstep(0.95, 0.45, y);
		vec3 ccol = mix(vec3(0.84, 0.91, 0.98), vec3(1.0, 0.99, 0.96), smoothstep(0.52, 0.76, n));
		col = mix(col, ccol, cloud * 0.88);
	}

	// Radiant sun disk + warm golden atmospheric halo
	vec3 sun_dir = normalize(LIGHT0_DIRECTION);
	float sd = max(dot(d, sun_dir), 0.0);
	col += sun_col * pow(sd, 12.0) * 0.38;
	col += sun_col * pow(sd, 220.0) * 1.8;

	COLOR = col;
}
