import { TUNING } from '../config/tuningConfig';

export function getFireIntervalMs(rapidFireLevel: number): number {
  'worklet';
  return (
    TUNING.player.fireIntervalMs /
    Math.pow(TUNING.upgrades.rapidFireMultiplier, Math.max(0, rapidFireLevel))
  );
}
