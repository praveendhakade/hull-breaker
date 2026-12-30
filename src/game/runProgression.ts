import { PLAYER_MAX_HP } from '../config/playerConfig';
import { BOSS_ROSTER } from './bosses';
import { GAME_STATUS_LOST, type GameStatus } from './gameStatus';
import {
  applyUpgrade,
  createEmptyUpgrades,
  getUpgradeChoices,
  type PlayerUpgrades,
  type UpgradeId,
} from './upgrades';

export interface RunProgress {
  bossIndex: number;
  playerHp: number;
  upgrades: PlayerUpgrades;
  runTimeMs: number;
}

export type RunPhase = 'fight' | 'upgrade' | 'complete' | 'defeat';

export interface RunFlowState {
  progress: RunProgress;
  phase: RunPhase;
  offer: readonly UpgradeId[];
}

export function createRunFlowState(initialBossIndex: number): RunFlowState {
  const lastIndex = BOSS_ROSTER.length - 1;
  return {
    progress: {
      bossIndex: Math.max(0, Math.min(initialBossIndex, lastIndex)),
      playerHp: PLAYER_MAX_HP,
      upgrades: createEmptyUpgrades(),
      runTimeMs: 0,
    },
    phase: 'fight',
    offer: [],
  };
}

export function resolveFightEnd(
  state: RunFlowState,
  status: GameStatus,
  playerHp: number,
  runTimeMs: number,
): RunFlowState {
  const progress = { ...state.progress, playerHp, runTimeMs };
  if (status === GAME_STATUS_LOST) return { progress, phase: 'defeat', offer: [] };
  if (state.progress.bossIndex >= BOSS_ROSTER.length - 1) {
    return { progress, phase: 'complete', offer: [] };
  }
  const offer = getUpgradeChoices(state.progress.upgrades);
  return { progress, phase: 'upgrade', offer };
}

export function resolveUpgradeChoice(state: RunFlowState, id: UpgradeId): RunFlowState {
  const result = applyUpgrade(state.progress.upgrades, state.progress.playerHp, id);
  return {
    progress: {
      ...state.progress,
      bossIndex: state.progress.bossIndex + 1,
      playerHp: result.playerHp,
      upgrades: result.upgrades,
    },
    phase: 'fight',
    offer: [],
  };
}
