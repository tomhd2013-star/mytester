# Cydia Demo Experience

This repository hosts a static web demo that mimics the look and feel of Cydia along with an Android wrapper so the experience can be installed as an `.apk`.

## Web Preview

Open `index.html` in any modern browser (or use a local web server) to explore the interactive mock interface.

## Android Build

The `android/` directory contains a minimal Android project that wraps the web demo in a `WebView`.

### Prerequisites
- Android Studio Giraffe (or newer)
- Android SDK 34 (or adjust the `compileSdk` / `targetSdk` versions in `android/app/build.gradle`)

### Steps
1. Open **Android Studio** and choose **Open an Existing Project**.
2. Select the `android/` folder in this repository.
3. Let Gradle sync complete (install any requested SDK components).
4. Connect an Android device or start an emulator.
5. Use **Build > Build Bundle(s) / APK(s) > Build APK(s)** to generate an installable `.apk`.

The generated package will load the same HTML/CSS/JS assets from `app/src/main/assets/` when launched on Android.
