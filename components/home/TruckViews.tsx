'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';

/** Nos camions sous plusieurs angles, révélés au défilement (photos transmises par Pacifique Auto). */
const VIEWS = [
  { img: 'studio/howo-blanc-34', name: 'Benne', t: 'SINOTRUK HOWO, benne 6×4', d: 'Le camion benne que nous proposons en priorité pour les chantiers et le transport de matériaux.' },
  { img: 'studio/howo-jaune-face', name: 'Face', t: 'Une calandre qui s’impose', d: 'Optiques, pare-chocs et calandre : des pièces d’origine disponibles chez nous à Douala.' },
  { img: 'studio/shacman-orange-34', name: '8×4', t: 'Aussi en 8×4', d: 'SHACMAN F3000 et HOWO à quatre essieux pour les charges les plus lourdes.' },
  { img: 'studio/faw-jh6-profil', name: 'Tracteur', t: 'Tracteurs routiers 6×4', d: 'SITRAK, HOHAN N7, HOWO et FAW JH6 : des têtes de tracteur pour vos semi-remorques.' },
  { img: 'studio/liugong-856h-profil', name: 'Engins', t: 'Et les engins du chantier', d: 'Chargeuses LiuGong, SDLG et SHANTUI pour charger vos agrégats.' },
];

export function TruckViews() {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const prog = Math.min(0.9999, Math.max(0, -r.top / (el.offsetHeight - window.innerHeight)));
      setI(Math.floor(prog * VIEWS.length));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const v = VIEWS[i];
  return (
    <section ref={ref} className="relative bg-navy-950 text-white" style={{ height: `${VIEWS.length * 85 + 15}vh` }} aria-label="Nos camions">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="wrap relative grid w-full gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
          <div className="order-2 lg:order-1">
            <p className="eyebrow">Véhicules · {i + 1} / {VIEWS.length}</p>
            <h2 key={v.t} className="anim-clip mt-6 font-display text-[clamp(36px,4.6vw,72px)] font-semibold leading-[0.98] tracking-[-0.04em]">{v.t}<span className="text-red">.</span></h2>
            <p key={`${v.t}-d`} className="anim-rise mt-5 max-w-md text-[16px] leading-relaxed text-white/70 md:text-[17px]">{v.d}</p>
            <div className="mt-7 flex flex-wrap gap-2">
              {VIEWS.map((x, k) => <span key={x.name} className={cn('rounded-full border px-4 py-1.5 text-[13px] transition-colors duration-500', k === i ? 'border-white bg-white text-navy-900' : 'border-white/20 text-white/50')}>{x.name}</span>)}
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link href="/solutions/vehicules/#stock" className="btn-primary">Voir nos camions <ArrowRight className="h-4 w-4" /></Link>
              <Link href="#questionnaire" className="text-[15px] text-white/75 underline-offset-4 hover:text-white hover:underline">Demander un prix</Link>
            </div>
          </div>
          <div className="relative order-1 aspect-[4/3] w-full overflow-hidden rounded-lg lg:order-2 lg:aspect-[3/2]">
            {VIEWS.map((x, k) => (
              <picture key={x.img} className={cn('absolute inset-0 block transition-[opacity,transform] duration-[1200ms] ease-out', k === i ? 'scale-100 opacity-100' : 'scale-[1.06] opacity-0')}>
                <source media="(max-width: 800px)" srcSet={`/images/stock/${x.img}-800.webp`} />
                <img src={`/images/stock/${x.img}.webp`} alt={x.t} loading="lazy" className="h-full w-full object-cover" />
              </picture>
            ))}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-950/60 to-transparent" />
            <div className="absolute bottom-0 left-0 h-[3px] bg-red transition-[width] duration-700" style={{ width: `${((i + 1) / VIEWS.length) * 100}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}
