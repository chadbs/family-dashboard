shader_type spatial;
render_mode unshaded, cull_back;

// The sea: the real sandy bottom shows through the shallows, deep water goes
// blue, ripples mirror the sky and the sun, and surf rolls up the beach.

uniform sampler2D map : source_color, filter_linear_mipmap, repeat_disable;
uniform sampler2D depth_map : filter_linear, repeat_disable;      // 0..1 = -12 m..+4 m
uniform sampler2D ripple : hint_normal, filter_linear_mipmap, repeat_enable;
uniform vec4 bounds = vec4(-330.0, -380.0, 660.0, 660.0);
uniform vec3 deep : source_color = vec3(0.012, 0.13, 0.24);
uniform vec3 shallow : source_color = vec3(0.10, 0.50, 0.52);
uniform vec3 horizon : source_color = vec3(0.68, 0.80, 0.90);
uniform vec3 zenith : source_color = vec3(0.20, 0.42, 0.72);
uniform vec3 sun_dir = vec3(0.4, 0.74, 0.5);
uniform vec3 sun_col : source_color = vec3(1.0, 0.92, 0.75);

varying vec3 wp;

void vertex() {
	wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

void fragment() {
	vec2 uv = (wp.xz - bounds.xy) / bounds.zw;
	float h = texture(depth_map, uv).r * 16.0 - 12.0;
	float inside = step(0.0, uv.x) * step(0.0, uv.y) * step(uv.x, 1.0) * step(uv.y, 1.0);
	h = mix(-12.0, h, inside);
	float d = max(-h, 0.0);
	float t = TIME;
	vec3 a = texture(ripple, wp.xz * 0.045 + vec2(t * 0.012, t * 0.008)).rgb;
	vec3 b = texture(ripple, wp.xz * 0.13 - vec2(t * 0.017, -t * 0.011)).rgb;
	vec2 n2 = a.xy + b.xy - 1.0;
	vec3 V = normalize(CAMERA_POSITION_WORLD - wp);
	float far = clamp(length(CAMERA_POSITION_WORLD - wp) / 420.0, 0.0, 1.0);
	vec3 n = normalize(vec3(n2.x * mix(0.5, 0.16, far), 1.0, n2.y * mix(0.5, 0.16, far)));
	// the bottom, refracted a little and tinted by the water over it
	vec3 bottom = texture(map, uv + n2 * 0.0016 * min(d, 2.0)).rgb;
	vec3 body = mix(bottom * vec3(0.72, 0.97, 0.95), mix(shallow, deep, smoothstep(1.0, 9.0, d)), 1.0 - exp(-d * 0.62));
	float fres = 0.02 + 0.98 * pow(1.0 - max(dot(n, V), 0.0), 5.0);
	vec3 R = reflect(-V, n);
	vec3 sky = mix(horizon, zenith, pow(clamp(R.y, 0.0, 1.0), 0.5));
	vec3 c = mix(body, sky, min(fres, 0.75));
	float s = max(dot(R, sun_dir), 0.0);
	c += sun_col * (pow(s, 420.0) * 2.2 + pow(s, 40.0) * 0.10);
	// surf: broken white lines that wash in and out
	float wob = a.x * 1.3 + b.y * 0.9;
	float wash = sin(d * 2.6 + t * 0.9 + wob * 3.0);
	float foam = smoothstep(0.62, 0.95, wash) * smoothstep(2.3, 0.2, d) * 0.75 + smoothstep(0.42 + 0.18 * sin(t * 0.8 + wp.x * 0.05), 0.0, d);
	foam *= smoothstep(0.50, 0.72, b.x + a.y * 0.5 + 0.1);
	ALBEDO = mix(c, vec3(0.93, 0.97, 0.98), clamp(foam, 0.0, 1.0) * 0.85 * inside);
}
