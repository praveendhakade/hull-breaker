import { StyleSheet, Text, View } from 'react-native';
import { MAX_BOSS_REACHED, type PlayerProfile } from '../game/profile';
import { formatRunTime } from '../render/formatRunTime';
import { COLORS } from '../theme';
import { ActionButton } from './ActionButton';

interface MenuScreenProps {
  profile: PlayerProfile;
  onPlay: () => void;
  onToggleMute: () => void;
}

export function MenuScreen({ profile, onPlay, onToggleMute }: MenuScreenProps) {
  const bestTime = profile.bestTimeMs === null ? '--:--' : formatRunTime(profile.bestTimeMs);

  return (
    <View style={styles.root}>
      <View style={styles.hero}>
        <Text style={styles.kicker}>BOSS RUSH</Text>
        <Text style={styles.title}>HULLBREAKER</Text>
        <Text style={styles.tagline}>Five bosses. One hull. No mercy.</Text>
      </View>
      <View style={styles.recordCard}>
        <Text style={styles.recordLabel}>BEST TIME</Text>
        <Text style={styles.recordValue}>{bestTime}</Text>
        <Text style={styles.recordMeta}>
          BEST BOSS {profile.bestBossReached}/{MAX_BOSS_REACHED} · ATTEMPTS {profile.attempts}
        </Text>
      </View>
      <View style={styles.actions}>
        <ActionButton label="PLAY" onPress={onPlay} variant="primary" />
        <ActionButton label={profile.muted ? 'SOUND: OFF' : 'SOUND: ON'} onPress={onToggleMute} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 28,
  },
  hero: { alignItems: 'center', gap: 8 },
  kicker: { color: COLORS.bossAccent, fontSize: 15, fontWeight: '800', letterSpacing: 4 },
  title: { color: COLORS.player, fontSize: 38, fontWeight: '900', letterSpacing: 2 },
  tagline: { color: COLORS.text, fontSize: 15, opacity: 0.75, textAlign: 'center' },
  recordCard: {
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: COLORS.hudTrack,
    backgroundColor: 'rgba(42, 51, 71, 0.35)',
    gap: 6,
  },
  recordLabel: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 2,
    opacity: 0.7,
  },
  recordValue: { color: COLORS.bossAccent, fontSize: 34, fontWeight: '900', letterSpacing: 2 },
  recordMeta: { color: COLORS.text, fontSize: 12, opacity: 0.65, letterSpacing: 1 },
  actions: { width: '100%', maxWidth: 300, gap: 14 },
});
