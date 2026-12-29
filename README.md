# BUYWISE – Legal Awareness for Online Shopping

BUYWISE is a full-stack, bilingual (English / Tamil), mobile-responsive web and Android application that educates online shoppers about consumer rights, online shopping fraud, returns/refunds/cancellations, legal remedies, and safe payments. It includes interactive quizzes, learning progress tracking, bookmarks, topic search, an admin dashboard, PWA/offline learning, and a Capacitor-based Android APK.

## Features

- **Home**: hero, featured legal topics, helpline banners
- **Learn**: searchable, category-filterable bilingual awareness modules
- **Quizzes**: per-topic interactive quizzes with instant scoring and history
- **Dashboard**: learning progress, overall percentage, bookmarks, quiz attempts, profile settings, certificate download, feedback, server connection settings for Android
- **Admin Dashboard**: statistics, user management (role changes, delete), feedback review, content management (create/delete bilingual topics & quizzes)
- **Complaint Draft Generator**: build and download a structured consumer complaint letter in English or Tamil
- **Security**: bcrypt password hashing, JWT authentication, express-validator input validation, rate limiting, helmet headers, role-based access control
- **Bilingual**: English and Tamil across all topics, quizzes, UI labels, and complaint drafts
- **PWA & Offline**: service worker, installable manifest, cached topics/quizzes, offline action queue that syncs when online
- **Network Access**: server binds to `0.0.0.0:5000` so phones on the same Wi-Fi can use the app
- **Android**: Capacitor integration with custom app icon and splash screens

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite 5, React Router, Axios |
| Backend | Node.js, Express 5, JWT, bcryptjs, express-validator, helmet, morgan |
| Database | MongoDB via Mongoose (with automatic persistent local JSON store fallback so the app runs with zero setup) |
| PWA | Service Worker + Web App Manifest |
| Mobile | Capacitor 6 (Android) |
| Tests | Node test suites + Puppeteer UI E2E |

## Quick Start (Windows — double-click)

1. Install [Node.js 18+ LTS](https://nodejs.org) (required).
2. Double-click **`start.bat`** in the project root.
   - Installs dependencies if missing
   - Builds the frontend if missing
   - Starts the server on `0.0.0.0:5000`
   - Automatically opens `http://localhost:5000` in your browser
3. Default admin login: `admin@buywise.com` / `Admin@123` (change in production).

## Manual Start

```bat
npm install
npm --prefix server install
npm --prefix client install
npm run build
npm start
```

Development mode (hot reload):
```bat
npm --prefix server run dev
npm --prefix client run dev
```
Then open `http://localhost:5173` (Vite proxies `/api` to port 5000 — see `client/vite.config.js`).

## Database Configuration

By default (`server/.env` has `USE_LOCAL_DB=true`), data is persisted to `server/data/buywise-db.json` — no MongoDB install needed.

To use a real MongoDB server or MongoDB Atlas:
1. Edit `server/.env`:
   ```env
   USE_LOCAL_DB=false
   MONGO_URI=mongodb://127.0.0.1:27017/buywise
   JWT_SECRET=replace_with_a_long_random_secret_at_least_16_chars
   ```
2. Restart the server. Content and the admin account are seeded automatically.

## Access from Other Phones on the Same Wi-Fi

The server listens on `0.0.0.0`, and prints the LAN address at startup, for example:
```
Network access: http://10.186.118.210:5000
```
Open that address on any phone connected to the same Wi-Fi. Allow port 5000 through Windows Firewall if needed. See [docs/NETWORK-ACCESS.md](docs/NETWORK-ACCESS.md).

## Android APK

- Source: `client/android/` (Capacitor 6)
- Prebuilt debug APK: [Download BUYWISE-debug.apk (v1.0.0)](https://github.com/pranaveega25bscit-lang/BUYWISE.APP/releases/download/v1.0.0/BUYWISE-debug.apk) — also at `apk/BUYWISE-debug.apk`
- Regenerate: `npm run android:build` (detects LAN IP, builds web assets with that API endpoint, syncs Capacitor, runs Gradle)
- Signed release APK instructions: [docs/RELEASE-SIGNING.md](docs/RELEASE-SIGNING.md)
- Hosting / APK download link instructions: [docs/APK-HOSTING.md](docs/APK-HOSTING.md)

> The APK embeds the PC's LAN IP at build time so it talks to `start.bat` on the same Wi-Fi. You can also change the server URL inside the app at **Dashboard → Server Connection**.

## REST API

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/health` | — | Health & DB mode |
| POST | `/api/auth/register` | — | Create account |
| POST | `/api/auth/login` | — | Sign in, receive JWT |
| GET | `/api/auth/me` | Bearer | Current user |
| PUT | `/api/auth/profile` | Bearer | Update name / language |
| GET | `/api/topics?q=&category=` | — | Search & filter topics |
| GET | `/api/topics/:id` | — | Single topic |
| GET | `/api/quizzes` | — | List quizzes |
| GET | `/api/quizzes/:topicId` | — | Quiz by topic |
| POST | `/api/quizzes/:topicId/submit` | Optional | Submit answers, score & save history |
| GET | `/api/progress` | Bearer | Progress + bookmarks |
| POST | `/api/progress/complete` | Bearer | Mark topic complete |
| POST | `/api/progress/bookmark` | Bearer | Toggle bookmark |
| POST | `/api/feedback` | Bearer | Submit feedback |
| GET | `/api/admin/stats` | Admin | Dashboard stats |
| GET | `/api/admin/users` | Admin | User list |
| PUT | `/api/admin/users/:id/role` | Admin | Change role |
| DELETE | `/api/admin/users/:id` | Admin | Delete user |
| GET | `/api/admin/feedbacks` | Admin | Feedback list |
| GET/POST/PUT/DELETE | `/api/admin/topics` | Admin | Content management |

## Testing

With the server running (`npm start`):
```bat
npm test
```
Runs:
- `scripts/test-store.js` — local store unit tests
- `scripts/test-api.js` — all REST endpoints, validation, auth, admin
- `scripts/test-ui.js` — Puppeteer browser tests for pages, buttons, forms, Tamil switch, quizzes, admin, mobile responsiveness, PWA manifest

## Project Structure

```
BUYWISE.APP/
├── start.bat                 # Double-click startup + browser launch
├── server/
│   ├── server.js             # Entry point (0.0.0.0:5000)
│   └── src/{config,models,controllers,routes,middleware,seed,utils}
├── client/
│   ├── src/{pages,components,context,hooks,services,data,styles}
│   ├── public/{manifest.webmanifest,sw.js,icons}
│   └── android/              # Capacitor Android project
├── scripts/                  # Asset generation, builds, test suites
├── apk/                      # Built APK output
└── docs/                     # Network, signing, hosting guides
```

## Legal Notice

Educational content only; not legal advice. For real disputes use the National Consumer Helpline (1915), E-Daakhil (edaakhil.nic.in), and Cyber Crime Helpline (1930).
