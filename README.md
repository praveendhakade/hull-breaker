# Hullbreaker: Boss Rush

Portrait one-thumb space shooter built with React Native, Expo, TypeScript, Skia, and Reanimated.

## Run

```bash
npm install
npm run android
```

`npm run check` runs type checking, linting, formatting, circular import checks, and unit tests. The
test suite includes a 10-run stress check for the 300-bullet / 100-particle / 12-drone limits and
retained heap growth.

All balance numbers live in `src/config/tuningConfig.ts`. Edit them there, then run `npm run check`.

## Build

Expo app config is in `app.json` (package `com.alphaprogaming24.hullbreaker`, portrait, version
`1.0.0`, versionCode `1`). `eas.json` defines:

- `development` — internal development client APK.
- `preview` — internal release APK.
- `production` — store-ready Android App Bundle (`.aab`).

```bash
npx eas-cli@latest login
npx eas-cli@latest init
npx eas-cli@latest build --platform android --profile production
```

`eas init` links the project to your Expo account. The first production build asks to generate an
Android keystore; accept so EAS stores and manages the upload keystore. Manage or download it with:

```bash
npx eas-cli@latest credentials --platform android
```

Keep keystores and `credentials.json` private and out of git. Never commit secrets. Before each new
Play Store upload, increment `expo.android.versionCode` in `app.json` (and `expo.version` for a new
version name), commit, and run the production build command again.

## Release

1. Create the app in Google Play Console with package `com.alphaprogaming24.hullbreaker` and the app
   name `Hullbreaker: Boss Rush`.
2. Complete the Play Console setup tasks: privacy policy (the MVP collects no data), content rating,
   data safety, store listing, feature graphic (1024 x 500), and 4+ phone screenshots. Replace the
   placeholder icon/splash assets in `assets/` before production if desired.
3. Open **Internal testing → Create new release → App integrity → Choose signing key**, select
   **Google-generated key** (Play App Signing), then upload the `.aab` downloaded from the EAS build
   page. Preserve the EAS upload keystore: it is the upload key for all future releases.
4. Publish the internal testing release, add testers, and share the opt-in link. For later releases,
   increment `expo.android.versionCode` before building.

Optional Play Store API submission: enable the Google Play Android Developer API, create a Google
Service Account key with Play Console access, save the JSON key outside git, set
`submit.production.android.serviceAccountKeyPath` in `eas.json`, then run:

```bash
npx eas-cli@latest submit --platform android --profile production
```

## Sound effects

The game looks for optional audio files in `assets/sfx/` using base names `shoot`, `boss-hit`,
`player-hit`, `boss-defeated`, `win`, `lose`, and `ui-tap` (`.mp3`, `.wav`, `.ogg`, `.m4a`, or `.aac`).
For example `assets/sfx/shoot.wav`. Only add original or clearly licensed audio (CC0 or equivalent).
The game runs silently when files are missing.
