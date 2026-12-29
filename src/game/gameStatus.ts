export const GAME_STATUS_RUNNING = 0;
export const GAME_STATUS_WON = 1;
export const GAME_STATUS_LOST = 2;
export type GameStatus =
  typeof GAME_STATUS_RUNNING | typeof GAME_STATUS_WON | typeof GAME_STATUS_LOST;
