# Hosting the APK and Providing a Real Download Link

BUYWISE never fabricates an APK download URL. A real link exists **only after** an APK is built and uploaded to a host. The easiest free option is a GitHub Release on your `BUYWISE.APP` repository.

## Option A — GitHub Release (recommended)

1. Build the APK:
   - Debug: `npm run android:build` → `apk/BUYWISE-debug.apk`
   - Signed release: follow `docs/RELEASE-SIGNING.md` → `apk/BUYWISE-release.apk`
2. Commit/push the tag and create a release:
   ```bat
   git add apk/BUYWISE-release.apk
   git commit -m "build(android): attach installable apk"
   git tag v1.0.0
   git push origin main --tags
   ```
3. Create the release on GitHub (web UI or `gh release create v1.0.0 apk/BUYWISE-release.apk --title "BUYWISE v1.0.0" --notes "Android APK"`).
4. GitHub generates a real asset URL like:
   `https://github.com/<owner>/BUYWISE.APP/releases/download/v1.0.0/BUYWISE-release.apk`
5. Share that exact URL. To verify it works:
   ```bat
   curl -L -o test.apk "<release-asset-url>"
   ```

## Option B — GitHub Pages / Netlify / Own Server

Copy the APK into a static hosting folder and link directly, e.g.:
`https://<user>.github.io/BUYWISE.APP/apk/BUYWISE-release.apk`

On Android, open the link in Chrome → **Allow downloads from this source** → tap the downloaded `.apk` to install. If Play Protect warns about an unsigned/debug build, install the signed release APK instead.

## Local testing without hosting

Copy `apk/BUYWISE-debug.apk` to your phone via USB, then open it with a file manager. Ensure **Install unknown apps** is enabled for that app.

## Current status in this repo

- Built APK: `apk/BUYWISE-debug.apk` (real, installable debug build with app icon, splash screen, and baked LAN API endpoint).
- Published v1.0.0 GitHub Release with real download URL:
  `https://github.com/pranaveega25bscit-lang/BUYWISE.APP/releases/download/v1.0.0/BUYWISE-debug.apk`
- The APK points to the build PC's LAN IP (`192.168.1.5:5000` at release time). On another network, change it inside **Dashboard → Server Connection**, or rebuild with `npm run android:build`.
