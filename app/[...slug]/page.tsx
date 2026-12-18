import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { NAV } from '@/lib/site';
import { SERVICES } from '@/lib/content';

/** Pages prévues mais pas encore rédigées : une page propre « en préparation » plutôt qu'une erreur 404. */
const PAGES: Record<string, string> = {
  'solutions': 'Nos solutions',
  'industries': 'Industries',
  'marques': 'Nos marques',
  'reseau': 'Notre réseau',
  'projets': 'Projets & réalisations',
  'ressources/actualites': 'Actualités',
  'a-propos': 'À propos',
  'mentions-legales': 'Mentions légales',
  'confidentialite': 'Politique de confidentialité',
};
for (const g of NAV) for (const i of g.items ?? []) {
  const k = i.href.replace(/^\/|\/$/g, '');
  if (k !== 'solutions/vehicules') PAGES[k] = i.label;
}

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(PAGES).map((k) => ({ slug: k.split('/') }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: PAGES[slug.join('/')], robots: { index: false } };
}

export default async function Upcoming({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const title = PAGES[slug.join('/')];
  const service = SERVICES.find((s) => s.href === `/${slug.join('/')}/`);
  return (
    <section className="bg-paper">
      <div className="wrap grid min-h-[70vh] items-center gap-12 py-24 lg:grid-cols-[1.1fr_0.9fr]">
        <div data-reveal>
          <p className="eyebrow">Page en préparation</p>
          <h1 className="h1 mt-5 text-navy-900">{title}</h1>
          <p className="lead mt-6 max-w-xl">
            {service ? service.promise + ' ' : ''}Cette page arrive très bientôt. En attendant, notre équipe répond à toutes vos questions.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={`/contact/${service ? `?service=${service.key === 'pieces' ? 'pieces' : service.key}` : ''}#devis`} className="btn-primary">Nous contacter <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/" className="btn-secondary">Retour à l&apos;accueil</Link>
          </div>
        </div>
        {service && (
          <ul data-reveal style={{ ['--d' as string]: '120ms' }} className="divide-y divide-line rounded-md border border-line bg-white">
            {service.points.map((p) => <li key={p} className="flex items-center gap-4 px-7 py-5 text-[16px] text-ink"><span className="h-1.5 w-1.5 rounded-full bg-red" />{p}</li>)}
          </ul>
        )}
      </div>
    </section>
  );
}
