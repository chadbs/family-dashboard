#!/bin/bash
# Lets the robot (scripts/bot.gd) play: tools/play.sh OUTDIR "args one" "args two" ...
# Each quoted set of arguments is one game; up to two run at a time.
GD="$LOCALAPPDATA/AndroidBuild/godot-4.8/Godot_v4.8-stable_win64_console.exe"
cd "$(dirname "$0")/.."; OUT="$1"; shift; mkdir -p "$OUT"
i=0
for a in "$@"; do
  timeout 120 "$GD" --disable-vsync --path . --resolution 960x540 -- --bot --pics="$OUT" $a > "$OUT/log$i.txt" 2>&1 &
  i=$((i+1)); [ $((i%2)) = 0 ] && wait
done; wait
i=0; for a in "$@"; do echo "=== $a"; grep -vE "^\s*$|RID alloc|Unreferenced|PagedAlloc|at: ~|at: unref|OpenGL|Godot Engine|WARNING: .*leaked|ObjectDB" "$OUT/log$i.txt" | awk '!s[$0]++' | head -${LINES_MAX:-45}; i=$((i+1)); done
