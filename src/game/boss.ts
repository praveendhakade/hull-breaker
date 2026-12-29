import type { BossPhase } from './bosses/types';
import { clearActiveBullets } from './pools';
import { fireAimedBurst, fireRing, fireSpiral, fireSweepStream, fireWallWithGap } from './patterns';
import { GAME_STATUS_RUNNING, GAME_STATUS_WON } from './gameStatus';
import type { GameState } from './state';

export function getBossPhaseIndex(hpRatio: number, phases: readonly BossPhase[]): number {
  'worklet';
  for (let index = phases.length - 1; index > 0; index -= 1) {
    const phase = phases[index];
    if (phase && hpRatio <= phase.hpThreshold) return index;
  }
  return 0;
}

export function updateBoss(state: GameState, stepMs: number): void {
  'worklet';
  const boss = state.boss;
  if (boss.telegraphing === 1) {
    boss.telegraphRemainingMs -= stepMs;
    if (boss.telegraphRemainingMs > 0) return;
    boss.telegraphing = 0;
    boss.telegraphRemainingMs = 0;
    const intervalMs = fireCurrentAttack(state);
    boss.cooldownMs = Math.max(0, intervalMs - state.bossDefinition.telegraphMs);
    return;
  }
  boss.cooldownMs -= stepMs;
  if (boss.cooldownMs > 0) return;
  const phase = state.bossDefinition.phases[boss.phaseIndex];
  const attackCount = phase ? phase.attacks.length : 0;
  boss.attackIndex = attackCount > 0 ? (boss.attackIndex + 1) % attackCount : 0;
  boss.telegraphing = 1;
  boss.telegraphRemainingMs = state.bossDefinition.telegraphMs;
}

export function damageBoss(state: GameState, amount: number): void {
  'worklet';
  if (state.status !== GAME_STATUS_RUNNING) return;
  const boss = state.boss;
  boss.hp = Math.max(0, boss.hp - amount);
  if (boss.hp <= 0) {
    state.status = GAME_STATUS_WON;
    state.resultVersion += 1;
    return;
  }
  const nextPhase = getBossPhaseIndex(boss.hp / boss.maxHp, state.bossDefinition.phases);
  if (nextPhase === boss.phaseIndex) return;
  boss.phaseIndex = nextPhase;
  boss.attackIndex = 0;
  boss.telegraphing = 1;
  boss.telegraphRemainingMs = state.bossDefinition.telegraphMs;
  boss.cooldownMs = 0;
  boss.patternAngle = 0;
  clearActiveBullets(state.enemyBullets);
}

function fireCurrentAttack(state: GameState): number {
  'worklet';
  const definition = state.bossDefinition;
  const boss = state.boss;
  const phase = definition.phases[boss.phaseIndex];
  if (!phase || phase.attacks.length === 0) return definition.telegraphMs;
  const attack = phase.attacks[boss.attackIndex % phase.attacks.length];
  if (!attack) return definition.telegraphMs;
  switch (attack.pattern) {
    case 'ring':
      fireRing(state, attack.params);
      break;
    case 'spiral':
      fireSpiral(state, attack.params);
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
  }
  return attack.params.intervalMs;
}
