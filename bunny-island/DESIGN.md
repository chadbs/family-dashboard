# Bunny Island: design notes

A ground-up remake of Bunny Express in **Godot 4.8** (the open-source
engine), for Addison (4) and Sophie (2) on the Shield TV, built natively
instead of in a WebView.

## One game: Bunny World

In December 2026 Chad asked for one game instead of three, "take the best of the best". Bunny World (this folder) merges them:

- **Bunny Island** (Claude): the base. The train island and its missions, hearts and patience, the rocket, the plane to Colorado, and the island growing as you play.
- **Gemini's Bunny Buggy World and Bunny & Turtle World:**
  - the Pixar-style art: title, portraits, adventure cards and textures;
  - the bunny, turtle and giraffe characters, cottage, cabin, rocket, lighthouse, ramps and prize chest;
  - the **beach buggy** (`scripts/buggy.gd`, adapted from `bunny-buggy/scripts/buggy_ctrl.gd`), with its rescue, parade and prize missions, ramps, boost pads, glowing breadcrumbs and Sophie's auto-pilot.
- **Bunny Express:** the recorded voice, Sky Watch satellites, space photos, and the rocket countdown timing.

**Flow:** pick who's playing, then **pick an adventure**:
- Train (the island)
- Buggy (drive anywhere on the island)
- Colorado (straight to the plane)
- Space (straight to the rocket)

The pause menu has "Adventures" to switch.

**Where it runs:**
- **Shield:** `house.solanyk.bunnyisland`, labelled "Bunny World".
- **Phones and tablets:** https://solanyk-house.chadbs.deno.net/bunny/ (the Godot web build in `web/`, served by `cloud/main.ts`). Big touch buttons appear on touch screens.

Gemini's folders (`bunny-buggy/`, `bunny-world/`, `shared-assets/`) are left exactly as Gemini made them; their art was copied in, not moved.

## Why remake it

Bunny Express 3.1 ran at about 25 fps on the Shield, held back by the GPU
(about 29 ms a frame). Most of that cost was the satellite-photo ground
inside a WebView. The play itself was an endless runner: dodge things in
three lanes, lose hearts. For a 2- and a 4-year-old, that teaches "avoid
stuff" rather than "make things happen".

## First principles

1. **Agency, not avoidance.** Every button makes something good happen.
   Nothing to fail, no hearts, no game over.
