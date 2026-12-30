import { TUNING } from '../config/tuningConfig';
import { Rect } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import type { GameState } from '../game/state';
import { COLORS } from '../theme';

const TRACK_WIDTH = TUNING.world.width - TUNING.hud.bossBarMargin * 2;

export function BossHealthBar({ state }: { state: SharedValue<GameState> }) {
  const fillWidth = useDerivedValue(() => {
    const boss = state.value.boss;
    const ratio = boss.maxHp > 0 ? Math.max(0, Math.min(1, boss.hp / boss.maxHp)) : 0;
    return TRACK_WIDTH * ratio;
  });

  return (
    <>
      <Rect
        x={TUNING.hud.bossBarMargin}
        y={TUNING.hud.bossBarTop}
        width={TRACK_WIDTH}
        height={TUNING.hud.bossBarHeight}
        color={COLORS.hudTrack}
      />
      <Rect
        x={TUNING.hud.bossBarMargin}
        y={TUNING.hud.bossBarTop}
        width={fillWidth}
        height={TUNING.hud.bossBarHeight}
        color={COLORS.bossAccent}
      />
    </>
  );
}
