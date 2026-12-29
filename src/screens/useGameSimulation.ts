import { useCallback, useEffect, useRef } from 'react';
import {
  runOnJS,
  useAnimatedReaction,
  useFrameCallback,
  useSharedValue,
  type FrameCallback,
} from 'react-native-reanimated';
import { MAX_FRAME_GAP_MS } from '../config/gameConfig';
import { PLAYER_START_X, PLAYER_START_Y } from '../config/playerConfig';
import type { BossDefinition } from '../game/bosses';
import { advanceFixedStep } from '../game/loop';
import { GAME_STATUS_RUNNING, type GameStatus } from '../game/gameStatus';
import { createGameState, type GameState } from '../game/state';
import { usePlayerHitHaptic } from './usePlayerHitHaptic';

export function useGameSimulation(
  bossDefinition: BossDefinition,
  onRunEnd: (status: GameStatus) => void,
) {
  const state = useSharedValue<GameState>(() => createGameState(bossDefinition));
  const targetPlayerX = useSharedValue(PLAYER_START_X);
  const targetPlayerY = useSharedValue(PLAYER_START_Y);
  const displayedFps = useSharedValue(0);
  const displayedBulletCount = useSharedValue(0);
  const lastStatsVersion = useSharedValue(0);
  const frameCallbackRef = useRef<FrameCallback | null>(null);

  const frameCallback = useFrameCallback((frame) => {
    'worklet';
    if (state.value.status !== GAME_STATUS_RUNNING) return;
    const observedDelta = frame.timeSincePreviousFrame ?? 0;
    state.value.frameDeltaMs = Math.min(observedDelta, MAX_FRAME_GAP_MS);
    state.value.observedFrameDeltaMs = observedDelta;
    state.value.playerX = targetPlayerX.value;
    state.value.playerY = targetPlayerY.value;
    state.modify(advanceFixedStep, true);
    if (state.value.statsVersion === lastStatsVersion.value) return;
    displayedFps.value = state.value.fps;
    displayedBulletCount.value =
      state.value.playerBullets.activeCount + state.value.enemyBullets.activeCount;
    lastStatsVersion.value = state.value.statsVersion;
  });

  useEffect(() => {
    frameCallbackRef.current = frameCallback;
    return () => frameCallback.setActive(false);
  }, [frameCallback]);

  const handleRunEnd = useCallback(
    (status: GameStatus) => {
      frameCallbackRef.current?.setActive(false);
      onRunEnd(status);
    },
    [onRunEnd],
  );

  useAnimatedReaction(
    () => state.value.resultVersion,
    (current, previous) => {
      if (previous !== null && current > previous) {
        runOnJS(handleRunEnd)(state.value.status);
      }
    },
  );

  usePlayerHitHaptic(state);

  return { state, targetPlayerX, targetPlayerY, displayedFps, displayedBulletCount };
}
