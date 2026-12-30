import { useCallback, useEffect, type ReactNode } from 'react';
import { Share, StyleSheet, Text, View } from 'react-native';
import { playSound } from '../audio/soundManager';
import { GAME_STATUS_WON, type GameStatus } from '../game/gameStatus';
import { MAX_BOSS_REACHED } from '../game/profile';
import { buildShareText } from '../game/shareText';
import { formatRunTime } from '../render/formatRunTime';
import { COLORS } from '../theme';
import { ActionButton } from './ActionButton';

interface ResultScreenProps {
  outcome: GameStatus;
  bossName: string;
  bossReached: number;
  runTimeMs: number;
  bestTimeMs: number | null;
  onRetry: () => void;
  onMenu: () => void;
  debugMenu?: ReactNode;
}

export function ResultScreen({
  outcome,
  bossName,
  bossReached,
  runTimeMs,
  bestTimeMs,
  onRetry,
  onMenu,
  debugMenu,
}: ResultScreenProps) {
  const won = outcome === GAME_STATUS_WON;
  const timeText = formatRunTime(runTimeMs);
  const bestText = bestTimeMs === null ? '--:--' : formatRunTime(bestTimeMs);

  useEffect(() => {
    playSound(won ? 'win' : 'lose');
  }, [won]);

  const handleShare = useCallback(() => {
    Share.share({ message: buildShareText(won, timeText, bossReached) }).catch(() => undefined);
  }, [won, timeText, bossReached]);

  return (
    <View style={styles.root}>
      <Text style={[styles.title, won ? styles.win : styles.lose]}>
        {won ? 'VICTORY' : 'RUN OVER'}
      </Text>
      <Text style={styles.subtitle}>{won ? 'All five bosses cleared' : `Fell at ${bossName}`}</Text>
      <View style={styles.stats}>
        <Text style={styles.stat}>
          BOSS REACHED {bossReached}/{MAX_BOSS_REACHED}
        </Text>
        <Text style={styles.stat}>TIME {timeText}</Text>
        <Text style={styles.stat}>BEST {bestText}</Text>
      </View>
      <View style={styles.actions}>
        <ActionButton label="RETRY" onPress={onRetry} variant="primary" />
        <ActionButton label="SHARE" onPress={handleShare} />
        <ActionButton label="MENU" onPress={onMenu} />
      </View>
      {debugMenu}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 12,
  },
  title: { fontSize: 36, fontWeight: '900', letterSpacing: 3 },
  win: { color: COLORS.bossAccent },
  lose: { color: COLORS.enemyBullet },
  subtitle: { color: COLORS.text, fontSize: 17, opacity: 0.85 },
  stats: { alignItems: 'center', gap: 6, marginVertical: 8 },
  stat: { color: COLORS.player, fontSize: 18, fontWeight: '700', letterSpacing: 1 },
  actions: { width: '100%', maxWidth: 300, gap: 12, marginTop: 10 },
});
