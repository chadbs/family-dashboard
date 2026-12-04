# Bunny Express

A 3D train game for Addison (4) and Sophie (2). Bunny and turtle friends ride
a little steam train around real places on Earth. Every place is built from
live satellite photos and real elevation data.

- **Phones and tablets:** `https://solanyk-house.chadbs.deno.net/game/`.
  This goes live once this branch is merged to main. Use "Add to Home
  Screen" to run it full screen.
- **Shield TV:** the `tv/bunny` app, which shows up as its own "Bunny Express"
  tile. Install steps are below.

## How to play

| | Phone | Shield remote / controller |
|---|---|---|
| Faster / slower / reverse | green ▲ and red ▼ | Up / Down |
| Toot (shoo animals, pop balloons, "all aboard") | TOOT! | OK / A |
| Pick a track at a junction | arrows | Left / Right |
| Turbo when the power ring is full | ⚡ | ⏩ fast-forward, or X / R1 |
| Camera | 🎥 | ⏪ rewind / ☰ menu, or Y / L1 |
| Pause / back | ⏸ | Back / B |

At each place:
1. Pick up the friends waiting at the stations. A friend's balloon color is
   the station they want to go to.
2. Collect carrots along the way.
3. Wait at red signals. You earn a bonus for waiting and lose carrots for
   running a red.
4. Toot to clear animals off the line.

Each place awards up to three stars:
- ⭐ for getting everyone home.
- ⭐ for reaching the carrot goal.
- ⭐ for beating the par time.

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
- **"Say cheese!"** In every level a camera satellite comes over and shines a
  light on the track ahead. Drive into the light and toot. The satellite
  takes a real top-down picture of your train, and you earn 10 carrots.
  Little engineers just roll into the light. The pictures go into
  **📸 Photos**, the Space Photos album on the map screen.
- **Satellite view camera.** Press the camera button until it says
  "Satellite view" to drive from straight above, with a viewfinder and live
  coordinates.
- Every level starts beside a satellite, zooming down from space. Night
  levels have satellites gliding across the stars.

There are three players:
- **Sophie (Little Engineer):** the train never stops dead and glides into
  stations by itself, and par times are easier.
- **Addison (Big Engineer):** the normal game.
- **Grown-up:** tighter par times.

The places are Hudsonville, Hawaii, Giza, Monument Valley, Mt Fuji, the
Swiss Alps, the Galápagos and the northern lights over Tromsø.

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
  Web Audio. Spoken prompts use the device's own voice.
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
