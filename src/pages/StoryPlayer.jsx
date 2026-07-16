import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getTaleById } from '../data/tales.js';
import { MOODS } from '../data/moods.js';
import WalkTransitionScene from '../components/WalkTransitionScene.jsx';

// The full scene-by-scene Story Player engine (brief §10) is Phase 2 work.
// This wires up the real Opening Beat (the recurring Vikram-carries-Betal
// walk, brief §10 point 1) using the same reusable frame-sequence library
// clip as the Home page, then lands on a tale-summary stub until Phase 2.
export default function StoryPlayer() {
  const { taleId } = useParams();
  const tale = getTaleById(taleId);
  const [showOpening, setShowOpening] = useState(true);

  if (!tale) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 bg-[#0a0420] text-[#FFF3DD]">
        <p className="font-display text-xl">That tale hasn't been found in the tree yet.</p>
        <Link to="/tree" className="underline">
          Back to the Banyan Tree
        </Link>
      </div>
    );
  }

  if (showOpening) {
    return (
      <div className="relative h-screen w-full overflow-hidden bg-[#0a0420]">
        <WalkTransitionScene durationMs={6000} className="absolute inset-0 h-full w-full" />
        <div className="relative z-10 flex h-full flex-col items-center justify-end gap-6 px-6 pb-16 text-center">
          <p className="font-display max-w-xl text-lg sm:text-2xl text-[#FFF3DD] drop-shadow-[0_0_15px_rgba(0,0,0,0.6)]">
            As they walked, Betal began to speak...
          </p>
          <button
            type="button"
            onClick={() => setShowOpening(false)}
            className="rounded-full bg-[#F4A623] px-8 py-3 font-display text-lg font-semibold text-[#2a1a06] shadow-[0_0_25px_rgba(244,166,35,0.5)]"
          >
            Next
          </button>
        </div>
        <Link
          to="/tree"
          className="absolute left-6 top-6 z-20 rounded-full bg-black/30 px-4 py-2 text-sm text-[#FFF3DD] backdrop-blur"
        >
          ← Tree
        </Link>
      </div>
    );
  }

  const mood = MOODS[tale.moodTag];

  return (
    <div className="relative flex h-screen flex-col items-center justify-center gap-6 px-6 text-center" style={{ background: mood.gradient }}>
      <Link to="/tree" className="absolute left-6 top-6 rounded-full bg-black/30 px-4 py-2 text-sm text-[#FFF3DD] backdrop-blur">
        ← Tree
      </Link>
      <p className="font-display text-sm uppercase tracking-widest text-[#FFF3DD]/70">
        Tale {tale.order}
      </p>
      <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#FFF3DD]">{tale.title}</h1>
      <p className="max-w-xl text-[#FFF3DD]/90">{tale.summary}</p>
      <p className="max-w-xl italic text-[#F4A623]">Coming soon: the full scene-by-scene telling.</p>
      <Link
        to={`/story/${tale.id}/riddle`}
        className="mt-4 rounded-full bg-[#F4A623] px-8 py-3 font-display font-semibold text-[#2a1a06]"
      >
        Skip to Betal's Riddle →
      </Link>
    </div>
  );
}
