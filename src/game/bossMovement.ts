import { BOSS_X, BOSS_Y } from '../config/bossConfig';
import type { BossMovement } from './bosses/types';
import type { BossRuntime } from './bossRuntime';

const FULL_CIRCLE_RADIANS = Math.PI * 2;
const VERTICAL_CYCLES = 2;

// Slow, readable drift around the home position: horizontal sway plus a small figure-eight hover.
export function updateBossMovement(
  boss: BossRuntime,
  movement: BossMovement,
  stepMs: number,
): void {
  'worklet';
  if (movement.periodMs <= 0) return;
  boss.moveClockMs = (boss.moveClockMs + stepMs) % movement.periodMs;
  const phase = (boss.moveClockMs / movement.periodMs) * FULL_CIRCLE_RADIANS;
  boss.x = BOSS_X + Math.sin(phase) * movement.amplitudeX;
  boss.y = BOSS_Y + Math.sin(phase * VERTICAL_CYCLES) * movement.amplitudeY;
}
