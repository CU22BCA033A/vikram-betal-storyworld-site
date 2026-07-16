import { useEffect, useRef } from 'react';

// Draws the frame matching `progress` (0-1) to a canvas (brief §15).
// Deliberately dumb/reusable: it doesn't know or care whether `progress`
// comes from narration audio, GSAP ScrollTrigger, or a plain timer —
// that decision lives in the parent, via whichever useXProgress hook it uses.
export default function FrameSequencePlayer({ frames, progress, className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || frames.length === 0) return;

    const index = Math.min(frames.length - 1, Math.max(0, Math.floor(progress * (frames.length - 1))));
    const img = frames[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const parent = canvas.parentElement;
    const dpr = window.devicePixelRatio || 1;
    const width = parent?.clientWidth || img.naturalWidth;
    const height = parent?.clientHeight || img.naturalHeight;

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // cover-fit the frame into the canvas box
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const boxRatio = width / height;
    let drawWidth = width;
    let drawHeight = height;
    if (imgRatio > boxRatio) {
      drawHeight = height;
      drawWidth = height * imgRatio;
    } else {
      drawWidth = width;
      drawHeight = width / imgRatio;
    }
    const dx = (width - drawWidth) / 2;
    const dy = (height - drawHeight) / 2;

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, dx, dy, drawWidth, drawHeight);
  }, [frames, progress]);

  return <canvas ref={canvasRef} className={`h-full w-full ${className}`} />;
}
