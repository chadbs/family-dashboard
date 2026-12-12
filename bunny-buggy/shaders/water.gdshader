shader_type spatial;
render_mode blend_mix, depth_draw_opaque, cull_back, specular_schlick_ggx;

// Beach Buggy Racing 2-style vibrant tropical ocean & Great Lakes water shader!
// Features rolling waves, dual analytical normals, Fresnel sky reflections,
// turquoise shallow-to-deep color, sun specular glints, and shoreline surf foam.

uniform vec3 shallow_col : source_color = vec3(0.09, 0.84, 0.84);
uniform vec3 deep_col : source_color = vec3(0.03, 0.36, 0.68);
uniform vec3 foam_col : source_color = vec3(0.96, 0.99, 1.0);
uniform sampler2D height_map : filter_linear, repeat_disable;
uniform float world_min = -135.0;
uniform float world_size = 270.0;
uniform float water_y = 0.0;

varying vec3 v_world;

void vertex() {
	vec3 w = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
	float w1 = sin(w.x * 0.14 + TIME * 1.9) * cos(w.z * 0.12 + TIME * 1.4) * 0.18;
	float w2 = sin((w.x + w.z) * 0.24 - TIME * 2.4) * 0.09;
	VERTEX.y += w1 + w2;
	v_world = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

void fragment() {
	vec2 huv = clamp((v_world.xz - vec2(world_min)) / world_size, vec2(0.0), vec2(1.0));
	float ground_h = texture(height_map, huv).r * 32.0 - 12.0;
	float depth = max(water_y - ground_h, 0.0);

	// Dual scrolling wave ripples for glossy normal distortion
	float rx = cos(v_world.x * 0.42 + TIME * 2.2) * 0.14 + sin(v_world.z * 0.58 - TIME * 1.9) * 0.10;
	float rz = sin(v_world.z * 0.46 + TIME * 1.8) * 0.14 + cos(v_world.x * 0.52 + TIME * 2.5) * 0.10;
	NORMAL = normalize(NORMAL + vec3(rx, 0.0, rz));

	// Depth absorption + bright Fresnel sky sheen
	float fres = pow(1.0 - max(dot(NORMAL, VIEW), 0.0), 3.2);
	float deep_k = clamp(depth / 7.5, 0.0, 1.0);
	vec3 col = mix(shallow_col, deep_col, deep_k);
	col = mix(col, vec3(0.70, 0.94, 1.0), fres * 0.42);

	// Animated rolling surf foam rings right along the beach!
	float shore = smoothstep(2.4, 0.0, depth);
	float wave_band = sin(depth * 5.5 - TIME * 3.4 + sin(v_world.x * 0.3) * 1.2);
	float foam = clamp(smoothstep(0.55, 0.92, wave_band) * shore + smoothstep(0.55, 0.02, depth), 0.0, 1.0);

	// Sparkling sunlight water caustics
	float glint = smoothstep(0.88, 0.99, sin(v_world.x * 0.85 + TIME * 2.6) * cos(v_world.z * 0.78 - TIME * 2.1));
	col = mix(col, foam_col, foam * 0.92);
	col += vec3(0.95, 0.98, 1.0) * glint * 0.25;

	ALBEDO = col;
	ROUGHNESS = mix(0.06, 0.65, foam);
	SPECULAR = 0.88;
	METALLIC = 0.08;
	ALPHA = clamp(0.76 + deep_k * 0.22 + foam * 0.24, 0.0, 0.98);
}
