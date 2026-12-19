import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, FileText, Landmark, Truck, Wrench } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Faq } from '@/components/ui/Faq';
import { FinalCta } from '@/components/home/Sections';
import { StockGallery } from '@/components/ui/StockGallery';

export const metadata: Metadata = {
  title: 'Véhicules — camions SINOTRUK, Mercedes-Benz, Volvo, DAF',
  description: 'Camions neufs pour le BTP, les mines et la logistique : SINOTRUK HOHAN 8×4 porteur benne, Mercedes-Benz, Volvo, DAF, Renault Trucks. Financement Alios Finance 36 ou 48 mois.',
};

const d = (ms: number) => ({ ['--d' as string]: `${ms}ms` });

const LINEUP = [
  { brand: 'SINOTRUK', model: 'HOHAN 8×4 porteur benne', use: 'Chantiers, carrières, transport de matériaux', tag: 'Modèle phare' },
  { brand: 'Mercedes-Benz', model: 'Camions poids lourds', use: 'Transport lourd et chantiers' },
  { brand: 'Volvo', model: 'Camions poids lourds', use: 'Longue distance et logistique' },
  { brand: 'DAF', model: 'Camions poids lourds', use: 'Transport et distribution' },
  { brand: 'Renault Trucks', model: 'Camions poids lourds', use: 'Chantier et distribution' },
  { brand: 'Fruehauf', model: 'Semi-remorques', use: 'Plateaux, bennes et citernes' },
];

const STEPS = [
  { icon: FileText, t: 'Votre besoin', d: 'Usage, charge, terrain, nombre de véhicules : nous définissons ensemble la bonne configuration.' },
  { icon: Landmark, t: 'Devis & financement', d: 'Un devis clair, et si besoin un dossier de financement Alios Finance sur 36 ou 48 mois.' },
  { icon: Truck, t: 'Livraison', d: 'Véhicule neuf livré via CFAO Mobility et mis en service avec vous.' },
  { icon: Wrench, t: 'Suivi', d: "Pièces d'origine et maintenance par nos techniciens, pour la durée de vie du véhicule." },
];

