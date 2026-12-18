import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock, MapPin, Phone, Warehouse } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHead, d } from '@/components/ui/Blocks';
import { NetworkMap } from '@/components/ui/NetworkMap';
import { FinalCta } from '@/components/home/Sections';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Notre réseau — siège de Ngodi Akwa et dépôt de Yassa, Douala',
  description: 'Siège et magasin de pièces à Ngodi Akwa, dépôt d’agrégats à Yassa (ouverture avril 2026). Depuis Douala, au service de tout le Cameroun.',
};

const SITES = [
  { icon: MapPin, t: 'Siège & magasin de pièces', place: 'Ngodi Akwa, Douala', items: ['Accueil clients et devis', "Magasin de pièces d'origine", 'Vente de véhicules et financement', 'Rendez-vous de maintenance'] },
  { icon: Warehouse, t: "Dépôt d'agrégats", place: 'Yassa, Douala · ouverture avril 2026', items: ['Agrégats RAZEL disponibles sur place', 'Gravier et sable de carrière', 'Enlèvement ou départ des livraisons'] },
];

export default function Reseau() {
  return (
    <>
      <PageHero crumbs={[['Réseau']]} eyebrow="Notre réseau" title={<>Depuis Douala,<br />partout au Cameroun</>} lead="Notre siège et notre nouveau dépôt sont à Douala, premier pôle logistique du pays, au départ des grands axes vers vos chantiers." />

      <section className="bg-navy-950 text-white">
        <div className="wrap section grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <SectionHead light eyebrow="Notre présence" title="Deux sites, un seul service" lead="Le siège de Ngodi Akwa réunit la vente, les pièces et le service client. Le dépôt de Yassa approvisionne les chantiers en agrégats RAZEL." />
          <div data-reveal style={d(150)} className="mx-auto aspect-[420/400] w-full max-w-[560px]"><NetworkMap /></div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-2">
          {SITES.map((s, i) => (
            <div key={s.t} data-reveal style={d(i * 100)} className="bg-white p-8 md:p-12">
              <s.icon className="h-8 w-8 text-red" strokeWidth={1.4} />
              <h2 className="h3 mt-7 text-navy-900">{s.t}</h2>
              <p className="mt-2 text-[15px] text-ink-2">{s.place}</p>
              <ul className="mt-7 space-y-3 border-t border-line pt-7">
                {s.items.map((x) => <li key={x} className="flex gap-3 text-[15px] text-ink"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-red" />{x}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="wrap mt-10 grid gap-6 md:grid-cols-3">
          <div data-reveal className="flex gap-4"><Clock className="h-5 w-5 shrink-0 text-red" /><div><p className="font-semibold text-ink">Horaires</p><p className="text-[15px] text-ink-2">{SITE.hours}</p></div></div>
          <div data-reveal style={d(80)} className="flex gap-4"><Phone className="h-5 w-5 shrink-0 text-red" /><div><p className="font-semibold text-ink">Téléphone</p><a href={`tel:${SITE.phones[0].tel}`} className="text-[15px] text-ink-2 hover:text-red">(+237) {SITE.phones[0].label}</a></div></div>
          <div data-reveal style={d(160)}><Link href="/contact/" className="link-arrow">Toutes nos coordonnées <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
      </section>

      <FinalCta title="Venez nous rencontrer" text="Passez à Ngodi Akwa, ou envoyez-nous votre demande : nous vous répondons rapidement." />
    </>
  );
}
