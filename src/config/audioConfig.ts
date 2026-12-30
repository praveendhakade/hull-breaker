export type SoundName =
  'shoot' | 'bossHit' | 'playerHit' | 'bossDefeated' | 'win' | 'lose' | 'uiTap';

export const SOUND_NAMES: readonly SoundName[] = [
  'shoot',
  'bossHit',
  'playerHit',
  'bossDefeated',
  'win',
  'lose',
  'uiTap',
];

export const SOUND_FILE_STEMS: Record<SoundName, string> = {
  shoot: 'shoot',
  bossHit: 'boss-hit',
  playerHit: 'player-hit',
  bossDefeated: 'boss-defeated',
  win: 'win',
  lose: 'lose',
  uiTap: 'ui-tap',
};

export const SOUND_VOLUMES: Record<SoundName, number> = {
  shoot: 0.22,
  bossHit: 0.45,
  playerHit: 0.8,
  bossDefeated: 0.9,
  win: 0.85,
  lose: 0.8,
  uiTap: 0.5,
};

export const SOUND_THROTTLE_MS: Record<SoundName, number> = {
  shoot: 40,
  bossHit: 55,
  playerHit: 80,
  bossDefeated: 0,
  win: 0,
  lose: 0,
  uiTap: 30,
};
