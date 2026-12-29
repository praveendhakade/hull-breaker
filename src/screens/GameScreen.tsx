import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import type { NativeSyntheticEvent, NativeTouchEvent } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import type { GameStatus } from '../game/gameStatus';
import type { GameState } from '../game/state';
import { GameCanvas } from '../render/GameCanvas';
import { COLORS } from '../theme';
import { HudReadout } from './HudReadout';
import { PerformanceCounter } from './PerformanceCounter';
import { ResultBanner } from './ResultBanner';

interface GameScreenProps {
  state: SharedValue<GameState>;
  bossId: string;
  fps: SharedValue<number>;
  bulletCount: SharedValue<number>;
  width: number;
  height: number;
  outcome: GameStatus;
  debugMenu?: ReactNode;
  onPlayerTouch: (event: NativeSyntheticEvent<NativeTouchEvent>) => void;
}

export function GameScreen({
  state,
  bossId,
  fps,
  bulletCount,
  width,
  height,
  outcome,
  debugMenu,
  onPlayerTouch,
}: GameScreenProps) {
  return (
    <GestureHandlerRootView style={styles.root}>
      <View style={styles.playfield} onTouchStart={onPlayerTouch} onTouchMove={onPlayerTouch}>
        <GameCanvas state={state} bossId={bossId} width={width} height={height} />
        <View pointerEvents="none" style={styles.hud}>
          <HudReadout state={state} />
        </View>
        {__DEV__ ? (
          <View pointerEvents="none" style={styles.debug}>
            <PerformanceCounter fps={fps} bulletCount={bulletCount} />
          </View>
        ) : null}
        <ResultBanner outcome={outcome} />
      </View>
      {debugMenu}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  playfield: { flex: 1, backgroundColor: COLORS.background },
  hud: { position: 'absolute', bottom: 18, left: 18 },
  debug: { position: 'absolute', top: 8, left: 12 },
});
