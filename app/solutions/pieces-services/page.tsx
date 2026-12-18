import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, Boxes, MessageCircle, ShieldCheck } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Intro, Features, Steps, FaqSection, RelatedServices } from '@/components/ui/Blocks';
import { FinalCta } from '@/components/home/Sections';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: "Pièces d'origine poids lourds à Douala — WABCO, MAHLE, BPW, Ren-Par",
  description: "Magasin spécialisé en pièces certifiées d'origine pour camions et semi-remorques à Ngodi Akwa, Douala : WABCO, MAHLE, BPW, Ren-Par. Stock renouvelé en permanence.",
};

export default function Pieces() {
  return (
    <>
      <PageHero
        crumbs={[['Solutions', '/solutions/'], ['Pièces de rechange']]}
        eyebrow="Pièces de rechange"
        title={<>La bonne pièce,<br />d&apos;origine, à Douala</>}
        lead="Notre magasin de Ngodi Akwa propose des pièces de rechange certifiées d'origine pour camions, semi-remorques et voitures. Fiabilité maximale, stock renouvelé en permanence."
      >
        <Link href="/contact/?service=pieces#devis" className="btn-primary">Trouver une pièce <ArrowRight className="h-4 w-4" /></Link>
        <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn-ghost-light">Envoyer une référence sur WhatsApp</a>
      </PageHero>

      <Intro
        eyebrow="Notre engagement"
        title="Uniquement de l'origine. Jamais de compromis."
        text={[
          "Une pièce de mauvaise qualité coûte toujours plus cher qu'elle ne rapporte : panne, immobilisation, risque pour le chauffeur. C'est pourquoi nous ne vendons que des pièces certifiées d'origine.",
          'Nos équipes vous aident à identifier la bonne référence pour votre véhicule, et nos techniciens peuvent assurer la pose dans notre atelier.',
        ]}
        points={['Pièces certifiées d’origine uniquement', 'WABCO, MAHLE, BPW, Ren-Par', 'Stock renouvelé en permanence', 'Conseil sur la bonne référence', 'Pose possible par nos techniciens']}
      />

      <Features
        eyebrow="Nos marques de pièces"
        title="Des fabricants de référence"
        lead="Freinage, filtration, moteur, essieux : les équipementiers qui font tourner les flottes poids lourds dans le monde."
        items={[
          { icon: ShieldCheck, t: 'WABCO', d: 'Systèmes de freinage et de sécurité pour poids lourds et remorques.' },
          { icon: BadgeCheck, t: 'MAHLE', d: 'Composants moteur et filtration.' },
          { icon: Boxes, t: 'BPW', d: 'Essieux et trains roulants pour remorques et semi-remorques.' },
          { icon: BadgeCheck, t: 'Ren-Par', d: 'Pièces de rechange pour véhicules industriels.' },
        ]}
      />

      <Steps
        eyebrow="Comment commander"
        title="Votre pièce en trois étapes"
        items={[
          { t: 'Envoyez la référence', d: 'Par WhatsApp, téléphone ou formulaire : la référence, une photo de la pièce ou le numéro de châssis suffit.' },
          { t: 'Nous confirmons', d: "Nous vérifions la compatibilité et la disponibilité, puis nous vous donnons le prix." },
          { t: 'Retrait ou pose', d: 'Retirez votre pièce à Ngodi Akwa, ou faites-la poser par nos techniciens.' },
        ]}
      />

      <section className="bg-navy-900 text-white">
        <div className="wrap grid gap-8 py-14 md:grid-cols-[auto_1fr_auto] md:items-center">
          <MessageCircle className="h-10 w-10 text-red" strokeWidth={1.4} />
          <p data-reveal className="font-display text-[28px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[34px]">Le plus rapide : une photo de la pièce sur WhatsApp</p>
          <a data-reveal href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn-primary">Écrire sur WhatsApp <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>

      <FaqSection items={[
        { q: 'Vendez-vous des pièces adaptables ou de contrefaçon ?', a: "Non. Nous vendons exclusivement des pièces certifiées d'origine. C'est un engagement de la maison." },
        { q: 'Je ne connais pas la référence exacte, comment faire ?', a: 'Envoyez-nous une photo de la pièce ou le numéro de châssis du véhicule. Nos équipes identifient la bonne référence avec vous.' },
        { q: 'Pouvez-vous poser la pièce ?', a: "Oui, nos techniciens qualifiés poids lourds peuvent assurer la pose dans le cadre de notre service de maintenance." },
        { q: 'Où se trouve le magasin ?', a: `À Ngodi Akwa, Douala. Ouvert du lundi au samedi, de 08h00 à 18h00.` },
      ]} />

      <RelatedServices keys={['maintenance', 'vehicules', 'negoce']} />
      <FinalCta title="Une pièce à trouver ?" text="Envoyez-nous la référence ou une photo : nous vérifions la disponibilité et revenons vers vous rapidement." />
    </>
  );
}
