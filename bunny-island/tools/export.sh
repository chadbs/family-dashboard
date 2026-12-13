#!/bin/bash
# Builds build/bunny-island.apk for the Shield. The signing key lives outside
# the repo in %LOCALAPPDATA%\AndroidBuild (bunny-island-release.jks + .txt).
cd "$(dirname "$0")/.."
AB="$LOCALAPPDATA/AndroidBuild"
export ANDROID_HOME="$AB/sdk" ANDROID_SDK_ROOT="$AB/sdk" JAVA_HOME="$AB/jdk-17.0.20.1+1"
export GODOT_ANDROID_KEYSTORE_RELEASE_PATH="$AB/bunny-island-release.jks"
export GODOT_ANDROID_KEYSTORE_RELEASE_USER=bunnyisland
export GODOT_ANDROID_KEYSTORE_RELEASE_PASSWORD="$(sed -n 's/^password=//p' "$AB/bunny-island-keystore.txt")"
mkdir -p build
GD="$AB/godot-4.8/Godot_v4.8-stable_win64_console.exe"
tools/bake.sh
timeout 300 "$GD" --headless --path . --import >/dev/null 2>&1
timeout 1800 "$GD" --headless --path . --export-release "Android" build/bunny-island.apk 2>&1 | grep -v "^\s*$" | grep -v "Unreferenced static\|RID allocations\|PagedAllocator\|at: unref\|at: ~Paged" | tail -20
ls -la build/bunny-island.apk
