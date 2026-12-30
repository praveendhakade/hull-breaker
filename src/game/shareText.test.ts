import { describe, expect, it } from 'vitest';
import { PLAY_STORE_URL } from '../config/shareConfig';
import { buildShareText } from './shareText';

describe('share text', () => {
  it('uses the spec wording for a won run', () => {
    expect(buildShareText(true, '1:23', 5)).toBe(
      `I beat Hullbreaker in 1:23! Can you beat me? ${PLAY_STORE_URL}`,
    );
  });

  it('shares the reached boss for a lost run', () => {
    expect(buildShareText(false, '0:42', 3)).toBe(
      `I reached boss 3 in Hullbreaker in 0:42! Can you beat me? ${PLAY_STORE_URL}`,
    );
  });
});
