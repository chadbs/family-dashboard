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
   (Hearts and trying again came later, at Chad's request: see Challenge.)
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
   chunks. Shadows are painted into the ground. It aims for 60 fps on a Tegra X1.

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

## How it's built (version 4)

Version 3 opened with about 18 seconds of black on the Shield, then stalled
while it prepared its graphics. Version 4 moves that work to the PC:

- **Nothing is built on the TV.** `tools/bake.sh` (`scripts/baker.gd`) builds the
  island on the PC and saves it in `baked/`: the land and railway, a painted
  ground map with sunlight and every tree's shadow in it, clouds, sounds,
  music, icons, the train cars and the gifts.
- **The title shows at once.** The island loads behind it on another thread.
  Every voice clip, picture and model that turns up later is loaded then too,
  and one of each effect is drawn once (`_showcase` in `main.gd`), so nothing
  should have to be fetched or prepared in the middle of a ride.
- **Few materials, simple light.** Each different shader has to be prepared by
  the graphics driver the first time the game runs after an install (it froze
  the start for over a minute on this PC). So everything uses `prop`, `fx`,
  `ground`, `plant`, `critter`, `water` and `sky`, made through `look.gd`.
  `daylight.gdshaderinc` lights them; Godot's own lighting takes several times
  longer to prepare. Please don't add a `StandardMaterial3D`, `Sprite3D`, lamp
  or `global uniform`, or switch fog off (set its density to 0): each means
  preparing materials again. `_first_look` in `main.gd` prepares them one per
  frame with a loading bar.
- **Compatibility renderer** (OpenGL ES 3) everywhere, with no live shadows.
- **`perf.gd`** watches the frame time and quietly lowers or raises the
  sharpness, edge smoothing and grass distance to stay at 60 fps.
- **Speech:** `tts_stop()` can block the game for 200 ms or more, so `g.gd`
  only calls it when the device voice is really talking.

| File | What it does |
|---|---|
| `baker.gd`, `terrain.gd`, `tracks.gd` | make the island (PC only, apart from height and track lookups) |
| `world.gd`, `places.gd` | load it; sky, sun, sea; signs, animals, gifts |
| `train.gd`, `buggy.gd`, `plane.gd` | the vehicles |
| `beast.gd` + `critter.gdshader` | one animal body with real fur layers, in one draw |
| `critter.gd`, `animal.gd` | the families; the farm and beach animals |
| `main.gd`, `hud.gd` | missions and menus |
| `look.gd`, `prop.gdshader`, `fx.gdshader` | the shared materials: solid things; light, smoke, shadows and signs |
| `daylight.gdshaderinc` | sun and sky light for all of them |

## Art

- **Blender** (`tools/blender/*.py`, run with no window, no downloads):
  `train.py`, `town.py`, `trees.py`, `critters.py` (animals), `wings.py`
  (plane, rocket, launch tower, cabin, snowman, the Colorado Rockies) and
  `textures.py`. The top of each file has its command.
- **Gemini:** the title picture, hero portraits, the Buggy and Space cards, and
  the buggy, ramp, prize chest and lighthouse models.
- **Kenney** (CC0): rocks and logs on the line. **Fredoka font:** SIL OFL.

## Testing without the TV

```
tools/play.sh OUT "--mode=buggy --player=little --for=30 --speed=2"   # a robot plays, notes stalls, takes pictures
tools/play.sh OUT "--mode=train --player=grown --clumsy"              # loses on purpose
tools/look.sh OUT                                                     # six views, with timings
```

Always pass `--disable-vsync` on this PC (the scripts do). On the Shield:
`adb logcat -s godot | grep -E "perf|load"`.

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
