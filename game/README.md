# Bunny Express

A 3D train game for Addison (4) and Sophie (2). Bunny and turtle friends ride
a little steam train around real places on Earth. Every place is built from
live satellite photos and real elevation data.

- **Phones and tablets:** `https://solanyk-house.chadbs.deno.net/game/`. On a touch screen the
  buttons sit in the corners (track arrows bottom-left and bottom-right, toot
  above the right one) so the middle of the screen stays clear; you can also
  swipe to change tracks. Held upright, the camera rides higher so the screen
  is mostly track. Every place is open from the start: nothing is locked.
  Use "Add to Home Screen" to run it full screen in either portrait or landscape.
- **Shield TV:** the `tv/bunny` app, which shows up as its own "Bunny Express"
  tile. Install steps are below.

## How to play

The train drives itself smoothly. Every place is a run of **family
missions**: a family hops aboard, and you carry them to where they're going
while scenic carrot trails and well-spaced obstacles appear along the line.
Steer between **three tracks** to dodge, toot the whistle when animals block
every track, grab the carrot trails that lead to the safe track, and watch the
journey bar at the top fill up as the place gets close. Pull in, everyone hops
off, the next family hops on, and off you go again.

**Missions.** Each station is a place with its own sign and something to
see: Home 🏠, the Beach 🏖️, Grandma's House 👵, the Playground 🛝, the
Farm 🚜, the Ice Cream Shop 🍦 or the Zoo 🦩. The card at the top shows the
mission, where to pick the family up and where they're going.
- **Trip:** a bunny, turtle or giraffe family (with their suitcase) wants to go to
  the Beach, Grandma's House... Pick them all up and take them there.
- **Rescue:** a family is stuck in the rain holding up a HELP! sign. Go
  save them and take them Home.
- **Lost baby:** a baby needs a ride to Mommy and Daddy, who wait at
  another station.
- **Space mission 🚀:** a family wants to go to space! Take them to the
  little bubble rocket behind the next station. They climb into its glass
  dome, the countdown goes 5-4-3-2-1 and they blast off. Up in space the
  screen turns into the rocket's round window looking down at the real
  satellite photo of the place, and the family takes pictures of their
  friends far below (a picnicking family or two, and your own train). Steer
  the circle over them with left and right and press the button to snap
  (Sophie's circle finds them by itself; she just presses the button, or
  waits a moment). Miss one and the rocket goes round again. The pictures
  go in the Space Photos album, then a striped parachute brings everyone
  home.

**Rainbow tunnels.** A trip longer than about 750 m starts with a
rainbow tunnel just past the station: drive through it and you pop out
about half a kilometre before the place you're going, so no trip takes
more than about half a minute. Miss a station and a tunnel takes you back
round instead of the whole loop.

The level starts right at the first family's station, and each new
mission starts at the station you're already at (rescues send you racing
up the line first), so there's no empty driving. Finish every mission (3
to 5 a place) to win.

**Sky Watch.** Every few minutes a real satellite flies over the line:
the Space Station first, then Vantor's WorldView-3 (the kind of camera
satellite that took the photos the ground is made from), Tiangong, Hubble
and more. A picture card (no reading needed) shows the satellite and the
real Earth with a blinking dot where it really is right now, worked out
from its live orbit, plus a 🚂 where you are. Toot (or jump) to wave hello.

| | Phone | Shield remote / controller |
|---|---|---|
| Change track | swipe, or ⬅ ➡ | Left / Right (d-pad or stick) |
| Faster / slower | green ▲ and red ▼ | Up / Down |
| Toot (shoo animals off the tracks, pop balloons, say cheese) | TOOT! | OK / A |
| Super speed when the power ring is full (smashes through anything) | ⚡ | ⏩ fast-forward, or X / R1 |
| Camera: chase, driver's seat, sky, side, satellite | 🎥 | ⏪ rewind / ☰ menu, or Y / L1 |
| Pause / back | ⏸ | Back / B |

