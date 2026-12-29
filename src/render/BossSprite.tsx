import { Circle } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import {
  BOSS_RADIUS,
  BOSS_TELEGRAPH_RING_RADIUS,
  BOSS_TELEGRAPH_RING_WIDTH,
} from '../config/bossConfig';
import type { GameState } from '../game/state';
import { COLORS } from '../theme';

const TELEGRAPH_ON_OPACITY = 0.9;
const TELEGRAPH_OFF_OPACITY = 0;

export function BossSprite({ state }: { state: SharedValue<GameState> }) {
  const bossX = useDerivedValue(() => state.value.boss.x);
  const bossY = useDerivedValue(() => state.value.boss.y);
  const telegraphOpacity = useDerivedValue(() =>
    state.value.boss.telegraphing === 1 ? TELEGRAPH_ON_OPACITY : TELEGRAPH_OFF_OPACITY,
  );

  return (
    <>
      <Circle cx={bossX} cy={bossY} r={BOSS_RADIUS} color={COLORS.bossAccent} />
      <Circle
        cx={bossX}
        cy={bossY}
        r={BOSS_TELEGRAPH_RING_RADIUS}
        color={COLORS.bossAccent}
        style="stroke"
        strokeWidth={BOSS_TELEGRAPH_RING_WIDTH}
        opacity={telegraphOpacity}
      />
    </>
  );
}
