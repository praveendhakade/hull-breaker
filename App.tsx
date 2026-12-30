import { useCallback, useState } from 'react';
import { BOSS_ROSTER } from './src/game/bosses';
import { RunSession } from './src/screens/RunSession';

interface SessionSelection {
  startIndex: number;
  runId: number;
}

export default function App() {
  const [selection, setSelection] = useState<SessionSelection>(() => ({
    startIndex: 0,
    runId: 0,
  }));
  const selectBoss = useCallback((bossId: string) => {
    const index = BOSS_ROSTER.findIndex((boss) => boss.id === bossId);
    if (index < 0) return;
    setSelection((previous) => ({ startIndex: index, runId: previous.runId + 1 }));
  }, []);
  const restart = useCallback(() => {
    setSelection((previous) => ({ ...previous, runId: previous.runId + 1 }));
  }, []);
  const newRun = useCallback(() => {
    setSelection((previous) => ({ startIndex: 0, runId: previous.runId + 1 }));
  }, []);

  return (
    <RunSession
      key={`${selection.startIndex}-${selection.runId}`}
      initialBossIndex={selection.startIndex}
      onSelectBoss={selectBoss}
      onRestart={restart}
      onNewRun={newRun}
    />
  );
}
