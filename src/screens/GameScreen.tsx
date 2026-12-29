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

export function GameScreen({
  state,
  fps,
  bulletCount,
  width,
  height,
  outcome,
  onPlayerTouch,
}: {
  state: SharedValue<GameState>;
  fps: SharedValue<number>;
  bulletCount: SharedValue<number>;
  width: number;
  height: number;
  outcome: GameStatus;
  onPlayerTouch: (event: NativeSyntheticEvent<NativeTouchEvent>) => void;
}) {
  return (
    <GestureHandlerRootView style={styles.root}>
      <View style={styles.playfield} onTouchStart={onPlayerTouch} onTouchMove={onPlayerTouch}>
        <GameCanvas state={state} width={width} height={height} />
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
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  playfield: { flex: 1, backgroundColor: COLORS.background },
  hud: { position: 'absolute', bottom: 18, left: 18 },
  debug: { position: 'absolute', top: 8, left: 12 },
});
