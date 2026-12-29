import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { BossDefinition } from '../game/bosses';
import { COLORS } from '../theme';

interface DebugBossMenuProps {
  bosses: readonly BossDefinition[];
  currentBossId: string;
  onSelectBoss: (bossId: string) => void;
  onRestart: () => void;
}

export function DebugBossMenu({
  bosses,
  currentBossId,
  onSelectBoss,
  onRestart,
}: DebugBossMenuProps) {
  return (
    <View pointerEvents="box-none" style={styles.overlay}>
      <View style={styles.panel}>
        <Text style={styles.title}>DEBUG BOSS</Text>
        {bosses.map((boss) => (
          <Pressable
            key={boss.id}
            onPress={() => onSelectBoss(boss.id)}
            style={[styles.button, boss.id === currentBossId && styles.currentButton]}
          >
            <Text style={styles.label}>{boss.name}</Text>
          </Pressable>
        ))}
        <Pressable onPress={onRestart} style={styles.button}>
          <Text style={styles.label}>Restart</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { position: 'absolute', top: 48, right: 10, alignItems: 'flex-end' },
  panel: {
    backgroundColor: 'rgba(11, 15, 26, 0.82)',
    borderRadius: 8,
    padding: 6,
    gap: 4,
  },
  title: { color: COLORS.text, fontSize: 10, fontWeight: '700', letterSpacing: 1 },
  button: {
    borderColor: COLORS.hudTrack,
    borderWidth: 1,
    borderRadius: 5,
    paddingVertical: 5,
    paddingHorizontal: 8,
  },
  currentButton: { borderColor: COLORS.bossAccent },
  label: { color: COLORS.text, fontSize: 12, fontWeight: '600' },
});
