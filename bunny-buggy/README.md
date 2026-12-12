# Bunny Buggy World (Native Godot 4.8)

A **Beach Buggy Racing 2-inspired**, native **Godot 4.8** 3D mission adventure built for **Addie (4)** and **Sophie (2)** — running natively via **Vulkan** at 60 FPS on **NVIDIA Shield Android TV** (`BunnyBuggy.apk`) and exported to **HTML5/WebAssembly** for browsers!

Built completely separately from Claude's `bunny-island/` so you can install both APKs side-by-side on the Shield TV and compare!

## Beach Buggy 2 Visual Architecture
- **Multi-layer Hand-Painted PBR Splat Terrain (`shaders/terrain.gdshader`)**: Blends 4 seamless hand-painted albedo + tangent-space normal maps (golden sand ripples, lush meadow grass, pebble coastal dirt track, layered Arizona red-rock strata, pastel Moon regolith) plus a glossy wet darkened shoreline band where waves kiss the beach.
- **Tropical Fresnel Ocean Water (`shaders/water.gdshader`)**: Rolling multi-frequency waves, sky Fresnel reflections, deep-to-turquoise depth absorption, sparkling sun glints, and animated white surf foam waves along the island coast.
- **Volumetric Animated Sky Shaders + Sunset Panorama IBL (`shaders/sky_day.gdshader`, `shaders/sky_space.gdshader`, `sky_sunset.jpg`)**: Feeds real-time sky reflections onto glossy clearcoat buggy paint, chrome roll-cage, alloy rims, rocket fuselage, and water.
- **ACES Filmic + HDR Glow/Bloom + 2048px Soft Shadows**: Configured directly in Godot 4.8 `WorldEnvironment` + `Mobile` Vulkan renderer.
- **18 Blender 4.0 Sculpted `.glb` Models (`tools/build_buggy.py`)**: Including a sporty Beach Buggy hero kart (`buggy.glb`) with separate spinning & steering wheels, chrome roll-cage, twin glowing `GPUParticles3D` turbo exhaust flames, tire dust spray, jump ramps (`ramp.glb`), glowing neon boost pads, and Addie's bunny + Sophie's sea turtle riding inside!

## 4 Worlds + Satellite Spyglass + Space Suite
- **🌴 Florida** — Space Coast Rocket Launchpad, turquoise Turtle Beach, flamingos, jump ramps & boost pads.
- **🌲 Michigan** — Lake Michigan striped Lighthouse with rotating volumetric light beams, Sleeping Bear dunes, cherry blossoms, autumn maples & pines.
- **🌵 Arizona** — Golden-hour sunset sky, drive-through textured red-rock sandstone arch, Monument Valley mesas, saguaro oasis & giraffes.
- **🚀 Space** — Interactive Rocket Color Customizer + 5-4-3-2-1 Blast Off with fiery `GPUParticles3D` plumes, Orbital Earth view, Rainbow Parachute Splashdown, and low-gravity Moon Crater Buggy!
- **🛰️ Satellite Spyglass** — Live Esri satellite imagery mission-finder before each mission (with offline fallback) to spot where baby bunnies, sea turtles, giraffes, or prize chests are hiding!

## Downloads & Building
- **Shield TV Native Godot 4.8 APK:** `bunny-buggy/dist/BunnyBuggy.apk` (package `house.solanyk.bunnybuggy`)
- **Web Build:** `https://solanyk-house.chadbs.deno.net/buggy/`

## Shared Assets (for Claude & `bunny-island/`)
All 14 full-resolution generated Pixar artworks & raw textures are in [`shared-assets/images/`](../shared-assets/README.md), and all seamless PBR albedo + tangent-space normal maps (`assets/textures/`) and 18 sculpted Blender 4.0 `.glb` models (`assets/models/`) are committed and ready to reuse.
