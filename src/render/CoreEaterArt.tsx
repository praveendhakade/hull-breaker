import { Circle, Path } from '@shopify/react-native-skia';
import { COLORS } from '../theme';

export function CoreEaterArt() {
  return (
    <>
      <Path
        path="M 0 -31 L 8 -22 L 21 -25 L 20 -11 L 32 -2 L 20 8 L 23 22 L 9 20 L 0 31 L -9 20 L -23 22 L -20 8 L -32 -2 L -20 -11 L -21 -25 L -8 -22 Z"
        color={COLORS.enemyBullet}
      />
      <Path
        path="M 0 -24 L 13 -15 L 15 0 L 10 15 L 0 23 L -10 15 L -15 0 L -13 -15 Z"
        color={COLORS.bossAccent}
      />
      <Circle cx={0} cy={0} r={11} color={COLORS.background} />
      <Circle cx={0} cy={0} r={6} color={COLORS.enemyBullet} />
      <Circle cx={0} cy={0} r={2.5} color={COLORS.text} />
      <Circle cx={-10} cy={-7} r={2} color={COLORS.enemyBullet} />
      <Circle cx={10} cy={-7} r={2} color={COLORS.enemyBullet} />
      <Circle cx={0} cy={16} r={2} color={COLORS.enemyBullet} />
    </>
  );
}
