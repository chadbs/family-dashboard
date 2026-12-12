# Shared Game Assets (Art, PBR Textures & 3D Models)

All generated Pixar-style illustrations, seamless hand-painted Beach Buggy 2-style PBR textures + normal maps, sky panoramas, and sculpted Blender 4.0 `.glb` models are committed here so both **Bunny Buggy World** (`bunny-buggy/`) and Claude's **Bunny Island** (`bunny-island/`) can freely share and reuse them.

## 1. Full-Resolution Generated Images (`shared-assets/images/`)
| File | Description |
|---|---|
| `title_splash.jpg` | 16:9 Pixar-style title splash (Addie's white bunny & Sophie's baby sea turtle in a tropical beach buggy with rocket & lighthouse) |
| `tv_banner.jpg` | 16:9 Android TV / NVIDIA Shield launcher banner artwork |
| `card_florida.jpg` | Florida Space Coast & Turtle Beach world card |
| `card_michigan.jpg` | Lake Michigan Lighthouse & Sleeping Bear Dunes world card |
| `card_arizona.jpg` | Arizona Red Rock Sunset & Giraffe Oasis world card |
| `card_colorado.jpg` | Colorado Rocky Mountains Airplane & Grandma/Grandpa Cabin world card |
| `card_space.jpg` | Rocket Launch & Lunar Moon Crater world card |
| `hero_addie.jpg` | Addie (Age 4) white bunny explorer portrait |
| `hero_sophie.jpg` | Sophie (Age 2) baby sea turtle explorer portrait |
| `pbr_grass_raw.jpg` | Full-res hand-painted lush meadow grass texture (raw) |
| `pbr_sand_raw.jpg` | Full-res hand-painted sunlit tropical beach sand ripples (raw) |
| `pbr_road_raw.jpg` | Full-res hand-painted coastal dirt & pebble racing track (raw) |
| `pbr_redrock_raw.jpg` | Full-res hand-painted layered Arizona red-rock sandstone (raw) |
| `pbr_moon_raw.jpg` | Full-res hand-painted cratered lunar regolith (raw) |
| `pbr_sky_sunset_raw.jpg` | Full-res golden-hour desert sunset sky panorama (raw) |

## 2. Game-Ready Seamless PBR Textures & Normal Maps (`bunny-buggy/assets/textures/`)
All albedo textures below have been made seamlessly tileable (offset-blended) and paired with generated Sobel tangent-space normal maps (`*_nrm.png`), ready to drop straight into Godot 4 `StandardMaterial3D` or custom terrain shaders:
- `grass_alb.jpg` + `grass_nrm.png`
- `sand_alb.jpg` + `sand_nrm.png`
- `road_alb.jpg` + `road_nrm.png`
- `redrock_alb.jpg` + `redrock_nrm.png`
- `moon_alb.jpg` + `moon_nrm.png`
- `wood_alb.jpg` + `wood_nrm.png`
- `sky_sunset.jpg` (1024x512 horizontal-wrap equirectangular panorama for `PanoramaSkyMaterial`)

## 3. Game-Ready UI Art (`bunny-buggy/assets/art/`)
Web/APK-optimized versions of all 9 world/hero illustrations (`title_splash.jpg`, `tv_banner.png`, `card_florida.jpg`, `card_michigan.jpg`, `card_arizona.jpg`, `card_colorado.jpg`, `card_space.jpg`, `hero_addie.jpg`, `hero_sophie.jpg`).

## 4. Sculpted Blender 4.0 3D Models (`bunny-buggy/assets/models/`)
20 merged, low-draw-call `.glb` models with PBR materials:
- Vehicles: `buggy.glb` (separate `WheelFL`, `WheelFR`, `WheelRL`, `WheelRR` pivots), `airplane.glb` (separate spinning `Propeller` pivot), `rover.glb`, `moon_rover.glb`, `rocket.glb`
- Characters & Animals: `bunny.glb`, `turtle.glb`, `giraffe.glb`, `flamingo.glb`
- Landmarks & Props: `cabin.glb` (Colorado snow-roofed log cabin), `lighthouse.glb`, `cottage.glb`, `ramp.glb`, `prize_crate.glb`, `crystal.glb`
- Foliage: `tree_palm.glb`, `tree_pine.glb`, `tree_maple.glb`, `tree_cherry.glb`, `cactus.glb`
