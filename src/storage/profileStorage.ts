import AsyncStorage from '@react-native-async-storage/async-storage';
import { BOSS_ROSTER } from '../game/bosses';
import type { PlayerProfile } from '../game/profile';

const STORAGE_KEYS = {
  bestTimeMs: 'bestTimeMs',
  attempts: 'attempts',
  bestBossReached: 'bestBossReached',
  muted: 'muted',
} as const;

async function readValue(key: string): Promise<string | null> {
  try {
    return await AsyncStorage.getItem(key);
  } catch {
    return null;
  }
}

async function writeValue(key: string, value: string): Promise<void> {
  try {
    await AsyncStorage.setItem(key, value);
  } catch {
    // Storage failures should not interrupt play.
  }
}

function parseStoredNumber(raw: string | null, fallback: number): number {
  if (raw === null) return fallback;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed === 'number' && Number.isFinite(parsed) && parsed >= 0) return parsed;
    return fallback;
  } catch {
    return fallback;
  }
}

function parseBestTime(raw: string | null): number | null {
  const parsed = parseStoredNumber(raw, 0);
  return parsed > 0 ? parsed : null;
}

function parseStoredBoolean(raw: string | null, fallback: boolean): boolean {
  if (raw === null) return fallback;
  try {
    const parsed: unknown = JSON.parse(raw);
    return typeof parsed === 'boolean' ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export async function loadProfile(): Promise<PlayerProfile> {
  const [bestRaw, attemptsRaw, bossRaw, mutedRaw] = await Promise.all([
    readValue(STORAGE_KEYS.bestTimeMs),
    readValue(STORAGE_KEYS.attempts),
    readValue(STORAGE_KEYS.bestBossReached),
    readValue(STORAGE_KEYS.muted),
  ]);
  const attempts = Math.max(0, Math.floor(parseStoredNumber(attemptsRaw, 0)));
  const bossReached = Math.floor(parseStoredNumber(bossRaw, 0));
  return {
    bestTimeMs: parseBestTime(bestRaw),
    attempts,
    bestBossReached: Math.max(0, Math.min(BOSS_ROSTER.length, bossReached)),
    muted: parseStoredBoolean(mutedRaw, false),
  };
}

export async function saveProfile(profile: PlayerProfile): Promise<void> {
  await Promise.all([
    writeValue(STORAGE_KEYS.bestTimeMs, JSON.stringify(profile.bestTimeMs)),
    writeValue(STORAGE_KEYS.attempts, JSON.stringify(profile.attempts)),
    writeValue(STORAGE_KEYS.bestBossReached, JSON.stringify(profile.bestBossReached)),
    writeValue(STORAGE_KEYS.muted, JSON.stringify(profile.muted)),
  ]);
}
