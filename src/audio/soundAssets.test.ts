import { readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { SOUND_FILE_STEMS, SOUND_NAMES } from '../config/audioConfig';

const SFX_DIR = fileURLToPath(new URL('../../assets/sfx/', import.meta.url).href);
const AUDIO_EXTENSIONS = /\.(mp3|wav|ogg|m4a|aac)$/i;

describe('sound assets', () => {
  const files = readdirSync(SFX_DIR).filter((file) => AUDIO_EXTENSIONS.test(file));

  it.each(SOUND_NAMES)('has a non-empty %s sound file', (name) => {
    const match = files.find(
      (file) => file.replace(/\.[^.]+$/, '').toLowerCase() === SOUND_FILE_STEMS[name],
    );

    expect(match, `missing assets/sfx/${SOUND_FILE_STEMS[name]}.*`).toBeDefined();
    expect(statSync(`${SFX_DIR}${match}`).size).toBeGreaterThan(44);
  });
});