export default function Vehicules() {
  return (
    <>
      <PageHero
        crumbs={[['Solutions', '/solutions/'], ['Véhicules']]}
        eyebrow="Véhicules"
        title={<>Des camions prêts<br />pour vos chantiers</>}
        lead="Poids lourds neufs sélectionnés pour les conditions du terrain africain, avec financement, pièces et maintenance assurés par la même équipe."
        image={{ src: '/images/stock/howo-blanc-34.webp', alt: 'SINOTRUK HOWO benne 6×4' }}
      >
        <Link href="/contact/?service=camion#devis" className="btn-primary">Demander un devis <ArrowRight className="h-4 w-4" /></Link>
        <Link href="#stock" className="btn-ghost-light">Voir nos camions</Link>
      </PageHero>

      {/* Flagship */}
      <section className="section bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center">
          <div data-reveal className="overflow-hidden rounded-md">
            <div className="relative aspect-[4/5] overflow-hidden"><img data-parallax="0.08" src="/images/hohan-8x4-portrait.webp" alt="Camion benne SINOTRUK HOHAN 8×4 blanc" className="absolute -inset-y-[6%] inset-x-0 h-[112%] w-full object-cover" loading="lazy" /></div>
          </div>
          <div data-reveal style={d(120)}>
            <p className="eyebrow">Modèle phare</p>
            <h2 className="h2 mt-4 text-navy-900">SINOTRUK HOHAN<br />8×4 porteur benne</h2>
            <p className="lead mt-6">Un porteur benne robuste, idéal pour les chantiers exigeants et le transport de matériaux. Livré via CFAO Mobility, entretenu par nos techniciens.</p>
            <ul className="mt-8 space-y-4">
              {['Configuration 8×4 porteur benne', 'Livraison et mise en service via CFAO Mobility', 'Financement Alios Finance sur 36 ou 48 mois', "Pièces d'origine et maintenance chez Pacifique Auto"].map((x) => (
                <li key={x} className="flex gap-3 text-[16px] text-ink"><Check className="mt-0.5 h-5 w-5 shrink-0 text-red" />{x}</li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link href="/contact/?service=camion#devis" className="btn-primary">Demander un devis pour ce modèle</Link>
              <span className="text-[14px] text-ink-3">Prix sur demande</span>
            </div>
          </div>
        </div>
      </section>

      <StockGallery />

      {/* Lineup */}
      <section id="gamme" className="section scroll-mt-24 bg-paper">
        <div className="wrap">
          <div data-reveal className="max-w-2xl">
            <p className="eyebrow">Notre gamme</p>
            <h2 className="h2 mt-4 text-navy-900">Les marques que nous vendons</h2>
            <p className="lead mt-5">Distributeur et revendeur agréé de constructeurs de référence en transport lourd.</p>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {LINEUP.map((v, i) => (
              <div key={v.brand} data-reveal style={d((i % 3) * 90)} className="group flex flex-col bg-white p-8 md:p-10">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[22px] font-semibold uppercase tracking-[0.08em] text-navy-900">{v.brand}</span>
                  {v.tag && <span className="rounded-sm bg-red/10 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-red">{v.tag}</span>}
                </div>
                <p className="mt-6 text-[16px] font-semibold text-ink">{v.model}</p>
                <p className="mt-1 text-[14px] text-ink-2">{v.use}</p>
                <Link href={`/contact/?service=camion&modele=${encodeURIComponent(v.brand)}#devis`} className="link-arrow mt-8">Demander un devis <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-white">
        <div className="wrap">
          <div data-reveal className="max-w-2xl">
            <p className="eyebrow">Comment ça marche</p>
            <h2 className="h2 mt-4 text-navy-900">Votre camion, en quatre étapes simples</h2>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <div key={s.t} data-reveal style={d(i * 90)} className="border-t-2 border-navy-900 pt-6">
                <div className="flex items-center justify-between">
                  <s.icon className="h-7 w-7 text-red" strokeWidth={1.5} />
                  <span className="font-display text-[15px] font-semibold text-ink-3">0{i + 1}</span>
                </div>
                <h3 className="h3 mt-6 text-navy-900">{s.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Financing band */}
      <section className="bg-navy-900 text-white">
        <div className="wrap grid gap-10 py-16 md:grid-cols-[1fr_auto] md:items-center">
          <div data-reveal>
            <p className="eyebrow">Financement</p>
            <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[42px]">Financez votre camion sur 36 ou 48 mois avec Alios Finance</h2>
          </div>
          <Link data-reveal href="/contact/?service=financement#devis" className="btn-primary">Étudier mon financement <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div data-reveal>
            <p className="eyebrow">Questions fréquentes</p>
            <h2 className="h2 mt-4 text-navy-900">Avant d&apos;acheter</h2>
          </div>
          <div data-reveal style={d(100)}>
            <Faq items={[
              { q: 'Les camions sont-ils neufs ?', a: 'Oui. Nous vendons des poids lourds neufs. Le modèle SINOTRUK HOHAN 8×4 est livré via CFAO Mobility.' },
              { q: 'Puis-je financer mon achat ?', a: 'Oui, avec notre partenaire Alios Finance, sur 36 ou 48 mois. Nous vous accompagnons pour constituer le dossier.' },
              { q: 'Qui assure l’entretien après l’achat ?', a: "Nos techniciens qualifiés assurent l'entretien préventif et curatif, avec des pièces d'origine en stock à Douala." },
              { q: 'Comment obtenir un prix ?', a: 'Envoyez-nous votre besoin via le formulaire de devis ou par WhatsApp. Nous vous répondons sous 24 h ouvrées.' },
            ]} />
          </div>
        </div>
      </section>

      <FinalCta title="Trouvons le bon camion" text="Dites-nous votre usage et votre budget : nous vous proposons la bonne configuration et le financement adapté." />
    </>
  );
}
