#!/bin/bash
# Photographs the six test views and times them: tools/look.sh OUTDIR [notch] [full]
GD="$LOCALAPPDATA/AndroidBuild/godot-4.8/Godot_v4.8-stable_win64_console.exe"
cd "$(dirname "$0")/.."; mkdir -p "$1"
timeout 80 "$GD" --disable-vsync --path . --resolution 1920x1080 -- --bench${3:+=$3} --notch=${2:-0} --views="$1" 2>&1 | grep -E "load\]|bench|bunny\]|ERROR|   at:|SHADER" | awk '!s[$0]++' | head -40
