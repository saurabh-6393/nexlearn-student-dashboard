'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

const WEEKS = 15;
const DAYS = 7;

const INTENSITY_CLASSES = [
  'bg-zinc-800/50',
  'bg-emerald-500/25',
  'bg-emerald-500/50',
  'bg-emerald-500/75',
  'bg-emerald-500',
] as const;

function generateHeatmap(): number[][] {
  const seed = 42;
  let s = seed;
  const rand = () => {
    s = (s * 16807 + 7) % 2147483647;
    return (s & 0x7fffffff) / 2147483647;
  };

  return Array.from({ length: WEEKS }, () =>
    Array.from({ length: DAYS }, () => {
      const r = rand();
      if (r < 0.25) return 0;
      if (r < 0.45) return 1;
      if (r < 0.65) return 2;
      if (r < 0.85) return 3;
      return 4;
    })
  );
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 200, damping: 24, delay: 0.15 },
  },
};

export default function ActivityCard() {
  const heatmap = useMemo(generateHeatmap, []);

  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="relative overflow-hidden rounded-2xl border border-zinc-800/60 bg-zinc-950 p-6"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 80% 20%, rgba(16,185,129,0.08), transparent)',
        }}
      />

      <div className="relative z-10 mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-emerald-400" />
          <h2 className="text-sm font-semibold text-white">Learning Activity</h2>
        </div>
        <span className="text-xs text-zinc-500">
          <span className="font-semibold text-emerald-400">47.5 hrs</span> this month
        </span>
      </div>

      <div className="relative z-10 flex gap-[3px] overflow-x-auto">
        {heatmap.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[3px]">
            {week.map((level, di) => (
              <motion.div
                key={`${wi}-${di}`}
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 20,
                  delay: 0.02 * wi + 0.015 * di,
                }}
                className={`h-3 w-3 rounded-[3px] ${INTENSITY_CLASSES[level]}`}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="relative z-10 mt-4 flex items-center gap-1.5 text-[10px] text-zinc-500">
        <span>Less</span>
        {INTENSITY_CLASSES.map((cls, i) => (
          <div key={i} className={`h-2.5 w-2.5 rounded-[2px] ${cls}`} />
        ))}
        <span>More</span>
      </div>
    </motion.article>
  );
}
