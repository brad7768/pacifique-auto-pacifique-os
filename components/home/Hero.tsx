import Link from 'next/link';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { BRANDS } from '@/lib/content';

/**
 * Accueil : image plein écran, titre monumental, bandeau de repères.
 * Au défilement, l'image se resserre dans un cadre (« recul de caméra ») — voir [data-scrollfx] dans Motion.tsx.
 */
export function Hero() {
  const facts = [
    { k: 'Depuis', v: '2003' },
    { k: 'Métiers', v: '6' },
    { k: 'Marques', v: String(BRANDS.length) },
    { k: 'Clients', v: '500+' },
  ];
  return (
    <section data-scrollfx className="relative -mt-[76px] h-[calc(100svh-36px)] min-h-[640px] bg-navy-950 text-white">
      {/* image cadrée qui se resserre au défilement */}
      <div className="hero-frame absolute inset-0 overflow-hidden">
        <picture className="hero-photo absolute inset-0 block">
          <source media="(max-width: 800px)" srcSet="/images/stock/hero-howo-900.webp" />
          <img src="/images/stock/hero-howo.webp" alt="Camion benne SINOTRUK HOWO" className="anim-kenburns h-full w-full object-cover object-[60%_55%]" fetchPriority="high" />
        </picture>
        <div className="absolute inset-0 bg-navy-950/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-navy-950/60" />
        <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-navy-950/80 to-transparent" />
      </div>

      <div className="hero-copy wrap relative flex h-full flex-col justify-end pb-10 pt-[140px] md:pb-12">
        <p className="eyebrow anim-rise">Douala · Cameroun · depuis 2003</p>
        <h1 className="mt-6 font-display text-[clamp(46px,7.4vw,122px)] font-semibold leading-[0.9] tracking-[-0.045em]">
          <span className="block overflow-hidden pb-[0.04em]"><span className="anim-mask block" style={{ ['--d' as string]: '120ms' }}>Du camion au chantier,</span></span>
          <span className="block overflow-hidden pb-[0.06em]"><span className="anim-mask block" style={{ ['--d' as string]: '240ms' }}>un seul partenaire<span className="text-red">.</span></span></span>
        </h1>

        <div className="mt-10 grid gap-8 border-t border-white/15 pt-8 md:grid-cols-[1.2fr_1fr] md:items-end lg:grid-cols-[1fr_auto_auto]">
          <p className="anim-rise max-w-md text-[16px] leading-relaxed text-white/75 md:text-[17px]" style={{ ['--d' as string]: '420ms' }}>
            Gravier, gravats et sable livrés sur vos chantiers. Pièces de rechange pour camions et voitures. Camions neufs, maintenance et financement.
          </p>
          <dl className="anim-rise hidden grid-cols-4 gap-10 lg:grid" style={{ ['--d' as string]: '520ms' }}>
            {facts.map((f) => (
              <div key={f.k}>
                <dt className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/50">{f.k}</dt>
                <dd className="mt-1 font-display text-[34px] font-semibold leading-none tracking-[-0.03em]">{f.v}</dd>
              </div>
            ))}
          </dl>
          <div className="anim-rise flex flex-wrap gap-3 md:justify-end" style={{ ['--d' as string]: '600ms' }}>
            <Link href="#questionnaire" className="btn-primary">Décrire mon besoin <ArrowRight className="h-4 w-4" /></Link>
            <Link href="#solutions" aria-label="Découvrir nos solutions" className="btn-ghost-light w-12 px-0"><ArrowDown className="h-4 w-4" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
