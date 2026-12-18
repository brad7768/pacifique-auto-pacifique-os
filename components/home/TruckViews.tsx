'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';

/** Porteur benne 8×4 dessiné au trait, révélé sous plusieurs angles au défilement. Illustration, pas une photo. */
const P = { pathLength: 1, className: 'draw-path' } as const;

function Wheel({ x, y = 292, r = 36 }: { x: number; y?: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} {...P} />
      <circle cx={x} cy={y} r={r * 0.62} {...P} />
      <circle cx={x} cy={y} r={r * 0.2} {...P} className="draw-path accent" />
      {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={x} cy={y - r * 0.42} r={2} {...P} transform={`rotate(${i * 36} ${x} ${y})`} />)}
    </g>
  );
}

const Side = () => (
  <svg viewBox="80 40 750 310" className="h-full w-full" role="img" aria-label="Vue de profil d'un porteur benne 8×4">
    <path d="M20 330 H800" {...P} className="draw-path faint" />
    {/* benne */}
    <path d="M110 120 L600 120 L600 238 L150 238 L110 200 Z" {...P} />
    <path d="M110 120 L96 112 M600 120 L612 110 L612 238" {...P} />
    {[180, 250, 320, 390, 460, 530].map((x) => <path key={x} d={`M${x} 120 V238`} {...P} className="draw-path faint" />)}
    <path d="M140 150 H580" {...P} className="draw-path faint" />
    {/* vérin */}
    <path d="M590 238 L560 160" {...P} className="draw-path accent" />
    {/* châssis */}
    <path d="M100 246 H790 M100 262 H790" {...P} />
    {/* cabine */}
    <path d="M630 250 L630 86 Q632 66 654 62 L760 62 Q782 64 786 92 L796 196 L796 250 Z" {...P} />
    <path d="M648 80 H748 Q766 82 770 104 L776 150 H648 Z" {...P} />
    <path d="M700 80 V150" {...P} className="draw-path faint" />
    <path d="M640 168 H796 M640 190 H796" {...P} className="draw-path faint" />
    <path d="M786 210 H806 V246 H786" {...P} />
    <path d="M790 120 L812 116 L812 160 L790 162" {...P} />
    <path d="M612 250 L612 54 M604 54 H620" {...P} className="draw-path accent" />
    {/* garde-boue */}
    {[[170, 250], [610, 700]].map(([a, b]) => <path key={a} d={`M${a - 52} 262 Q${(a + b) / 2} 214 ${b + 52} 262`} {...P} />)}
    <Wheel x={170} /><Wheel x={250} /><Wheel x={610} /><Wheel x={700} />
    <path d="M330 270 H520 V300 H330 Z" {...P} className="draw-path faint" />
  </svg>
);

const Front = () => (
  <svg viewBox="150 30 520 340" className="h-full w-full" role="img" aria-label="Vue de face d'un porteur benne 8×4">
    <path d="M20 340 H800" {...P} className="draw-path faint" />
    <path d="M270 300 L270 70 Q272 46 300 42 L520 42 Q548 46 550 70 L550 300 Z" {...P} />
    <path d="M290 64 H530 L536 150 H284 Z" {...P} />
    <path d="M410 64 V150" {...P} className="draw-path faint" />
    <path d="M300 172 H520 V236 H300 Z" {...P} />
    {[186, 200, 214, 228].map((y) => <path key={y} d={`M312 ${y} H508`} {...P} className="draw-path faint" />)}
    <path d="M380 196 L410 180 L440 196 L410 212 Z" {...P} className="draw-path accent" />
    <path d="M282 246 H338 V270 H282 Z M482 246 H538 V270 H482 Z" {...P} className="draw-path accent" />
    <path d="M250 276 H570 V304 H250 Z" {...P} />
    <path d="M250 112 L226 108 L226 170 L250 168 M570 112 L594 108 L594 170 L570 168" {...P} />
    {[[230, 268], [552, 590]].map(([a, b]) => <path key={a} d={`M${a} 300 H${b} V346 Q${(a + b) / 2} 356 ${a} 346 Z`} {...P} />)}
    {[[230, 268], [552, 590]].map(([a, b]) => [0, 1, 2, 3].map((k) => <path key={`${a}${k}`} d={`M${a + 4} ${310 + k * 9} H${b - 4}`} {...P} className="draw-path faint" />))}
  </svg>
);