2. **Real choices a 4-year-old can make.** The railway is a loop with three
   branches. At each switch, two big picture buttons show where each way
   goes (Grandma's or the Farm), and you pick. The hint sparkles on the
   right one for Addison; Sophie's train picks by itself.
3. **Pictures, never words.** Mission cards, signs and prompts are all
   icons. Station signs and the mission card use the same picture, and a
   light beam shows where to go.
4. **Your world grows.** Every delivery earns a star. Stars unlock gifts
   that appear on the island with a fanfare: a hot-air balloon, flowers, a
   playground, a lighthouse, a Ferris wheel, a rainbow, a windmill, a bouncy
   castle and a fountain. They're saved, so the island remembers.
5. **Juice everywhere.** Squash-and-stretch hops, chuffing smoke, bells,
   confetti, animals that jump when you toot, and a camera that swings
   round to watch the families board.
6. **Smooth first.** Every model is merged, vertex-coloured, soft shapes
   sharing one material. Trees, flowers and grass are MultiMeshes in culled
   chunks. Shadows come from one sun. It aims for 60 fps on a Tegra X1.

## Challenge (Addison and Grown-up)

Chad wanted it to actually take some doing:

- **Hearts:** every trip starts with 4 hearts (3 for Grown-up). The train no longer stops for things by itself:
  - toot to shoo an animal off the line;
  - slow right down (the turtle prompt, ⬇) to nudge rocks or a fallen log aside;
  - hit one and it flies off and costs a heart.
- **Patience:** a meter with the passengers' face drains while you travel. Take the wrong way at a switch and the voice says "Whoops! Let's go around again!", and the detour costs patience.
- **Run out of either:** "Oh no! Let's try again!" The screen fades and you're back at the pickup to start that trip over.
- **Perfect trip:** a trip with no bumps earns an extra star.
- Sophie's train still drives, steers and stops itself.

## Airplane mission to Colorado

1. The bunny family boards a little open-cockpit biplane at the Sky Port (next to the rocket).
2. It takes off over the sea, and you steer it through golden rings (Sophie's plane steers itself).
3. It lands on a snowy airstrip in the Colorado Rockies, where **Grandma, Grandpa and the cousins** wait by their cabin (and a snowman) for hugs.
4. Then everyone flies home.

## What you do

| Thing | How |
|---|---|
| **Passenger missions** | Bunny, turtle and giraffe families wait on a platform with a thought bubble showing where they want to go. Fetch them, then take them there. They hop aboard and ride where you can see them. |
| **Cargo missions** | Carrots and milk from the Farm, logs from Grandma's forest. At the platform, press the button to toss each one into the wagon (8 presses, made for button-mashing toddlers). Deliver them and the townsfolk cheer. |
| **Rocket missions** | Take a family to the rocket on the south cape. They climb into the glass bubble, the countdown voice is synced to the numbers, and the rocket blasts off. From space you look down at your island through a porthole and snap 3 photos of friends. Then a striped parachute brings everyone home. |
| **Switches** | Left and right pick the way at the next switch. |
| **Whistle** (OK / A) | Animals jump, sheep and cows on the line hop off, and you can wave at satellites. |
| **Speed** | Up and down. **Super speed** on X / R1. |
| **Golden carrots** | Floating trails over the rails, with more on the branches. |
| **Sky Watch** | Now and then a real satellite (the ISS, Hubble, WorldView 3…) flies over. Toot to wave hello. |
| **Camera** | Y / L1 switches between chase, high, driver and side views. |
| **Pause** (Back / B) | Paint the train, voice and music on/off, who's playing, quit. |

**Players:** Sophie (the train drives, steers and stops itself, and every
button toots), Addison (she steers, with sparkle hints), Grown-up (faster,
no hints).

## The island

- **Home:** Bunny Town.
- **Farm:** red barn, silo, carrot field, sheep, cows and chicks.
- **Ice Cream Shop:** with a giant cone on its roof.
- **Grandma's House:** a cottage in the pine forest under the snowy
  mountain, with a stone-arch tunnel.
- **Beach:** umbrellas, a sandcastle, a lifeguard tower, sea turtles and
  crabs.
- **Rocket:** the pad on the south cape.

## How it's built

All in GDScript, with no imported 3D models, textures or sound files:

- `terrain.gd`: island heightmap, track corridors carved in, and the
  painted ground mesh.
- `tracks.gd`: the track network as Hermite splines, switches, routing
  (shortest way to any station), and rail, sleeper, bridge and tunnel
  meshes.
- `world.gd`: sky, sun, sea shader, trees, flowers, rocks and clouds.
- `places.gd`: stations, the six places, and the island gifts.
- `train.gd`: the engine with its bunny-ear cab, carrot tender, open cars
  and cargo wagon, driven by a breadcrumb trail so cars follow exactly.
- `critter.gd`: bunny, turtle and giraffe families.
- `animal.gd`: island animals.
- `main.gd`: missions, stations, switches, cargo, rocket and rewards.
- `hud.gd` + `icons.gd`: picture UI and icons drawn in code.
- `sfx.gd`: every sound and the music, synthesised at start-up.
- The voice is the same recorded "Jessica" clips as Bunny Express
  (`node tools/voice_index.js` copies them). Lines without a clip use the
  device's text-to-speech.

## Art

- **Gemini:**
  - Pixar-style title art, hero portraits and painted ground textures
  - the bunny, turtle and giraffe models
  - the cottage, rocket, lighthouse, palm and cherry trees

  These come from `shared-assets/` and `bunny-buggy/assets/`.
- **Kenney** (CC0, kenney.nl): Train Kit, City Kit Suburban houses, and the Nature Kit rocks, pines and logs.
- **Quaternius** (CC0, quaternius.com): Ultimate Stylized Nature trees, bushes, flowers and grass. The leaves were recoloured from autumn to green by `tools/green_leaves.gd`.
- **Fredoka font:** SIL OFL.

The originals live in `%LOCALAPPDATA%\AndroidBuild\art-src`. `tools/shrink_textures.gd` keeps textures Shield-sized. Models are merged into one draw call where possible, and trees get distance detail levels (`scripts/kit.gd`).

## Building

Run each step in Git Bash:

```
bunny-island/tools/run.sh                    # run on the PC (add --play to skip the title)
bunny-island/tools/setup_android.sh          # once: Android build template + TV launcher + banner
bunny-island/tools/export.sh                 # bakes (tools/bake.sh), then build/bunny-island.apk
# web build for phones (then commit web/ and push: Deno Deploy serves it at /bunny/)
"$LOCALAPPDATA/AndroidBuild/godot-4.8/Godot_v4.8-stable_win64_console.exe" --headless --path bunny-island --export-release Web web/index.html
adb -s 192.168.1.172:5555 install -r bunny-island/build/bunny-island.apk
```

- **Toolchain:** Godot 4.8 (self-contained) in
  `%LOCALAPPDATA%\AndroidBuild\godot-4.8`, plus the same JDK 17 and Android
  SDK as the other TV apps.
- **Signing key:** `%LOCALAPPDATA%\AndroidBuild\bunny-island-release.jks`,
  with its password in `bunny-island-keystore.txt` next to it. Never commit
  either.
- **Measuring speed:** run with `--perf` to print fps, draw calls and
  triangles every 2 s. `--noshadow`, `--nomsaa` and `--scale=0.75`
  measure what each feature costs.
