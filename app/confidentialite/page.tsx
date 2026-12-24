import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { Prose } from '@/components/ui/Blocks';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Politique de confidentialité', robots: { index: false } };

export default function Confidentialite() {
  return (
    <>
      <PageHero crumbs={[['Confidentialité']]} eyebrow="Vos données" title="Politique de confidentialité" />
      <Prose>
        <div>
          <h2>Données collectées</h2>
          <p>Lorsque vous remplissez le formulaire de demande de devis, nous recueillons les informations que vous saisissez : prénom, nom, téléphone, email, entreprise, service souhaité et message.</p>
        </div>
        <div>
          <h2>Utilisation</h2>
          <p>Ces informations servent uniquement à répondre à votre demande et à assurer le suivi commercial. Elles ne sont ni vendues ni cédées à des tiers.</p>
        </div>
        <div>
          <h2>WhatsApp</h2>
          <p>À l&apos;envoi du formulaire, votre message s&apos;ouvre dans WhatsApp pour être transmis à notre équipe. L&apos;utilisation de WhatsApp est soumise à la politique de confidentialité de ce service.</p>
        </div>
        <div>
          <h2>Cookies</h2>
          <p>Ce site n&apos;utilise pas de cookies publicitaires ni de traceurs de mesure d&apos;audience.</p>
        </div>
        <div>
          <h2>Vos droits</h2>
          <p>Vous pouvez demander à consulter, corriger ou supprimer vos données à tout moment en écrivant à <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
        </div>
      </Prose>
    </>
  );
}
