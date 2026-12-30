import { useCallback, useEffect, useRef, type RefObject } from 'react';
import {
  runOnJS,
  useAnimatedReaction,
  type FrameCallback,
  type SharedValue,
} from 'react-native-reanimated';
import { BOSS_DEATH_EFFECT_MS } from '../config/juiceConfig';
import { GAME_STATUS_WON, type GameStatus } from '../game/gameStatus';
import type { GameState } from '../game/state';

export type FightEndHandler = (status: GameStatus, playerHp: number, runTimeMs: number) => void;

export function useGameResultTimer(
  state: SharedValue<GameState>,
  frameCallbackRef: RefObject<FrameCallback | null>,
  onRunEnd: FightEndHandler,
): void {
  const resultTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleRunEnd = useCallback(
    (status: GameStatus, playerHp: number, runTimeMs: number) => {
      if (resultTimeoutRef.current !== null) {
        clearTimeout(resultTimeoutRef.current);
        resultTimeoutRef.current = null;
      }
      frameCallbackRef.current?.setActive(false);
      onRunEnd(status, playerHp, runTimeMs);
    },
    [frameCallbackRef, onRunEnd],
  );

  useEffect(
    () => () => {
      if (resultTimeoutRef.current !== null) clearTimeout(resultTimeoutRef.current);
    },
    [],
  );

  const scheduleWin = useCallback(
    (status: GameStatus, playerHp: number, runTimeMs: number) => {
      if (resultTimeoutRef.current !== null) return;
      resultTimeoutRef.current = setTimeout(() => {
        resultTimeoutRef.current = null;
        handleRunEnd(status, playerHp, runTimeMs);
      }, BOSS_DEATH_EFFECT_MS);
    },
    [handleRunEnd],
  );

  useAnimatedReaction(
    () => state.value.resultVersion,
    (current, previous) => {
      if (previous === null || current <= previous) return;
      const status = state.value.status;
      const playerHp = state.value.playerHp;
      const runTimeMs = state.value.runTimeMs;
      if (status === GAME_STATUS_WON) runOnJS(scheduleWin)(status, playerHp, runTimeMs);
      else runOnJS(handleRunEnd)(status, playerHp, runTimeMs);
    },
  );
}