const Cabin = () => (
  <svg viewBox="40 0 740 380" className="h-full w-full" role="img" aria-label="Intérieur de cabine">
    <path d="M60 40 Q410 0 760 40 L720 190 Q410 160 100 190 Z" {...P} />
    <path d="M410 18 V176" {...P} className="draw-path faint" />
    <path d="M80 200 Q410 168 740 200 L760 260 Q410 230 60 260 Z" {...P} />
    {[300, 350, 470, 520].map((x) => <circle key={x} cx={x} cy={222} r={14} {...P} />)}
    {[300, 350, 470, 520].map((x) => <path key={`n${x}`} d={`M${x} 222 L${x + 8} 214`} {...P} className="draw-path accent" />)}
    <circle cx={260} cy={300} r={70} {...P} />
    <circle cx={260} cy={300} r={18} {...P} className="draw-path accent" />
    <path d="M190 300 H242 M278 300 H330 M260 318 V370" {...P} />
    <path d="M560 250 L600 340 M640 236 L660 330" {...P} />
    <rect x={590} y={208} width={90} height={22} rx={4} {...P} />
    <path d="M110 270 Q130 340 100 360 M720 270 Q690 340 720 360" {...P} className="draw-path faint" />
  </svg>
);

const VIEWS = [
  { key: 'profil', name: 'Profil', t: 'Porteur benne 8×4', d: 'Quatre essieux, dont deux directeurs : la configuration des chantiers exigeants et du transport de matériaux.', el: <Side /> },
  { key: 'face', name: 'Face', t: 'Robuste de face', d: 'Calandre, optiques et pare-chocs pensés pour le terrain. Pièces d’origine disponibles à Douala.', el: <Front /> },
  { key: 'cabine', name: 'Cabine', t: 'Un poste de travail', d: 'Une cabine conçue pour les longues journées : tableau de bord lisible, commandes à portée de main.', el: <Cabin /> },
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
    <section ref={ref} className="relative bg-paper" style={{ height: `${VIEWS.length * 90 + 10}vh` }} aria-label="Nos camions">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div aria-hidden className="absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,#E2E8F0_1px,transparent_1px),linear-gradient(to_bottom,#E2E8F0_1px,transparent_1px)] [background-size:48px_48px]" />
        <div className="wrap relative grid w-full gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="eyebrow">Véhicules · vue {i + 1} / {VIEWS.length}</p>
            <h2 key={v.key} className="anim-clip mt-6 font-display text-[clamp(42px,5.6vw,88px)] font-semibold leading-[0.95] tracking-[-0.04em] text-navy-900">{v.t}<span className="text-red">.</span></h2>
            <p key={`${v.key}-d`} className="anim-rise mt-6 max-w-md text-[17px] leading-relaxed text-ink-2">{v.d}</p>
            <div className="mt-8 flex gap-2">
              {VIEWS.map((x, k) => <span key={x.key} className={cn('rounded-full border px-4 py-1.5 text-[13px] transition-colors duration-500', k === i ? 'border-navy-900 bg-navy-900 text-white' : 'border-line text-ink-3')}>{x.name}</span>)}
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link href="/solutions/vehicules/" className="btn-primary">Voir les véhicules <ArrowRight className="h-4 w-4" /></Link>
              <span className="text-[13px] text-ink-3">SINOTRUK HOHAN 8×4 · livré via CFAO Mobility</span>
            </div>
          </div>
          <div key={v.key} className="truck-draw aspect-[16/8] w-full text-navy-900">{v.el}</div>
        </div>
        <p className="absolute bottom-4 right-5 text-[11px] text-ink-3">Illustration au trait, non contractuelle</p>
      </div>
    </section>
  );
}
