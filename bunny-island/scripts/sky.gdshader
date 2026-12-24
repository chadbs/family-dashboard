shader_type sky;

// Smooth blue sky worked out here (so it never bands on the TV), with real
// ray-marched clouds painted ahead of time: clouds.r = light, clouds.g = cover.

uniform vec3 top : source_color = vec3(0.13, 0.33, 0.68);
uniform vec3 mid : source_color = vec3(0.36, 0.60, 0.86);
uniform vec3 horizon : source_color = vec3(0.74, 0.84, 0.92);
uniform vec3 sun_col : source_color = vec3(1.0, 0.93, 0.78);
uniform vec3 shade_col : source_color = vec3(0.52, 0.60, 0.72);
uniform sampler2D clouds : filter_linear, repeat_enable;

void sky() {
	float u = EYEDIR.y;
	vec3 c = mix(horizon, mid, smoothstep(0.0, 0.22, u));
	c = mix(c, top, smoothstep(0.12, 0.85, u));
	float s = max(dot(EYEDIR, LIGHT0_DIRECTION), 0.0);
	c += sun_col * (pow(s, 6.0) * 0.10 + pow(s, 48.0) * 0.16);
	if (u > 0.0) {
		vec2 k = texture(clouds, vec2(SKY_COORDS.x, 1.0 - asin(clamp(u, 0.0, 1.0)) / 1.5707963)).rg;
		vec3 cc = mix(shade_col, sun_col * 1.04, k.r) + sun_col * pow(s, 14.0) * 0.18;
		c = mix(c, mix(horizon, cc, smoothstep(0.0, 0.16, u)), k.g * smoothstep(0.004, 0.07, u));
		c += sun_col * smoothstep(0.99975, 0.99992, s) * 3.0 * (1.0 - k.g);
	} else {
		c = mix(horizon, vec3(0.10, 0.26, 0.38), smoothstep(0.0, -0.25, u));
	}
	COLOR = c;
}
