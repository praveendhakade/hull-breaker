import { PLAY_STORE_URL } from '../config/shareConfig';

export function buildShareText(won: boolean, timeText: string, bossReached: number): string {
  if (won) {
    return `I beat Hullbreaker in ${timeText}! Can you beat me? ${PLAY_STORE_URL}`;
  }
  return `I reached boss ${bossReached} in Hullbreaker at ${timeText}! Can you beat me? ${PLAY_STORE_URL}`;
}
