shader_type spatial;
render_mode unshaded;

#include "daylight.gdshaderinc"

// The one material for every solid man-made thing: train, buildings, plane,
// buggy, carrots. Sharing it matters: each different shader costs the TV a
// pause the first time the game runs. The mesh says what each surface is
// (tools/blender/lib.py): COLOR = tint and baked shade, UV2.x = which
// texture, UV2.y = roughness (+2 = metal).

uniform sampler2DArray tex : source_color, filter_linear_mipmap, repeat_enable;
uniform vec3 paint : source_color = vec3(0.62, 0.09, 0.07);
// simple painted shapes (scripts/mb.gd) have no UV2: 1 = use these instead
uniform float plain = 0.0;
uniform float plain_rough = 0.8;
uniform float plain_glow = 0.0;
// train: wheels and rods turn here, so a whole car is one piece to draw.
// CUSTOM0 = axle height, axle z, wheel radius (rods: phase), kind (1 wheel, 2 rod)
uniform float rolling = 0.0;
uniform float travel = 0.0;
// carrots: bob and spin
uniform float spin = 0.0;

varying flat float layer;
varying flat float glow;
varying vec2 rm;
varying vec3 world_n;
varying vec3 eye;

void vertex() {
	if (rolling > 0.5) {
		if (CUSTOM0.w > 0.5 && CUSTOM0.w < 1.5) {
			float a = -travel / CUSTOM0.z;
			mat2 r = mat2(vec2(cos(a), sin(a)), vec2(-sin(a), cos(a)));
			VERTEX.yz = r * (VERTEX.yz - CUSTOM0.xy) + CUSTOM0.xy;
			NORMAL.yz = r * NORMAL.yz;
		} else if (CUSTOM0.w > 1.5) {
			float a = -travel / 0.56 + CUSTOM0.z;
			VERTEX.yz += vec2(sin(a), cos(a)) * 0.235;
		}
	}
	if (spin > 0.5) {
		float a = TIME * 2.0 + float(INSTANCE_ID) * 0.5;
		mat2 r = mat2(vec2(cos(a), sin(a)), vec2(-sin(a), cos(a)));
		VERTEX.xz = r * VERTEX.xz;
		NORMAL.xz = r * NORMAL.xz;
		VERTEX.y += sin(TIME * 3.0 + float(INSTANCE_ID)) * 0.14;
	}
	if (plain > 0.5) {
		layer = 0.0;
		glow = plain_glow;
		rm = vec2(plain_rough, 0.0);
	} else {
		layer = floor(UV2.x + 0.5);
		glow = layer > 9.5 ? 1.6 : 0.0;
		rm = vec2(UV2.y > 1.5 ? UV2.y - 2.0 : UV2.y, UV2.y > 1.5 ? 1.0 : 0.0);
		if (layer > 8.5 && layer < 9.5) {
			COLOR.rgb *= paint;
		}
		if (layer > 8.5) {
			layer = 0.0;
		}
		// the photos of wood, brick, shingle... are darker than their tint says
		const float LIFT[9] = float[9](1.0, 1.22, 1.75, 1.6, 2.0, 1.45, 1.12, 2.2, 1.25);
		COLOR.rgb *= LIFT[int(layer)];
	}
	world_n = normalize(mat3(MODEL_MATRIX) * NORMAL);
	eye = CAMERA_POSITION_WORLD - (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

void fragment() {
	vec3 c = COLOR.rgb * texture(tex, vec3(UV * 0.5, layer)).rgb;
	float ao = COLOR.a;
	vec3 n = normalize(FRONT_FACING ? world_n : -world_n);
	float metal = rm.y * 0.6;
	vec3 lit = skylight(n, CAMERA_POSITION_WORLD) + SUN * max(dot(n, SUN_DIR), 0.0);
	vec3 f0 = mix(vec3(0.04) * ao, c * ao, metal);
	ALBEDO = soft(c * ao * (1.0 - metal) * lit + shine_of(n, normalize(eye), rm.x, f0) + c * glow);
}
