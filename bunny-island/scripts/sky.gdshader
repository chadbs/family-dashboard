shader_type sky;

// Storybook sky: warm horizon, deep blue top, soft sun glow and drifting
// puffy clouds made from a noise texture.
uniform vec3 top : source_color = vec3(0.24, 0.5, 0.92);
uniform vec3 horizon : source_color = vec3(0.78, 0.89, 1.0);
uniform vec3 warm : source_color = vec3(1.0, 0.86, 0.66);
uniform vec3 sea : source_color = vec3(0.2, 0.45, 0.7);
uniform sampler2D clouds : filter_linear, repeat_enable;
uniform float cloud_cover = 0.52;

void sky() {
	vec3 d = EYEDIR;
	float up = clamp(d.y, -1.0, 1.0);
	vec3 col = mix(horizon, top, pow(clamp(up, 0.0, 1.0), 0.55));
	// warm band near the horizon toward the sun
	float sun_side = clamp(dot(normalize(vec3(d.x, 0.0, d.z)), normalize(vec3(LIGHT0_DIRECTION.x, 0.0, LIGHT0_DIRECTION.z))), 0.0, 1.0);
	col = mix(col, warm, (1.0 - smoothstep(0.0, 0.35, up)) * 0.45 * sun_side);
	if (up < 0.0) {
		col = mix(horizon, sea, clamp(-up * 3.0, 0.0, 1.0));
	}
	// sun
	float sd = dot(d, LIGHT0_DIRECTION);
	col += LIGHT0_COLOR * (pow(max(sd, 0.0), 900.0) * 6.0 + pow(max(sd, 0.0), 12.0) * 0.18);
	// clouds on a dome
	if (up > 0.01) {
		vec2 p = d.xz / (up + 0.12) * 0.22;
		float c = texture(clouds, p).r * 0.65 + texture(clouds, p * 2.3 + vec2(0.3)).r * 0.35;
		float m = smoothstep(cloud_cover, cloud_cover + 0.18, c) * smoothstep(0.0, 0.18, up);
		vec3 cc = mix(vec3(0.92, 0.94, 1.0), vec3(1.0), smoothstep(cloud_cover, cloud_cover + 0.4, c));
		cc = mix(cc * vec3(0.82, 0.86, 0.95), cc, clamp(up * 2.0, 0.0, 1.0));
		cc += warm * pow(max(sd, 0.0), 6.0) * 0.4;
		col = mix(col, cc, m * 0.92);
	}
	COLOR = col;
}