At each place:
1. **Relaxed dodging (3.0).** Obstacles arrive with generous breathing room
   (every 4–6 seconds for Addison, 3–4.5s for Grown-up, 6–8s for Sophie) with
   scenic carrot ribbons in between: mossy river boulders, wooden crates,
   golden hay bales, flower-sprouting logs, safety cones, mud puddles, and
   rare wandering animals or herds you can shoo with the whistle. Each bump
   costs a heart ❤️ (5 hearts for Addison, 4 for Grown-up) with forgiving
   recovery; every finished mission mends one.
2. **Quiet, cozy audio & Voice toggle (3.0).** Soft, low-passed acoustic
   music, wooden track chimes, gentle steam whistle, and calm narration for
   missions and celebrations only — no constant per-obstacle voice chatter,
   no radar beeps, and no rapid chuffing at cruise speed. Use the **🗣️ Voice**
   toggle on the title or pause screen to mute speech independently from sound.
3. **Stations are on the left track.** The line is kept clear just before
   a station; move to the left track and the train brakes in by itself
   (if you don't, it moves over for you at the last moment).
4. **Carrots** run in glowing trails along the tracks, often leading to the
   safe one. Five dodges in a row earns a bonus.

Each place awards up to three stars:
- ⭐ for finishing every mission.
- ⭐ for reaching the carrot goal.
- ⭐ for no more than three bumps.

Carrots buy paint, chimneys, extra cars and more in the Train Shed.

### Satellites

- **Real satellites on the globe.** The Space Station, Hubble, Tiangong,
  WorldView-3 (a camera satellite of the kind that took the map photos),
  Landsat 9, Sentinel-2A and NOAA-20 orbit the globe where they really
  are. Their orbits (two-line elements) come from tle.ivanstanojevic.me,
  are refreshed twice a day, and fall back to the ones built into
  `src/orbits.js`.
  - Normally the globe runs 45× faster than real time so you can see the
    satellites move.
  - Press **🛰️ Satellites** to follow one: the globe switches to real time,
    and a card says where it is right now ("over the Caribbean Sea!"),
    how high up and how fast.
- **Space Photos.** The pictures the families take on space missions go
  into **📸 Photos**, the album on the map screen.
- **Satellite view camera.** Press the camera button until it says
  "Satellite view" to drive from straight above, with a viewfinder and live
  coordinates.
- Every level starts beside a satellite, zooming down from space. Night
  levels have satellites gliding across the stars.

There are three players:
- **Sophie (Little Engineer):** no steering. Well-spaced things roll up on her
  track every 6–8 seconds; the big button (A on the controller, JUMP! on a
  phone) makes the whole train hop over them and grab the carrots floating
  above. A missed jump is just a gentle bonk. Her missions alternate lost
  babies and family trips.
- **Addison (Big Engineer):** the main game, 5 hearts and relaxed pacing.
- **Grown-up:** faster with 4 hearts and livelier patterns.

The places are Hudsonville, **Florida's Space Coast** (Kennedy Space
Center, where a rocket blasts off as you go by, and gators and flamingos
wander the tracks), Hawaii, Giza, Monument Valley, Mt Fuji, the
Swiss Alps, the Galápagos and the northern lights over Tromsø.

## What's new in 3.0 (Smoothness & Modern Look)

- **Silky 60 FPS on NVIDIA Shield TV:** renders directly to the native
  hardware-MSAA backbuffer with `ACESFilmicToneMapping` (removing the heavy
  multi-pass 4x MSAA HalfFloat FBO pipeline that dragged Tegra X1 down to
  blocky upscaled resolution; opt in with `?post`). Adaptive scaling keeps
  Shield TV crisp at 900p–1080p (never below 720p).
- **Smooth sculpted world (zero blockiness):**
  - Gentle track carving with Laplacian bank smoothing eliminates stepped
    terrain edges.
  - Fast 5-fetch stylized painted ground shader without mid-drive 2048px
    tile upload hitches or screen-space pixel shimmer.
  - Smoothly sculpted round tree canopies, scalloped evergreen pines,
    volumetric 3D fluffy clouds, swaying 3D grass tufts and 5-petal
    wildflowers, rounded mossy river boulders, planked wooden crates,
    braided hay bales, storybook shingle cottages, glossy Pixar carrots, and
    soft grounded shadows beneath the train.
