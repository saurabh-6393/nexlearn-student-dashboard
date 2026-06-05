function ShimmerBlock({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-zinc-900 ${className}`}
    >
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-zinc-700/20 to-transparent" />
    </div>
  );
}

export default function SkeletonDashboard() {
  return (
    <section
      role="grid"
      aria-label="Loading dashboard"
      className="grid auto-rows-auto gap-4 md:gap-5 lg:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
    >
      {/* Hero skeleton */}
      <ShimmerBlock className="h-52 md:col-span-2" />

      {/* Course card skeletons */}
      <ShimmerBlock className="h-48" />
      <ShimmerBlock className="h-48" />
      <ShimmerBlock className="h-48" />
      <ShimmerBlock className="h-48" />

      {/* Activity skeleton */}
      <ShimmerBlock className="h-56 md:col-span-2" />
    </section>
  );
}
