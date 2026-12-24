shader_type spatial;
render_mode diffuse_lambert, specular_schlick_ggx;

// One material for the train, the buildings and everything man-made. The mesh
// says what each surface is (tools/blender/lib.py): COLOR = tint and baked
// shade, UV2.x = which texture, UV2.y = roughness (+2 = metal).

uniform sampler2DArray tex : source_color, filter_linear_mipmap, repeat_enable;
uniform vec3 paint : source_color = vec3(0.62, 0.09, 0.07);

varying flat float layer;
varying flat float glow;
varying vec2 rm;

void vertex() {
	layer = floor(UV2.x + 0.5);
	glow = layer > 9.5 ? 1.0 : 0.0;
	rm = vec2(UV2.y > 1.5 ? UV2.y - 2.0 : UV2.y, UV2.y > 1.5 ? 1.0 : 0.0);
	if (layer > 8.5 && layer < 9.5) {
		COLOR.rgb *= paint;
	}
	if (layer > 8.5) {
		layer = 0.0;
	}
	// the photos of wood, brick, shingle... are darker than their tint says
	const float LIFT[9] = float[9](1.0, 1.22, 1.75, 1.7, 2.6, 1.45, 1.12, 2.2, 2.3);
	COLOR.rgb *= LIFT[int(layer)];
}

void fragment() {
	vec3 c = COLOR.rgb * texture(tex, vec3(UV * 0.5, layer)).rgb;
	float ao = COLOR.a;
	ALBEDO = c * ao;
	METALLIC = rm.y * 0.6;
	ROUGHNESS = rm.x;
	SPECULAR = 0.5 * ao;
	EMISSION = c * glow * 1.6;
}
