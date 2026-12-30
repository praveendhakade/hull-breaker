import type { AttackDefinition } from './bosses/types';
import { activateBeams } from './bossBeams';
import { getRageCooldownMs, getRageIntervalMs } from './bossRage';
import {
  fireAimedBurst,
  fireDoubleSpiral,
  fireDroneLine,
  fireRing,
  fireSpiral,
  fireSweepStream,
  fireWallWithGap,
} from './patterns';
import type { GameState } from './state';

export function getCurrentAttack(state: GameState): AttackDefinition | null {
  'worklet';
  const phase = state.bossDefinition.phases[state.boss.phaseIndex];
  if (!phase || phase.attacks.length === 0) return null;
  return phase.attacks[state.boss.attackIndex % phase.attacks.length] ?? null;
}

export function emitAttackPattern(state: GameState, attack: AttackDefinition): void {
  'worklet';
  switch (attack.pattern) {
    case 'ring':
      fireRing(state, attack.params);
      break;
    case 'spiral':
      fireSpiral(state, attack.params);
      break;
    case 'doubleSpiral':
      fireDoubleSpiral(state, attack.params);
      break;
    case 'aimedBurst':
      fireAimedBurst(state, attack.params);
      break;
    case 'sweepStream':
      fireSweepStream(state, attack.params);
      break;
    case 'wallGap':
      fireWallWithGap(state, attack.params);
      break;
    case 'beamVolley':
      activateBeams(state.beams);
      break;
    case 'droneLine':
      fireDroneLine(state, attack.params);
      break;
  }
}

export function fireAttackVolley(state: GameState, attack: AttackDefinition): void {
  'worklet';
  const boss = state.boss;
  emitAttackPattern(state, attack);
  boss.volleysRemaining = Math.max(0, attack.volleys - 1);
  if (boss.volleysRemaining > 0) {
    boss.volleyTimerMs = getRageIntervalMs(state, attack.intervalMs);
  } else {
    boss.cooldownMs = getRageCooldownMs(state, attack.cooldownMs);
  }
}
