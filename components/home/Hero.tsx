import Link from 'next/link';
import { ArrowRight, Truck, Package, Wrench, Mountain, Landmark, Globe2 } from 'lucide-react';

const NODES = [
  { icon: Truck, label: 'Véhicules', href: '/solutions/vehicules/' },
  { icon: Landmark, label: 'Financement', href: '/solutions/financement/' },
  { icon: Package, label: "Pièces d'origine", href: '/solutions/pieces-services/' },
  { icon: Wrench, label: 'Maintenance', href: '/solutions/maintenance/' },
  { icon: Mountain, label: 'Agrégats RAZEL', href: '/solutions/agregats/' },
  { icon: Globe2, label: 'Négoce', href: '/solutions/negoce/' },
];

export function Hero() {
  const R = 46; // % radius of the orbit
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      {/* photo */}
      <div className="absolute inset-y-0 right-0 w-full overflow-hidden lg:w-[62%]">
        <picture data-parallax="0.1" className="absolute -inset-y-[12%] inset-x-0 block">
          <source media="(max-width: 800px)" srcSet="/images/hohan-8x4-800.webp" />
          <img src="/images/hohan-8x4-1500.webp" alt="Camion benne SINOTRUK HOHAN 8x4 au dépôt" className="anim-kenburns h-full w-full object-cover object-[60%_45%]" fetchPriority="high" />
        </picture>
        <div className="absolute inset-0 bg-navy-950/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/30" />
      </div>

      <div className="wrap relative grid min-h-[calc(100svh-113px)] items-center gap-10 py-20 lg:min-h-[680px] lg:grid-cols-[1.05fr_1fr]">
        <div className="max-w-xl">
          <p className="eyebrow anim-rise">Douala · Cameroun · depuis 2003</p>
          <h1 className="h1 mt-6 text-white">
            <span className="block overflow-hidden pb-[0.06em]"><span className="anim-mask block" style={{ ['--d' as string]: '80ms' }}>Équiper. Soutenir.</span></span>
            <span className="block overflow-hidden pb-[0.06em]"><span className="anim-mask block" style={{ ['--d' as string]: '160ms' }}>Faire avancer</span></span>
            <span className="block overflow-hidden pb-[0.06em]"><span className="anim-mask block" style={{ ['--d' as string]: '240ms' }}>vos opérations<span className="text-red">.</span></span></span>
          </h1>
          <p className="anim-rise mt-6 text-[17px] leading-relaxed text-white/75 md:text-lg" style={{ ['--d' as string]: '360ms' }}>
            Camions SINOTRUK et Mercedes-Benz, pièces d&apos;origine, maintenance, agrégats RAZEL et financement. Un seul partenaire pour vos chantiers, vos flottes et vos approvisionnements.
          </p>
          <div className="anim-rise mt-10 flex flex-wrap gap-3" style={{ ['--d' as string]: '460ms' }}>
            <Link href="/contact/#devis" className="btn-primary">Demander un devis <ArrowRight className="h-4 w-4" /></Link>
            <Link href="#solutions" className="btn-ghost-light">Découvrir nos solutions</Link>
          </div>
        </div>

        {/* orbit of activities */}
        <div className="relative mx-auto hidden aspect-square w-full max-w-[460px] lg:block" aria-label="Nos six métiers">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
            <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth=".25" />
            <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,.55)" strokeWidth=".35" strokeDasharray="1.2 2.8" className="dash-flow" />
            <g style={{ transformOrigin: '50px 50px', animation: 'spin-slow 24s linear infinite' }}>
              <circle cx="50" cy={50 - R} r=".9" fill="#D91A2A" />
            </g>
            <g style={{ transformOrigin: '50px 50px', animation: 'spin-slow 36s linear infinite reverse' }}>
              <circle cx="50" cy={50 + R} r=".7" fill="#fff" />
            </g>
          </svg>
          <div className="anim-fade absolute inset-[30%] grid place-items-center rounded-full border border-white/15 bg-navy-950/60 text-center backdrop-blur" style={{ ['--d' as string]: '300ms' }}>
            <div>
              <div className="font-display text-[34px] font-semibold leading-none tracking-[-0.03em]">1</div>
              <div className="mt-1 px-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/70">partenaire,<br />6 métiers</div>
            </div>
          </div>
          {NODES.map((n, i) => {
            const a = (i / NODES.length) * Math.PI * 2 - Math.PI / 2;
            const x = 50 + R * Math.cos(a), y = 50 + R * Math.sin(a);
            return (
              <Link
                key={n.label}
                href={n.href}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <span className="anim-rise flex flex-col items-center gap-2" style={{ ['--d' as string]: `${500 + i * 110}ms` }}>
                  <span className="grid h-14 w-14 place-items-center rounded-full border border-white/25 bg-navy-900/90 backdrop-blur transition duration-300 group-hover:scale-110 group-hover:border-red group-hover:bg-red">
                    <n.icon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <span className="whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.12em] text-white/85">{n.label}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
