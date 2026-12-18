import { cn } from '@/lib/cn';

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[3px] bg-red font-display text-[20px] font-extrabold tracking-tight text-white">PA</span>
      <span className="leading-none">
        <span className={cn('block whitespace-nowrap font-display text-[21px] font-bold uppercase tracking-[0.04em]', light ? 'text-white' : 'text-navy-900')}>
          Pacifique Auto
        </span>
        <span className={cn('mt-1 block whitespace-nowrap text-[9.5px] font-medium uppercase tracking-[0.2em]', light ? 'text-white/50' : 'text-ink-3')}>
          L&apos;excellence à votre service
        </span>
      </span>
    </span>
  );
}
