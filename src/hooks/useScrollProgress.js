import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Secondary progress driver (brief §8/§15): lets a curious kid or parent
// scroll/swipe to peek ahead or replay a moment. Scrolls *within* a
// self-contained scroller element (not the document) — GSAP's `scroller`
// option supports exactly this "scroll inside a div" pattern, using a tall
// spacer element as the scroll-distance trigger.
export function useScrollProgress(scrollerRef, spacerRef, { enabled = true, scrub = 0.3 } = {}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!enabled || !scrollerRef.current || !spacerRef.current) return undefined;

    const trigger = ScrollTrigger.create({
      scroller: scrollerRef.current,
      trigger: spacerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub,
      onUpdate: (self) => setProgress(self.progress),
    });

    return () => {
      trigger.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, scrub]);

  return progress;
}
