import { getSupabaseClient } from '@/lib/supabase';

export const revalidate = 0;

export default async function SettingsPage() {
  const supabase = getSupabaseClient();
  const isConnected = !!supabase;

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Settings</h1>
        <p className="text-sm text-zinc-400 mt-1">
          Manage your dashboard connection settings and preferences.
        </p>
      </div>

      {/* Database Connection Settings */}
      <section className="rounded-2xl border border-white/[0.06] bg-zinc-900/60 p-6 backdrop-blur-sm space-y-6">
        <h2 className="text-lg font-semibold text-white">Supabase Connection Status</h2>

        <div className="flex items-center justify-between p-4 rounded-xl bg-zinc-950/40 border border-white/[0.04]">
          <div className="space-y-1">
            <span className="text-sm font-medium text-zinc-200">Connection Mode</span>
            <p className="text-xs text-zinc-500">
              {isConnected
                ? 'Connected to your live Supabase project'
                : 'Using local demo mode with simulated latency'}
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
              isConnected
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isConnected ? 'bg-emerald-400' : 'bg-amber-400'
              }`}
            />
            {isConnected ? 'Live Database' : 'Demo Mode'}
          </span>
        </div>

        {isConnected && (
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-xs text-zinc-400 font-medium">Project Endpoint</span>
              <div className="text-xs text-zinc-500 font-mono select-all p-3 rounded-lg bg-zinc-950/80 border border-white/[0.04] truncate">
                https://jckadwrvdbngmgstkzmn.supabase.co
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-xs text-zinc-400 font-medium">Anonymous Publishable Key</span>
              <div className="text-xs text-zinc-500 font-mono select-all p-3 rounded-lg bg-zinc-950/80 border border-white/[0.04] truncate">
                sb_publishable_F4SDYieUHKPLMpeiynUhVA_OAufOR2k
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Profile Preferences */}
      <section className="rounded-2xl border border-white/[0.06] bg-zinc-900/60 p-6 backdrop-blur-sm space-y-6">
        <h2 className="text-lg font-semibold text-white">Student Profile Settings</h2>

        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="name-input" className="text-sm font-medium text-zinc-300">
              Student Name
            </label>
            <input
              id="name-input"
              type="text"
              defaultValue="Alex"
              disabled
              className="w-full px-4 py-2.5 rounded-xl bg-zinc-950/40 border border-white/[0.06] text-sm text-zinc-400 cursor-not-allowed"
            />
            <span className="text-xs text-zinc-500 block">
              Editing profile name is disabled in the prototype version.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
