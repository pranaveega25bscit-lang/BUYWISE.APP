@echo off
setlocal
cd /d "%~dp0"
title BUYWISE - Legal Awareness for Online Shopping

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is not installed or not on PATH.
  echo Please install Node.js LTS from https://nodejs.org and run start.bat again.
  pause
  exit /b 1
)

if not exist "server\node_modules" (
  echo [1/4] Installing server dependencies...
  pushd server
  call npm.cmd install --no-audit --no-fund
  popd
)

if not exist "client\node_modules" (
  echo [2/4] Installing client dependencies...
  pushd client
  call npm.cmd install --no-audit --no-fund
  popd
)

if not exist "client\dist\index.html" (
  echo [3/4] Building frontend...
  pushd client
  call npm.cmd run build
  popd
)

if not exist "server\.env" (
  copy /Y "server\.env.example" "server\.env" >nul
)

echo [4/4] Starting BUYWISE server on 0.0.0.0:5000 ...
echo.
set "LAN_IP="
for /f "delims=" %%a in ('powershell -NoProfile -Command "(Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' } | Select-Object -First 1 -ExpandProperty IPAddress)" 2^>nul') do set "LAN_IP=%%a"
echo Open in this PC:     http://localhost:5000
if defined LAN_IP (
  echo Open on same Wi-Fi:  http://%LAN_IP%:5000
) else (
  echo Open on same Wi-Fi:  use the LAN IP printed by the server with :5000
)
echo.
start "" /min "%~dp0scripts\open-browser.bat"

pushd server
node server.js
popd
pause
