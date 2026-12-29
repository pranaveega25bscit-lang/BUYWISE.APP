# Generating a Signed Release APK

A debug APK (`apk/BUYWISE-debug.apk`) installs on Android phones, but Google Play and distribution require a **signed release APK**. Follow these steps on Windows.

## Prerequisites

- JDK 17 (set `JAVA_HOME`)
- Android SDK Platform 34 + Build Tools 34.0.0 (set `ANDROID_HOME`)
- Node.js 18+

## 1. Create an upload keystore (once only)

```bat
keytool -genkeypair -v -keystore buywise-release.keystore -alias buywise -keyalg RSA -keysize 2048 -validity 10000
```
Store `buywise-release.keystore` and its password **safely** — you cannot update your app later without the same key. Never commit the keystore or passwords.

## 2. Configure signing in `client/android/gradle.properties`

```properties
BUYWISE_UPLOAD_STORE_FILE=buywise-release.keystore
BUYWISE_UPLOAD_KEY_ALIAS=buywise
BUYWISE_UPLOAD_STORE_PASSWORD=your_store_password
BUYWISE_UPLOAD_KEY_PASSWORD=your_key_password
```
Copy the keystore into `client/android/app/` (or set an absolute path in `storeFile`). Add `*.keystore` and `gradle.properties` secrets to `.gitignore`.

## 3. Add signing config to `client/android/app/build.gradle`

Inside `android { ... }`:
```groovy
signingConfigs {
    release {
        storeFile file(project.property("BUYWISE_UPLOAD_STORE_FILE"))
        storePassword project.property("BUYWISE_UPLOAD_STORE_PASSWORD")
        keyAlias project.property("BUYWISE_UPLOAD_KEY_ALIAS")
        keyPassword project.property("BUYWISE_UPLOAD_KEY_PASSWORD")
    }
}
buildTypes {
    release {
        signingConfig signingConfigs.release
        minifyEnabled false
        proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
    }
}
```

## 4. Build the signed release APK

```bat
cd client
set VITE_API_URL=http://YOUR_PC_LAN_IP:5000/api
npm run build
npx cap sync android
cd android
gradlew.bat assembleRelease
```
Output: `client/android/app/build/outputs/apk/release/app-release.apk`

Verify the signature:
```bat
apksigner verify --verbose app-release.apk
```
(`apksigner` is in `%ANDROID_HOME%\build-tools\34.0.0\`)

## 5. Distribute

Copy the APK to `apk/BUYWISE-release.apk` and attach it to a GitHub Release so users get a real download URL (see `docs/APK-HOSTING.md`).
