shader_type spatial;
render_mode unshaded;

// Colorado: colour, sunlight and mountain shadows were painted into one map
// ahead of time (tools/blender/wings.py); this adds rock grain and snow glitter.

uniform sampler2D map : source_color, filter_linear_mipmap_anisotropic, repeat_disable;
uniform sampler2D detail : filter_linear_mipmap_anisotropic, repeat_enable;
uniform float size = 1000.0;

varying vec2 p;

void vertex() {
	p = VERTEX.xz;
}

void fragment() {
	vec3 c = texture(map, (p + size) / (2.0 * size)).rgb;
	vec4 a = texture(detail, p * 0.31);
	vec4 b = texture(detail, p.yx * 0.047);
	float white = smoothstep(0.35, 0.62, c.g);
	float rock = (a.g + b.g) - 1.0;
	float snow = (a.b - 0.5) * 0.10 + (b.a - 0.5) * 0.16;
	ALBEDO = c * (1.0 + mix(rock * 1.1, snow, white));
}
