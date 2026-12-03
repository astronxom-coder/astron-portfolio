# ASTRON XOM — Native Mobile App (React Native + Expo)

A 100% native iOS & Android portfolio app engineered with **React Native**, **Expo**, and **strict TypeScript** — ready for direct Android APK installation, Google Play Store (`.aab`), and Apple App Store (`.ipa`) publishing.

## Architecture & Features

- **Genuine Native UI (App Store & Play Store Compliant):** Built with native React Navigation bottom tabs & stack transitions (not a WebView wrapper).
- **Offline-First Bundled Media:** All flagship project screenshots (**AROXY School**, **AROXY Technologies**, **Emirates High School**) are bundled directly into the app binary for instant offline rendering.
- **Full Native Case Studies:** Problem/solution breakdowns, engineering highlights, 3-layer system architecture, and tap-to-expand fullscreen screenshot lightbox.
- **Native Actions:** One-tap WhatsApp (`+256 702 936 942`), direct Email (`astronxom@gmail.com`) with native clipboard copy, LinkedIn, GitHub Public Repo, and native OS Share sheet.
- **Store Metadata Preconfigured:** Bundle ID `com.astronxom.portfolio`, 1024×1024 store icon, Android adaptive icon, and dark-ink splash screen.

---

## 1. Test Immediately on Your Phone (Expo Go)

1. Install **Expo Go** on your Android or iPhone.
2. Run:
   ```bash
   cd mobile
   npm install
   npx expo start
   ```
3. Scan the QR code with Expo Go (Android) or Camera (iPhone).

---

## 2. Build a Direct Installable Android `.apk` (EAS Cloud Build)

No Android Studio required — Expo EAS compiles your signed native `.apk` in the cloud:

```bash
cd mobile
npm install -g eas-cli
eas login
eas build --platform android --profile preview
```

When finished, EAS prints a QR code and direct `.apk` download link you can install straight onto any Android phone.

---

## 3. Publish to Google Play Store & Apple App Store

### Google Play Store (`.aab`)
```bash
cd mobile
eas build --platform android --profile production
eas submit --platform android
```
*(Requires a Google Play Console developer account.)*

### Apple App Store (`.ipa`)
```bash
cd mobile
eas build --platform ios --profile production
eas submit --platform ios
```
*(Requires an Apple Developer Program membership.)*
