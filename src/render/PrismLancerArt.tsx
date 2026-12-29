import { Circle, Line, Path } from '@shopify/react-native-skia';
import { COLORS } from '../theme';

export function PrismLancerArt() {
  return (
    <>
      <Line
        p1={{ x: -20, y: -4 }}
        p2={{ x: -28, y: 18 }}
        color={COLORS.enemyBullet}
        strokeWidth={2}
      />
      <Line
        p1={{ x: 20, y: -4 }}
        p2={{ x: 28, y: 18 }}
        color={COLORS.enemyBullet}
        strokeWidth={2}
      />
      <Path path="M 0 -26 L 19 -6 L 0 20 L -19 -6 Z" color={COLORS.bossAccent} />
      <Path path="M 0 -26 L 0 20 L -19 -6 Z" color={COLORS.enemyBullet} />
      <Path path="M 0 -12 L 9 -4 L 0 8 L -9 -4 Z" color={COLORS.background} />
      <Line
        p1={{ x: -19, y: -6 }}
        p2={{ x: 19, y: -6 }}
        color={COLORS.background}
        strokeWidth={2}
      />
      <Line p1={{ x: 0, y: 20 }} p2={{ x: 0, y: 38 }} color={COLORS.bossAccent} strokeWidth={3} />
      <Circle cx={0} cy={-4} r={2.5} color={COLORS.text} />
    </>
  );
}
