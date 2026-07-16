import { useEffect, useRef, useState } from 'react';

// Preloads a numbered frame sequence (brief §15/§21) as Image objects so
// scrubbing never triggers a network fetch — only fast canvas draws.
// `path` uses the same %04d zero-padded numbering ffmpeg produces, e.g.
// '/frames/walk-transition/frame_%04d.webp'.
export function useFrameSequence(path, count) {
  const framesRef = useRef([]);
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    if (!path || !count) return undefined;
    let cancelled = false;
    framesRef.current = new Array(count);
    setLoadedCount(0);

    for (let i = 1; i <= count; i += 1) {
      const src = path.replace('%04d', String(i).padStart(4, '0'));
      const img = new Image();
      img.onload = () => {
        if (cancelled) return;
        setLoadedCount((c) => c + 1);
      };
      img.src = src;
      framesRef.current[i - 1] = img;
    }

    return () => {
      cancelled = true;
    };
  }, [path, count]);

  return {
    frames: framesRef.current,
    loadedCount,
    isReady: count > 0 && loadedCount >= count,
    // usable once the very first frame is in, so playback can start
    // before the whole sequence finishes preloading
    firstFrameReady: loadedCount > 0,
  };
}
