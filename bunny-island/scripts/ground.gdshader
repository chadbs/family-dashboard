shader_type spatial;
render_mode unshaded;

// The island's ground. Colour, sunlight and every tree's and house's shadow
// were painted into one big map ahead of time (scripts/baker.gd), so this only
// reads the map and adds close-up grass, pebbles or sand grain on top.

uniform sampler2D map : source_color, filter_linear_mipmap_anisotropic, repeat_disable;
uniform sampler2D detail : filter_linear_mipmap_anisotropic, repeat_enable;
uniform vec4 bounds = vec4(-330.0, -380.0, 660.0, 660.0);
uniform float gain = 1.0;
uniform float snowy = 0.0;       // 1 = Colorado (tools/blender/wings.py paints its map)

varying vec2 p;

void vertex() {
	p = snowy > 0.5 ? VERTEX.xz : (MODEL_MATRIX * vec4(VERTEX, 1.0)).xz;
}

void fragment() {
	if (snowy > 0.5) {
		vec3 s = texture(map, p / 2000.0 + 0.5).rgb;
		vec4 a = texture(detail, p * 0.31);
		vec4 b = texture(detail, p.yx * 0.047);
		float white = smoothstep(0.35, 0.62, s.g);
		ALBEDO = s * (1.0 + mix((a.g + b.g - 1.0) * 1.1, (a.b - 0.5) * 0.10 + (b.a - 0.5) * 0.16, white));
	} else {
	vec3 c = texture(map, (p - bounds.xy) / bounds.zw).rgb;
	// COLOR: how much sand, rock, gravel; the rest is grass
	vec4 w = vec4(COLOR.rgb, max(0.0, 1.0 - COLOR.r - COLOR.g - COLOR.b));
	float d = dot(texture(detail, p * 0.42), w) + dot(texture(detail, p.yx * 0.083), w) * 0.6 - 0.8;
		ALBEDO = c * (1.0 + d * (1.5 - COLOR.r * 1.05)) * gain;
	}
}
