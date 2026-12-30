import { SOUND_FILE_STEMS, SOUND_NAMES, type SoundName } from '../config/audioConfig';

interface SoundContext {
  keys(): string[];
  (key: string): number;
}

interface RequireWithContext {
  context(directory: string, useSubdirectories: boolean, filter: RegExp): SoundContext;
}

declare const require: RequireWithContext;

export type SoundAssetMap = Partial<Record<SoundName, number>>;

function getSoundName(key: string): SoundName | null {
  const stem = key
    .replace(/^\.\//, '')
    .replace(/\.[^.]+$/, '')
    .toLowerCase();
  for (const name of SOUND_NAMES) {
    if (SOUND_FILE_STEMS[name] === stem) return name;
  }
  return null;
}

// Metro returns an empty context when assets/sfx has no matching audio files, so the game runs silent.
export function loadSoundAssets(): SoundAssetMap {
  const assets: SoundAssetMap = {};
  try {
    const context = require.context('../../assets/sfx', false, /\.(mp3|wav|ogg|m4a|aac)$/i);
    for (const key of context.keys()) {
      const name = getSoundName(key);
      if (name) assets[name] = context(key);
    }
  } catch {
    // Sound files are optional; ignore missing or unsupported asset contexts.
  }
  return assets;
}
