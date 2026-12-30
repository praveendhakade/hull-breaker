import { useCallback, useState } from 'react';
import { BOSS_ROSTER } from '../game/bosses';
import type { RunResult } from '../game/profile';

export type RunScreen = 'menu' | 'run';

export interface RunSelection {
  startIndex: number;
  runId: number;
}

export function useRunNavigation(
  registerAttempt: () => void,
  registerRunResult: (result: RunResult) => void,
) {
  const [screen, setScreen] = useState<RunScreen>('menu');
  const [selection, setSelection] = useState<RunSelection>(() => ({ startIndex: 0, runId: 0 }));

  const startRun = useCallback(
    (startIndex: number) => {
      registerAttempt();
      setSelection((previous) => ({ startIndex, runId: previous.runId + 1 }));
      setScreen('run');
    },
    [registerAttempt],
  );

  const handlePlay = useCallback(() => startRun(0), [startRun]);
  const handleRetry = useCallback(() => startRun(0), [startRun]);

  const handleSelectBoss = useCallback(
    (bossId: string) => {
      const index = BOSS_ROSTER.findIndex((boss) => boss.id === bossId);
      if (index < 0) return;
      startRun(index);
    },
    [startRun],
  );

  const handleDebugRestart = useCallback(() => {
    registerAttempt();
    setSelection((previous) => ({ ...previous, runId: previous.runId + 1 }));
  }, [registerAttempt]);

  const handleMenu = useCallback(() => setScreen('menu'), []);
  const handleRunFinished = useCallback(
    (result: RunResult) => {
      registerRunResult(result);
    },
    [registerRunResult],
  );

  return {
    screen,
    selection,
    handlePlay,
    handleRetry,
    handleSelectBoss,
    handleDebugRestart,
    handleMenu,
    handleRunFinished,
  };
}
