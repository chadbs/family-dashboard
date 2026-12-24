#!/bin/bash
# Builds and lights the island on this PC (scripts/baker.gd) into res://baked/.
# Run after changing the terrain, tracks, buildings or plants.
#   tools/bake.sh          everything but the clouds
#   tools/bake.sh clouds   just the clouds
cd "$(dirname "$0")/.."
GD="$LOCALAPPDATA/AndroidBuild/godot-4.8/Godot_v4.8-stable_win64_console.exe"
node tools/import_settings.js
timeout 170 "$GD" --headless --path . --import 2>&1 | grep -E "SCRIPT ERROR|Parse Error|SHADER ERROR|Compile" | sort -u | head
timeout 170 "$GD" --path . --rendering-method mobile --resolution 320x180 -- "--bake${1:+=$1}" 2>&1 | grep -E "\[bake\]|ERROR|   at:" | head -40
node tools/import_settings.js
timeout 170 "$GD" --headless --path . --import 2>&1 | grep -E "SCRIPT ERROR|SHADER ERROR" | sort -u | head -5
du -sh baked | cut -f1
