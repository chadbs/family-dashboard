# Bunny Express

A 3D train game for Addison (4) and Sophie (2). Bunny and turtle friends ride
a little steam train around real places on Earth. Every place is built from
live satellite photos and real elevation data.

- **Phones and tablets:** `https://solanyk-house.chadbs.deno.net/game/`. On a touch screen the
  buttons sit in the corners (track arrows bottom-left and bottom-right, toot
  above the right one) so the middle of the screen stays clear; you can also
  swipe to change tracks. Held upright, the camera rides higher so the screen
  is mostly track. Every place is open from the start: nothing is locked.
  This goes live once this branch is merged to main. Use "Add to Home
  Screen" to run it full screen.
- **Shield TV:** the `tv/bunny` app, which shows up as its own "Bunny Express"
  tile. Install steps are below.

## How to play

The train drives itself, fast. Every place is a run of **family
missions**: a family hops aboard, and you race them to where they're going
while the line ahead throws things at you (with a breather between
each one: 2.3 spaced them out a bit more). Steer between **three
tracks** to dodge, toot the whistle when animals block every track, grab
the carrot trails that lead to the safe track, and watch the journey bar
at the top fill up as the place gets close. Each leg gets busier near the
end. Pull in, everyone hops off, the next family hops on, and off you go
again.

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

**Rainbow tunnels (2.6).** A trip longer than about 750 m starts with a
rainbow tunnel just past the station: drive through it and you pop out
about half a kilometre before the place you're going, so no trip takes
more than about half a minute. Miss a station and a tunnel takes you back
round instead of the whole loop.

The level starts right at the first family's station, and each new
mission starts at the station you're already at (rescues send you racing
up the line first), so there's no empty driving. Finish every mission (3
to 5 a place) to win.

**Sky Watch.** Every few minutes (it used to be every minute; 2.4 made it
rarer) a real satellite flies over the line:
the Space Station first, then Vantor's WorldView-3 (the kind of camera
satellite that took the photos the ground is made from), Tiangong, Hubble
and more. A picture card (no reading needed) shows the satellite and the
real Earth with a blinking dot where it really is right now, worked out
from its live orbit, plus a 🚂 where you are, and the voice says where it
is ("Right now it is really over the Pacific Ocean!"). Toot (or jump) to
wave hello.

| | Phone | Shield remote / controller |
|---|---|---|
| Change track | swipe, or ⬅ ➡ | Left / Right (d-pad or stick) |
| Faster / slower | green ▲ and red ▼ | Up / Down |
| Toot (shoo animals off the tracks, pop balloons, say cheese) | TOOT! | OK / A |
| Super speed when the power ring is full (smashes through anything) | ⚡ | ⏩ fast-forward, or X / R1 |
| Camera: chase, driver's seat, sky, side, satellite | 🎥 | ⏪ rewind / ☰ menu, or Y / L1 |
| Pause / back | ⏸ | Back / B |

At each place:
1. **Dodge.** Something new comes along every second or two: rocks, logs,
   hay bales, cones, boxes and animals on one or two tracks, slaloms where
   the safe track moves from row to row, animals that wander across, and
   herds on all three tracks that only the whistle can move. Mud puddles
   just slow you down. Each bump costs a heart ❤️
   (4 hearts, 3 for grown-ups); every finished mission mends one. Out
   of hearts and you try again. Animals hop off if you toot in time.
2. **Watch the Satellite Scout.** The panel on the right is the real
   satellite photo of the tracks ahead, re-"photographed" every few
   seconds, with everything on the line marked. A voice calls out what is
   coming and which way to go ("Rocks ahead! Go left!").
