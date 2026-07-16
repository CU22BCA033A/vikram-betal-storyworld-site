import { useRef, useState } from 'react';
import { useFrameSequence } from '../hooks/useFrameSequence.js';
import { useTimeProgress } from '../hooks/useTimeProgress.js';
import { useScrollProgress } from '../hooks/useScrollProgress.js';
import FrameSequencePlayer from './FrameSequencePlayer.jsx';

const WALK_FRAME_PATH = '/frames/walk-transition/frame_%04d.webp';
const WALK_FRAME_COUNT = 120;
const FIRST_FRAME_SRC = '/frames/walk-transition/frame_0001.webp';

// The recurring Vikram-carries-Betal-through-the-forest transition (brief
// §10/§14) rendered from real footage, as a scrubbed frame sequence
// (brief §15/§21) rather than a looping <video>. Reused as-is on the Home
// page's Origin Sequence and at the start of every tale in the Story
// Player — one real library clip, not a bespoke render per placement.
//
// Progress has two sources: time (primary, narration stand-in until Phase
// 6) and scroll, scrubbed within this component's own self-contained
// scrollable strip (secondary) — scrolling inside it hands control to the
// visitor; letting go keeps their position rather than snapping back.
// NOTE: callers must pass a positioning class (e.g. 'absolute inset-0') in
// `className` — this component intentionally has no position of its own,
// since combining two different `position` utilities on one element is a
// Tailwind footgun (whichever wins silently drops the other, and here it
// was dropping `absolute`, which pushed the beat's caption/button off the
// bottom of the screen instead of overlaying this scene).
export default function WalkTransitionScene({ durationMs = 6000, className = '' }) {
  const { frames, firstFrameReady } = useFrameSequence(WALK_FRAME_PATH, WALK_FRAME_COUNT);
  const scrollBoxRef = useRef(null);
  const spacerRef = useRef(null);
  const [userScrubbing, setUserScrubbing] = useState(false);

  const scrollProgress = useScrollProgress(scrollBoxRef, spacerRef, { enabled: true });
  const timeProgress = useTimeProgress(durationMs, { autoplay: !userScrubbing, loop: false });

  const progress = userScrubbing ? scrollProgress : timeProgress;

  return (
    <div className={`overflow-hidden ${className}`}>
      {!firstFrameReady && (
        <img
          src={FIRST_FRAME_SRC}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
        />
      )}
      {firstFrameReady && <FrameSequencePlayer frames={frames} progress={progress} />}

      {/* self-contained scrub strip: scrolling here hands control to the visitor */}
      <div
        ref={scrollBoxRef}
        onWheel={() => setUserScrubbing(true)}
        onTouchMove={() => setUserScrubbing(true)}
        className="absolute inset-0 overflow-y-scroll [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div ref={spacerRef} style={{ height: '300%' }} />
      </div>

      <span className="pointer-events-none absolute bottom-3 right-3 font-display text-[10px] uppercase tracking-wide text-[#FFF3DD]/50">
        Scroll to explore
      </span>
    </div>
  );
}
