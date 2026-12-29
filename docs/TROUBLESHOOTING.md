# Troubleshooting

## `npm` fails with "cannot be loaded because running scripts is disabled"
PowerShell blocks `npm.ps1`. Use `cmd /c "npm ..."` or `npm.cmd ...`, or run:
```powershell
powershell -ExecutionPolicy Bypass -File scripts\build-android.ps1
```

## `Unexpected token '﻿'` / PostCSS JSON parse errors
PowerShell 5 `Set-Content -Encoding UTF8` writes a UTF-8 BOM. Strip the BOM from JSON/JS files or write via Node `fs.writeFileSync(..., 'utf8')`.

## Port 5000 already in use
Stop the previous server (`Get-Process node | Stop-Process -Force`) or change `PORT` in `server/.env`.

## Phone cannot open `http://<LAN-IP>:5000`
1. Ensure phone and PC are on the **same Wi-Fi** and the network profile is **Private**.
2. Allow Node.js / TCP 5000 through Windows Firewall (see `docs/NETWORK-ACCESS.md`).
3. Check the LAN IP printed by `start.bat`; it changes when you switch networks.
4. Inside the app, use **Dashboard → Server Connection** to set `http://<new-LAN-IP>:5000/api`.

## APK shows blank page or cannot reach server
- Rebuild the APK after network changes: `npm run android:build`
- Verify the server is running and `/api/health` responds from the phone's browser.
- Android blocks cleartext HTTP on some networks; allow cleartext traffic (already enabled in `capacitor.config.json` and `AndroidManifest.xml`).

## Gradle download times out
Use the cached Gradle 8.2.1 distribution with `--offline` (handled by `scripts/build-android.ps1`). Do not upgrade to Gradle 9.x unless the wrapper distribution can be downloaded.

## MongoDB connection errors
If you set `USE_LOCAL_DB=false` and see `MongooseError: Operation ... buffering timed out`, check `MONGO_URI` and that `mongod` is running. For zero-setup local use, keep `USE_LOCAL_DB=true`.

## Login / register returns 429
Authentication routes are rate limited (10 registrations / 20 logins per 15 minutes per IP). Wait or restart the server for development.

## Tamil text shows mojibake (`à®...`)
Run the server to trigger the idempotent seed refresh (`server/src/seed/seedData.js` now updates built-in translations), or restore `server/data/buywise-db.json` via `node scripts/db-backup.js restore <backup-file>`.
