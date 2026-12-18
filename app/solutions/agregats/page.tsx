import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Scale, Truck, Warehouse, Mountain } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Features, Steps, FaqSection, RelatedServices, SectionHead, d } from '@/components/ui/Blocks';
import { FinalCta } from '@/components/home/Sections';

export const metadata: Metadata = {
  title: 'Agrégats RAZEL à Douala — gravier et sable de carrière',
  description: 'Gravier 5/16, 16/25, 0/31, 10/15, 10/14 et sable de carrière produits par RAZEL. 1 tonne achetée = 1 tonne livrée. Enlèvement à la carrière ou livraison sur chantier. Dépôt de Yassa, Douala.',
};

const GRAINS = [
  { g: '5/16', u: 'Gravier' }, { g: '16/25', u: 'Gravier' }, { g: '0/31', u: 'Grave' },
  { g: '10/15', u: 'Gravier' }, { g: '10/14', u: 'Gravier' }, { g: 'Gravats', u: 'Remblai' }, { g: 'Sable', u: 'De carrière' },
];

export default function Agregats() {
  return (
    <>
      <PageHero
        crumbs={[['Solutions', '/solutions/'], ['Agrégats RAZEL']]}
        eyebrow="Agrégats RAZEL"
        title={<>1 tonne achetée.<br /><span className="text-red">1 tonne livrée.</span></>}
        lead="Nous achetons, revendons et livrons gravier, gravats et sable de carrière, dont les agrégats produits par RAZEL. Enlèvement direct à la carrière ou livraison sur votre chantier par nos camions, sans tricherie sur le tonnage."
      >
        <Link href="/contact/?service=agregats#devis" className="btn-primary">Commander des agrégats <ArrowRight className="h-4 w-4" /></Link>
        <Link href="#granulometries" className="btn-ghost-light">Voir les granulométries</Link>
      </PageHero>

      <section id="granulometries" className="section scroll-mt-24 bg-white">
        <div className="wrap">
          <SectionHead eyebrow="Granulométries disponibles" title="Le bon calibre pour chaque ouvrage" lead="Indiquez-nous l'usage prévu (béton, fondation, voirie, remblai) : nous vous conseillons le calibre adapté." />
          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-4 lg:grid-cols-7">
            {GRAINS.map((x, i) => (
              <div key={x.g} data-reveal style={d(i * 70)} className="bg-white px-6 py-10 text-center">
                <p className="font-display text-[44px] font-semibold leading-none tracking-[-0.04em] text-navy-900">{x.g}</p>
                <p className="mt-3 text-[13px] font-medium uppercase tracking-[0.14em] text-ink-3">{x.u}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Features
        eyebrow="Pourquoi nous"
        title="La transparence, tonne après tonne"
        items={[
          { icon: Scale, t: 'Tonnage honnête', d: '1 tonne achetée = 1 tonne livrée. Aucun compromis sur le tonnage : c’est notre engagement.' },
          { icon: Mountain, t: 'Qualité RAZEL', d: 'Des agrégats produits exclusivement par RAZEL, pour des matériaux réguliers et fiables.' },
          { icon: Truck, t: 'Livré sur chantier', d: 'Livraison par nos propres camions, ou enlèvement direct à la carrière.' },
          { icon: Warehouse, t: 'Dépôt de Yassa', d: 'Notre dépôt de Yassa, à Douala, ouvre en avril 2026 avec des agrégats disponibles sur place.' },
        ]}
      />

      <Steps
        eyebrow="Comment commander"
        title="Du devis à la livraison"
        items={[
          { t: 'Votre besoin', d: 'Calibre, quantité en tonnes et adresse du chantier.' },
          { t: 'Devis', d: 'Nous vous envoyons un prix clair, livraison comprise ou au départ de la carrière.' },
          { t: 'Livraison', d: 'Nos camions livrent votre chantier, ou vous enlevez à la carrière.' },
        ]}
      />

      <FaqSection items={[
        { q: 'Que veut dire « 1 tonne achetée = 1 tonne livrée » ?', a: "Vous recevez exactement le tonnage que vous payez. Pas de camion à moitié rempli, pas de tricherie sur le poids." },
        { q: 'Livrez-vous partout ?', a: 'Nous livrons les chantiers avec nos propres camions. Indiquez-nous l’adresse du chantier dans votre demande et nous confirmons la livraison et son prix.' },
        { q: 'Puis-je enlever moi-même ?', a: 'Oui, l’enlèvement direct à la carrière est possible. Le dépôt de Yassa (Douala) ouvre en avril 2026.' },
        { q: 'Qui sont vos clients ?', a: "Des entreprises du BTP comme FCC, BCC et LBR, et de nombreux chantiers d'envergure au Cameroun." },
      ]} />

      <RelatedServices keys={['vehicules', 'maintenance', 'financement']} />
      <FinalCta title="Besoin de gravier ou de sable ?" text="Calibre, quantité, chantier : envoyez-nous votre besoin et recevez un devis clair." />
    </>
  );
}
