import { useCallback } from 'react';
import { BOSS_ROSTER } from '../game/bosses';
import { GAME_STATUS_LOST, GAME_STATUS_WON } from '../game/gameStatus';
import type { RunResult } from '../game/profile';
import type { FightEndHandler } from './useGameSimulation';

interface RunFinishOptions {
  bossIndex: number;
  onFightEnd: FightEndHandler;
  onRunFinished: (result: RunResult) => void;
  onFightResolved: () => void;
}

export function useRunFinish({
  bossIndex,
  onFightEnd,
  onRunFinished,
  onFightResolved,
}: RunFinishOptions): FightEndHandler {
  return useCallback(
    (status, playerHp, runTimeMs) => {
      onFightResolved();
      const lastBossIndex = BOSS_ROSTER.length - 1;
      if (status === GAME_STATUS_LOST) {
        onRunFinished({ won: false, runTimeMs, bossReached: bossIndex + 1 });
      } else if (status === GAME_STATUS_WON && bossIndex === lastBossIndex) {
        onRunFinished({ won: true, runTimeMs, bossReached: BOSS_ROSTER.length });
      }
      onFightEnd(status, playerHp, runTimeMs);
    },
    [bossIndex, onFightEnd, onFightResolved, onRunFinished],
  );
}
