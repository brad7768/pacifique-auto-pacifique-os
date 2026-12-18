'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';

/** Illustrations générées pour le site (textures de synthèse), pas des photos de notre stock. */
const MATS = [
  { key: 'concasse', name: 'Gravier concassé', grains: ['5/16', '10/14', '10/15', '16/25'], use: 'Béton, dallages, voiries : un grain anguleux qui accroche le liant.' },
  { key: 'gros', name: 'Gros gravier', grains: ['0/31', 'Pierres', 'Sur demande'], use: 'Fondations, drainage et empierrement des pistes de chantier.' },
  { key: 'sablefin', name: 'Sable fin', grains: ['Sable de carrière'], use: 'Maçonnerie, enduits et béton : un sable régulier, sans impuretés visibles.' },
  { key: 'sablemer', name: 'Sable de mer', grains: ['Sur demande'], use: 'Remblais et travaux spécifiques, livré selon vos quantités.' },
];

export function Materials() {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const prog = Math.min(0.9999, Math.max(0, -r.top / (el.offsetHeight - window.innerHeight)));
      setP(prog); setI(Math.floor(prog * MATS.length));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  const m = MATS[i];
  return (
    <section ref={ref} className="relative bg-navy-950 text-white" style={{ height: `${MATS.length * 90 + 10}vh` }} aria-label="Nos matériaux">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {MATS.map((x, k) => (
          <picture key={x.key} className={cn('absolute inset-0 block transition-[opacity,transform] duration-[1400ms] ease-out', k === i ? 'scale-100 opacity-100' : 'scale-[1.08] opacity-0')}>
            <source media="(max-width: 800px)" srcSet={`/images/materiaux/${x.key}-800.webp`} />
            <img src={`/images/materiaux/${x.key}.webp`} alt="" loading="lazy" className="h-full w-full object-cover" />
          </picture>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent" />

        <div className="wrap relative flex h-full flex-col justify-center gap-10 py-24 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow">Nos matériaux · 0{i + 1} / 0{MATS.length}</p>
            <h2 key={m.key} className="anim-clip mt-6 font-display text-[clamp(52px,8vw,128px)] font-semibold leading-[0.9] tracking-[-0.045em]">{m.name}<span className="text-red">.</span></h2>
            <p key={`${m.key}-u`} className="anim-rise mt-6 max-w-md text-[17px] leading-relaxed text-white/75">{m.use}</p>
            <div key={`${m.key}-g`} className="anim-rise mt-8 flex flex-wrap gap-2" style={{ ['--d' as string]: '120ms' }}>
              {m.grains.map((g) => <span key={g} className="rounded-md border border-white/25 bg-navy-950/40 px-4 py-2 font-display text-[20px] font-semibold tracking-[-0.02em] backdrop-blur">{g}</span>)}
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link href="#questionnaire" className="btn-primary">Commander <ArrowRight className="h-4 w-4" /></Link>
              <span className="text-[14px] text-white/60">1 tonne achetée = 1 tonne livrée</span>
            </div>
          </div>
          <ol className="hidden w-[260px] space-y-1 lg:block">
            {MATS.map((x, k) => (
              <li key={x.key} className={cn('flex items-center gap-4 border-l-2 py-3 pl-5 transition-colors duration-500', k === i ? 'border-red text-white' : 'border-white/15 text-white/40')}>
                <span className="font-display text-[13px] tabular-nums">0{k + 1}</span>
                <span className="text-[16px] font-medium">{x.name}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10"><div className="h-full bg-red" style={{ width: `${p * 100}%` }} /></div>
        <p className="absolute bottom-4 right-5 text-[11px] text-white/35">Illustrations non contractuelles</p>
      </div>
    </section>
  );
}
