import type { ReactNode } from 'react';
import { BOSS_ROSTER } from '../game/bosses';
import type { RunResult } from '../game/profile';
import { DebugBossMenu } from './DebugBossMenu';
import { RunFightView } from './RunFightView';
import { RunPhaseView } from './RunPhaseView';
import { useRunFinish } from './useRunFinish';
import { useRunPauseControl } from './useRunPauseControl';
import { useRunSession } from './useRunSession';

interface RunSessionProps {
  initialBossIndex: number;
  bestTimeMs: number | null;
  onSelectBoss: (bossId: string) => void;
  onDebugRestart: () => void;
  onRetry: () => void;
  onMenu: () => void;
  onRunFinished: (result: RunResult) => void;
}

function buildDebugMenu(
  currentBossId: string,
  onSelectBoss: (bossId: string) => void,
  onRestart: () => void,
): ReactNode {
  if (!__DEV__) return undefined;
  return (
    <DebugBossMenu
      bosses={BOSS_ROSTER}
      currentBossId={currentBossId}
      onSelectBoss={onSelectBoss}
      onRestart={onRestart}
    />
  );
}

export function RunSession({
  initialBossIndex,
  bestTimeMs,
  onSelectBoss,
  onDebugRestart,
  onRetry,
  onMenu,
  onRunFinished,
}: RunSessionProps) {
  const flow = useRunSession(initialBossIndex);
  const { paused, pause, resume } = useRunPauseControl(flow.phase, onMenu);
  const handleRunFightEnd = useRunFinish({
    bossIndex: flow.progress.bossIndex,
    onFightEnd: flow.handleFightEnd,
    onRunFinished,
    onFightResolved: resume,
  });
  const debugBossId = flow.phase === 'upgrade' ? flow.nextBoss.id : flow.currentBoss.id;
  const debugMenu = buildDebugMenu(debugBossId, onSelectBoss, onDebugRestart);

  if (flow.phase !== 'fight') {
    return (
      <RunPhaseView
        phase={flow.phase}
        progress={flow.progress}
        offer={flow.offer}
        currentBoss={flow.currentBoss}
        nextBoss={flow.nextBoss}
        bestTimeMs={bestTimeMs}
        onChooseUpgrade={flow.handleChooseUpgrade}
        onRetry={onRetry}
        onMenu={onMenu}
        debugMenu={debugMenu}
      />
    );
  }

  return (
    <RunFightView
      boss={flow.currentBoss}
      playerHp={flow.progress.playerHp}
      upgrades={flow.progress.upgrades}
      elapsedRunTimeMs={flow.progress.runTimeMs}
      paused={paused}
      onPause={pause}
      onResume={resume}
      onQuit={onMenu}
      onFightEnd={handleRunFightEnd}
      debugMenu={debugMenu}
    />
  );
}
