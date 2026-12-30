import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import type { BossDefinition } from '../game/bosses';
import type { GameStatus } from '../game/gameStatus';
import type { PlayerUpgrades } from '../game/upgrades';
import { COLORS } from '../theme';
import { GameSession } from './GameSession';
import { PauseScreen } from './PauseScreen';

interface RunFightViewProps {
  boss: BossDefinition;
  playerHp: number;
  upgrades: PlayerUpgrades;
  elapsedRunTimeMs: number;
  paused: boolean;
  onPause: () => void;
  onResume: () => void;
  onQuit: () => void;
  onFightEnd: (status: GameStatus, playerHp: number, runTimeMs: number) => void;
  debugMenu?: ReactNode;
}

export function RunFightView({
  boss,
  playerHp,
  upgrades,
  elapsedRunTimeMs,
  paused,
  onPause,
  onResume,
  onQuit,
  onFightEnd,
  debugMenu,
}: RunFightViewProps) {
  return (
    <View style={styles.root}>
      <GameSession
        key={boss.id}
        boss={boss}
        fight={{ playerHp, upgrades, elapsedRunTimeMs }}
        paused={paused}
        onPause={onPause}
        onFightEnd={onFightEnd}
        debugMenu={debugMenu}
      />
      {paused ? <PauseScreen onResume={onResume} onQuit={onQuit} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
});
