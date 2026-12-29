import { describe, expect, it } from 'vitest';
import { circlesOverlap } from './collision';

describe('circlesOverlap', () => {
  it('returns true for overlapping circles', () => {
    expect(circlesOverlap({ x: 10, y: 10, radius: 4 }, 15, 10, 2)).toBe(true);
  });

  it('returns true when circles just touch', () => {
    expect(circlesOverlap({ x: 10, y: 10, radius: 4 }, 16, 10, 2)).toBe(true);
  });

  it('returns false when circles are apart', () => {
    expect(circlesOverlap({ x: 10, y: 10, radius: 4 }, 16.01, 10, 2)).toBe(false);
  });

  it('uses both radii and both axes', () => {
    expect(circlesOverlap({ x: 0, y: 0, radius: 5 }, 4, 4, 2)).toBe(true);
    expect(circlesOverlap({ x: 0, y: 0, radius: 2 }, 4, 4, 2)).toBe(false);
  });
});
