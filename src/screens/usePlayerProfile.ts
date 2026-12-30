import { useCallback, useEffect, useRef, useState } from 'react';
import {
  applyRunResult,
  createDefaultProfile,
  recordAttempt,
  setProfileMuted,
  type PlayerProfile,
  type RunResult,
} from '../game/profile';
import { loadProfile, saveProfile } from '../storage/profileStorage';

export function usePlayerProfile() {
  const [profile, setProfile] = useState<PlayerProfile>(() => createDefaultProfile());
  const profileRef = useRef(profile);

  const applyProfile = useCallback((next: PlayerProfile) => {
    if (next === profileRef.current) return;
    profileRef.current = next;
    setProfile(next);
    void saveProfile(next);
  }, []);

  useEffect(() => {
    let cancelled = false;
    loadProfile()
      .then((loaded) => {
        if (cancelled) return;
        profileRef.current = loaded;
        setProfile(loaded);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  const registerAttempt = useCallback(() => {
    applyProfile(recordAttempt(profileRef.current));
  }, [applyProfile]);

  const registerRunResult = useCallback(
    (result: RunResult) => {
      applyProfile(applyRunResult(profileRef.current, result));
    },
    [applyProfile],
  );

  const toggleMuted = useCallback(() => {
    applyProfile(setProfileMuted(profileRef.current, !profileRef.current.muted));
  }, [applyProfile]);

  return { profile, registerAttempt, registerRunResult, toggleMuted };
}
