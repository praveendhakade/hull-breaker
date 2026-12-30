import { useEffect, useRef, type RefObject } from 'react';
import {
  useDerivedValue,
  useFrameCallback,
  useSharedValue,
  type FrameCallback,
  type SharedValue,
} from 'react-native-reanimated';
import { PLAYER_START_X, PLAYER_START_Y } from '../config/playerConfig';
import type { BossDefinition } from '../game/bosses';
import { advanceFixedStep, prepareFrame } from '../game/loop';
import { createGameState, type FightOptions, type GameState } from '../game/state';
import { useGameFeedback } from './useGameFeedback';

function countActiveBullets(state: GameState): number {
  'worklet';
  return state.playerBullets.activeCount + state.enemyBullets.activeCount;
}

export function useGameLoop(
  bossDefinition: BossDefinition,
  options: FightOptions,
  paused: boolean,
): {
  state: SharedValue<GameState>;
  targetPlayerX: SharedValue<number>;
  targetPlayerY: SharedValue<number>;
  displayedFps: SharedValue<number>;
  displayedBulletCount: SharedValue<number>;
  frameCallbackRef: RefObject<FrameCallback | null>;
} {
  const state = useSharedValue<GameState>(() => createGameState(bossDefinition, options));
  const targetPlayerX = useSharedValue(PLAYER_START_X);
  const targetPlayerY = useSharedValue(PLAYER_START_Y);
  const displayedFps = useDerivedValue(() => state.value.fps);
  const displayedBulletCount = useDerivedValue(() => countActiveBullets(state.value));
  const pausedShared = useSharedValue(false);
  const frameCallbackRef = useRef<FrameCallback | null>(null);

  useEffect(() => {
    pausedShared.value = paused;
  }, [paused, pausedShared]);

  const frameCallback = useFrameCallback((frame) => {
    'worklet';
    if (pausedShared.value) return;
    prepareFrame(
      state.value,
      frame.timeSincePreviousFrame ?? 0,
      targetPlayerX.value,
      targetPlayerY.value,
    );
    state.modify(advanceFixedStep, true);
  });

  useEffect(() => {
    frameCallbackRef.current = frameCallback;
    return () => frameCallback.setActive(false);
  }, [frameCallback]);

  useGameFeedback(state);

  return {
    state,
    targetPlayerX,
    targetPlayerY,
    displayedFps,
    displayedBulletCount,
    frameCallbackRef,
  };
}
