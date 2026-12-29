import { useCallback, useState } from 'react';
import { BOSS_ROSTER, DEFAULT_BOSS, getBossById } from './src/game/bosses';
import { DebugBossMenu } from './src/screens/DebugBossMenu';
import { GameSession } from './src/screens/GameSession';

interface SessionSelection {
  bossId: string;
  runId: number;
}

export default function App() {
  const [selection, setSelection] = useState<SessionSelection>(() => ({
    bossId: DEFAULT_BOSS.id,
    runId: 0,
  }));
  const selectBoss = useCallback((bossId: string) => {
    setSelection((previous) => ({ bossId, runId: previous.runId + 1 }));
  }, []);
  const restart = useCallback(() => {
    setSelection((previous) => ({ bossId: previous.bossId, runId: previous.runId + 1 }));
  }, []);
  const boss = getBossById(selection.bossId) ?? DEFAULT_BOSS;
  const debugMenu = __DEV__ ? (
    <DebugBossMenu
      bosses={BOSS_ROSTER}
      currentBossId={boss.id}
      onSelectBoss={selectBoss}
      onRestart={restart}
    />
  ) : null;

  return (
    <GameSession key={`${selection.bossId}-${selection.runId}`} boss={boss} debugMenu={debugMenu} />
  );
}
