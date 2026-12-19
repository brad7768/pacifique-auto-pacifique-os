import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHead, d } from '@/components/ui/Blocks';
import { Stats, FinalCta } from '@/components/home/Sections';
import { INDUSTRIES } from '@/lib/industries';

export const metadata: Metadata = {
  title: 'Projets & références — FCC, BCC, LBR et chantiers d’envergure au Cameroun',
  description: "Ils nous font confiance : FCC, BCC, LBR et de nombreux chantiers d'envergure au Cameroun. Découvrez comment Pacifique Auto accompagne ses clients.",
};

const REFS = ['FCC', 'BCC', 'LBR'];

const HOW = [
  { t: 'Approvisionner un chantier', d: 'Agrégats RAZEL livrés par nos camions, au bon calibre et au bon tonnage, au rythme du planning.' },
  { t: 'Équiper une flotte', d: 'Camions neufs, financement Alios Finance et mise en service, avec un seul interlocuteur.' },
  { t: 'Garder les camions en route', d: "Pièces d'origine en stock et maintenance par des techniciens qualifiés pour limiter les arrêts." },
];

export default function Projets() {
  return (
    <>
      <PageHero crumbs={[['Projets']]} eyebrow="Projets & références" title={<>Ils nous font<br />confiance</>} lead="Des entreprises du BTP et de nombreux chantiers d'envergure à travers le Cameroun s'appuient sur Pacifique Auto pour leurs véhicules, leurs pièces et leurs matériaux." />

      <section className="section bg-white">
        <div className="wrap">
          <SectionHead eyebrow="Références clients" title="Des partenaires exigeants" lead="Parmi nos clients : FCC, BCC, LBR, et de nombreux chantiers d'envergure au Cameroun." />
          <div className="mt-14 grid grid-cols-3 gap-px overflow-hidden rounded-md border border-line bg-line">
            {REFS.map((r, i) => (
              <div key={r} data-reveal style={d(i * 90)} className="grid place-items-center bg-white py-14 md:py-20">
                <span className="font-display text-[40px] font-semibold tracking-[0.08em] text-navy-900 md:text-[64px]">{r}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Stats />

      <section className="section bg-paper">
        <div className="wrap">
          <SectionHead eyebrow="Notre rôle sur vos projets" title="Ce que nous faisons pour nos clients" />
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {HOW.map((h, i) => (
              <li key={h.t} data-reveal style={d(i * 90)} className="border-t-2 border-navy-900 pt-6">
                <span className="font-display text-[15px] font-semibold text-red">0{i + 1}</span>
                <h3 className="h3 mt-4 text-navy-900">{h.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{h.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <SectionHead eyebrow="Par secteur" title="Les secteurs que nous servons" />
          <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-3">
            {INDUSTRIES.map((ind, i) => (
              <Link key={ind.slug} href={`/industries/${ind.slug}/`} data-reveal style={d(i * 90)} className="group flex items-center justify-between gap-4 bg-white p-8 transition-colors duration-500 hover:bg-navy-900">
                <span className="flex items-center gap-4"><ind.icon className="h-7 w-7 text-red" strokeWidth={1.4} /><span className="h3 text-navy-900 transition-colors duration-500 group-hover:text-white">{ind.name}</span></span>
                <ArrowRight className="h-5 w-5 text-ink-3 transition duration-500 group-hover:translate-x-1 group-hover:text-white" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCta title="Votre projet est le prochain" text="Chantier, flotte ou approvisionnement : parlons de ce dont vous avez besoin." />
    </>
  );
}
