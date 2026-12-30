import { PLAYER_MAX_HP } from '../config/playerConfig';
import { HEAL_AMOUNT, UPGRADE_OFFER_COUNT } from '../config/upgradeConfig';

export type UpgradeId = 'rapidFire' | 'twinShot' | 'shield' | 'heal';

export interface PlayerUpgrades {
  rapidFire: number;
  twinShot: number;
  shield: number;
}

interface UpgradeDefinition {
  id: UpgradeId;
  name: string;
  description: string;
}

interface UpgradeResult {
  upgrades: PlayerUpgrades;
  playerHp: number;
}

export const UPGRADE_IDS: readonly UpgradeId[] = ['rapidFire', 'twinShot', 'shield', 'heal'];

export const UPGRADE_CATALOG: Record<UpgradeId, UpgradeDefinition> = {
  rapidFire: { id: 'rapidFire', name: 'Rapid Fire', description: '+25% fire rate' },
  twinShot: { id: 'twinShot', name: 'Twin Shot', description: 'Adds 2 side bullets' },
  shield: { id: 'shield', name: 'Shield', description: 'Absorbs 1 hit, recharges each boss' },
  heal: { id: 'heal', name: 'Heal', description: 'Restore 1 HP (max 3)' },
};

export function createEmptyUpgrades(): PlayerUpgrades {
  return { rapidFire: 0, twinShot: 0, shield: 0 };
}

export function getUpgradeLevel(upgrades: PlayerUpgrades, id: UpgradeId): number {
  if (id === 'heal') return 0;
  return upgrades[id];
}

function shuffleIds(ids: UpgradeId[], rng: () => number): UpgradeId[] {
  for (let index = ids.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(rng() * (index + 1));
    const current = ids[index];
    const swap = ids[swapIndex];
    if (current && swap) {
      ids[index] = swap;
      ids[swapIndex] = current;
    }
  }
  return ids;
}

// Offer three distinct upgrades. Fresh upgrades and Heal come first; when fewer than
// three remain, owned upgrades fill the offer and picking them stacks their level.
export function getUpgradeChoices(
  upgrades: PlayerUpgrades,
  rng: () => number = Math.random,
): UpgradeId[] {
  const fresh = UPGRADE_IDS.filter((id) => id !== 'heal' && getUpgradeLevel(upgrades, id) === 0);
  const pool = shuffleIds([...fresh, 'heal'], rng);
  if (pool.length < UPGRADE_OFFER_COUNT) {
    const owned = shuffleIds(
      UPGRADE_IDS.filter((id) => id !== 'heal' && getUpgradeLevel(upgrades, id) > 0),
      rng,
    );
    for (const id of owned) {
      if (pool.length >= UPGRADE_OFFER_COUNT) break;
      pool.push(id);
    }
  }
  return pool.slice(0, UPGRADE_OFFER_COUNT);
}

export function applyUpgrade(
  upgrades: PlayerUpgrades,
  playerHp: number,
  id: UpgradeId,
): UpgradeResult {
  if (id === 'heal') {
    return { upgrades, playerHp: Math.min(PLAYER_MAX_HP, playerHp + HEAL_AMOUNT) };
  }
  return { upgrades: { ...upgrades, [id]: upgrades[id] + 1 }, playerHp };
}
