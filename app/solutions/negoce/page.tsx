import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, FileText, Globe2, Ship, Truck } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Intro, Features, Steps, FaqSection, RelatedServices } from '@/components/ui/Blocks';
import { FinalCta } from '@/components/home/Sections';

export const metadata: Metadata = {
  title: 'Négoce international — import et export depuis Douala',
  description: 'Import et export de marchandises et de véhicules entre le Cameroun et le monde entier. Gestion douanière, logistique de bout en bout et délais maîtrisés.',
};

export default function Negoce() {
  return (
    <>
      <PageHero
        crumbs={[['Solutions', '/solutions/'], ['Négoce international']]}
        eyebrow="Négoce international"
        title={<>Du monde entier<br />jusqu&apos;à Douala</>}
        lead="Import et export de marchandises et de véhicules entre le Cameroun et le monde entier. Gestion douanière, logistique et délais maîtrisés avec précision."
      >
        <Link href="/contact/?service=negoce#devis" className="btn-primary">Parler à un expert <ArrowRight className="h-4 w-4" /></Link>
      </PageHero>

      <Intro
        eyebrow="Notre métier d'origine"
        title="Importer sans mauvaise surprise"
        text={[
          "Faire venir une marchandise ou un véhicule de l'étranger demande de maîtriser beaucoup d'étapes : fournisseur, transport, douane, livraison. Une seule erreur peut coûter des semaines.",
          'Nous gérons ces étapes pour vous, avec un interlocuteur unique et un suivi clair jusqu’à la livraison.',
        ]}
        points={['Import et export', 'Marchandises et véhicules', 'Gestion douanière', 'Logistique de bout en bout', 'Cameroun ↔ monde entier']}
      />

      <Features
        eyebrow="Ce que nous prenons en charge"
        title="Chaque étape, un seul responsable"
        items={[
          { icon: Globe2, t: 'Sourcing', d: 'Mise en relation et achat auprès de fournisseurs à l’international.' },
          { icon: Ship, t: 'Transport', d: 'Organisation de l’acheminement jusqu’au port de Douala.' },
          { icon: FileText, t: 'Douane', d: 'Préparation des documents et gestion des formalités douanières.' },
          { icon: Truck, t: 'Livraison', d: 'Livraison finale jusqu’à votre site, avec des délais maîtrisés.' },
        ]}
      />

      <Steps
        eyebrow="Comment ça marche"
        title="Votre import, étape par étape"
        items={[
          { t: 'Votre demande', d: 'Ce que vous voulez importer ou exporter, les quantités et le délai souhaité.' },
          { t: 'Proposition', d: 'Nous vous proposons une solution et un devis détaillé.' },
          { t: 'Exécution', d: 'Achat, transport et formalités douanières, avec un suivi régulier.' },
          { t: 'Livraison', d: 'Réception et livraison jusqu’à votre site.' },
        ]}
      />

      <FaqSection items={[
        { q: 'Que pouvez-vous importer ?', a: 'Des marchandises et des véhicules. Décrivez-nous votre besoin et nous vous disons comment le réaliser.' },
        { q: 'Gérez-vous la douane ?', a: 'Oui, la gestion douanière fait partie de notre service.' },
        { q: 'Faites-vous aussi de l’export ?', a: 'Oui, nous accompagnons l’import comme l’export entre le Cameroun et le reste du monde.' },
      ]} />

      <RelatedServices keys={['vehicules', 'pieces', 'financement']} />
      <FinalCta title="Un projet d'import ou d'export ?" text="Décrivez-nous votre besoin : nous revenons vers vous avec une solution et un devis." />
    </>
  );
}
