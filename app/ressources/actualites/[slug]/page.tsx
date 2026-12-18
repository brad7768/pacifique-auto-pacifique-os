import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { FinalCta } from '@/components/home/Sections';
import { getPosts, fmtDate, mdToHtml } from '@/lib/posts';

export const dynamicParams = false;
export function generateStaticParams() {
  const posts = getPosts();
  // L'export statique exige au moins un chemin : sans article, une page vide (404) est générée.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: 'aucun-article' }];
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPosts().find((x) => x.slug === slug);
  return { title: p?.title, description: p?.excerpt };
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPosts().find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <PageHero crumbs={[['Actualités', '/ressources/actualites/'], [p.title]]} eyebrow={`${p.category} · ${fmtDate(p.date)}`} title={p.title} lead={p.excerpt} />
      <article className="section bg-white">
        <div className="wrap max-w-3xl">
          {p.image && <img src={p.image} alt="" className="mb-12 w-full rounded-md" />}
          <div className="space-y-6 text-[17px] leading-relaxed text-ink-2 [&_a]:text-red [&_a]:underline [&_h2]:pt-4 [&_h2]:font-display [&_h2]:text-[28px] [&_h2]:font-semibold [&_h2]:tracking-[-0.02em] [&_h2]:text-navy-900 [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6" dangerouslySetInnerHTML={{ __html: mdToHtml(p.body) }} />
          <Link href="/ressources/actualites/" className="link-arrow mt-14"><ArrowLeft className="h-4 w-4" /> Toutes les actualités</Link>
        </div>
      </article>
      <FinalCta />
    </>
  );
}
