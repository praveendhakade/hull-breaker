import { StyleSheet, Text, View } from 'react-native';
import { GAME_STATUS_RUNNING, GAME_STATUS_WON, type GameStatus } from '../game/gameStatus';
import { COLORS } from '../theme';

export function ResultBanner({ outcome }: { outcome: GameStatus }) {
  if (outcome === GAME_STATUS_RUNNING) return null;
  const message = outcome === GAME_STATUS_WON ? 'VICTORY' : 'DEFEAT';

  return (
    <View pointerEvents="none" style={styles.overlay}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 4,
  },
});
