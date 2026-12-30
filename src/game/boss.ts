import { BOSS_PHASE_FLASH_MS, BOSS_PHASE_PAUSE_MS } from '../config/bossConfig';
import { updateBossAttackCycle } from './bossAttackCycle';
import { clearBeams, updateBeams } from './bossBeams';
import { updateBossMovement } from './bossMovement';
import { getRageMovementStepMs } from './bossRage';
import type { BossPhase } from './bosses/types';
import { clearDrones } from './drones';
import { GAME_STATUS_RUNNING, GAME_STATUS_WON } from './gameStatus';
import { BOSS_DEATH_BURST } from '../config/juiceConfig';
import { spawnParticleBurst } from './particles';
import { clearActiveBullets } from './pools';
import { triggerBossDeathShake, triggerBossHitShake } from './screenShake';
import type { GameState } from './state';

export function getBossPhaseIndex(hpRatio: number, phases: readonly BossPhase[]): number {
  'worklet';
  for (let index = phases.length - 1; index > 0; index -= 1) {
    const phase = phases[index];
    if (phase && hpRatio <= phase.hpThreshold) return index;
  }
  return 0;
}

function updateBossClock(state: GameState, stepMs: number): void {
  'worklet';
  const boss = state.boss;
  const movementStep = getRageMovementStepMs(state, stepMs);
  updateBossMovement(boss, state.bossDefinition.movement, movementStep);
  updateBeams(state.beams, stepMs);
  if (boss.flashRemainingMs > 0) {
    boss.flashRemainingMs = Math.max(0, boss.flashRemainingMs - stepMs);
  }
  if (boss.rageRemainingMs > 0) {
    boss.rageRemainingMs = Math.max(0, boss.rageRemainingMs - stepMs);
  }
}

export function updateBoss(state: GameState, stepMs: number): void {
  'worklet';
  updateBossClock(state, stepMs);
  updateBossAttackCycle(state, stepMs);
}

function enterPhase(state: GameState, phaseIndex: number): void {
  'worklet';
  const boss = state.boss;
  boss.phaseIndex = phaseIndex;
  boss.attackIndex = 0;
  boss.telegraphing = 0;
  boss.telegraphRemainingMs = 0;
  boss.cooldownMs = 0;
  boss.volleysRemaining = 0;
  boss.volleyTimerMs = 0;
  boss.patternAngle = 0;
  boss.pauseRemainingMs = BOSS_PHASE_PAUSE_MS;
  boss.flashRemainingMs = BOSS_PHASE_FLASH_MS;
  const rage = state.bossDefinition.rage;
  boss.rageRemainingMs = rage && rage.phaseIndex === phaseIndex ? rage.durationMs : 0;
  clearActiveBullets(state.enemyBullets);
  clearBeams(state.beams);
  clearDrones(state.drones);
}

export function damageBoss(state: GameState, amount: number): void {
  'worklet';
  if (state.status !== GAME_STATUS_RUNNING || amount <= 0) return;
  const boss = state.boss;
  boss.hp = Math.max(0, boss.hp - amount);
  if (boss.hp <= 0) {
    state.status = GAME_STATUS_WON;
    state.resultVersion += 1;
    state.bossDefeatedVersion += 1;
    triggerBossDeathShake(state);
    spawnParticleBurst(state.particles, boss.x, boss.y, BOSS_DEATH_BURST);
    clearBeams(state.beams);
    clearDrones(state.drones);
    clearActiveBullets(state.enemyBullets);
    return;
  }
  state.bossHitVersion += 1;
  triggerBossHitShake(state);
  const nextPhase = getBossPhaseIndex(boss.hp / boss.maxHp, state.bossDefinition.phases);
  if (nextPhase === boss.phaseIndex) return;
  enterPhase(state, nextPhase);
}
