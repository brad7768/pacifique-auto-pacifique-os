import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Solutions, Chain, Reasons, FinalCta } from '@/components/home/Sections';

export const metadata: Metadata = {
  title: 'Nos solutions — camions, pièces, maintenance, agrégats, financement, négoce',
  description: 'Six métiers complémentaires pour vos chantiers, vos flottes et vos approvisionnements, avec un seul interlocuteur à Douala.',
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumbs={[['Solutions']]}
        eyebrow="Nos solutions"
        title={<>Six métiers.<br />Un seul partenaire.</>}
        lead="Camions neufs, pièces d'origine, maintenance, agrégats RAZEL, financement et négoce international : tout ce dont vos opérations ont besoin, au même endroit."
        image={{ src: '/images/hohan-8x4-1500.webp', alt: 'Camion SINOTRUK HOHAN 8×4' }}
      >
        <Link href="/contact/#devis" className="btn-primary">Demander un devis <ArrowRight className="h-4 w-4" /></Link>
      </PageHero>
      <Solutions />
      <Chain />
      <Reasons />
      <FinalCta />
    </>
  );
}
