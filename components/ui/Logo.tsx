import { cn } from '@/lib/cn';

/** Logotype : nom seul, sans pictogramme. */
export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <span className={cn('block leading-none', className)}>
      <span className={cn('block whitespace-nowrap font-display text-[19px] font-semibold uppercase tracking-[0.16em] sm:text-[21px]', light ? 'text-white' : 'text-navy-900')}>
        Pacifique<span className="text-red"> </span>Auto
      </span>
      <span className={cn('mt-[7px] block whitespace-nowrap text-[9.5px] font-medium uppercase tracking-[0.26em] sm:text-[10px]', light ? 'text-white/55' : 'text-ink-3')}>
        L&apos;excellence à votre service
      </span>
    </span>
  );
}
