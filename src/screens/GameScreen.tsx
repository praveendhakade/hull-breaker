import { StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import type { NativeSyntheticEvent, NativeTouchEvent } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import { GameCanvas } from '../render/GameCanvas';
import type { GameState } from '../game/state';
import { PerformanceCounter } from './PerformanceCounter';

const COLORS = { background: '#0B0F1A', text: '#EAF2FF' };

export function GameScreen({
  state,
  fps,
  bulletCount,
  width,
  height,
  onPlayerTouch,
}: {
  state: SharedValue<GameState>;
  fps: SharedValue<number>;
  bulletCount: SharedValue<number>;
  width: number;
  height: number;
  onPlayerTouch: (event: NativeSyntheticEvent<NativeTouchEvent>) => void;
}) {
  return (
    <GestureHandlerRootView style={styles.root}>
      <View style={styles.playfield} onTouchStart={onPlayerTouch} onTouchMove={onPlayerTouch}>
        <GameCanvas state={state} width={width} height={height} />
        <PerformanceCounter fps={fps} bulletCount={bulletCount} />
        <Text style={styles.title}>HULLBREAKER</Text>
        <Text style={styles.instructions}>DRAG TO MOVE · 200 BULLET SPIKE</Text>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  playfield: { flex: 1, backgroundColor: COLORS.background },
  title: {
    position: 'absolute',
    top: 20,
    alignSelf: 'center',
    color: COLORS.text,
    fontSize: 16,
    letterSpacing: 3,
    fontWeight: '700',
  },
  instructions: {
    position: 'absolute',
    bottom: 28,
    alignSelf: 'center',
    color: COLORS.text,
    fontSize: 11,
    letterSpacing: 1,
  },
});
