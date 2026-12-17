# Reboots the NVIDIA Shield over network adb. Run weekly by the Windows scheduled task "Shield weekly reboot".
# A 3 GB Shield degrades over weeks of uptime (leaked RAM, full swap); a reboot restores it.
# Usage: weekly-reboot.ps1 [-DryRun]   (-DryRun connects and checks, but does not reboot)
param([switch]$DryRun)

$adb    = "C:\Users\chads\AppData\Local\Microsoft\WinGet\Packages\Google.PlatformTools_Microsoft.Winget.Source_8wekyb3d8bbwe\platform-tools\adb.exe"
$device = "192.168.1.172:5555"
# Log lives outside the repo (the auto-push task commits everything inside it).
$logDir = Join-Path $env:LOCALAPPDATA "shield-reboot"
New-Item -ItemType Directory -Force $logDir | Out-Null
$log = Join-Path $logDir "reboot.log"
function Log($m) { "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') $m" | Add-Content $log }

$null = & $adb connect $device 2>&1
$state = (& $adb -s $device get-state 2>&1 | Out-String).Trim()
# Always stop the adb background server when done, or it lingers on this PC for days using CPU.
function Stop-Adb { $null = & $adb kill-server 2>&1 }
if ($state -ne "device") { Log "SKIP: Shield not reachable (state='$state')"; Stop-Adb; exit 1 }

$up = (& $adb -s $device shell uptime 2>&1 | Out-String).Trim()
if ($DryRun) { Log "DRY RUN ok, would reboot. $up"; Stop-Adb; exit 0 }

Log "Rebooting. $up"
& $adb -s $device reboot
Stop-Adb
