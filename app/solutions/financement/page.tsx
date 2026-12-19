import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CalendarClock, FileCheck2, Handshake, Wrench } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Intro, Features, Steps, FaqSection, RelatedServices } from '@/components/ui/Blocks';
import { FinalCta } from '@/components/home/Sections';

export const metadata: Metadata = {
  title: 'Financement de camions avec Alios Finance — 36 ou 48 mois',
  description: 'Financez votre camion neuf avec notre partenaire Alios Finance, sur 36 ou 48 mois. Pacifique Auto vous accompagne pour constituer le dossier.',
};

export default function Financement() {
  return (
    <>
      <PageHero
        crumbs={[['Solutions', '/solutions/'], ['Financement']]}
        eyebrow="Financement"
        title={<>Votre camion neuf,<br />financé sur 36 ou 48 mois</>}
        lead="Avec notre partenaire Alios Finance, étalez l'achat de votre poids lourd et préservez votre trésorerie. Nous vous accompagnons de la demande à la livraison."
      >
        <Link href="/contact/?service=financement#devis" className="btn-primary">Étudier mon financement <ArrowRight className="h-4 w-4" /></Link>
        <Link href="/solutions/vehicules/" className="btn-ghost-light">Voir les véhicules</Link>
      </PageHero>

      <Intro
        eyebrow="En bref"
        title="Investir sans bloquer votre trésorerie"
        text={[
          "Un camion neuf est un investissement important. Le financement vous permet de mettre le véhicule au travail tout de suite et de le payer au fil des mois, pendant qu'il génère du chiffre d'affaires.",
          "Pacifique Auto travaille avec Alios Finance et vous aide à préparer un dossier complet. Les conditions finales sont fixées par Alios Finance après étude de votre dossier.",
        ]}
        points={['Partenaire : Alios Finance', 'Durée de 36 ou 48 mois', 'Dossier accompagné par nos équipes', 'Véhicule et maintenance en une seule offre']}
      />

      <Features
        eyebrow="Les avantages"
        title="Un seul interlocuteur pour tout"
        items={[
          { icon: Handshake, t: 'Accompagnement', d: 'Nous vous aidons à constituer le dossier et faisons le lien avec Alios Finance.' },
          { icon: CalendarClock, t: '36 ou 48 mois', d: 'Choisissez la durée qui correspond à votre activité et à votre trésorerie.' },
          { icon: FileCheck2, t: 'Offre claire', d: 'Véhicule, financement et conditions présentés ensemble, pour décider en connaissance de cause.' },
          { icon: Wrench, t: 'Maintenance incluse', d: "Associez à votre financement l'entretien du véhicule par nos techniciens." },
        ]}
      />

      <Steps
        eyebrow="Comment ça marche"
        title="Quatre étapes jusqu'à la livraison"
        items={[
          { t: 'Choix du véhicule', d: 'Nous définissons ensemble le camion et la configuration adaptés à votre usage.' },
          { t: 'Constitution du dossier', d: 'Nous vous indiquons les pièces à fournir et vous aidons à préparer la demande.' },
          { t: 'Étude par Alios Finance', d: 'Alios Finance étudie le dossier et vous communique sa décision et ses conditions.' },
          { t: 'Livraison', d: 'Après accord, votre camion est livré et mis en service avec vous.' },
        ]}
      />

      <FaqSection items={[
        { q: 'Avec quel organisme travaillez-vous ?', a: 'Avec Alios Finance, notre partenaire pour le financement des véhicules.' },
        { q: 'Sur quelle durée puis-je financer ?', a: 'Sur 36 ou 48 mois.' },
        { q: 'Quels documents faut-il fournir ?', a: 'La liste dépend de votre situation (entreprise ou particulier). Contactez-nous : nous vous envoyons la liste exacte et vous aidons à la compléter.' },
        { q: 'Le financement est-il garanti ?', a: "Non, la décision et les conditions appartiennent à Alios Finance après étude du dossier. Notre rôle est de vous aider à présenter un dossier complet." },
      ]} />

      <RelatedServices keys={['vehicules', 'maintenance', 'pieces']} />
      <FinalCta title="Étudions votre financement" text="Dites-nous le véhicule envisagé : nous vous expliquons les étapes et les documents à préparer." />
    </>
  );
}
