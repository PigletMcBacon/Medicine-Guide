import {
  Activity,
  Bone,
  Brain,
  Droplets,
  Flame,
  HeartPulse,
  Microscope,
  ShieldAlert,
  Siren,
  Sparkles,
  Stethoscope,
  Wind,
} from 'lucide-react';

const ICON_MAP: Record<string, typeof Stethoscope> = {
  HeartPulse,
  Wind,
  ShieldAlert,
  Activity,
  Droplets,
  Flame,
  Microscope,
  Brain,
  Bone,
  Siren,
  Sparkles,
};

export function SpecialtyIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name] ?? Stethoscope;
  return <Icon className={className} />;
}
