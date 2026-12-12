#!/bin/bash
# Installs Godot's Android build template into android/build (git-ignored)
# and adds what the Shield needs: the Android TV launcher entry and the TV
# banner. Run once (and again after a Godot upgrade), then tools/export.sh.
set -e
cd "$(dirname "$0")/.."
T="$LOCALAPPDATA/AndroidBuild/godot-4.8/editor_data/export_templates/4.8.stable/android_source.zip"
rm -rf android
mkdir -p android/build
unzip -q "$T" -d android/build
printf '4.8.stable' > android/.build_version
touch android/build/.gdignore
# TV launcher: add LEANBACK_LAUNCHER next to LAUNCHER on Godot's launcher alias
M=android/build/dataLib/src/main/AndroidManifest.xml
sed -i 's|<category android:name="android.intent.category.LAUNCHER" />|<category android:name="android.intent.category.LAUNCHER" />\n                <category android:name="android.intent.category.LEANBACK_LAUNCHER" />|' "$M"
# TV banner + "no touchscreen needed" so the Shield treats it as a TV app
mkdir -p android/build/src/main/res/drawable-xhdpi
cp assets/banner.png android/build/src/main/res/drawable-xhdpi/tv_banner.png
A=android/build/src/main/AndroidManifest.xml
sed -i 's|android:icon="@mipmap/icon"|android:icon="@mipmap/icon"\n        android:banner="@drawable/tv_banner"|' "$A"
sed -i 's|    <application|    <uses-feature android:name="android.software.leanback" android:required="false" />\n    <uses-feature android:name="android.hardware.touchscreen" android:required="false" />\n    <uses-feature android:name="android.hardware.gamepad" android:required="false" />\n\n    <application|' "$A"
grep -c LEANBACK_LAUNCHER "$M"
grep -c tv_banner "$A"
