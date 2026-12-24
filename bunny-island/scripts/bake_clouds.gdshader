shader_type canvas_item;
render_mode unshaded, blend_disabled;

// Used only while baking: ray-marches a sky full of cumulus into a map of the
// upper half of the sky (x = compass direction, y = height above the horizon).

uniform sampler3D shape : filter_linear, repeat_enable;
uniform sampler3D puff : filter_linear, repeat_enable;
uniform vec3 sun = vec3(0.4, 0.74, 0.5);

const float LO = 1.15;
const float HI = 2.75;

float density(vec3 p) {
	float h = clamp((p.y - LO) / (HI - LO), 0.0, 1.0);
	vec2 q = p.xz;
	float big = texture(shape, vec3(q * 0.045, 0.2)).r;
	float cover = smoothstep(0.47, 0.70, big);
	float b = texture(shape, vec3(q.x * 0.19, p.y * 0.26, q.y * 0.19)).r;
	float w = 1.0 - texture(puff, p * 0.36).r;
	float w2 = 1.0 - texture(puff, p * 0.95).r;
	float w3 = 1.0 - texture(puff, p * 2.3).r;
	float d = b * 0.45 + w * 0.42 + w2 * 0.17 + w3 * 0.07;
	float prof = smoothstep(0.0, 0.10, h) * smoothstep(1.0, 0.25, h / max(cover, 0.05));
	return clamp((d * prof * 1.25 - (1.0 - cover * 0.62)) * 5.0, 0.0, 1.0);
}

void fragment() {
	float az = (UV.x - 0.5) * TAU;
	float el = (1.0 - UV.y) * PI * 0.5;
	vec3 d = vec3(sin(az) * cos(el), sin(el), cos(az) * cos(el));
	float dy = max(d.y, 0.035);
	float t0 = LO / dy;
	float t1 = min(HI / dy, t0 + 14.0);
	float trans = 1.0;
	float lit = 0.0;
	const int N = 72;
	float st = (t1 - t0) / float(N);
	float ph = dot(d, sun);
	float phase = 0.75 + 0.45 * pow(max(ph, 0.0), 6.0);
	for (int i = 0; i < N; i++) {
		vec3 p = d * (t0 + (float(i) + 0.5) * st);
		float q = density(p);
		if (q > 0.004) {
			float od = 0.0;
			for (int k = 1; k <= 6; k++) {
				od += density(p + sun * 0.085 * float(k) * (1.0 + float(k) * 0.18));
			}
			float h = clamp((p.y - LO) / (HI - LO), 0.0, 1.0);
			float l = exp(-od * 0.95) * phase * (1.0 - 0.55 * exp(-q * 4.0)) + 0.18 + 0.22 * h;
			float a = 1.0 - exp(-q * st * 13.0);
			lit += trans * a * l;
			trans *= 1.0 - a;
			if (trans < 0.01) {
				break;
			}
		}
	}
	float A = 1.0 - trans;
	COLOR = vec4(A > 0.001 ? clamp(lit / A, 0.0, 1.0) : 1.0, A, 0.0, 1.0);
}
