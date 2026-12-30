import { COIL_WARDEN } from './coilWarden';
import { CORE_EATER } from './coreEater';
import { HIVE_MOTHER } from './hiveMother';
import { PRISM_LANCER } from './prismLancer';
import { SCRAPJAW } from './scrapjaw';
import type { BossDefinition } from './types';

export const DEFAULT_BOSS = SCRAPJAW;
export const BOSS_ROSTER: readonly BossDefinition[] = [
  SCRAPJAW,
  COIL_WARDEN,
  PRISM_LANCER,
  HIVE_MOTHER,
  CORE_EATER,
];

export function getBossById(id: string): BossDefinition | undefined {
  for (const boss of BOSS_ROSTER) {
    if (boss.id === id) return boss;
  }
  return undefined;
}
