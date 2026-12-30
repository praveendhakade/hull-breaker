import { BOSS_ROSTER } from './bosses';

export interface PlayerProfile {
  bestTimeMs: number | null;
  attempts: number;
  bestBossReached: number;
  muted: boolean;
}

export interface RunResult {
  won: boolean;
  runTimeMs: number;
  bossReached: number;
}

export const MAX_BOSS_REACHED = BOSS_ROSTER.length;

export function createDefaultProfile(): PlayerProfile {
  return { bestTimeMs: null, attempts: 0, bestBossReached: 0, muted: false };
}

export function recordAttempt(profile: PlayerProfile): PlayerProfile {
  return { ...profile, attempts: profile.attempts + 1 };
}

export function applyRunResult(profile: PlayerProfile, result: RunResult): PlayerProfile {
  const reached = Math.max(0, Math.min(MAX_BOSS_REACHED, Math.floor(result.bossReached)));
  const bestBossReached = Math.max(profile.bestBossReached, reached);
  const runTimeMs = Math.max(0, Math.floor(result.runTimeMs));
  const isNewBest = result.won && (profile.bestTimeMs === null || runTimeMs < profile.bestTimeMs);
  const bestTimeMs = isNewBest ? runTimeMs : profile.bestTimeMs;
  if (bestTimeMs === profile.bestTimeMs && bestBossReached === profile.bestBossReached) {
    return profile;
  }
  return { ...profile, bestTimeMs, bestBossReached };
}

export function setProfileMuted(profile: PlayerProfile, muted: boolean): PlayerProfile {
  return profile.muted === muted ? profile : { ...profile, muted };
}
