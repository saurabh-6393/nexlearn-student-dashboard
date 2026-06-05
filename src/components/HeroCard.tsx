'use client';

import { motion } from 'framer-motion';

const stats = [
  { label: 'Active Courses', value: '4' },
  { label: 'Total Time', value: '23h' },
  { label: 'Avg Score', value: '89%' },
];

const STREAK = 12;
const STREAK_MAX = 30;
const RING_RADIUS = 28;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const STREAK_OFFSET = RING_CIRCUMFERENCE * (1 - STREAK / STREAK_MAX);

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 200, damping: 24 },
  },
};

const statVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 260,
      damping: 20,
      delay: 0.3 + i * 0.08,
    },
  }),
};

export default function HeroCard() {
  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="relative overflow-hidden rounded-2xl border border-zinc-800/60 bg-zinc-950 p-6 md:p-8"
    >
      {/* gradient mesh */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 20% 30%, rgba(139,92,246,0.15), transparent), radial-gradient(ellipse 50% 60% at 80% 70%, rgba(99,102,241,0.12), transparent)',
        }}
      />

      <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-white md:text-3xl">
            Welcome back, Alex{' '}
            <motion.span
              className="inline-block origin-[70%_70%]"
              animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
              transition={{ duration: 2, delay: 0.5 }}
            >
              👋
            </motion.span>
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400 md:text-base">
            Ready to continue your learning journey?
          </p>
        </div>

        {/* streak ring */}
        <div className="flex items-center gap-3">
          <div className="relative h-16 w-16">
            <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
              <circle
                cx="32"
                cy="32"
                r={RING_RADIUS}
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                className="text-zinc-800"
              />
              <motion.circle
                cx="32"
                cy="32"
                r={RING_RADIUS}
                fill="none"
                stroke="url(#streakGrad)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                initial={{ strokeDashoffset: RING_CIRCUMFERENCE }}
                animate={{ strokeDashoffset: STREAK_OFFSET }}
                transition={{ type: 'spring', stiffness: 60, damping: 15, delay: 0.4 }}
              />
              <defs>
                <linearGradient id="streakGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#7c3aed" />
                </linearGradient>
              </defs>
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-lg">
              🔥
            </span>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">{STREAK} Day Streak</p>
            <p className="text-xs text-zinc-500">Keep it up!</p>
          </div>
        </div>
      </div>

      {/* stat pills */}
      <div className="relative z-10 mt-6 grid grid-cols-3 gap-3">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            custom={i}
            variants={statVariants}
            initial="hidden"
            animate="visible"
            className="rounded-xl border border-zinc-800/50 bg-zinc-900/60 px-4 py-3 text-center backdrop-blur-sm"
          >
            <p className="text-lg font-bold text-white">{stat.value}</p>
            <p className="mt-0.5 text-xs text-zinc-500">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </motion.article>
  );
}
