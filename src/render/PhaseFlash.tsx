import { Rect } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import { BOSS_PHASE_FLASH_MS, BOSS_PHASE_FLASH_OPACITY } from '../config/bossConfig';
import { WORLD_HEIGHT, WORLD_WIDTH } from '../config/gameConfig';
import type { GameState } from '../game/state';
import { COLORS } from '../theme';

export function PhaseFlash({ state }: { state: SharedValue<GameState> }) {
  const opacity = useDerivedValue(() => {
    const remaining = state.value.boss.flashRemainingMs;
    if (remaining <= 0) return 0;
    return Math.min(1, remaining / BOSS_PHASE_FLASH_MS) * BOSS_PHASE_FLASH_OPACITY;
  });

  return (
    <Rect
      x={0}
      y={0}
      width={WORLD_WIDTH}
      height={WORLD_HEIGHT}
      color={COLORS.text}
      opacity={opacity}
    />
  );
}
