export default function AnalyticsPage() {
  const weeklyData = [
    { day: 'Mon', hours: 4.5 },
    { day: 'Tue', hours: 3.2 },
    { day: 'Wed', hours: 5.8 },
    { day: 'Thu', hours: 2.1 },
    { day: 'Fri', hours: 6.4 },
    { day: 'Sat', hours: 4.0 },
    { day: 'Sun', hours: 1.5 },
  ];

  const categories = [
    { name: 'Frontend React', percentage: 45, color: 'bg-violet-500' },
    { name: 'Next.js App Router', percentage: 25, color: 'bg-fuchsia-500' },
    { name: 'Database & Postgres', percentage: 20, color: 'bg-blue-500' },
    { name: 'Motion Design', percentage: 10, color: 'bg-emerald-500' },
  ];

  const maxHours = Math.max(...weeklyData.map((d) => d.hours));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Analytics</h1>
        <p className="text-sm text-zinc-400 mt-1">
          Detailed insights of your learning activity and category split.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly study time chart */}
        <section className="lg:col-span-2 rounded-2xl border border-white/[0.06] bg-zinc-900/60 p-6 backdrop-blur-sm">
          <h2 className="text-lg font-semibold text-white mb-6">Weekly Study Time</h2>
          
          <div className="flex h-64 items-end gap-3 md:gap-6 pt-4">
            {weeklyData.map((data, i) => {
              const heightPercentage = (data.hours / maxHours) * 80; // Scale to max 80% height

              return (
                <div key={data.day} className="group flex flex-1 flex-col items-center gap-3">
                  <div className="relative w-full flex items-end justify-center">
                    {/* Tooltip */}
                    <div className="absolute -top-10 opacity-0 transition-opacity group-hover:opacity-100 bg-zinc-800 text-white text-xs px-2.5 py-1.5 rounded-lg border border-white/[0.1] shadow-lg pointer-events-none z-10">
                      {data.hours} hrs
                    </div>
                    {/* Bar */}
                    <div
                      className="w-full rounded-t-xl bg-gradient-to-t from-violet-600 to-fuchsia-500 transition-all duration-500 ease-out group-hover:from-violet-500 group-hover:to-fuchsia-400 cursor-pointer shadow-[0_0_20px_rgba(139,92,246,0.15)] group-hover:shadow-[0_0_25px_rgba(139,92,246,0.3)]"
                      style={{ height: `${heightPercentage}%`, minHeight: '8px' }}
                    />
                  </div>
                  <span className="text-xs text-zinc-400 font-medium">{data.day}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Category breakdown */}
        <section className="rounded-2xl border border-white/[0.06] bg-zinc-900/60 p-6 backdrop-blur-sm flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white mb-6">Subject Breakdown</h2>
            <div className="space-y-5">
              {categories.map((cat) => (
                <div key={cat.name} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-300 font-medium">{cat.name}</span>
                    <span className="text-zinc-400 font-semibold">{cat.percentage}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${cat.color} transition-all duration-1000`}
                      style={{ width: `${cat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/[0.06] text-center">
            <span className="text-xs text-zinc-500">
              Data is automatically updated every 24 hours
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
