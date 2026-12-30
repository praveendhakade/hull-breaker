import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { playSound } from '../audio/soundManager';
import {
  UPGRADE_CATALOG,
  getUpgradeLevel,
  type PlayerUpgrades,
  type UpgradeId,
} from '../game/upgrades';
import { COLORS } from '../theme';

interface UpgradeScreenProps {
  nextBossName: string;
  choices: readonly UpgradeId[];
  upgrades: PlayerUpgrades;
  onChoose: (id: UpgradeId) => void;
  debugMenu?: ReactNode;
}

export function UpgradeScreen({
  nextBossName,
  choices,
  upgrades,
  onChoose,
  debugMenu,
}: UpgradeScreenProps) {
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.kicker}>BOSS CLEARED</Text>
        <Text style={styles.title}>CHOOSE UPGRADE</Text>
        <Text style={styles.subtitle}>Next: {nextBossName}</Text>
        <View style={styles.options}>
          {choices.map((id) => {
            const definition = UPGRADE_CATALOG[id];
            const owned = getUpgradeLevel(upgrades, id);
            return (
              <Pressable
                key={id}
                accessibilityRole="button"
                onPress={() => {
                  playSound('uiTap');
                  onChoose(id);
                }}
                style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
              >
                <Text style={styles.cardName}>{definition.name}</Text>
                <Text style={styles.cardDescription}>{definition.description}</Text>
                {owned > 0 ? <Text style={styles.cardLevel}>UPGRADE TO LV {owned + 1}</Text> : null}
              </Pressable>
            );
          })}
        </View>
        <Text style={styles.hint}>Tap a card to continue</Text>
      </ScrollView>
      {debugMenu}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: 16,
    gap: 12,
  },
  kicker: { color: COLORS.bossAccent, fontSize: 14, fontWeight: '700', letterSpacing: 2 },
  title: { color: COLORS.text, fontSize: 28, fontWeight: '800', letterSpacing: 1 },
  subtitle: { color: COLORS.text, fontSize: 16, opacity: 0.8 },
  options: { gap: 14, marginTop: 4 },
  card: {
    minHeight: 104,
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: 18,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: COLORS.player,
    backgroundColor: COLORS.hudTrack,
  },
  cardPressed: { opacity: 0.7, transform: [{ scale: 0.98 }] },
  cardName: { color: COLORS.text, fontSize: 24, fontWeight: '800' },
  cardDescription: { color: COLORS.player, fontSize: 16, marginTop: 6 },
  cardLevel: { color: COLORS.bossAccent, fontSize: 12, fontWeight: '700', marginTop: 6 },
  hint: { color: COLORS.text, fontSize: 13, opacity: 0.6, textAlign: 'center', marginTop: 2 },
});