3. **Stations are on the left track.** The line is kept clear just before
   a station; move to the left track and the train brakes in by itself
   (if you don't, it moves over for you at the last moment).
4. **Carrots** run in trails along the tracks, often leading to the safe
   one. Five dodges in a row earns a bonus.

Later places and later missions come faster and use more of the tricky
patterns.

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
    how high up and how fast. The answer is also read aloud.
  - Checked against a live ISS position service, the positions were within
    about 12 km.
- **Space Photos.** The pictures the families take on space missions go
  into **📸 Photos**, the album on the map screen. (Until 2.4 a camera
  satellite came over every level to photograph the train; space missions
  replaced that.)
- **Satellite view camera.** Press the camera button until it says
  "Satellite view" to drive from straight above, with a viewfinder and live
  coordinates.
- Every level starts beside a satellite, zooming down from space. Night
  levels have satellites gliding across the stars.

There are three players:
- **Sophie (Little Engineer):** no steering. Things roll up on her track
  every few seconds; the big button (A on the controller, JUMP! on a
  phone) makes the whole train hop over them and grab the carrots
  floating above, and a voice says when to jump. Things come along about
  every 4 seconds, so there's time to look around. A missed jump is just a
  gentle bonk. Her
  missions alternate lost babies (Mommy and Daddy wait at the station and
  hug the baby when it arrives, with hearts) and family trips. Every family
  is a Mommy (with a pink bow), a Daddy (with a blue scarf or sun hat) and
  babies, and they come as bunnies, turtles and giraffes. Families stand
  beside the line and wave as the train goes by; press the button to say hi. The train steers
  itself onto the station track and back.
- **Addison (Big Engineer):** the normal game.
- **Grown-up:** faster and busier, with three hearts.

The places are Hudsonville, **Florida's Space Coast** (Kennedy Space
Center, where a rocket blasts off as you go by, and gators and flamingos
wander the tracks), Hawaii, Giza, Monument Valley, Mt Fuji, the
Swiss Alps, the Galápagos and the northern lights over Tromsø.

### The art style (2.0)

Every place is drawn like a hand-made racing game level, built on the real
photo and elevation:
- **Painted sky:** a clean gradient dome (deep blue overhead, bright
  horizon, warm sun glow) instead of a hazy physical sky; the distance
  fades into the same horizon colour.
- **Painted ground:** the photo only decides what goes where, read from a
  blurred copy so the zones are big and smooth. Meadows sweep between warm
  and cool greens, deserts are soft sand, steep ground becomes layered
  sandstone cliffs with cracks and ledges, and the track sits in a gravel
  bed with a worn dirt shoulder feathering into the grass.
- **Light:** warm sun, bright sky-blue fill so shadows stay light and cool,
  and a split-tone grade (cool shadows, warm highlights).
- **Palms** are chunky ringed trunks with big folded fronds and coconuts.
- **Cottages** have stone footings, thick overhanging roofs with ridge
  caps, chimneys, framed windows with shutters and flower boxes, and porches.
- **Seasides** get a pale sand beach, a darker wet edge and rolling surf
  foam; the sea has painterly wave crests.
- **Speed:** wind streaks rush past the edges of the view at full speed
  (golden in super speed). The train makes no smoke: it only hid the view.
- The Shield TV gets the full-quality path (shiny materials, every tree,
  2x anti-aliasing at a high resolution); only weak phone GPUs, or `?lite`, get the cheap one.

## Smoothness (2.6)

- Trees, grass and flowers are split into map squares, so only squares on
  screen and out of the fog are drawn (and only nearby ones go into the
  shadow map). Trees are 660 triangles instead of 2240. A frame went from
  5.3 million triangles to about 0.8 million, and the shadow pass from 2.2
  million to 0.13 million.
- Each axle's two wheels are one mesh, wheels don't cast shadows, and every
  plain colour on a character's moving part shares one mesh: draw calls
  went from about 520 to about 360.
- Frame times snap to whole display frames, and the resolution adapts to
  hold 60 frames a second (it used to settle for 45).
- Every 10 seconds in a level the game logs one `[perf]` line (frame rate,
  slow frames, time per frame, draw calls, resolution). On the Shield,
  read it with `adb logcat -s BunnyExpress`; in a browser, add `?fps` to the
  address to see it on screen.
- On the TV, in-play nudges are small arrows at the side of the screen
  instead of big words in the middle; messages sit small in the top-left
  corner; the on-screen track arrows, speed lever, key list and satellite
  scout are gone (the remote does all that).

## Sharper and smoother on the TV (2.7)

