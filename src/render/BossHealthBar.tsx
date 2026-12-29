import { Rect } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import { WORLD_WIDTH } from '../config/gameConfig';
import { HUD_BOSS_BAR_HEIGHT, HUD_BOSS_BAR_MARGIN, HUD_BOSS_BAR_TOP } from '../config/hudConfig';
import type { GameState } from '../game/state';
import { COLORS } from '../theme';

const TRACK_WIDTH = WORLD_WIDTH - HUD_BOSS_BAR_MARGIN * 2;

export function BossHealthBar({ state }: { state: SharedValue<GameState> }) {
  const fillWidth = useDerivedValue(() => {
    const boss = state.value.boss;
    const ratio = boss.maxHp > 0 ? Math.max(0, Math.min(1, boss.hp / boss.maxHp)) : 0;
    return TRACK_WIDTH * ratio;
  });

  return (
    <>
      <Rect
        x={HUD_BOSS_BAR_MARGIN}
        y={HUD_BOSS_BAR_TOP}
        width={TRACK_WIDTH}
        height={HUD_BOSS_BAR_HEIGHT}
        color={COLORS.hudTrack}
      />
      <Rect
        x={HUD_BOSS_BAR_MARGIN}
        y={HUD_BOSS_BAR_TOP}
        width={fillWidth}
        height={HUD_BOSS_BAR_HEIGHT}
        color={COLORS.bossAccent}
      />
    </>
  );
}
