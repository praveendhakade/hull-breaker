import type { ReactNode } from 'react';
import { BOSS_ROSTER } from '../game/bosses';
import { GAME_STATUS_LOST, GAME_STATUS_WON } from '../game/gameStatus';
import { DebugBossMenu } from './DebugBossMenu';
import { GameSession } from './GameSession';
import { RunEndScreen } from './RunEndScreen';
import { UpgradeScreen } from './UpgradeScreen';
import { useRunSession } from './useRunSession';

interface RunSessionProps {
  initialBossIndex: number;
  onSelectBoss: (bossId: string) => void;
  onRestart: () => void;
  onNewRun: () => void;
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
  onSelectBoss,
  onRestart,
  onNewRun,
}: RunSessionProps) {
  const { progress, phase, offer, currentBoss, nextBoss, handleFightEnd, handleChooseUpgrade } =
    useRunSession(initialBossIndex);

  const debugBossId = phase === 'upgrade' ? nextBoss.id : currentBoss.id;
  const debugMenu = buildDebugMenu(debugBossId, onSelectBoss, onRestart);

  if (phase === 'upgrade') {
    return (
      <UpgradeScreen
        nextBossName={nextBoss.name}
        choices={offer}
        upgrades={progress.upgrades}
        onChoose={handleChooseUpgrade}
        debugMenu={debugMenu}
      />
    );
  }

  if (phase === 'complete' || phase === 'defeat') {
    return (
      <RunEndScreen
        outcome={phase === 'complete' ? GAME_STATUS_WON : GAME_STATUS_LOST}
        bossName={currentBoss.name}
        runTimeMs={progress.runTimeMs}
        onNewRun={onNewRun}
        debugMenu={debugMenu}
      />
    );
  }

  return (
    <GameSession
      key={currentBoss.id}
      boss={currentBoss}
      fight={{
        playerHp: progress.playerHp,
        upgrades: progress.upgrades,
        elapsedRunTimeMs: progress.runTimeMs,
      }}
      onFightEnd={handleFightEnd}
      debugMenu={debugMenu}
    />
  );
}
