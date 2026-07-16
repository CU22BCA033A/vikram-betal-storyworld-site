import { useEffect, useRef, useState } from 'react';

// Primary progress driver (brief §8/§15): "the scene plays itself... hands-free."
// Advances 0 -> 1 over `durationMs` using rAF. Used as the narration-audio
// stand-in until Phase 6 wires up real narration timestamps — swapping this
// for `audio.currentTime / audio.duration` later is a drop-in change since
// FrameSequencePlayer only ever consumes a plain 0-1 number.
export function useTimeProgress(durationMs, { autoplay = true, loop = false, paused = false } = {}) {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(null);
  const startRef = useRef(null);
  const pausedElapsedRef = useRef(0);

  useEffect(() => {
    if (!autoplay || paused || !durationMs) return undefined;

    const tick = (now) => {
      if (startRef.current === null) startRef.current = now - pausedElapsedRef.current;
      const elapsed = now - startRef.current;
      const raw = elapsed / durationMs;

      if (raw >= 1) {
        if (loop) {
          startRef.current = now;
          setProgress(0);
        } else {
          setProgress(1);
          return;
        }
      } else {
        setProgress(raw);
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      pausedElapsedRef.current = startRef.current ? performance.now() - startRef.current : 0;
      startRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [durationMs, autoplay, loop, paused]);

  return progress;
}
