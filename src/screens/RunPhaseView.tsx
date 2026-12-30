import type { ReactNode } from 'react';
import type { BossDefinition } from '../game/bosses';
import { GAME_STATUS_LOST, GAME_STATUS_WON } from '../game/gameStatus';
import type { RunPhase, RunProgress } from '../game/runProgression';
import type { UpgradeId } from '../game/upgrades';
import { ResultScreen } from './ResultScreen';
import { UpgradeScreen } from './UpgradeScreen';

interface RunPhaseViewProps {
  phase: RunPhase;
  progress: RunProgress;
  offer: readonly UpgradeId[];
  currentBoss: BossDefinition;
  nextBoss: BossDefinition;
  bestTimeMs: number | null;
  onChooseUpgrade: (id: UpgradeId) => void;
  onRetry: () => void;
  onMenu: () => void;
  debugMenu?: ReactNode;
}

export function RunPhaseView({
  phase,
  progress,
  offer,
  currentBoss,
  nextBoss,
  bestTimeMs,
  onChooseUpgrade,
  onRetry,
  onMenu,
  debugMenu,
}: RunPhaseViewProps) {
  if (phase === 'upgrade') {
    return (
      <UpgradeScreen
        nextBossName={nextBoss.name}
        choices={offer}
        upgrades={progress.upgrades}
        onChoose={onChooseUpgrade}
        debugMenu={debugMenu}
      />
    );
  }

  return (
    <ResultScreen
      outcome={phase === 'complete' ? GAME_STATUS_WON : GAME_STATUS_LOST}
      bossName={currentBoss.name}
      bossReached={progress.bossIndex + 1}
      runTimeMs={progress.runTimeMs}
      bestTimeMs={bestTimeMs}
      onRetry={onRetry}
      onMenu={onMenu}
      debugMenu={debugMenu}
    />
  );
}
