# GAME_SPEC.md — Hullbreaker: Boss Rush

Working title: **Hullbreaker**. This is an original game. Use original names, shapes, colors, and sounds only.

## 1. One-line pitch

A portrait, one-thumb space shooter. You fight 5 bosses in a row. Each boss has 3 phases with clear bullet patterns. You learn, dodge, win, and share your time.

## 2. Goals and non-goals

**Goal (7 days):** A stable Android build on Google Play closed testing.

**In scope (MVP):**

- Menu screen, game screen, result screen, pause.
- 1 player ship, auto-fire, drag to move.
- 5 bosses, 3 phases each.
- 3 upgrade choices between bosses.
- Best time and attempts saved on the device.
- Share button (text share).
- Simple sound effects and haptics.

**Out of scope (do NOT build now):** online features, accounts, leaderboards, ads, in-app purchases, multiple ships, story, cutscenes, localization, analytics SDKs.

## 3. Tech stack (pin all versions in package.json)

- Expo (latest stable SDK), TypeScript with `strict: true`.
- Development build with `expo-dev-client`. Do NOT use Expo Go.
- `@shopify/react-native-skia` for all drawing.
- `react-native-reanimated` for the game loop and shared values.
- `react-native-gesture-handler` for touch input.
- `expo-audio` for sound effects, `expo-haptics` for feedback.
- `@react-native-async-storage/async-storage` for saved data.
- `expo-router` or React Navigation for 3 screens (choose one, keep it simple).
- EAS Build for the Android App Bundle (AAB).

Before you use any API, read the official docs for the pinned version. Do not guess function names.

## 4. Architecture rules

1. **No per-frame React state.** Never call `setState` every frame.
2. **One game loop.** Use a Reanimated frame callback. Use a fixed time step (1/60 s) with an accumulator. Clamp large frame gaps to 50 ms.
3. **One simulation object.** Keep all entities (player, boss, bullets, effects) in one mutable state object. Keep logic in pure functions where possible.
4. **Object pools.** Bullets and particles come from fixed-size pools. No allocation in the loop.
5. **Limits.** Max 300 active bullets. Max 100 particles.
6. **Separate logic from drawing.** Files in `src/game/` must not import UI code.
7. **Data-driven bosses.** Boss patterns are data in `src/game/bosses/`. A boss file declares HP, phases, and attack patterns.
8. **Perf gate.** If the loop cannot hold about 60 FPS with 200 bullets on a mid-range Android phone, use the fallback: run the simulation on the JS thread with a fixed time step and draw with Skia. Report the result.

## 5. Folder structure

```
/app or /src/screens     Menu, Game, Result
/src/game/loop.ts        fixed-step loop
/src/game/state.ts       state types and initial state
/src/game/pools.ts       bullet and particle pools
/src/game/collision.ts   circle-circle checks
/src/game/player.ts      movement, auto-fire, upgrades
/src/game/patterns.ts    ring, spiral, aimed burst, sweep, wall-with-gap
/src/game/bosses/        boss1.ts ... boss5.ts, index.ts
/src/game/upgrades.ts    3 upgrade types
/src/render/             Skia drawing: ship, bosses, bullets, HUD, background
/src/audio/              sound manager
/src/storage/            best time, attempts
/src/theme.ts            colors, sizes
/assets/sfx/             sound files (royalty-free only)
```

## 6. Game design

**Screen:** Portrait. Logical play area 360 x 640 units, scaled to the device. Respect safe areas.

**Controls:**

- Touch and drag anywhere. The ship follows the finger with a small offset above the thumb.
- The ship auto-fires straight up.
- A pause button is in the top-right corner.

**Player:**

- 3 hit points. After a hit: 1.5 s invulnerability (ship blinks) and a short haptic.
- Tiny hit circle (radius about 4 units) so dodging feels fair. Draw the ship larger than its hit circle.
- Base fire rate: 6 shots per second. Base damage: 1.

**Boss rules:**

- Each boss has HP split into 3 phases (for example 100%, 66%, 33%).
- Each phase adds or changes one attack pattern. Patterns are easy to read.
- Every attack has a 0.5 s telegraph (flash, line, or glow) before it fires.
- A phase change shows a short flash and clears all enemy bullets.
- Boss HP bar is at the top of the screen.

**Bosses (all original):**

