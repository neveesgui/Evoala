import { useCallback } from 'react';
import { useBoundStore } from '../stores/useBoundStore';

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

function playSynthTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.14,
  delay = 0,
  endFreq?: number
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), start + duration);
  }

  gain.gain.setValueAtTime(0.001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0008, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(start);
  osc.stop(start + duration + 0.02);
}

function safeVibrate(pattern: number | number[]) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {
    // Silent fallback when vibration API is unavailable or blocked
  }
}

/**
 * Free native Web Audio API + Haptic feedback hook bound to Zustand soundEnabled state.
 */
export function useSoundEffects() {
  const soundEnabled = useBoundStore((s) => s.soundEnabled);

  const playClick = useCallback(() => {
    safeVibrate(10);
    if (!soundEnabled) return;
    playSynthTone(540, 0.06, 'sine', 0.1, 0, 700);
  }, [soundEnabled]);

  const playCorrect = useCallback(() => {
    safeVibrate([15, 30, 20]);
    if (!soundEnabled) return;
    playSynthTone(523.25, 0.13, 'triangle', 0.15, 0);     // C5
    playSynthTone(659.25, 0.13, 'triangle', 0.15, 0.075); // E5
    playSynthTone(783.99, 0.22, 'triangle', 0.17, 0.15);  // G5
    playSynthTone(1046.5, 0.26, 'sine', 0.11, 0.21);      // C6
  }, [soundEnabled]);

  const playWrong = useCallback(() => {
    safeVibrate([35, 25, 35]);
    if (!soundEnabled) return;
    playSynthTone(250, 0.15, 'sawtooth', 0.07, 0, 195);
    playSynthTone(185, 0.24, 'triangle', 0.12, 0.1, 140);
  }, [soundEnabled]);

  const playComplete = useCallback(() => {
    safeVibrate([20, 40, 20, 40, 45]);
    if (!soundEnabled) return;
    const fanfare = [
      { f: 523.25, d: 0.12, t: 0 },
      { f: 659.25, d: 0.12, t: 0.09 },
      { f: 783.99, d: 0.12, t: 0.18 },
      { f: 1046.5, d: 0.34, t: 0.28 },
      { f: 783.99, d: 0.12, t: 0.46 },
      { f: 1046.5, d: 0.42, t: 0.56 },
    ];
    fanfare.forEach((n) => playSynthTone(n.f, n.d, 'triangle', 0.15, n.t));
  }, [soundEnabled]);

  return {
    playClick,
    playCorrect,
    playWrong,
    playComplete,
    vibrate: safeVibrate,
  };
}
