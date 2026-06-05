'use client';

import { useState, useTransition } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { resolveIcon } from '@/lib/icons';
import type { Course } from '@/types';
import { updateCourseProgress } from '@/app/actions';
import { X, CheckCircle2, Play, Lock, RefreshCw } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface CourseCardProps {
  course: Course;
  index: number;
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  }),
};

export default function CourseCard({ course, index }: CourseCardProps) {
  const router = useRouter();
  const Icon = resolveIcon(course.icon_name);
  const hueRotation = 220 + index * 35;

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [localProgress, setLocalProgress] = useState(course.progress);

  // Sync state if course updates from server
  if (course.progress !== localProgress && !isPending) {
    setLocalProgress(course.progress);
  }

  const handleStudyMore = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDrawerOpen(true);
  };

  const handleIncrementProgress = async () => {
    if (localProgress >= 100) return;
    const nextProgress = Math.min(100, localProgress + 10);
    
    // Optimistic update for immediate visual feedback
    setLocalProgress(nextProgress);

    startTransition(async () => {
      const res = await updateCourseProgress(course.id, nextProgress);
      if (res && !res.success) {
        // Revert back if it fails
        setLocalProgress(course.progress);
        alert('Failed to update progress: ' + res.error);
      } else {
        router.refresh();
      }
    });
  };

  const syllabus = [
    { id: 1, title: 'Introduction & Setup', requiredProgress: 0 },
    { id: 2, title: 'Deep Dive into Architecture', requiredProgress: 25 },
    { id: 3, title: 'Advanced Interaction & State', requiredProgress: 50 },
    { id: 4, title: 'Performance Optimization & Build', requiredProgress: 75 },
    { id: 5, title: 'Production Deployment & Analytics', requiredProgress: 90 },
  ];

  return (
    <>
      <motion.article
        custom={index}
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        whileHover={{
          scale: 1.02,
          transition: { type: 'spring', stiffness: 300, damping: 20 },
        }}
        onClick={handleStudyMore}
        className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-zinc-900/80 p-5 backdrop-blur-sm transition-shadow duration-300 hover:shadow-[0_0_30px_-5px_rgba(139,92,246,0.15)] cursor-pointer"
      >
        {/* Gradient mesh background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            background: `
              radial-gradient(ellipse at 20% 0%, hsl(${hueRotation} 60% 15%) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 100%, hsl(${hueRotation + 40} 50% 10%) 0%, transparent 50%)
            `,
          }}
        />

        {/* Grain texture overlay */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.03]">
          <svg width="100%" height="100%">
            <filter id={`grain-${course.id}`}>
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.8"
                numOctaves="4"
                stitchTiles="stitch"
              />
            </filter>
            <rect width="100%" height="100%" filter={`url(#grain-${course.id})`} />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col gap-4">
          <div className="flex items-start justify-between">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-lg"
              style={{
                background: `linear-gradient(135deg, hsl(${hueRotation} 50% 20%), hsl(${hueRotation + 20} 40% 15%))`,
              }}
            >
              <Icon className="h-5 w-5 text-violet-300" />
            </div>
          </div>

          <h3 className="text-[15px] font-semibold leading-snug text-zinc-100">
            {course.title}
          </h3>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400">Progress</span>
              <span className="text-xs font-medium tabular-nums text-zinc-400">
                {localProgress}%
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                initial={{ width: 0 }}
                animate={{ width: `${localProgress}%` }}
                transition={{
                  type: 'spring',
                  stiffness: 70,
                  damping: 18,
                }}
              />
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <span
              onClick={handleStudyMore}
              className="text-xs font-medium text-violet-400 transition-colors group-hover:text-violet-300"
            >
              Continue →
            </span>
          </div>
        </div>
      </motion.article>

      {/* Drawer Slide-in */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-zinc-950 border-l border-white/[0.08] p-6 shadow-2xl flex flex-col justify-between"
            >
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg"
                      style={{
                        background: `linear-gradient(135deg, hsl(${hueRotation} 50% 20%), hsl(${hueRotation + 20} 40% 15%))`,
                      }}
                    >
                      <Icon className="h-5 w-5 text-violet-300" />
                    </div>
                    <div>
                      <h2 className="text-base font-semibold text-zinc-100 line-clamp-1">
                        {course.title}
                      </h2>
                      <span className="text-xs text-zinc-500">Course Syllabus</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsDrawerOpen(false)}
                    className="p-2 rounded-xl text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04] transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Progress Ring / Bar inside Drawer */}
                <div className="space-y-2 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-300">Overall Progress</span>
                    <span className="font-semibold text-violet-400">{localProgress}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-300"
                      style={{ width: `${localProgress}%` }}
                    />
                  </div>
                </div>

                {/* Syllabus List */}
                <div className="space-y-3 pt-2">
                  <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    Syllabus Modules
                  </span>
                  <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1">
                    {syllabus.map((item) => {
                      const isCompleted = localProgress > item.requiredProgress;
                      const isActive =
                        localProgress === item.requiredProgress ||
                        (localProgress > item.requiredProgress &&
                          localProgress <= (syllabus[item.id]?.requiredProgress ?? 100));
                      const isLocked = !isCompleted && !isActive;

                      return (
                        <div
                          key={item.id}
                          className={`flex items-center justify-between p-3.5 rounded-xl border transition-colors ${
                            isActive
                              ? 'border-violet-500/30 bg-violet-950/10 text-violet-300'
                              : isCompleted
                              ? 'border-white/[0.04] bg-white/[0.01] text-zinc-400'
                              : 'border-white/[0.02] bg-zinc-950/20 text-zinc-600'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-mono opacity-60">0{item.id}</span>
                            <span className="text-sm font-medium">{item.title}</span>
                          </div>

                          <div>
                            {isCompleted ? (
                              <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shadow-sm" />
                            ) : isActive ? (
                              <Play className="h-4 w-4 text-violet-400 fill-violet-400/20 animate-pulse" />
                            ) : (
                              <Lock className="h-4 w-4 opacity-40" />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-white/[0.06] bg-zinc-950">
                <button
                  onClick={handleIncrementProgress}
                  disabled={localProgress >= 100 || isPending}
                  className={`w-full flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-all ${
                    localProgress >= 100
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 cursor-not-allowed'
                      : 'bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-600/30 hover:shadow-violet-500/40 cursor-pointer active:scale-98'
                  }`}
                >
                  {isPending ? (
                    <RefreshCw className="h-4.5 w-4.5 animate-spin" />
                  ) : localProgress >= 100 ? (
                    'Course Completed 🎉'
                  ) : (
                    'Mark Next Lesson Completed (+10%)'
                  )}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
