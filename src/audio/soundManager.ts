import { TUNING } from '../config/tuningConfig';
import { createAudioPlayer, preload, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import { SOUND_NAMES, type SoundName } from '../config/audioConfig';
import { loadSoundAssets } from './loadSoundAssets';

const players: Partial<Record<SoundName, AudioPlayer>> = {};
const lastPlayedAt = new Map<SoundName, number>();
let initialized = false;
let muted = false;

function createSoundPlayer(name: SoundName, source: number): void {
  try {
    void preload(source).catch(() => undefined);
    const player = createAudioPlayer(source);
    player.volume = TUNING.audio.volumes[name];
    players[name] = player;
  } catch {
    // A missing or unsupported sound must never break the game.
  }
}

export function initSoundManager(): void {
  if (initialized) return;
  initialized = true;
  try {
    void setAudioModeAsync({
      playsInSilentMode: true,
      interruptionMode: 'mixWithOthers',
      shouldPlayInBackground: false,
    }).catch(() => undefined);
  } catch {
    // Audio mode configuration is optional.
  }
  const assets = loadSoundAssets();
  for (const name of SOUND_NAMES) {
    const source = assets[name];
    if (source !== undefined) createSoundPlayer(name, source);
  }
}

export function setSoundMuted(nextMuted: boolean): void {
  muted = nextMuted;
  if (!muted) return;
  for (const name of SOUND_NAMES) {
    const player = players[name];
    if (!player) continue;
    try {
      player.pause();
    } catch {
      // Ignore players that are not ready yet.
    }
  }
}

export function playSound(name: SoundName): void {
  if (muted) return;
  const player = players[name];
  if (!player) return;
  const now = Date.now();
  const last = lastPlayedAt.get(name) ?? 0;
  if (now - last < TUNING.audio.throttleMs[name]) return;
  lastPlayedAt.set(name, now);
  try {
    player
      .seekTo(0)
      .then(() => {
        if (!muted) player.play();
      })
      .catch(() => undefined);
  } catch {
    // Ignore playback errors so sounds are optional.
  }
}
