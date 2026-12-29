import { Circle, Path } from '@shopify/react-native-skia';
import { COLORS } from '../theme';

export function ScrapjawArt() {
  return (
    <>
      <Path path="M -24 0 L -34 -8 L -22 -12 Z" color={COLORS.enemyBullet} />
      <Path path="M 22 -10 L 34 -14 L 26 2 Z" color={COLORS.enemyBullet} />
      <Path
        path="M -26 0 L -18 -16 L -6 -12 L 6 -18 L 20 -10 L 26 2 L 16 12 L 8 20 L -8 18 L -18 10 Z"
        color={COLORS.bossAccent}
      />
      <Path path="M -14 0 L -5 -10 L 9 -6 L 14 4 L 5 12 L -8 10 Z" color={COLORS.background} />
      <Circle cx={-5} cy={0} r={3} color={COLORS.enemyBullet} />
      <Circle cx={7} cy={1} r={3} color={COLORS.enemyBullet} />
      <Path
        path="M -16 11 L -11 17 L -6 11 L 0 19 L 6 12 L 12 17 L 16 10"
        style="stroke"
        strokeWidth={2}
        color={COLORS.background}
      />
      <Path path="M 6 -18 L 13 -29" style="stroke" strokeWidth={2} color={COLORS.enemyBullet} />
      <Circle cx={14} cy={-31} r={2.5} color={COLORS.bossAccent} />
    </>
  );
}
