import { type LucideProps } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatBadgeProps {
  icon: React.ComponentType<LucideProps>;
  value: string;
  label: string;
  highlight?: boolean;
  subtext?: string | null;
}

export default function StatBadge({ icon: Icon, value, label, highlight = false, subtext = null }: StatBadgeProps) {
  return (
    <div className={cn(
      `group relative flex flex-col items-center justify-center p-4 rounded-xl backdrop-blur-md border transition-all duration-300 hover:-translate-y-1`,
      highlight ? 'bg-primary/10 border-primary/30 shadow-[0_0_20px_hsl(var(--primary)/0.15)]' : 'bg-slate-800/30 border-white/5 hover:bg-slate-800/50 hover:border-white/10'
    )}>
      <div className="flex items-center gap-2 mb-2">
        <Icon size={16} className={cn(highlight ? 'text-primary' : 'text-slate-400')} />
        <span className={cn('text-xl font-bold tracking-tight', highlight ? 'text-white' : 'text-slate-200')}>{value}</span>
      </div>
      <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">{label}</span>
      {subtext && <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded text-[9px] font-bold bg-accent/20 text-accent border border-accent/20">{subtext}</span>}
    </div>
  );
}
