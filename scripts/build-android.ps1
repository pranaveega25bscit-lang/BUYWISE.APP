$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$client = Join-Path $root 'client'
$sdk = $env:ANDROID_HOME
if (-not $sdk) { $sdk = Join-Path $env:LOCALAPPDATA 'Android\Sdk' }
$java = $env:JAVA_HOME
if (-not $java) { $java = Join-Path $env:LOCALAPPDATA 'Android\jdk17\jdk-17.0.21.1+2' }

$env:ANDROID_HOME = $sdk
$env:JAVA_HOME = $java
$env:PATH = "$java\bin;$sdk\platform-tools;$sdk\build-tools\34.0.0;$env:PATH"

$ip = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' } | Select-Object -First 1).IPAddress
if (-not $ip) { throw 'No LAN IPv4 address found. Connect to Wi-Fi and retry.' }
Write-Output "Detected LAN IP: $ip"

$env:VITE_API_URL = "http://${ip}:5000/api"
Push-Location $client
try {
  npm.cmd run build
  npx.cmd cap sync android
  Push-Location (Join-Path $client 'android')
  try {
    $gradle = "C:\Users\WELCOME\.gradle\wrapper\dists\gradle-8.2.1-all\d8pvvlun5bx6sdtwqhf8y9z4b\gradle-8.2.1\bin\gradle.bat"; if (Test-Path $gradle) { & $gradle assembleDebug --offline } else { cmd /c "gradlew.bat assembleDebug" }
    $apk = Join-Path $client 'android\app\build\outputs\apk\debug\app-debug.apk'
    if (-not (Test-Path $apk)) { throw 'APK was not produced' }
    $out = Join-Path $root 'apk'
    New-Item -ItemType Directory -Force -Path $out | Out-Null
    Copy-Item $apk (Join-Path $out 'BUYWISE-debug.apk') -Force
    Write-Output "APK ready: $(Join-Path $out 'BUYWISE-debug.apk')"
    Write-Output "API endpoint baked into APK: http://${ip}:5000/api"
  } finally { Pop-Location }
} finally { Pop-Location }

