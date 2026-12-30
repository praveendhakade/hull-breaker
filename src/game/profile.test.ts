import { describe, expect, it } from 'vitest';
import {
  applyRunResult,
  createDefaultProfile,
  MAX_BOSS_REACHED,
  recordAttempt,
  setProfileMuted,
} from './profile';

describe('player profile records', () => {
  it('starts with empty records and sound enabled', () => {
    expect(createDefaultProfile()).toEqual({
      bestTimeMs: null,
      attempts: 0,
      bestBossReached: 0,
      muted: false,
    });
  });

  it('counts attempts without mutating the previous profile', () => {
    const start = createDefaultProfile();
    const next = recordAttempt(start);

    expect(next.attempts).toBe(1);
    expect(start.attempts).toBe(0);
  });

  it('stores the best winning time and only replaces it with a faster win', () => {
    const firstWin = applyRunResult(createDefaultProfile(), {
      won: true,
      runTimeMs: 90_000,
      bossReached: MAX_BOSS_REACHED,
    });
    const slowerWin = applyRunResult(firstWin, {
      won: true,
      runTimeMs: 120_000,
      bossReached: MAX_BOSS_REACHED,
    });
    const fasterWin = applyRunResult(slowerWin, {
      won: true,
      runTimeMs: 80_000,
      bossReached: MAX_BOSS_REACHED,
    });

    expect(firstWin.bestTimeMs).toBe(90_000);
    expect(slowerWin.bestTimeMs).toBe(90_000);
    expect(fasterWin.bestTimeMs).toBe(80_000);
  });

  it('tracks furthest boss reached for wins and losses', () => {
    const loss = applyRunResult(createDefaultProfile(), {
      won: false,
      runTimeMs: 30_000,
      bossReached: 3,
    });
    const further = applyRunResult(loss, {
      won: false,
      runTimeMs: 40_000,
      bossReached: 4,
    });
    const earlier = applyRunResult(further, {
      won: false,
      runTimeMs: 10_000,
      bossReached: 2,
    });

    expect(loss.bestTimeMs).toBeNull();
    expect(loss.bestBossReached).toBe(3);
    expect(further.bestBossReached).toBe(4);
    expect(earlier.bestBossReached).toBe(4);
  });

  it('clamps boss progress and toggles mute immutably', () => {
    const clamped = applyRunResult(createDefaultProfile(), {
      won: false,
      runTimeMs: 1_000,
      bossReached: 99,
    });
    const muted = setProfileMuted(clamped, true);

    expect(clamped.bestBossReached).toBe(MAX_BOSS_REACHED);
    expect(muted.muted).toBe(true);
    expect(clamped.muted).toBe(false);
    expect(setProfileMuted(muted, true)).toBe(muted);
  });
});
