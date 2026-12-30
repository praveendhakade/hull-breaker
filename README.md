# Hullbreaker: Boss Rush

Portrait one-thumb space shooter built with React Native, Expo, TypeScript, Skia, and Reanimated.

## Run

```bash
npm install
npm run android
```

`npm run check` runs type checking, linting, formatting, circular import checks, and unit tests.

## Sound effects

The game looks for optional audio files in `assets/sfx/`. Supported extensions are `.mp3`, `.wav`,
`.ogg`, `.m4a`, and `.aac`. Use these base names:

| Event         | File name stem  |
| ------------- | --------------- |
| Player shot   | `shoot`         |
| Boss hit      | `boss-hit`      |
| Player hit    | `player-hit`    |
| Boss defeated | `boss-defeated` |
| Win           | `win`           |
| Lose          | `lose`          |
| UI tap        | `ui-tap`        |

For example, `assets/sfx/shoot.wav` or `assets/sfx/boss-hit.mp3`.

Only add sounds that are original or have a clear free licence (CC0 or equivalent). Do not download
audio without confirming its licence. Keep `shoot` short and quiet.

The game runs silently when the folder is empty or a file is missing, so no audio files are
required to develop or test.
