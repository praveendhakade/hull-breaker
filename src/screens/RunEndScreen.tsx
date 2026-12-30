import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GAME_STATUS_WON, type GameStatus } from '../game/gameStatus';
import { formatRunTime } from '../render/formatRunTime';
import { COLORS } from '../theme';

interface RunEndScreenProps {
  outcome: GameStatus;
  bossName: string;
  runTimeMs: number;
  onNewRun: () => void;
  debugMenu?: ReactNode;
}

export function RunEndScreen({
  outcome,
  bossName,
  runTimeMs,
  onNewRun,
  debugMenu,
}: RunEndScreenProps) {
  const won = outcome === GAME_STATUS_WON;

  return (
    <View style={styles.root}>
      <Text style={[styles.title, won ? styles.win : styles.lose]}>
        {won ? 'VICTORY' : 'RUN OVER'}
      </Text>
      <Text style={styles.subtitle}>{won ? 'All five bosses cleared' : `Fell at ${bossName}`}</Text>
      <Text style={styles.time}>TIME {formatRunTime(runTimeMs)}</Text>
      <Pressable accessibilityRole="button" onPress={onNewRun} style={styles.button}>
        <Text style={styles.buttonLabel}>NEW RUN</Text>
      </Pressable>
      {debugMenu}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
    paddingHorizontal: 24,
    gap: 14,
  },
  title: { fontSize: 34, fontWeight: '900', letterSpacing: 3 },
  win: { color: COLORS.bossAccent },
  lose: { color: COLORS.enemyBullet },
  subtitle: { color: COLORS.text, fontSize: 17, opacity: 0.85 },
  time: { color: COLORS.player, fontSize: 20, fontWeight: '700', letterSpacing: 1 },
  button: {
    marginTop: 18,
    minWidth: 220,
    minHeight: 64,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: COLORS.player,
    backgroundColor: COLORS.hudTrack,
  },
  buttonLabel: { color: COLORS.text, fontSize: 20, fontWeight: '800', letterSpacing: 1 },
});
