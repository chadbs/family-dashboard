#!/usr/bin/env bash
# Run this when the Shield feels slow again (apps lose their place, Home is slow, YouTube TV lags).
# Cause: only 3 GB RAM and ~0 cached apps, so Android kills whatever is not on screen. This frees
# memory held by apps that are idle but resident. Nothing is disabled or uninstalled.
# Usage:  ADB=/path/to/adb.exe ./speedup.sh [ip:port]        apply
#         ADB=/path/to/adb.exe ./speedup.sh --undo [ip:port]  lift the background restrictions
set -u
export MSYS_NO_PATHCONV=1
ADB="${ADB:-adb}"
UNDO=0; [ "${1:-}" = "--undo" ] && { UNDO=1; shift; }
DEVICE="${1:-192.168.1.172:5555}"
"$ADB" connect "$DEVICE" >/dev/null
sh() { "$ADB" -s "$DEVICE" shell "$@"; }

# Apps that linger in the background with no reason to. They still open normally.
# (Stremio is deliberately NOT here: it is a daily app and needs its streaming server in the background.)
LINGERERS=(com.espn.score_center com.peacocktv.peacockandroid com.amazon.amazonvideo.livingroom com.ballyscorp.ballylive digital.wmt.mobile.androidtv.themw)

if [ "$UNDO" = 1 ]; then
  for p in "${LINGERERS[@]}"; do
    sh "cmd appops set $p RUN_IN_BACKGROUND allow; cmd appops set $p RUN_ANY_IN_BACKGROUND allow"
  done
  echo "background restrictions lifted"; exit 0
fi

for p in "${LINGERERS[@]}"; do
  sh "cmd appops set $p RUN_IN_BACKGROUND ignore; cmd appops set $p RUN_ANY_IN_BACKGROUND ignore"
  sh am force-stop "$p"
done
# Spotify keeps a "playing" session and ~225 MB resident even when silent. Only stop it if nothing is playing.
if ! sh "dumpsys audio | grep -E 'AudioTrack.*com.spotify|piid.*state:started.*spotify'" | grep -q .; then
  sh am force-stop com.spotify.tv.android
fi
sh am kill-all          # kills cached background processes only
sh pm trim-caches 4G
sh "grep -E 'MemAvailable|SwapFree' /proc/meminfo"
echo "For the biggest win, also reboot: adb reboot  (uptime was 41 days; swap was 99% full)"