1. **Scrapjaw** — junk drone. P1: aimed 3-bullet bursts. P2: slow ring. P3: ring plus aimed burst.
2. **Coil Warden** — serpent of rings. P1: slow spiral. P2: double spiral, opposite directions. P3: spiral plus a sweeping stream.
3. **Prism Lancer** — telegraphed lines. P1: 3 vertical beams (thin, warning first). P2: wall of bullets with a moving gap. P3: beams plus wall.
4. **Hive Mother** — spawner. P1: releases small drones that fly down in a line. P2: drones plus rings. P3: faster drones, spread shots.
5. **The Core Eater** — final boss. Combines patterns from bosses 1 to 4 in new orders. P3 has a short "rage" with faster speed.

**Upgrades (choose 1 of 3 after each boss, random offer, no repeats in one run):**

- Rapid Fire: +25% fire rate.
- Twin Shot: adds 2 side bullets.
- Shield: absorbs 1 hit (recharges after each boss).
- (Optional if time) Heal: +1 HP, max 3.

**Run rules:** One life bar for the whole run. If HP reaches 0, the run ends. The timer counts only active fight time (not upgrade screens).

**Result screen:** Shows win or loss, boss reached, total time, best time. Buttons: Retry, Share, Menu.

**Share text:** `I beat Hullbreaker in {time}! Can you beat me? {play_store_link}` (use a placeholder link constant).

## 7. Look and sound

- All art is vector shapes drawn in Skia. No bitmap art needed.
- Style: dark space background, neon glow, simple geometric ship and bosses.
- Palette: background `#0B0F1A`, player `#3DF2FF`, player bullets `#E8FFFF`, enemy bullets `#FF4D8D`, boss accent `#FFD23F`, UI text `#EAF2FF`.
- Enemy bullets must be easy to see against the background. Keep player bullets less bright and thinner so they do not hide enemy bullets.
- Juice: small screen shake on boss hit and boss death, particle burst on boss death, flash on phase change.
- Sound effects (royalty-free, CC0 or own licence): shoot (quiet, short), boss hit, player hit, boss defeated, win, lose, UI tap. Keep the shoot sound short and low volume. Add a mute toggle.

## 8. Saved data

Store in AsyncStorage: `bestTimeMs`, `attempts`, `bestBossReached`, `muted`. Wrap all storage calls in try/catch.

## 9. Performance budget

- Target 60 FPS on a mid-range Android phone. Must stay playable (30 FPS minimum) on a low-end phone.
- Release APK/AAB size: as small as possible. No large assets.
- No memory growth during a run. Test 10 runs in a row.

## 10. Milestones (7 days)

| Day | Milestone                     | Done when                                                                                                            |
| --- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 1   | M0 Spike                      | Project runs on a real phone. Ship drawn, drag works, 200 bullets at about 60 FPS. Decide worklet or JS-thread loop. |
| 2   | M1 Core loop                  | Auto-fire, collision, player HP, pooling, HUD. One test boss with 1 pattern.                                         |
| 3   | M2 Bosses 1 to 3              | Phases, telegraphs, patterns, phase clear.                                                                           |
| 4   | M3 Bosses 4 to 5 and upgrades | Full run from boss 1 to boss 5 works.                                                                                |
| 5   | M4 Screens and polish         | Menu, result, pause, share, saved data, sound, haptics, juice.                                                       |
| 6   | M5 Balance and release build  | Tune HP and speeds. App icon, splash. AAB built with EAS.                                                            |
| 7   | M6 Closed testing             | Upload to Google Play closed testing. Send invite link to testers.                                                   |

## 11. Acceptance criteria

- Full run (5 bosses) is playable and winnable. A new player can beat boss 1 within 3 tries.
- No crash in 10 consecutive runs.
- No visible lag with 200 bullets on a mid-range phone.
- App survives going to the background and returning (pause the game).
- Back button pauses the game, then exits to the menu.
- Lint and type check pass (`tsc --noEmit`).

## 12. Release checklist (do in parallel from Day 1)

- Google Play Developer account created and verified. **Start this today. Verification can take days.**
- Check the current Play Console rules for closed testing (tester count and test duration) before you plan your launch date.
- Package name: `com.<yourname>.hullbreaker`. Set `versionCode` and `version`.
- App icon (1024 px), adaptive icon, splash screen, feature graphic (1024 x 500), 4+ phone screenshots.
- Privacy policy URL (the game collects no data in the MVP; say so).
- Content rating questionnaire and Data safety form.
- Build the AAB with EAS. Enable Play App Signing.

## 13. Working rules for the AI coding agent

- Work one milestone at a time. Stop after each milestone and report: what you built, how to run it, known issues.
- Make small git commits with clear messages.
- Do not add libraries that are not listed here without asking.
- Do not copy any existing game's name, art, levels, or music. Everything must be original.
- If you are not sure about an API, read the docs for the installed version. Do not guess.
- Keep code simple and readable. Add short comments for the loop and pool logic.
