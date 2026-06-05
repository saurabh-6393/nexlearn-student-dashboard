'use client';

import { motion } from 'framer-motion';

interface BentoGridProps {
  children: React.ReactNode;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export default function BentoGrid({ children }: BentoGridProps) {
  return (
    <motion.section
      role="grid"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid auto-rows-auto gap-4 md:gap-5 lg:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
    >
      {children}
    </motion.section>
  );
}

// Wrapper components for semantic grid placement
export function BentoHero({ children }: { children: React.ReactNode }) {
  return (
    <div className="md:col-span-2">
      {children}
    </div>
  );
}

export function BentoWide({ children }: { children: React.ReactNode }) {
  return (
    <div className="md:col-span-2">
      {children}
    </div>
  );
}

export function BentoCell({ children }: { children: React.ReactNode }) {
  return (
    <div className="col-span-1">
      {children}
    </div>
  );
}
