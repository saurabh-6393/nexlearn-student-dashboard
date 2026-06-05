import {
  Code,
  Layers,
  Sparkles,
  Database,
  BookOpen,
  Terminal,
  Cpu,
  Palette,
  Rocket,
  Zap,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Code,
  Layers,
  Sparkles,
  Database,
  BookOpen,
  Terminal,
  Cpu,
  Palette,
  Rocket,
  Zap,
};

export function resolveIcon(name: string): LucideIcon {
  return iconMap[name] ?? BookOpen;
}
