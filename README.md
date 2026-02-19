# react-native-exify-android-ios-discrepancy

Bug reproduction case for `Make`/`Model` returning `undefined` on Android with `@lodev09/react-native-exify@1.0.2`.

## Prerequisites

- Node.js
- Android Studio (for the Android emulator) and/or Xcode (for the iOS simulator)
- JDK 17+ and Android SDK configured for Android builds

> **Note:** This app uses a native module (`@lodev09/react-native-exify`) and therefore **cannot run in Expo Go**. A local development build is required.

## Setup

```bash
npm install
npx expo prebuild        # generates android/ and ios/ native folders
```

## Running on Android

```bash
npx expo run:android     # builds and launches on a connected device or running emulator
```

## Running on iOS

```bash
npx expo run:ios         # builds and launches on a connected device or running simulator
```

## How to reproduce

1. Build and launch the app using the commands above.
2. Tap **Pick Image** and select a photo taken with a DSLR or mirrorless camera (i.e. a file that contains `Make` and `Model` EXIF tags).
3. Observe the JSON output on screen and in the Metro/logcat console.

## Expected vs Actual

| Field   | iOS (same file)                                    | Android     |
| ------- | -------------------------------------------------- | ----------- |
| `Make`  | `"NIKON CORPORATION"` (or equivalent camera brand) | `undefined` |
| `Model` | `"NIKON D7200"` (or equivalent)                    | `undefined` |

**Expected:** `Make` and `Model` should be populated on Android, matching the values returned on iOS for the same image file.

**Actual:** `Make` and `Model` are `undefined` on Android even when the image file contains those EXIF tags.
