import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHead, d } from '@/components/ui/Blocks';
import { FinalCta } from '@/components/home/Sections';
import { BRANDS } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Nos marques — SINOTRUK, Mercedes-Benz, Volvo, DAF, WABCO, MAHLE, RAZEL…',
  description: 'Distributeur et revendeur agréé de marques internationales de référence en transport lourd, pièces automobiles et agrégats de construction.',
};

const GROUPS: { title: string; cats: string[]; href: string; cta: string }[] = [
  { title: 'Camions et semi-remorques', cats: ['Camions', 'Semi-remorques', 'Distributeur'], href: '/solutions/vehicules/', cta: 'Voir les véhicules' },
  { title: 'Engins de chantier', cats: ['Engins'], href: '/solutions/vehicules/#stock', cta: 'Voir les engins' },
  { title: "Pièces d'origine", cats: ['Pièces', 'Essieux'], href: '/solutions/pieces-services/', cta: 'Trouver une pièce' },
  { title: 'Agrégats', cats: ['Agrégats'], href: '/solutions/agregats/', cta: 'Commander des agrégats' },
];

export default function Marques() {
  return (
    <>
      <PageHero crumbs={[['Marques']]} eyebrow="Nos marques" title={<>Des marques<br />de référence mondiale</>} lead="Distributeur et revendeur agréé de marques internationales de référence en transport lourd, pièces automobiles et agrégats de construction." />
      {GROUPS.map((g, gi) => {
        const list = BRANDS.filter((b) => g.cats.includes(b.cat));
        return (
          <section key={g.title} className={`section ${gi % 2 ? 'bg-white' : 'bg-paper'}`}>
            <div className="wrap">
              <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
                <SectionHead eyebrow={`0${gi + 1}`} title={g.title} />
                <Link data-reveal href={g.href} className="link-arrow">{g.cta} <ArrowRight className="h-4 w-4" /></Link>
              </div>
              <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-white md:grid-cols-3">
                {list.map((b, i) => (
                  <div key={b.name} data-reveal style={d((i % 3) * 80)} className="group flex min-h-[170px] flex-col justify-between bg-white p-7 shadow-[0_0_0_1px_#E2E8F0] transition-colors duration-500 hover:bg-navy-900 md:p-9">
                    <span className="font-display text-[20px] font-semibold uppercase leading-none tracking-[0.1em] text-navy-900 transition-colors duration-500 group-hover:text-white md:text-[24px]">{b.name}</span>
                    <span className="mt-6 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink-3 transition-colors duration-500 group-hover:text-white/60">{b.cat}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}
      <FinalCta title="Une marque, un modèle, une référence ?" text="Dites-nous ce que vous cherchez : nous vérifions la disponibilité et revenons vers vous." />
    </>
  );
}
