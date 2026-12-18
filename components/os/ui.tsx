'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AlertTriangle, Inbox, Loader2, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useOS } from '@/lib/os/scenario';

export type Tone = 'green' | 'red' | 'amber' | 'blue' | 'gray' | 'navy';
const TONES: Record<Tone, string> = {
  green: 'bg-[#E7F6EF] text-[#0B7A4B] ring-[#0B7A4B]/15',
  red: 'bg-[#FDECEE] text-[#C01523] ring-[#C01523]/15',
  amber: 'bg-[#FEF3E2] text-[#B45309] ring-[#B45309]/15',
  blue: 'bg-[#E8F0FD] text-[#1A56C4] ring-[#1A56C4]/15',
  gray: 'bg-[#EEF1F6] text-[#5E6B86] ring-[#5E6B86]/15',
  navy: 'bg-[#09183A] text-white ring-transparent',
};

export function Badge({ tone = 'gray', children, dot = true, className }: { tone?: Tone; children: React.ReactNode; dot?: boolean; className?: string }) {
  return (
    <span className={cn('inline-flex h-[22px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[4px] px-2 text-[11px] font-semibold uppercase tracking-[0.04em] ring-1 ring-inset', TONES[tone], className)}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

export const STATUS_TONE: Record<string, Tone> = {
  OPEN: 'blue', 'WAITING PARTS': 'amber', 'IN PROGRESS': 'blue', COMPLETED: 'green', PLANNED: 'gray', DISPATCHED: 'blue',
  'IN TRANSIT': 'blue', ARRIVING: 'amber', DELIVERED: 'green', PAID: 'green', PENDING: 'amber', OVERDUE: 'red', DRAFT: 'gray',
  APPROVED: 'green', SENT: 'blue', REJECTED: 'red', RECEIVED: 'green', critical: 'red', high: 'amber', medium: 'blue', info: 'gray',
};
export const SEV_LABEL: Record<string, string> = { critical: 'Critique', high: 'Haute', medium: 'Moyenne', info: 'Info' };

type BtnProps = { variant?: 'primary' | 'secondary' | 'ghost' | 'dark' | 'blue'; size?: 'sm' | 'md'; href?: string; className?: string; children: React.ReactNode; onClick?: () => void; disabled?: boolean; loading?: boolean; type?: 'button' | 'submit' };
export function Btn({ variant = 'secondary', size = 'md', href, className, children, onClick, disabled, loading, type = 'button' }: BtnProps) {
  const cls = cn(
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[5px] font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50',
    size === 'sm' ? 'h-8 px-3 text-[12.5px]' : 'h-9 px-4 text-[13px]',
    variant === 'primary' && 'bg-[#D91A2A] text-white hover:bg-[#B91522]',
    variant === 'secondary' && 'border border-[#D5DCE8] bg-white text-[#09183A] hover:border-[#09183A]/40 hover:bg-[#F7F9FC]',
    variant === 'ghost' && 'text-[#1A56C4] hover:bg-[#E8F0FD]',
    variant === 'dark' && 'bg-[#09183A] text-white hover:bg-[#0D2055]',
    variant === 'blue' && 'bg-[#1A56C4] text-white hover:bg-[#1648A6]',
    className,
  );
  const inner = <>{loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}{children}</>;
  if (href && !disabled) return <Link href={href} className={cls}>{inner}</Link>;
  return <button type={type} className={cls} onClick={onClick} disabled={disabled || loading}>{inner}</button>;
}

export function Card({ children, className, dark }: { children: React.ReactNode; className?: string; dark?: boolean }) {
  return <section className={cn('min-w-0 rounded-lg border', dark ? 'border-[#1B2D5C] bg-[#0B1838] text-white' : 'border-[#DCE2EE] bg-white', className)}>{children}</section>;
}
export function CardHead({ title, right, dark, count }: { title: React.ReactNode; right?: React.ReactNode; dark?: boolean; count?: number }) {
  return (
    <header className={cn('flex min-h-[52px] items-center justify-between gap-3 border-b px-5', dark ? 'border-[#1B2D5C]' : 'border-[#E6EBF3]')}>
      <h2 className="flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.06em]">
        {title}
        {count !== undefined && <span className="grid h-5 min-w-5 place-items-center rounded bg-[#D91A2A] px-1.5 text-[11px] text-white">{count}</span>}
      </h2>
      {right}
    </header>
  );
}

export function Kpi({ label, value, sub, tone, icon: Icon, delta, spark }: { label: string; value: React.ReactNode; sub?: React.ReactNode; tone?: 'red' | 'amber' | 'green'; icon?: React.ElementType; delta?: string; spark?: React.ReactNode }) {
  return (
    <div className="min-w-0 rounded-lg border border-[#DCE2EE] bg-white p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#5E6B86]">{label}</p>
        {Icon && <Icon className="h-4 w-4 shrink-0 text-[#8A96AE]" />}
      </div>
      <p className={cn('mt-2 text-[28px] font-bold leading-none tracking-tight tabular-nums', tone === 'red' ? 'text-[#D91A2A]' : tone === 'amber' ? 'text-[#C2620A]' : tone === 'green' ? 'text-[#0B7A4B]' : 'text-[#09183A]')}>{value}</p>
      <div className="mt-2 flex items-center justify-between gap-2 text-[12px] text-[#5E6B86]">
        <span className="truncate">{sub}</span>
        {delta && <span className="shrink-0 font-semibold text-[#0B7A4B]">{delta}</span>}
      </div>
      {spark && <div className="mt-2">{spark}</div>}
    </div>
  );
}

export function KV({ items, cols = 3 }: { items: [string, React.ReactNode][]; cols?: 2 | 3 | 4 }) {
  return (
    <dl className={cn('grid gap-x-6 gap-y-4', cols === 2 ? 'sm:grid-cols-2' : cols === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4')}>
      {items.map(([k, v]) => (
        <div key={k} className="min-w-0">
          <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5E6B86]">{k}</dt>
          <dd className="mt-1 truncate text-[13.5px] font-semibold text-[#09183A]">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Table({ head, children, className, align }: { head: string[]; children: React.ReactNode; className?: string; align?: ('l' | 'r')[] }) {
  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className="w-full min-w-[640px] border-collapse text-[13px]">
        <thead>
          <tr className="border-b border-[#E6EBF3]">
            {head.map((h, i) => <th key={h + i} className={cn('h-10 whitespace-nowrap px-5 text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[#5E6B86]', align?.[i] === 'r' ? 'text-right' : 'text-left')}>{h}</th>)}
          </tr>
        </thead>
        <tbody className="[&>tr]:border-b [&>tr]:border-[#EEF1F6] [&>tr:last-child]:border-0 [&>tr:hover]:bg-[#F5F8FE] [&_td]:h-11 [&_td]:whitespace-nowrap [&_td]:px-5">{children}</tbody>
      </table>
    </div>
  );
}

export function PageHead({ eyebrow, title, meta, actions, badge }: { eyebrow?: React.ReactNode; title: React.ReactNode; meta?: [string, React.ReactNode][]; actions?: React.ReactNode; badge?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border border-[#DCE2EE] bg-white p-5 lg:flex-row lg:items-start lg:justify-between">
      <div className="min-w-0">
        {eyebrow && <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5E6B86]">{eyebrow}</p>}
        <div className="mt-1 flex flex-wrap items-center gap-3">
          <h1 className="text-[22px] font-bold tracking-tight text-[#09183A] sm:text-[24px]">{title}</h1>
          {badge}
        </div>
        {meta && (
          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[12.5px] text-[#5E6B86]">
            {meta.map(([k, v]) => <span key={k}>{k} : <b className="font-semibold text-[#09183A]">{v}</b></span>)}
          </p>
        )}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Tabs({ tabs, active, onChange }: { tabs: string[]; active: string; onChange: (t: string) => void }) {
  return (
    <div className="flex gap-1 overflow-x-auto border-b border-[#DCE2EE]" role="tablist">
      {tabs.map((t) => (
        <button key={t} role="tab" aria-selected={active === t} onClick={() => onChange(t)}
          className={cn('relative h-11 whitespace-nowrap px-4 text-[12px] font-bold uppercase tracking-[0.06em] transition-colors', active === t ? 'text-[#09183A]' : 'text-[#7A869E] hover:text-[#09183A]')}>
          {t}
          {active === t && <span className="absolute inset-x-3 bottom-[-1px] h-[2px] bg-[#D91A2A]" />}
        </button>
      ))}
    </div>
  );
}

export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="flex items-start">
      {steps.map((s, i) => {
        const done = i < current; const now = i === current;
        return (
          <li key={s} className="relative flex flex-1 flex-col items-center text-center">
            {i > 0 && <span className={cn('absolute right-1/2 top-[13px] h-[2px] w-full -translate-x-[14px] transition-colors duration-700', i <= current ? 'bg-[#1A56C4]' : 'bg-[#DCE2EE]')} />}
            <span className={cn('relative z-10 grid h-7 w-7 place-items-center rounded-full border-2 text-[11px] font-bold transition-all duration-500', done ? 'border-[#1A56C4] bg-[#1A56C4] text-white' : now ? 'border-[#D91A2A] bg-[#D91A2A] text-white shadow-[0_0_0_4px_rgba(217,26,42,.15)]' : 'border-[#DCE2EE] bg-white text-[#8A96AE]')}>{done ? '✓' : i + 1}</span>
            <span className={cn('mt-2 px-1 text-[10.5px] font-bold uppercase tracking-[0.05em]', now ? 'text-[#09183A]' : done ? 'text-[#09183A]/80' : 'text-[#8A96AE]')}>{s}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded bg-[#E9EEF5]', className)} />;
}

/** Simule le chargement réseau d'un panneau ; en mode « réseau dégradé » il échoue avec reprise possible. */
export function useLoad(ms = 450) {
  const { degraded } = useOS();
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [n, setN] = useState(0);
  useEffect(() => {
    setState('loading');
    const t = setTimeout(() => setState(degraded ? 'error' : 'ready'), ms + Math.random() * 250);
    return () => clearTimeout(t);
  }, [degraded, ms, n]);
  return { state, retry: () => setN((x) => x + 1) };
}

export function Panel({ load, children, rows = 4, empty, emptyText }: { load: { state: string; retry: () => void }; children: React.ReactNode; rows?: number; empty?: boolean; emptyText?: string }) {
  if (load.state === 'loading') return <div className="space-y-3 p-5" aria-busy="true">{Array.from({ length: rows }).map((_, i) => <Skeleton key={i} className="h-7 w-full" />)}</div>;
  if (load.state === 'error') return (
    <div className="flex flex-col items-center gap-3 px-5 py-10 text-center">
      <AlertTriangle className="h-6 w-6 text-[#D91A2A]" />
      <div><p className="text-[13.5px] font-semibold text-[#09183A]">Données indisponibles</p><p className="text-[12.5px] text-[#5E6B86]">La synchronisation avec le serveur a échoué (délai dépassé).</p></div>
      <Btn size="sm" onClick={load.retry}><RefreshCw className="h-3.5 w-3.5" /> Réessayer</Btn>
    </div>
  );
  if (empty) return (
    <div className="flex flex-col items-center gap-2 px-5 py-10 text-center text-[#5E6B86]">
      <Inbox className="h-6 w-6" />
      <p className="text-[13px]">{emptyText ?? 'Aucun élément.'}</p>
    </div>
  );
  return <>{children}</>;
}

export function Timeline({ items }: { items: { title: string; sub?: string; at?: string; state: 'done' | 'now' | 'todo' }[] }) {
  return (
    <ol className="relative space-y-4 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-[#DCE2EE]">
      {items.map((it, i) => (
        <li key={i} className="relative">
          <span className={cn('absolute -left-6 top-[3px] h-[15px] w-[15px] rounded-full border-2 bg-white', it.state === 'done' ? 'border-[#1A56C4] bg-[#1A56C4]' : it.state === 'now' ? 'border-[#D91A2A] shadow-[0_0_0_3px_rgba(217,26,42,.15)]' : 'border-[#CBD3E1]')} />
          <div className="flex items-baseline justify-between gap-3">
            <p className={cn('text-[13px] font-semibold', it.state === 'todo' ? 'text-[#8A96AE]' : 'text-[#09183A]')}>{it.title}</p>
            <span className="shrink-0 text-[11.5px] tabular-nums text-[#5E6B86]">{it.at ?? '—'}</span>
          </div>
          {it.sub && <p className="text-[12px] text-[#5E6B86]">{it.sub}</p>}
        </li>
      ))}
    </ol>
  );
}

export function Notice({ tone = 'blue', children, action }: { tone?: 'blue' | 'red' | 'amber' | 'green'; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className={cn('flex flex-col gap-3 rounded-lg border px-4 py-3 text-[13px] sm:flex-row sm:items-center sm:justify-between',
      tone === 'blue' && 'border-[#C9DAF8] bg-[#F1F6FE] text-[#163E8C]', tone === 'red' && 'border-[#F5C2C7] bg-[#FDF2F3] text-[#8F1019]',
      tone === 'amber' && 'border-[#F7D8A8] bg-[#FFF8EC] text-[#8A4A05]', tone === 'green' && 'border-[#BDE5D1] bg-[#EFFAF4] text-[#0B5E3A]')}>
      <div className="min-w-0">{children}</div>
      {action && <div className="flex shrink-0 gap-2">{action}</div>}
    </div>
  );
}

export const Mono = ({ children, className }: { children: React.ReactNode; className?: string }) => <span className={cn('font-mono text-[12.5px] tabular-nums', className)}>{children}</span>;
