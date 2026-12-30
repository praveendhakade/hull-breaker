import { TUNING } from '../config/tuningConfig';
import { describe, expect, it } from 'vitest';
import {
  UPGRADE_IDS,
  applyUpgrade,
  createEmptyUpgrades,
  getUpgradeChoices,
  getUpgradeLevel,
} from './upgrades';

function sequenceRng(): () => number {
  let value = 0;
  return () => {
    value = (value + 37) % 100;
    return value / 100;
  };
}

describe('upgrades', () => {
  it('offers three distinct upgrades from the catalog', () => {
    const choices = getUpgradeChoices(createEmptyUpgrades(), sequenceRng());

    expect(choices).toHaveLength(TUNING.upgrades.offerCount);
    expect(new Set(choices).size).toBe(TUNING.upgrades.offerCount);
    for (const choice of choices) expect(UPGRADE_IDS).toContain(choice);
  });

  it('prefers unowned upgrades and uses Heal plus owned upgrades when the pool is small', () => {
    const upgrades = { rapidFire: 0, twinShot: 0, shield: 0 };
    const first = applyUpgrade(upgrades, TUNING.player.maxHp, 'rapidFire').upgrades;
    const second = applyUpgrade(first, TUNING.player.maxHp, 'twinShot').upgrades;
    const choices = getUpgradeChoices(second, sequenceRng());

    expect(choices).toHaveLength(3);
    expect(new Set(choices).size).toBe(3);
    expect(choices).toContain('shield');
    expect(choices).toContain('heal');
  });

  it('still returns three distinct choices after every non-heal upgrade is owned', () => {
    let upgrades = createEmptyUpgrades();
    upgrades = applyUpgrade(upgrades, TUNING.player.maxHp, 'rapidFire').upgrades;
    upgrades = applyUpgrade(upgrades, TUNING.player.maxHp, 'twinShot').upgrades;
    upgrades = applyUpgrade(upgrades, TUNING.player.maxHp, 'shield').upgrades;

    const choices = getUpgradeChoices(upgrades, sequenceRng());

    expect(choices).toHaveLength(3);
    expect(new Set(choices).size).toBe(3);
    expect(choices).toContain('heal');
  });

  it('stacks repeated upgrade levels and keeps Heal repeatable', () => {
    const start = createEmptyUpgrades();
    const rapid = applyUpgrade(start, 2, 'rapidFire');
    const rapidAgain = applyUpgrade(rapid.upgrades, rapid.playerHp, 'rapidFire');
    const shield = applyUpgrade(rapidAgain.upgrades, rapidAgain.playerHp, 'shield');

    expect(getUpgradeLevel(shield.upgrades, 'rapidFire')).toBe(2);
    expect(getUpgradeLevel(shield.upgrades, 'shield')).toBe(1);
    expect(start.rapidFire).toBe(0);
    expect(shield.playerHp).toBe(2);

    const healed = applyUpgrade(shield.upgrades, 2, 'heal');
    const overhealed = applyUpgrade(healed.upgrades, TUNING.player.maxHp, 'heal');
    expect(healed.playerHp).toBe(3);
    expect(overhealed.playerHp).toBe(TUNING.player.maxHp);
  });
});
