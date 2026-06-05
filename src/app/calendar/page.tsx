export default function CalendarPage() {
  const daysInMonth = 30;
  const startDayOffset = 1; // Starts on Tuesday

  const events = {
    5: { title: 'Next.js Workshop', type: 'workshop' },
    12: { title: 'React Quiz Due', type: 'deadline' },
    18: { title: 'Postgres Lab session', type: 'study' },
    25: { title: 'Dashboard submission', type: 'deadline' },
  };

  const streakDays = [1, 2, 3, 4, 5, 8, 9, 10, 11, 12, 13, 14, 15, 18, 19, 20];

  const gridCells = Array.from({ length: daysInMonth + startDayOffset }, (_, i) => {
    const dayNumber = i - startDayOffset + 1;
    return dayNumber > 0 ? dayNumber : null;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Calendar</h1>
        <p className="text-sm text-zinc-400 mt-1">
          Keep track of your study deadlines, workshops, and learning streaks.
        </p>
      </div>

      <div className="rounded-2xl border border-white/[0.06] bg-zinc-900/60 p-6 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-white">June 2026</h2>
          <div className="flex gap-4 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded bg-violet-600 shadow-[0_0_8px_rgba(139,92,246,0.5)]" />
              Streak Day
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded bg-amber-500" />
              Workshop
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded bg-rose-500" />
              Deadline
            </span>
          </div>
        </div>

        {/* Days of week */}
        <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-zinc-400 mb-2 py-2 border-b border-white/[0.06]">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {gridCells.map((day, i) => {
            if (day === null) {
              return <div key={`empty-${i}`} className="aspect-square bg-transparent" />;
            }

            const hasEvent = events[day as keyof typeof events];
            const isStreak = streakDays.includes(day);

            let eventClass = '';
            if (hasEvent?.type === 'workshop') eventClass = 'border-amber-500/40 bg-amber-500/10 text-amber-300';
            else if (hasEvent?.type === 'deadline') eventClass = 'border-rose-500/40 bg-rose-500/10 text-rose-300';
            else if (hasEvent?.type === 'study') eventClass = 'border-blue-500/40 bg-blue-500/10 text-blue-300';

            return (
              <div
                key={`day-${day}`}
                className={`relative aspect-square rounded-xl border border-white/[0.04] bg-zinc-950/40 p-1.5 flex flex-col justify-between transition-all hover:bg-zinc-800/40 group cursor-pointer ${
                  isStreak ? 'ring-1 ring-violet-500/30 bg-violet-950/20' : ''
                } ${eventClass}`}
              >
                <span
                  className={`text-xs font-semibold tabular-nums ${
                    isStreak ? 'text-violet-300' : 'text-zinc-500 group-hover:text-zinc-300'
                  }`}
                >
                  {day}
                </span>

                {hasEvent && (
                  <div className="hidden md:block text-[9px] font-medium leading-tight truncate px-1 py-0.5 rounded border">
                    {hasEvent.title}
                  </div>
                )}
                {hasEvent && (
                  <div className="md:hidden self-end h-1.5 w-1.5 rounded-full bg-current" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
