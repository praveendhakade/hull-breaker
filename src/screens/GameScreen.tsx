import { useCallback, type ReactNode } from 'react';
import { StyleSheet, View, type GestureResponderEvent } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import type { SharedValue } from 'react-native-reanimated';
import type { GameState } from '../game/state';
import { GameCanvas } from '../render/GameCanvas';
import { mapTouchToWorld, type PlayfieldLayout } from '../render/playfieldLayout';
import { COLORS } from '../theme';
import { ActionButton } from './ActionButton';
import { HudReadout } from './HudReadout';
import { PerformanceCounter } from './PerformanceCounter';
import { usePlayfieldLayout } from './usePlayfieldLayout';

interface GameScreenProps {
  state: SharedValue<GameState>;
  bossId: string;
  fps: SharedValue<number>;
  bulletCount: SharedValue<number>;
  onPause: () => void;
  onTouchWorld: (worldX: number, worldY: number) => void;
  debugMenu?: ReactNode;
}

export function GameScreen({
  state,
  bossId,
  fps,
  bulletCount,
  onPause,
  onTouchWorld,
  debugMenu,
}: GameScreenProps) {
  const { layout, handleLayout } = usePlayfieldLayout();

  const handleTouch = useCallback(
    (event: GestureResponderEvent) => {
      const world = mapTouchToWorld(
        event.nativeEvent.locationX,
        event.nativeEvent.locationY,
        layout,
      );
      onTouchWorld(world.x, world.y);
    },
    [layout, onTouchWorld],
  );

  return (
    <GestureHandlerRootView style={styles.root}>
      <View style={styles.root} onLayout={handleLayout}>
        <View style={styles.playfield} onTouchStart={handleTouch} onTouchMove={handleTouch}>
          <View pointerEvents="none" style={[styles.canvasFrame, frameStyle(layout)]}>
            <GameCanvas state={state} bossId={bossId} scale={layout.scale} />
          </View>
          <View pointerEvents="none" style={styles.hud}>
            <HudReadout state={state} />
          </View>
          {__DEV__ ? (
            <View pointerEvents="none" style={styles.debug}>
              <PerformanceCounter fps={fps} bulletCount={bulletCount} />
            </View>
          ) : null}
        </View>
        <ActionButton label="II" onPress={onPause} compact style={styles.pauseButton} />
        {debugMenu}
      </View>
    </GestureHandlerRootView>
  );
}

function frameStyle(layout: PlayfieldLayout) {
  return {
    left: layout.offsetX,
    top: layout.offsetY,
    width: layout.viewWidth,
    height: layout.viewHeight,
  };
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  playfield: { flex: 1, backgroundColor: COLORS.background },
  canvasFrame: { position: 'absolute' },
  hud: { position: 'absolute', bottom: 18, left: 18 },
  debug: { position: 'absolute', top: 8, left: 12 },
  pauseButton: { position: 'absolute', top: 8, right: 10, zIndex: 2 },
});
