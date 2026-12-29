import { Circle, Line } from '@shopify/react-native-skia';
import { COLORS } from '../theme';

export function CoilWardenArt() {
  return (
    <>
      <Circle cx={0} cy={-16} r={10} style="stroke" strokeWidth={3} color={COLORS.bossAccent} />
      <Circle cx={0} cy={-4} r={13} style="stroke" strokeWidth={3} color={COLORS.bossAccent} />
      <Circle cx={0} cy={9} r={14} style="stroke" strokeWidth={3} color={COLORS.bossAccent} />
      <Circle cx={0} cy={20} r={10} color={COLORS.bossAccent} />
      <Circle cx={-4} cy={21} r={2.5} color={COLORS.background} />
      <Circle cx={4} cy={21} r={2.5} color={COLORS.background} />
      <Line p1={{ x: 0, y: 30 }} p2={{ x: 0, y: 38 }} color={COLORS.enemyBullet} strokeWidth={2} />
      <Line p1={{ x: 0, y: 34 }} p2={{ x: -4, y: 39 }} color={COLORS.enemyBullet} strokeWidth={2} />
      <Line p1={{ x: 0, y: 34 }} p2={{ x: 4, y: 39 }} color={COLORS.enemyBullet} strokeWidth={2} />
    </>
  );
}