- **Massive geometry & draw-call reductions:** railway sleepers are spatially
  chunked, distant carrots are distance-culled (~95% fewer carrot triangles),
  rail shadow acne is eliminated, chunk shadows cull dynamically beyond 110 m,
  and the hidden Satellite Scout canvas no longer runs on TV or phones.
- **Sharp real-lines TV resolution & less map data (2.7–3.0):** measures TV
  resolution in real screen lines (900p to 1080p, never below 720p) instead
  of stretched 540p, caps TV ground photo textures at 2048 px (far land
  1024 px) with 4× filtering, glides lane changes on a smooth double-spring
  S-curve, and saves space photos asynchronously without freezing gameplay.
- **Diagnostics:** every 10 seconds in a level the game logs one `[perf]`
  line (frame rate, slow frames, time per frame, resolution lines, draw
  calls, triangles). On the Shield, read it with `adb logcat -s BunnyExpress`;
  in a browser, add `?fps` to see it live (`?tv` or `?touch` preview TV/phone
  layouts).

## How it's made

- **No Blender.** Every model (bunnies, turtles, trains, animals, stations,
  trees, satellites) is built in code from three.js primitives, so the game has no
  model files.
- **Ground:**
  - [Esri World Imagery](https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9):
    zoom 17 near the track, plus a wider low-detail ring around it.
  - [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)
    elevation. The track carves smooth embankments and cuttings into the
    terrain, and builds bridges where it needs them.
  - Trees, grass and wildflowers are planted wherever the satellite photo is
    green.
- **Offline:** if the photos can't load, each place falls back to a painted
  landscape.
- **Audio:** warm low-passed music, sound effects and whistle are synthesized
  live with Web Audio.
- **Voice:** every spoken line was recorded once with an
  [ElevenLabs](https://elevenlabs.io) voice ("Jessica") by `voice.js` and
  ships in `voice/` (about 3 MB of MP3s), so nothing needs a key or the
  network at play time. Lines without a recording (a satellite's live
  position) fall back to the device's own voice. After changing what the
  game says, run `node game/voice.js` (the key comes from
  `ELEVENLABS_API_KEY` or the git-ignored `.env`); it only records new
  lines. `node game/voice.js --list` shows them and the character count.
- **Painted ground:** up close, the satellite photo decides what goes where
  (grass, trees, dirt, road, roof, water) and paints crisp stylized materials
  at world scale. From high up (satellite view) the real photo comes back.
  `?photo` shows the plain photo everywhere.
- **Code:** the game is `src/*.js` (ES modules), with three.js r187
  vendored in `vendor/`. There are no runtime dependencies.

## Building

`dist/` is checked in, so nothing needs building just to play. After
changing `src/`, rebuild it:

```
node game/build.js        # bundles with esbuild via npx (a build-time tool only)
```

For development, open `game/index.html` from any static server; it loads
`src/` directly through an import map. `dev/debug.html?l=fuji&cam=top` shows
one place from above, with the track drawn in red.

### Shield TV app

```
node game/build.js
cd tv && gradle :bunny:assembleRelease   # copies game/dist into the APK's assets
adb connect 192.168.1.172:5555
adb install -r bunny/build/outputs/apk/release/bunny-release.apk
```

The app is a full-screen WebView that serves the bundled game from
`https://appassets.androidplatform.net/game/`. It forwards every remote and
controller button to the page (`nativeKey(code, down)`) and lends the page
Android's text-to-speech voice (`BunnyNative.speak`). Pressing Back on the
title screen closes the app.

## Credits

Imagery © Esri, Maxar, Earthstar Geographics. Elevation from Terrain Tiles
(AWS Open Data). three.js (MIT). Fredoka font (SIL OFL).
