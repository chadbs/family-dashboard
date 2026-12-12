# Bunny & Turtle World

A first-principles 3D mission adventure built for **Addie (4)** and **Sophie (2)** — running smoothly on **NVIDIA Shield Android TV**, **phones/tablets**, and **desktop browsers**, built independently alongside Claude's Godot project (`bunny-island/`) so you can compare both and take the best of each.

- **Web / Phones / Tablets:** `https://solanyk-house.chadbs.deno.net/world/`
- **NVIDIA Shield TV APK:** `bunny-world/dist/BunnyWorld.apk` (package `house.solanyk.bunnyworld`, installs side-by-side with Bunny Express and Bunny Island!)

## First-Principles Design

1. **Four Iconic Handcrafted 3D Worlds (Zero Blurry Stretched Satellite Terrain)**
   - **🌲 Michigan** (*Great Lakes & Cherry Dunes*): Red-and-white Lake Michigan lighthouse, Sleeping Bear sand dunes, pine, autumn maple & cherry blossom woods, bunny pavilion.
   - **🌴 Florida** (*Space Coast & Turtle Beach*): Turquoise beach, hatching sea turtles, pink flamingos, coconut palms, and a coastal Rocket Launchpad.
   - **🌵 Arizona** (*Red Rock Canyon & Oasis*): Glowing terracotta mesas, drive-through natural sandstone arch, blooming saguaro cacti, desert oasis, friendly giraffes.
   - **🚀 Space** (*Rocket Launch, Orbit & Moon Base*): Interactive Rocket Color Customizer + 5-4-3-2-1 Blast Off, Orbital Earth Space Photos, Rainbow Parachute Splashdown, and a low-gravity Moon Crater world with a 6-wheel lunar buggy, floating Earth & ISS, and glowing star crystals!

2. **Satellite Spyglass ("Sky Scanner")**
   - Uses real live Esri World Imagery over Michigan, Florida, Arizona, and Earth Orbit as a fun mission-finder mini-game! Glide the glowing spyglass to spot where the baby bunny, sea turtle, giraffe, or golden prize chest is hiding, press OK/Tap to snap a keepsake photo into the album, and dive straight into the lush 3D world.

3. **True Dual-Age Play Modes**
   - **🐰 Addie (Age 4 — Big Explorer):** Free-roam 3D exploration with steering, hopping, rainbow boost, golden sparkle breadcrumbs, animal parades, rescues, treasure hunts, and rocket launches — zero punishing fail states!
   - **🐢 Sophie (Age 2 — Little Explorer):** Effortless 1-button magic auto-pilot! The adventure rover steers smoothly toward each friend and prize, while **every single button press or tap** triggers a bouncy rainbow hop, cheerful toot, and confetti!

4. **Blender 4.0 Sculpted 3D Models (`.glb`) + Pixar-Style Art**
   - All 16 3D models in `assets/models/*.glb` (bunny, turtle, giraffe, flamingo, train-rover, space rocket, 6-wheel moon rover, Michigan lighthouse, treasure crate, cottage, pine/maple/cherry/palm trees, saguaro cactus, star crystal) are generated in **Blender 4.0** via `tools/build_models.py` as standard **glTF 2.0 `.glb`** files — meaning every single model and artwork in `bunny-world/assets/` can also be reused directly in Godot 4 (`bunny-island/`)!

## Building

```bash
blender --background --python bunny-world/tools/build_models.py   # regenerate 16 .glb models
node bunny-world/build.js                                         # bundle bunny-world/dist/
gradle -p tv :world:assembleRelease --no-daemon                   # build Shield TV APK
cp tv/world/build/outputs/apk/release/world-release.apk bunny-world/dist/BunnyWorld.apk
```
