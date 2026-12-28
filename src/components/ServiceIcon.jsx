import {
  Compass,
  Cpu,
  Globe,
  Layers,
  Maximize2,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';

const ICON_MAP = {
  Compass,
  Cpu,
  Globe,
  Layers,
  Maximize2,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
};

export default function ServiceIcon({ name, className = 'h-5 w-5', strokeWidth = 1.75 }) {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
