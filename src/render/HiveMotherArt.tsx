import { Circle, Line, Path } from '@shopify/react-native-skia';
import { COLORS } from '../theme';

export function HiveMotherArt() {
  return (
    <>
      <Path path="M -14 -14 L -36 -22 L -28 -2 L -16 2 Z" color={COLORS.enemyBullet} />
      <Path path="M 14 -14 L 36 -22 L 28 -2 L 16 2 Z" color={COLORS.enemyBullet} />
      <Path
        path="M 0 -28 L 16 -14 L 20 6 L 10 22 L 0 28 L -10 22 L -20 6 L -16 -14 Z"
        color={COLORS.bossAccent}
      />
      <Path
        path="M 0 -18 L 10 -9 L 12 5 L 6 16 L 0 20 L -6 16 L -12 5 L -10 -9 Z"
        color={COLORS.background}
      />
      <Circle cx={-6} cy={-5} r={3} color={COLORS.enemyBullet} />
      <Circle cx={6} cy={-5} r={3} color={COLORS.enemyBullet} />
      <Line p1={{ x: -8, y: 9 }} p2={{ x: -15, y: 20 }} color={COLORS.bossAccent} strokeWidth={3} />
      <Line p1={{ x: 8, y: 9 }} p2={{ x: 15, y: 20 }} color={COLORS.bossAccent} strokeWidth={3} />
      <Circle cx={0} cy={10} r={4} color={COLORS.enemyBullet} />
      <Circle cx={-15} cy={-18} r={2.5} color={COLORS.text} />
      <Circle cx={15} cy={-18} r={2.5} color={COLORS.text} />
    </>
  );
}
