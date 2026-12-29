import * as Haptics from 'expo-haptics';
import { useCallback } from 'react';
import { runOnJS, useAnimatedReaction, type SharedValue } from 'react-native-reanimated';
import type { GameState } from '../game/state';

export function usePlayerHitHaptic(state: SharedValue<GameState>): void {
  const triggerHaptic = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => undefined);
  }, []);

  useAnimatedReaction(
    () => state.value.playerHitVersion,
    (current, previous) => {
      if (previous !== null && current > previous) runOnJS(triggerHaptic)();
    },
    [triggerHaptic],
  );
}
