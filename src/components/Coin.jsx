import { motion } from 'motion/react';

// A single ancient coin hotspot on the Banyan Tree Hub (brief §9) — two
// faces, flipped with a CSS 3D rotateY transform (no bespoke video per
// coin needed). Story-face shows a simple emblem; reveal-face shows the
// tale's title, stamped-into-metal style. Completed tales stay flipped to
// their reveal face permanently and gain a gold glow.
export default function Coin({
  x,
  y,
  color,
  glyph,
  title,
  order,
  isCompleted,
  isActive,
  onHover,
  onLeave,
  onSelect,
  index,
}) {
  const flipped = isCompleted || isActive;

  return (
    <motion.button
      type="button"
      className="absolute -translate-x-1/2 -translate-y-1/2 outline-none"
      style={{ left: `${x}%`, top: `${y}%` }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onFocus={onHover}
      onBlur={onLeave}
      onClick={onSelect}
      aria-label={`Tale ${index + 1} coin: ${title}`}
      whileHover={{ scale: 1.15, y: -4 }}
      whileTap={{ scale: 0.92 }}
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 2.6 + (index % 5) * 0.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div
        className="relative"
        style={{ width: 56, height: 56, perspective: 500 }}
      >
        <motion.div
          className="absolute inset-0 [transform-style:preserve-3d]"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          {/* story face */}
          <div
            className="absolute inset-0 flex items-center justify-center rounded-full text-2xl [backface-visibility:hidden]"
            style={{
              background: `radial-gradient(circle at 35% 30%, ${color}dd 0%, ${color}88 55%, #2a1a06 100%)`,
              border: '2px solid rgba(255,243,221,0.5)',
              boxShadow: isCompleted ? `0 0 16px 4px ${color}aa` : `0 2px 6px rgba(0,0,0,0.5)`,
            }}
          >
            {glyph}
          </div>

          {/* reveal face */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-full px-1 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]"
            style={{
              background: 'radial-gradient(circle at 35% 30%, #F4A623 0%, #b9791a 60%, #6e4a10 100%)',
              border: '2px solid rgba(255,243,221,0.7)',
              boxShadow: isCompleted ? `0 0 18px 5px ${color}cc` : '0 2px 6px rgba(0,0,0,0.5)',
            }}
          >
            <span className="font-display text-[7px] font-bold leading-tight text-[#2a1a06]">
              {order}
            </span>
            <span className="font-display text-[6px] font-semibold leading-tight text-[#2a1a06]">
              {title.split(' ').slice(0, 2).join(' ')}
            </span>
          </div>
        </motion.div>
      </div>
    </motion.button>
  );
}
