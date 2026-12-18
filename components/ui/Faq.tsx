'use client';
import { useState } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/cn';

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((it, i) => (
        <div key={it.q}>
          <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-6 py-6 text-left">
            <span className="text-[17px] font-semibold text-navy-900">{it.q}</span>
            <Plus className={cn('h-5 w-5 shrink-0 text-red transition-transform duration-300', open === i && 'rotate-45')} />
          </button>
          <div className={cn('grid transition-[grid-template-rows] duration-500 ease-out', open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
            <div className="overflow-hidden"><p className="pb-6 pr-10 text-[15px] leading-relaxed text-ink-2">{it.a}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}
