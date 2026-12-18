import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/** Illustrations au trait (dessinées pour le site, pas des photos de stock). */
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

function Wheel({ lugs = 10, label }: { lugs?: number; label: string }) {
  const tread = Array.from({ length: 36 }, (_, i) => i * 10);
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" role="img" aria-label={label}>
      <g className="spin-wheel" style={{ transformOrigin: '60px 60px' }}>
        <circle cx="60" cy="60" r="55" {...S} strokeWidth={2.2} />
        <circle cx="60" cy="60" r="44" {...S} />
        {tread.map((a) => (
          <path key={a} d="M60 6 l3 0 l1.5 7 l-6 0 z" {...S} strokeWidth={1.1} transform={`rotate(${a} 60 60)`} />
        ))}
        {tread.filter((_, i) => i % 2).map((a) => (
          <path key={`g${a}`} d="M60 13 L60 17" {...S} strokeWidth={1} transform={`rotate(${a} 60 60)`} />
        ))}
        <circle cx="60" cy="60" r="32" {...S} />
        <circle cx="60" cy="60" r="12" {...S} />
        {Array.from({ length: lugs }, (_, i) => (
          <circle key={i} cx="60" cy="40" r="2.2" {...S} strokeWidth={1.2} transform={`rotate(${(360 / lugs) * i} 60 60)`} />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <path key={`h${i}`} d="M60 24 Q66 30 60 34 Q54 30 60 24" {...S} strokeWidth={1} transform={`rotate(${60 * i + 30} 60 60)`} />
        ))}
      </g>
    </svg>
  );
}

const Piston = () => (
  <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden><g {...S}>
    <rect x="34" y="14" width="52" height="40" rx="4" /><path d="M34 24h52M34 31h52M34 38h52" />
    <circle cx="60" cy="50" r="6" /><path d="M54 52 L46 96 h28 L66 52" /><circle cx="60" cy="98" r="14" /><circle cx="60" cy="98" r="6" />
  </g></svg>
);
const Headlight = () => (
  <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden><g {...S}>
    <path d="M14 40 Q20 26 40 26 H96 Q108 26 108 40 V80 Q108 94 96 94 H40 Q20 94 14 80 Z" />
    <circle cx="48" cy="60" r="18" /><circle cx="48" cy="60" r="8" /><circle cx="88" cy="60" r="11" /><circle cx="88" cy="60" r="4" />
    <path d="M20 86 H102" strokeWidth={1} />
  </g></svg>
);
const Bumper = () => (
  <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden><g {...S}>
    <path d="M6 46 H114 V70 Q114 78 106 78 H14 Q6 78 6 70 Z" /><path d="M6 56 H114" />
    <rect x="44" y="62" width="32" height="10" rx="2" /><rect x="12" y="62" width="16" height="8" rx="2" /><rect x="92" y="62" width="16" height="8" rx="2" />
    <path d="M16 46 V38 H34 V46 M86 46 V38 H104 V46" />
  </g></svg>
);
const BrakeDisc = () => (
  <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden><g {...S}>
    <circle cx="60" cy="60" r="48" /><circle cx="60" cy="60" r="22" /><circle cx="60" cy="60" r="8" />
    {Array.from({ length: 24 }, (_, i) => <circle key={i} cx="60" cy="22" r="1.4" strokeWidth={1} transform={`rotate(${i * 15} 60 60)`} />)}
    <path d="M86 20 Q112 40 108 72 L94 68 Q96 46 80 32 Z" />
  </g></svg>
);
const Filter = () => (
  <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden><g {...S}>
    <ellipse cx="60" cy="22" rx="30" ry="8" /><path d="M30 22 V96 Q60 108 90 96 V22" />
    {[34, 42, 50, 58, 66, 74, 82].map((x) => <path key={x} d={`M${x} 32 V96`} strokeWidth={1} />)}
    <ellipse cx="60" cy="22" rx="10" ry="3" />
  </g></svg>
);
const Turbo = () => (
  <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden><g {...S}>
    <circle cx="56" cy="60" r="34" /><circle cx="56" cy="60" r="10" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d="M56 50 Q70 40 66 28" transform={`rotate(${i * 45} 56 60)`} strokeWidth={1.2} />)}
    <path d="M86 46 H110 V74 H86" />
  </g></svg>
);
const Spring = () => (
  <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden><g {...S}>
    <path d="M8 50 Q60 34 112 50" strokeWidth={2} /><path d="M14 58 Q60 44 106 58" /><path d="M22 66 Q60 54 98 66" /><path d="M32 74 Q60 64 88 74" />
    <rect x="52" y="40" width="16" height="40" rx="2" /><circle cx="10" cy="50" r="5" /><circle cx="110" cy="50" r="5" />
  </g></svg>
);

