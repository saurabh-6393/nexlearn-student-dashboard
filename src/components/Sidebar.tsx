'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Calendar,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface SidebarLink {
  label: string;
  icon: LucideIcon;
  href: string;
}

const links: SidebarLink[] = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/' },
  { label: 'Courses', icon: BookOpen, href: '/courses' },
  { label: 'Analytics', icon: BarChart3, href: '/analytics' },
  { label: 'Calendar', icon: Calendar, href: '/calendar' },
  { label: 'Settings', icon: Settings, href: '/settings' },
];

function Brand({ collapsed }: { collapsed: boolean }) {
  return (
    <div className="flex items-center gap-3 px-3 py-6">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-600 font-bold text-white text-sm shadow-lg shadow-violet-600/30">
        N
      </div>
      <AnimatePresence>
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            className="overflow-hidden whitespace-nowrap text-lg font-semibold text-white"
          >
            NexLearn
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

function DesktopSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`hidden md:flex h-screen flex-col border-r border-zinc-800/60 bg-zinc-950 transition-[width] duration-300 ${
        collapsed ? 'w-[72px]' : 'w-[240px]'
      }`}
    >
      <Brand collapsed={collapsed} />

      <nav className="flex flex-1 flex-col gap-1 px-3">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 rounded-xl bg-violet-600/20 ring-1 ring-violet-500/30 shadow-[0_0_20px_rgba(139,92,246,0.15)]"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <Icon className="relative z-10 h-5 w-5 shrink-0" />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    className="relative z-10 overflow-hidden whitespace-nowrap"
                  >
                    {link.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-zinc-800/60 p-3">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex w-full items-center justify-center rounded-xl p-2 text-zinc-500 transition-colors hover:bg-zinc-800/50 hover:text-zinc-300"
        >
          {collapsed ? (
            <ChevronRight className="h-5 w-5" />
          ) : (
            <ChevronLeft className="h-5 w-5" />
          )}
        </button>
      </div>
    </aside>
  );
}

function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-around border-t border-zinc-800/60 bg-zinc-950/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
      {links.map((link) => {
        const Icon = link.icon;
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.href}
            href={link.href}
            className="relative flex flex-col items-center gap-0.5 px-3 py-2.5"
          >
            {isActive && (
              <motion.div
                layoutId="activeNavMobile"
                className="absolute inset-x-1 -top-px h-0.5 rounded-full bg-violet-500"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <Icon
              className={`h-5 w-5 transition-colors ${
                isActive ? 'text-violet-400' : 'text-zinc-500'
              }`}
            />
            <span
              className={`text-[10px] font-medium transition-colors ${
                isActive ? 'text-violet-400' : 'text-zinc-500'
              }`}
            >
              {link.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

export default function Sidebar() {
  return (
    <>
      <DesktopSidebar />
      <MobileNav />
    </>
  );
}

