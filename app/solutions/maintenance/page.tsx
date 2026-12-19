import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Gauge, Wrench, ShieldCheck, Siren } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Intro, Features, Steps, FaqSection, RelatedServices, Band } from '@/components/ui/Blocks';
import { FinalCta } from '@/components/home/Sections';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Maintenance poids lourds à Douala — entretien préventif et curatif',
  description: 'Diagnostic, réparation, entretien préventif et curatif de vos camions par des techniciens qualifiés poids lourds à Douala. Interventions d’urgence.',
};

export default function Maintenance() {
  return (
    <>
      <PageHero
        crumbs={[['Solutions', '/solutions/'], ['Maintenance']]}
        eyebrow="Maintenance mécanique"
        title={<>Moins d&apos;arrêts.<br />Plus de kilomètres.</>}
        lead="Entretien préventif et curatif de vos poids lourds par des techniciens qualifiés. Diagnostic, réparation et remise en état rapide pour réduire vos immobilisations."
      >
        <Link href="/contact/?service=maintenance#devis" className="btn-primary">Planifier une intervention <ArrowRight className="h-4 w-4" /></Link>
        <a href={`tel:${SITE.phones[0].tel}`} className="btn-ghost-light">Urgence : (+237) {SITE.phones[0].label}</a>
      </PageHero>

      <Intro
        eyebrow="Notre approche"
        title="Un camion arrêté ne rapporte rien"
        text={[
          "Chaque jour d'immobilisation coûte cher à votre chantier ou à votre activité de transport. Notre atelier est organisé pour diagnostiquer vite, réparer juste et remettre votre véhicule en circulation.",
          "Nos techniciens sont formés aux standards Mercedes, SINOTRUK et CFAO Mobility, et travaillent avec des pièces d'origine disponibles sur place.",
        ]}
        points={['Techniciens qualifiés poids lourds', 'Formés aux standards Mercedes, SINOTRUK et CFAO Mobility', "Pièces d'origine en stock à Douala", 'Interventions d’urgence']}
      />

      <Features
        eyebrow="Nos interventions"
        title="De l'entretien courant à la remise en état"
        items={[
          { icon: Gauge, t: 'Diagnostic', d: 'Identification rapide et précise de la panne pour réparer du premier coup.' },
          { icon: ShieldCheck, t: 'Entretien préventif', d: 'Vidanges, filtres, freinage, contrôles réguliers : pour éviter la panne avant qu’elle arrive.' },
          { icon: Wrench, t: 'Réparation', d: 'Entretien curatif et remise en état de vos poids lourds et semi-remorques.' },
          { icon: Siren, t: 'Urgence', d: 'Un véhicule immobilisé ? Appelez-nous, nous organisons une intervention au plus vite.' },
        ]}
      />

      <Steps
        eyebrow="Comment ça marche"
        title="Votre intervention en quatre étapes"
        items={[
          { t: 'Prise de contact', d: 'Décrivez le problème ou le type d’entretien souhaité, par téléphone, WhatsApp ou formulaire.' },
          { t: 'Diagnostic', d: 'Nos techniciens examinent le véhicule et vous expliquent clairement ce qu’il faut faire.' },
          { t: 'Devis clair', d: 'Vous validez le devis avant tout travail. Pas de surprise.' },
          { t: 'Remise en route', d: "Réparation avec des pièces d'origine, contrôle final, et votre camion reprend la route." },
        ]}
      />

      <Band eyebrow="Flottes" title="Vous gérez plusieurs camions ? Parlons d'un suivi d'entretien régulier." href="/contact/?service=maintenance#devis" cta="En discuter" />

      <FaqSection items={[
        { q: 'Quels véhicules entretenez-vous ?', a: 'Les poids lourds et semi-remorques, en particulier les marques que nous distribuons : SINOTRUK, Mercedes-Benz, Volvo, DAF, Renault Trucks et Fruehauf.' },
        { q: 'Utilisez-vous des pièces d’origine ?', a: "Oui. Toutes nos interventions utilisent des pièces certifiées d'origine, disponibles dans notre magasin de Ngodi Akwa." },
        { q: 'Intervenez-vous en urgence ?', a: `Oui. Appelez-nous au (+237) ${SITE.phones[0].label} et nous organisons l'intervention au plus vite.` },
      ]} />

      <RelatedServices keys={['pieces', 'vehicules', 'financement']} />
      <FinalCta title="Un camion à entretenir ?" text="Dites-nous le véhicule et le besoin : nous planifions l'intervention avec vous." />
    </>
  );
}
