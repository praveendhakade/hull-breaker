export function formatRunTime(elapsedMs: number): string {
  'worklet';
  const totalSeconds = Math.floor(elapsedMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const secondsText = seconds < 10 ? `0${seconds}` : `${seconds}`;
  return `${minutes}:${secondsText}`;
}
