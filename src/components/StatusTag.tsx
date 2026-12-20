import { CheckCircle2, Compass, FlaskConical, Scale, ShieldCheck } from 'lucide-react';
import type { EpistemicStatus } from '../data/blueprints';

interface StatusTagProps {
  status: EpistemicStatus;
  compact?: boolean;
}

export function StatusTag({ status, compact = false }: StatusTagProps) {
  let colorClass = 'text-stone border-hairline bg-limestone/60';
  let Icon = Compass;

  if (status === 'ADOPTED LAW') {
    colorClass = 'text-forest border-forest/30 bg-forest-soft';
    Icon = ShieldCheck;
  } else if (status === 'COMMERCIAL PATHWAY') {
    colorClass = 'text-lapis border-lapis/30 bg-lapis-soft';
    Icon = CheckCircle2;
  } else if (status === 'PROPOSAL') {
    colorClass = 'text-lapis border-hairline bg-white';
    Icon = Scale;
  } else if (status === 'MODEL / SIMULATION') {
    colorClass = 'text-stone border-hairline bg-limestone';
    Icon = FlaskConical;
  } else if (status === 'DESIGN TARGET') {
    colorClass = 'text-terracotta border-terracotta/35 bg-terracotta-soft';
    Icon = Compass;
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] whitespace-nowrap ${colorClass} ${
        compact ? 'text-[9px] px-1.5' : ''
      }`}
    >
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
