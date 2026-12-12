#!/bin/bash
# tools/run.sh [shots...]  — refresh class cache, then run with screenshot specs (path@secs@cammode,...)
cd "$(dirname "$0")/.."
GD="$LOCALAPPDATA/AndroidBuild/godot-4.8/Godot_v4.8-stable_win64_console.exe"
timeout 300 "$GD" --headless --path . --import 2>&1 | grep -E "ERROR|error" | grep -v "icon.png\|load_image" | head -20
timeout 200 "$GD" --path . -- "$@" 2>&1 | grep -v "^\s*$" | grep -v "icon.png\|load_image\|Unreferenced static\|RID allocations\|PagedAllocator\|at: unref\|at: ~Paged" | tail -25
