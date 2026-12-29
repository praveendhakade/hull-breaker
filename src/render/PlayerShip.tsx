import { Circle } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import type { GameState } from '../game/state';

const SHIP_COLOR = '#3DF2FF';

export function PlayerShip({ state }: { state: SharedValue<GameState> }) {
  const centerX = useDerivedValue(() => state.value.playerX);
  const centerY = useDerivedValue(() => state.value.playerY);
  const noseY = useDerivedValue(() => state.value.playerY - 17);
  const wingLeftX = useDerivedValue(() => state.value.playerX - 13);
  const wingRightX = useDerivedValue(() => state.value.playerX + 13);
  const wingY = useDerivedValue(() => state.value.playerY + 13);

  return (
    <>
      <Circle cx={centerX} cy={noseY} r={5} color={SHIP_COLOR} />
      <Circle cx={centerX} cy={centerY} r={9} color={SHIP_COLOR} />
      <Circle cx={wingLeftX} cy={wingY} r={4} color={SHIP_COLOR} />
      <Circle cx={wingRightX} cy={wingY} r={4} color={SHIP_COLOR} />
    </>
  );
}
