import { BOSS_PHASE_FLASH_MS, BOSS_PHASE_PAUSE_MS } from '../config/bossConfig';
import { updateBossAttackCycle } from './bossAttackCycle';
import { clearBeams, updateBeams } from './bossBeams';
import { updateBossMovement } from './bossMovement';
import type { BossPhase } from './bosses/types';
import { GAME_STATUS_RUNNING, GAME_STATUS_WON } from './gameStatus';
import { clearActiveBullets } from './pools';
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
  updateBossMovement(boss, state.bossDefinition.movement, stepMs);
  updateBeams(state.beams, stepMs);
  if (boss.flashRemainingMs > 0) {
    boss.flashRemainingMs = Math.max(0, boss.flashRemainingMs - stepMs);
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
  clearActiveBullets(state.enemyBullets);
  clearBeams(state.beams);
}

export function damageBoss(state: GameState, amount: number): void {
  'worklet';
  if (state.status !== GAME_STATUS_RUNNING) return;
  const boss = state.boss;
  boss.hp = Math.max(0, boss.hp - amount);
  if (boss.hp <= 0) {
    state.status = GAME_STATUS_WON;
    state.resultVersion += 1;
    clearBeams(state.beams);
    return;
  }
  const nextPhase = getBossPhaseIndex(boss.hp / boss.maxHp, state.bossDefinition.phases);
  if (nextPhase === boss.phaseIndex) return;
  enterPhase(state, nextPhase);
}
