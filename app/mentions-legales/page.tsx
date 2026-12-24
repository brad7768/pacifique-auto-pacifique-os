import type { Metadata } from 'next';
import { PageHero } from '@/components/ui/PageHero';
import { Prose } from '@/components/ui/Blocks';
import { SITE } from '@/lib/site';

export const metadata: Metadata = { title: 'Mentions légales', robots: { index: false } };

export default function MentionsLegales() {
  return (
    <>
      <PageHero crumbs={[['Mentions légales']]} eyebrow="Informations légales" title="Mentions légales" />
      <Prose>
        <div>
          <h2>Éditeur du site</h2>
          <p>{SITE.legal}<br />Siège : {SITE.address}<br />Téléphone : (+237) {SITE.phones[0].label}<br />Email : <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </div>
        <div>
          <h2>Hébergement</h2>
          <p>Netlify, Inc., San Francisco, États-Unis — www.netlify.com</p>
        </div>
        <div>
          <h2>Propriété intellectuelle</h2>
          <p>L&apos;ensemble des contenus de ce site (textes, visuels, logo) est la propriété de {SITE.legal}, sauf mention contraire. Les marques citées appartiennent à leurs propriétaires respectifs et sont mentionnées à titre d&apos;information sur les produits distribués.</p>
        </div>
        <div>
          <h2>Informations commerciales</h2>
          <p>Les informations présentées sur ce site sont fournies à titre indicatif. Les prix, disponibilités et conditions de financement sont confirmés sur devis.</p>
        </div>
      </Prose>
    </>
  );
}
