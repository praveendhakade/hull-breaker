import { useCallback, useState } from 'react';
import { BOSS_ROSTER, DEFAULT_BOSS } from '../game/bosses';
import type { GameStatus } from '../game/gameStatus';
import {
  createRunFlowState,
  resolveFightEnd,
  resolveUpgradeChoice,
  type RunFlowState,
} from '../game/runProgression';
import type { UpgradeId } from '../game/upgrades';

export function useRunSession(initialBossIndex: number) {
  const [state, setState] = useState<RunFlowState>(() => createRunFlowState(initialBossIndex));
  const currentBoss = BOSS_ROSTER[state.progress.bossIndex] ?? DEFAULT_BOSS;
  const nextBoss = BOSS_ROSTER[state.progress.bossIndex + 1] ?? currentBoss;

  const handleFightEnd = useCallback((status: GameStatus, playerHp: number, runTimeMs: number) => {
    setState((previous) => resolveFightEnd(previous, status, playerHp, runTimeMs));
  }, []);

  const handleChooseUpgrade = useCallback((id: UpgradeId) => {
    setState((previous) => resolveUpgradeChoice(previous, id));
  }, []);

  return { ...state, currentBoss, nextBoss, handleFightEnd, handleChooseUpgrade };
}
