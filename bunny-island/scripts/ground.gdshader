shader_type spatial;
render_mode unshaded;

// The island's ground. Colour, sunlight and every tree's and house's shadow
// were painted into one big map ahead of time (scripts/baker.gd), so this only
// reads the map and adds close-up grass, pebbles or sand grain on top.

uniform sampler2D map : source_color, filter_linear_mipmap_anisotropic, repeat_disable;
uniform sampler2D detail : filter_linear_mipmap_anisotropic, repeat_enable;
uniform vec4 bounds = vec4(-330.0, -380.0, 660.0, 660.0);
uniform float gain = 1.0;

varying vec2 p;

void vertex() {
	p = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xz;
}

void fragment() {
	vec3 c = texture(map, (p - bounds.xy) / bounds.zw).rgb;
	// COLOR: how much sand, rock, gravel; the rest is grass
	vec4 w = vec4(COLOR.rgb, max(0.0, 1.0 - COLOR.r - COLOR.g - COLOR.b));
	float d = dot(texture(detail, p * 0.42), w) + dot(texture(detail, p.yx * 0.083), w) * 0.6 - 0.8;
	ALBEDO = c * (1.0 + d * (1.5 - COLOR.r * 1.05)) * gain;
}
