import { TUNING } from '../config/tuningConfig';
import { describe, expect, it } from 'vitest';
import { computePlayfieldLayout, mapTouchToWorld } from './playfieldLayout';

describe('playfield layout', () => {
  it('maps the 360 x 640 world at scale 1', () => {
    const layout = computePlayfieldLayout(TUNING.world.width, TUNING.world.height);

    expect(layout.scale).toBe(1);
    expect(layout.offsetX).toBe(0);
    expect(layout.offsetY).toBe(0);
    expect(layout.viewWidth).toBe(TUNING.world.width);
    expect(layout.viewHeight).toBe(TUNING.world.height);
  });

  it('scales up and centers on a 9:16 screen', () => {
    const layout = computePlayfieldLayout(720, 1280);

    expect(layout.scale).toBe(2);
    expect(layout.viewWidth).toBe(720);
    expect(layout.viewHeight).toBe(1280);
    expect(layout.offsetX).toBe(0);
    expect(layout.offsetY).toBe(0);
  });

  it('letterboxes vertically on a tall screen and horizontally on a wide one', () => {
    const tall = computePlayfieldLayout(320, 1000);
    expect(tall.scale).toBeCloseTo(320 / 360);
    expect(tall.viewWidth).toBeCloseTo(320);
    expect(tall.offsetX).toBeCloseTo(0);
    expect(tall.offsetY).toBeGreaterThan(0);

    const wide = computePlayfieldLayout(1000, 640);
    expect(wide.scale).toBe(1);
    expect(wide.viewWidth).toBe(TUNING.world.width);
    expect(wide.offsetY).toBe(0);
    expect(wide.offsetX).toBe(320);
  });

  it('converts touch coordinates through the letterbox offset', () => {
    const layout = computePlayfieldLayout(1000, 640);
    const world = mapTouchToWorld(320 + 180, 320, layout);

    expect(world.x).toBeCloseTo(180);
    expect(world.y).toBeCloseTo(320);
  });

  it('guards against zero-sized layouts before first measurement', () => {
    const layout = computePlayfieldLayout(0, 0);

    expect(layout.scale).toBeGreaterThan(0);
    expect(Number.isFinite(layout.offsetX)).toBe(true);
    expect(Number.isFinite(layout.offsetY)).toBe(true);
  });
});
