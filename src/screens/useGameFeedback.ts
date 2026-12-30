import * as Haptics from 'expo-haptics';
import { useCallback } from 'react';
import { runOnJS, useAnimatedReaction, type SharedValue } from 'react-native-reanimated';
import { playSound } from '../audio/soundManager';
import type { GameState } from '../game/state';

function triggerPlayerHitHaptic(): void {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => undefined);
}

function triggerBossDefeatedHaptic(): void {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => undefined);
}

export function useGameFeedback(state: SharedValue<GameState>): void {
  const onPlayerShot = useCallback(() => playSound('shoot'), []);
  const onBossHit = useCallback(() => playSound('bossHit'), []);
  const onBossDefeated = useCallback(() => {
    playSound('bossDefeated');
    triggerBossDefeatedHaptic();
  }, []);
  const onPlayerHit = useCallback(() => {
    playSound('playerHit');
    triggerPlayerHitHaptic();
  }, []);

  useAnimatedReaction(
    () => state.value.playerShotVersion,
    (current, previous) => {
      if (previous !== null && current > previous) runOnJS(onPlayerShot)();
    },
  );
  useAnimatedReaction(
    () => state.value.bossHitVersion,
    (current, previous) => {
      if (previous !== null && current > previous) runOnJS(onBossHit)();
    },
  );
  useAnimatedReaction(
    () => state.value.bossDefeatedVersion,
    (current, previous) => {
      if (previous !== null && current > previous) runOnJS(onBossDefeated)();
    },
  );
  useAnimatedReaction(
    () => state.value.playerHitVersion,
    (current, previous) => {
      if (previous !== null && current > previous) runOnJS(onPlayerHit)();
    },
  );
}
