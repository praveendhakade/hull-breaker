import { useFrameCallback, useSharedValue } from 'react-native-reanimated';
import { advanceFixedStep } from '../game/loop';
import { createInitialState, type GameState, WORLD_HEIGHT, WORLD_WIDTH } from '../game/state';

export function useGameSimulation() {
  const state = useSharedValue<GameState>(createInitialState);
  const targetPlayerX = useSharedValue(WORLD_WIDTH / 2);
  const targetPlayerY = useSharedValue(WORLD_HEIGHT - 78);
  const displayedFps = useSharedValue(0);
  const displayedBulletCount = useSharedValue(200);
  const lastStatsVersion = useSharedValue(0);

  useFrameCallback((frame) => {
    'worklet';
    const observedDelta = frame.timeSincePreviousFrame ?? 0;
    state.value.frameDeltaMs = Math.min(observedDelta, 50);
    state.value.observedFrameDeltaMs = observedDelta;
    state.value.playerX = targetPlayerX.value;
    state.value.playerY = targetPlayerY.value;
    state.modify(advanceFixedStep, true);

    if (state.value.statsVersion !== lastStatsVersion.value) {
      displayedFps.value = state.value.fps;
      displayedBulletCount.value = state.value.bullets.activeCount;
      lastStatsVersion.value = state.value.statsVersion;
    }
  });

  return { state, targetPlayerX, targetPlayerY, displayedFps, displayedBulletCount };
}
