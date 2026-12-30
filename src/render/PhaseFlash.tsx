import { TUNING } from '../config/tuningConfig';
import { Rect } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import type { GameState } from '../game/state';
import { COLORS } from '../theme';

export function PhaseFlash({ state }: { state: SharedValue<GameState> }) {
  const opacity = useDerivedValue(() => {
    const remaining = state.value.boss.flashRemainingMs;
    if (remaining <= 0) return 0;
    return Math.min(1, remaining / TUNING.boss.phaseFlashMs) * TUNING.boss.phaseFlashOpacity;
  });

  return (
    <Rect
      x={0}
      y={0}
      width={TUNING.world.width}
      height={TUNING.world.height}
      color={COLORS.text}
      opacity={opacity}
    />
  );
}