- **Sharp picture:** the TV used to draw at 960x540 (as low as 672x378)
  and stretch it to the screen, which looked blocky. It now draws 810
  lines to start, never fewer than 720, and up to 1080 when there's time
  to spare. If frames run slow it drops the glow first, then a little
  resolution (never below 720), then the anti-aliasing.
- **Lane changes glide:** the train moves across on two springs in a row,
  so it eases in and out over about half a second. A new lane picked
  half way doesn't cause a jolt, and the lean follows the sideways speed.
- **Space photos don't freeze:** the polaroid shows the picture straight
  away (no JPEG to make first). The album copy is made a moment later
  without blocking, and saved when the game is idle, in one write capped
  at 1.6 MB (it used to retry photo by photo on full storage). The
  friends' picnics and their shaders are made during the countdown, not
  at the jump into orbit.
- **Longer trips:** a rainbow tunnel only appears on trips over 1,450 m,
  and it comes out 1,050 m (Sophie: 880 m) before the station, so a trip
  is about a minute of driving.
- **Less map data (2.8):** the extra-sharp satellite tiles that streamed in
  around the train are off when the painted ground is on, and always off
  on the TV. They barely showed under the paint, and each one cost a
  picture decode plus rebuilding a 2048x2048 texture mid-drive. On the TV
  the ground photo is also capped at 2048 px (far land 1024 px) with 4x
  instead of 16x filtering. Add `?near` to the address to bring the tiles
  back.
- The Shield app now copies the game's `[perf]` lines and errors to adb
  logcat (tag `BunnyExpress`): `adb logcat -s BunnyExpress`. The line now
  also shows the anti-aliasing and the number of lines drawn.

## How it's made

- **No Blender.** Every model (bunnies, turtles, trains, animals, stations,
  trees, satellites) is built in code from three.js primitives, so the game has no
  model files.
- **Ground:**
  - [Esri World Imagery](https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9):
    zoom 17 near the track, plus a wider low-detail ring around it.
  - [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)
    elevation. The track carves embankments and cuttings into the
    terrain, and builds bridges where it needs them.
  - Trees, grass and flowers are planted wherever the satellite photo is
    green.
- **Offline:** if the photos can't load, each place falls back to a painted
  landscape.
- **Audio:** music, sound effects and the whistle are synthesized live with
  Web Audio.
- **Voice:** every spoken line was recorded once with an
  [ElevenLabs](https://elevenlabs.io) voice ("Jessica") by `voice.js` and
  ships in `voice/` (about 3 MB of MP3s), so nothing needs a key or the
  network at play time. Lines without a recording (a satellite's live
  position) fall back to the device's own voice. After changing what the
  game says, run `node game/voice.js` (the key comes from
  `ELEVENLABS_API_KEY` or the git-ignored `.env`); it only records new
  lines. `node game/voice.js --list` shows them and the character count.
- **Sharp ground up close:** around the train, zoom-19 photos (about
  25 cm a pixel, 16x the detail of the base photo) stream into a ring of
  8 x 8 tile slots on the GPU (`src/neartiles.js`); the ground shader uses
  them wherever they are loaded and fades back to the base photo beyond.
  Where a place has no zoom-19 photo, zoom 18 fills in. `?nonear` turns it
  off.
- **Trees:** lumpy, layered crowns with baked shading (dark underneath,
  sunlit on top) and a soft rim light, in varied greens.
- **Characters:** soft "sheen" fur, a cartoon rim light, and big glossy
  eyes with sparkles; carrots are real ridged models with a glossy coat.
- **Painted ground:** up close, the satellite photo only decides what is
  where (grass, trees, dirt, road, roof, water); the ground is then painted
  in crisp cartoon materials at world scale, so it is sharp at any
  distance instead of a blurry photo. From high up (satellite view) the
  real photo comes back. `?photo` shows the plain photo everywhere.
- **Ground up close:** the ground is lit by the real sun as if it had
  relief, and grass is 3D blade clumps coloured
  from the photo, not flat cards. Steam fades out near the camera so it
  never hides the track.
- **Graphics:** HDR rendering with bloom, a colour grade and
  contrast-adaptive sharpening; 16× anisotropic filtering keeps the
  satellite photo sharp to the horizon. Resolution only drops if a
  device can't hold a smooth frame rate.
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
