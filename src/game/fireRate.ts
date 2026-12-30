import { PLAYER_FIRE_INTERVAL_MS } from '../config/playerConfig';
import { RAPID_FIRE_MULTIPLIER } from '../config/upgradeConfig';

export function getFireIntervalMs(rapidFireLevel: number): number {
  'worklet';
  return PLAYER_FIRE_INTERVAL_MS / Math.pow(RAPID_FIRE_MULTIPLIER, Math.max(0, rapidFireLevel));
}
