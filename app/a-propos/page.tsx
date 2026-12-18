import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Eye, HandHeart, ShieldCheck, Target } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHead, Features, d } from '@/components/ui/Blocks';
import { Stats, Brands, FinalCta } from '@/components/home/Sections';

export const metadata: Metadata = {
  title: 'À propos — Pacifique Auto, depuis 2003 à Douala',
  description: "Fondée en 2003 à Douala et toujours dirigée par son fondateur, Pacifique Auto SARL s'appuie sur plus de 30 ans d'expertise en mécanique lourde et en logistique.",
};

const TIMELINE = [
  { y: 'Avant 2003', t: "L'expertise du fondateur", d: "Notre fondateur bâtit plus de 30 ans d'expérience en mécanique lourde et en logistique internationale." },
  { y: '2003', t: 'Création de Pacifique Auto', d: 'Pacifique Auto SARL voit le jour à Douala, avec une conviction simple : servir les professionnels avec sérieux et transparence.' },
  { y: 'Au fil des années', t: 'Six métiers complémentaires', d: "Négoce international, vente de camions, pièces d'origine, maintenance, agrégats RAZEL et financement avec Alios Finance." },
  { y: 'Avril 2026', t: 'Dépôt de Yassa', d: "Ouverture de notre dépôt d'agrégats à Yassa, Douala, pour servir les chantiers encore plus vite." },
];

export default function APropos() {
  return (
    <>
      <PageHero crumbs={[['À propos']]} eyebrow="À propos" title={<>Depuis 2003,<br />la même exigence</>} lead="Fondée à Douala en 2003 et toujours dirigée par son fondateur, Pacifique Auto accompagne les professionnels du transport, du BTP et des mines avec des véhicules, des pièces, des matériaux et des services fiables." image={{ src: '/images/hohan-8x4-1500.webp', alt: 'Camion SINOTRUK HOHAN 8×4' }} />

      <section className="section bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div data-reveal>
            <p className="eyebrow">Notre histoire</p>
            <h2 className="h2 mt-4 text-navy-900">Une entreprise indépendante, fidèle à son fondateur</h2>
          </div>
          <div data-reveal style={d(120)} className="space-y-6">
            <p className="lead">Pacifique Auto est née en 2003 de plus de 30 ans d&apos;expérience de son fondateur en mécanique lourde et en logistique. Elle n&apos;a jamais changé de mains : c&apos;est toujours lui qui la dirige, avec la même exigence.</p>
            <p className="lead">Cette continuité a une conséquence très concrète pour nos clients : des engagements tenus dans la durée, et une seule promesse, « L&apos;excellence à votre service ».</p>
          </div>
        </div>
      </section>

      <Stats />

      <section className="section bg-paper">
        <div className="wrap">
          <SectionHead eyebrow="Repères" title="Notre parcours" />
          <ol className="relative mt-14 border-l border-line pl-8 md:pl-12">
            {TIMELINE.map((s, i) => (
              <li key={s.y} data-reveal style={d(i * 90)} className="relative pb-12 last:pb-0">
                <span className="absolute -left-[39px] top-1 h-[15px] w-[15px] rounded-full border-2 border-red bg-paper md:-left-[55px]" />
                <p className="font-display text-[15px] font-semibold uppercase tracking-[0.14em] text-red">{s.y}</p>
                <h3 className="h3 mt-2 text-navy-900">{s.t}</h3>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-2">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Features
        tone="white"
        eyebrow="Nos valeurs"
        title="Ce qui nous guide"
        items={[
          { icon: ShieldCheck, t: 'Transparence', d: '1 tonne achetée = 1 tonne livrée. Aucun compromis sur le tonnage, ni sur l’authenticité des pièces.' },
          { icon: Target, t: 'Expertise', d: 'Des techniciens formés aux standards Mercedes, SINOTRUK et CFAO Mobility.' },
          { icon: HandHeart, t: 'Proximité', d: 'Un seul interlocuteur à Douala, joignable du lundi au samedi.' },
          { icon: Eye, t: 'Vision', d: 'Investir pour nos clients, comme avec notre nouveau dépôt de Yassa.' },
        ]}
      />

      <Brands />
      <section className="bg-white pt-20">
        <div className="wrap flex flex-wrap gap-4">
          <Link href="/solutions/" className="btn-secondary">Découvrir nos solutions <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/projets/" className="btn-secondary">Nos références</Link>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