const PARTS: { el: React.ReactNode; name: string; cat: string; wheel?: boolean }[] = [
  { el: <Wheel lugs={10} label="Roue poids lourd SINOTRUK" />, name: 'Roue SINOTRUK', cat: 'Poids lourd', wheel: true },
  { el: <Piston />, name: 'Piston & bielle', cat: 'Moteur' },
  { el: <Headlight />, name: 'Bloc optique', cat: 'Éclairage' },
  { el: <Filter />, name: 'Filtre', cat: 'Filtration' },
  { el: <Wheel lugs={8} label="Roue poids lourd Mercedes-Benz" />, name: 'Roue Mercedes-Benz', cat: 'Poids lourd', wheel: true },
  { el: <BrakeDisc />, name: 'Disque & étrier', cat: 'Freinage' },
  { el: <Bumper />, name: 'Pare-chocs', cat: 'Carrosserie' },
  { el: <Turbo />, name: 'Turbocompresseur', cat: 'Moteur' },
  { el: <Spring />, name: 'Lames de ressort', cat: 'Suspension' },
];

function Row({ reverse = false }: { reverse?: boolean }) {
  const list = reverse ? [...PARTS].reverse() : PARTS;
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <ul className={`marquee flex w-max gap-4 pr-4 ${reverse ? '[animation-direction:reverse]' : ''}`} style={{ animationDuration: '60s' }}>
        {[...list, ...list].map((p, i) => (
          <li key={i} aria-hidden={i >= list.length} className="group flex w-[210px] shrink-0 flex-col rounded-lg border border-white/10 bg-white/[0.03] p-6 transition-colors duration-500 hover:border-red/60 hover:bg-white/[0.06]">
            <div className="h-[110px] text-white/85 transition-colors duration-500 group-hover:text-white">{p.el}</div>
            <p className="mt-5 text-[15px] font-semibold text-white">{p.name}</p>
            <p className="text-[12px] uppercase tracking-[0.16em] text-white/45">{p.cat}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PartsLine() {
  return (
    <section className="bg-navy-950 py-24 text-white md:py-32">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div data-reveal>
          <p className="eyebrow">Pièces de rechange</p>
          <h2 className="mt-5 font-display text-[clamp(40px,5.6vw,84px)] font-semibold leading-[0.95] tracking-[-0.04em]">Du moteur au phare,<br />la bonne pièce<span className="text-red">.</span></h2>
        </div>
        <div data-reveal className="max-w-sm">
          <p className="text-[16px] leading-relaxed text-white/65">Pièces d&apos;origine pour camions et voitures, en stock à Douala : moteur, freinage, éclairage, carrosserie, suspension, roues.</p>
          <Link href="/solutions/pieces-services/" className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-white hover:text-red">Trouver une pièce <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
      <div className="mt-16 space-y-4">
        <Row />
        <Row reverse />
      </div>
      <p className="wrap mt-6 text-[12px] text-white/35">Illustrations non contractuelles.</p>
    </section>
  );
}
