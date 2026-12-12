shader_type sky;

// Cosmic Pixar / Mario Galaxy outer space nebula & twinkling starfield sky shader!

float hash31(vec3 p) {
	p = fract(p * vec3(443.897, 441.423, 437.195));
	p += dot(p, p.yzx + 19.19);
	return fract((p.x + p.y) * p.z);
}

void sky() {
	vec3 d = normalize(EYEDIR);
	vec3 col = mix(vec3(0.04, 0.06, 0.18), vec3(0.09, 0.12, 0.30), clamp(d.y * 0.5 + 0.5, 0.0, 1.0));

	// Swirling pastel turquoise, magenta, and golden nebula ribbons
	float neb1 = sin(d.x * 3.2 + d.z * 2.4) * cos(d.y * 3.8 - d.x * 1.8);
	float neb2 = cos(d.z * 4.5 - d.y * 2.6) * sin(d.x * 2.1 + 1.2);
	col += vec3(0.16, 0.45, 0.72) * smoothstep(0.1, 0.95, neb1) * 0.32;
	col += vec3(0.62, 0.22, 0.58) * smoothstep(0.2, 0.95, neb2) * 0.26;
	col += vec3(0.95, 0.72, 0.28) * smoothstep(0.55, 0.98, neb1 * neb2) * 0.22;

	// Crisp twinkling stars
	vec3 cell = floor(d * 145.0);
	float h = hash31(cell);
	if (h > 0.986) {
		float tw = 0.65 + 0.35 * sin(TIME * 3.5 + h * 90.0);
		vec3 sc = mix(vec3(0.8, 0.92, 1.0), vec3(1.0, 0.92, 0.68), fract(h * 19.0));
		col += sc * tw * 1.4;
	}

	COLOR = col;
}
