# Changelog

All notable changes to BUYWISE are documented here.

## [1.0.0] - 2026-12-29

### Added
- Full-stack React + Express + MongoDB application with persistent local JSON fallback.
- 9 bilingual (English/Tamil) legal awareness topics and 9 interactive quizzes.
- Consumer Protection Act guidance: rights, fraud, returns/refunds, complaints, safe payments, warranty/guarantee, dark patterns, grievance escalation, digital evidence.
- Bilingual complaint draft generator with copy and `.txt` download.
- Progress tracking, bookmarks, per-attempt quiz history, and downloadable progress certificate.
- Admin dashboard with stats, category analytics, user role management, user CSV export, feedback review, and topic/quiz content management.
- PWA manifest, service worker, offline cache/queue, offline indicator, install prompt, and offline fallback page.
- Capacitor 6 Android project with custom icon, splash screen, and real debug APK (`apk/BUYWISE-debug.apk`).
- `start.bat` double-click launcher, LAN/Wi-Fi access on `0.0.0.0:5000`, and runtime server URL override.
- Store unit tests, REST API tests, Puppeteer UI tests, GitHub Actions CI.
- Documentation: README, LAN access, signed release APK, APK hosting, API reference, troubleshooting.

### Security
- bcrypt hashing, JWT auth, role-based access, express-validator checks, IP rate limiting, helmet headers, and CORS allowlist for localhost/LAN/Capacitor origins.

### Fixed
- Repaired mojibake Tamil seed content and emoji icons; seed now refreshes existing built-in translations.
- Fixed async DB initialization, local model defaults, dot-path/regex queries, `countDocuments`, `insertMany`, and guest quiz submission.

### Released
- GitHub Release `v1.0.0` with installable `BUYWISE-debug.apk`: https://github.com/pranaveega25bscit-lang/BUYWISE.APP/releases/download/v1.0.0/BUYWISE-debug.apk
