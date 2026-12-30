import { useGameAudio } from './src/screens/useGameAudio';
import { usePlayerProfile } from './src/screens/usePlayerProfile';
import { useRunNavigation } from './src/screens/useRunNavigation';
import { MenuScreen } from './src/screens/MenuScreen';
import { RunSession } from './src/screens/RunSession';
import { SafeArea } from './src/screens/SafeArea';

export default function App() {
  const { profile, registerAttempt, registerRunResult, toggleMuted } = usePlayerProfile();
  useGameAudio(profile.muted);
  const {
    screen,
    selection,
    handlePlay,
    handleRetry,
    handleSelectBoss,
    handleDebugRestart,
    handleMenu,
    handleRunFinished,
  } = useRunNavigation(registerAttempt, registerRunResult);

  return (
    <SafeArea>
      {screen === 'menu' ? (
        <MenuScreen profile={profile} onPlay={handlePlay} onToggleMute={toggleMuted} />
      ) : (
        <RunSession
          key={`${selection.startIndex}-${selection.runId}`}
          initialBossIndex={selection.startIndex}
          bestTimeMs={profile.bestTimeMs}
          onSelectBoss={handleSelectBoss}
          onDebugRestart={handleDebugRestart}
          onRetry={handleRetry}
          onMenu={handleMenu}
          onRunFinished={handleRunFinished}
        />
      )}
    </SafeArea>
  );
}
