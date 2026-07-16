# Vikram & Betal — The Enchanted Banyan Tree

A voice-narrated children's storyworld retelling the 25 riddle-tales of the
*Vetala Panchavimshati*. Full creative/technical brief lives in project
history; build follows the phased roadmap below.

## Status

- **Phase 0 (foundations):** done — Vite + React, Tailwind v4 design tokens,
  React Router, Zustand progress/settings store (persisted to
  `localStorage`), Howler-based layered audio manager.
- **Phase 1 (signature moment):** done — the Home page's 5-beat Origin
  Sequence and the Banyan Tree Hub (25 flip-coins across the roots and
  branches, hover teasers, "Surprise me!", progress trail) are wired
  end-to-end.
- **Real footage, one confirmed sequence:** the uploaded video is processed
  into a 120-frame WebP sequence (`public/frames/walk-transition/`) and
  played back via a scrubbed-canvas frame-sequence player (narration-timing
  stand-in today, GSAP ScrollTrigger scroll-scrub as a secondary control) —
  see `src/components/WalkTransitionScene.jsx`. Reused as-is on the Home
  page and as the real "Opening Beat" at the start of every tale.
- **Phase 2+:** the full scene-by-scene Story Player and Riddle Challenge
  are still minimal stubs beyond that one real Opening Beat — see
  `src/pages/StoryPlayer.jsx` and `src/pages/RiddleChallenge.jsx`.

## Stack

React + Vite, Tailwind CSS v4, React Router, Zustand, Howler.js, `motion`
(animation), GSAP + ScrollTrigger (scroll-scrubbed frame sequences).

## Getting started

```bash
npm install
npm run dev
```

## Project layout

- `src/data/tales.js` — all 25 tales (setting, cast, summary, riddle,
  moral, signatureDetail, coinEmblem, scene beats) modeled as data.
- `src/data/moods.js` — the 10 environment mood presets (lighting,
  particle type, camera move) used for placeholder gradients and the
  Journey Transition's mood-keyed particle tunnel.
- `src/data/coinGlyphs.js` / `coinPositions.js` — placeholder story-face
  emoji and hand-placed root/branch positions for the Hub's 25 coins.
- `src/hooks/useFrameSequence.js`, `useTimeProgress.js`,
  `useScrollProgress.js` — the scrubbed frame-sequence architecture
  (preload, narration-timing progress, scroll-scrub progress).
- `src/components/FrameSequencePlayer.jsx` — dumb canvas renderer, draws
  whichever frame matches a 0-1 progress value.
- `src/components/WalkTransitionScene.jsx` — composes the above into the
  reusable "Vikram carries Betal" library clip.
- `src/store/useStoryStore.js` — progress + settings state, including the
  persisted Origin Sequence skip choice.
- `src/pages/BanyanHub.jsx` — the story-selection hub (signature scene).

## Regenerating the frame sequence

If you swap in new source footage for the walk-transition clip:

```bash
ffmpeg -i input.mp4 -vf "fps=12,scale=960:-1" public/frames/walk-transition/frame_%04d.png
cd public/frames/walk-transition
for f in frame_*.png; do ffmpeg -y -loglevel error -i "$f" -q:v 4 "${f%.png}.webp"; done
rm -f frame_*.png
```

(Extracting straight to `.webp` with the image2 sequence muxer can collapse
into one animated file on some ffmpeg builds — going through PNG first and
converting frame-by-frame avoids that.)
# vikram-betal-storyworld-site
