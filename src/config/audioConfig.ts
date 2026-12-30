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
