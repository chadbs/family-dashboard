#!/bin/bash
# Saves the slow start-up work (terrain heights, ground tiles, merged tree and
# prop meshes with their distance detail levels) into res://baked/, so the
# Shield and phones start in a few seconds. Run after changing the terrain,
# tracks or models; tools/export.sh runs it automatically.
cd "$(dirname "$0")/.."
GD="$LOCALAPPDATA/AndroidBuild/godot-4.8/Godot_v4.8-stable_win64_console.exe"
rm -rf baked && mkdir -p baked
timeout 600 "$GD" --path . --resolution 320x180 --quit-after 5 -- --bake --play 2>&1 | grep -E "world built|SCRIPT ERROR" | head -5
timeout 600 "$GD" --path . --resolution 320x180 --quit-after 5 -- --bake --low --play 2>&1 | grep -E "world built|SCRIPT ERROR" | head -5
timeout 600 "$GD" --headless --path . --import >/dev/null 2>&1
echo "baked: $(ls baked | wc -l) files, $(du -sh baked | cut -f1)"
