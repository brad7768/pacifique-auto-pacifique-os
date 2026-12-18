import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Newspaper } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { d } from '@/components/ui/Blocks';
import { FinalCta } from '@/components/home/Sections';
import { getPosts, fmtDate } from '@/lib/posts';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Actualités',
  description: 'Les nouvelles de Pacifique Auto : nouveaux véhicules, agrégats, dépôt de Yassa, conseils d’entretien.',
};

export default function Actualites() {
  const posts = getPosts();
  return (
    <>
      <PageHero crumbs={[['Actualités']]} eyebrow="Actualités" title={<>Les nouvelles<br />de Pacifique Auto</>} lead="Nouveaux véhicules, agrégats, conseils d'entretien et vie de l'entreprise." />
      <section className="section bg-paper">
        <div className="wrap">
          {posts.length === 0 ? (
            <div data-reveal className="grid gap-10 rounded-md border border-line bg-white p-10 md:grid-cols-[auto_1fr_auto] md:items-center md:p-14">
              <Newspaper className="h-12 w-12 text-red" strokeWidth={1.2} />
              <div>
                <h2 className="h3 text-navy-900">Nos premiers articles arrivent bientôt</h2>
                <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-ink-2">{SITE.announcement}.</p>
              </div>
              <Link href="/contact/" className="btn-primary">Nous contacter <ArrowRight className="h-4 w-4" /></Link>
            </div>
          ) : (
            <div className="grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p, i) => (
                <Link key={p.slug} href={`/ressources/actualites/${p.slug}/`} data-reveal style={d((i % 3) * 90)} className="group flex flex-col bg-white transition-colors duration-500 hover:bg-navy-900">
                  {p.image && <div className="overflow-hidden"><img src={p.image} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.03]" /></div>}
                  <div className="flex flex-1 flex-col p-8">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-red">{p.category} · {fmtDate(p.date)}</p>
                    <h2 className="h3 mt-4 text-navy-900 transition-colors duration-500 group-hover:text-white">{p.title}</h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink-2 transition-colors duration-500 group-hover:text-white/70">{p.excerpt}</p>
                    <span className="link-arrow mt-auto pt-8">Lire l&apos;article <ArrowRight className="h-4 w-4" /></span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
      <FinalCta />
    </>
  );
}
