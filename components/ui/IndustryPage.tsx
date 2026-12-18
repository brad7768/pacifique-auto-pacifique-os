import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHead, RelatedServices, d } from '@/components/ui/Blocks';
import { FinalCta } from '@/components/home/Sections';
import type { Industry } from '@/lib/industries';

export function IndustryPage({ ind }: { ind: Industry }) {
  return (
    <>
      <PageHero crumbs={[['Industries', '/industries/'], [ind.name]]} eyebrow={ind.name} title={ind.title} lead={ind.lead}>
        <Link href="/contact/#devis" className="btn-primary">Parler de votre projet <ArrowRight className="h-4 w-4" /></Link>
      </PageHero>

      <section className="section bg-white">
        <div className="wrap">
          <SectionHead eyebrow="Vos enjeux" title="Ce qui compte pour vous" />
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {ind.needs.map((n, i) => (
              <div key={n.t} data-reveal style={d(i * 90)} className="border-t-2 border-navy-900 pt-6">
                <span className="font-display text-[15px] font-semibold text-red">0{i + 1}</span>
                <h3 className="h3 mt-4 text-navy-900">{n.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{n.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-navy-900 text-white">
        <div className="wrap">
          <SectionHead light eyebrow="Notre réponse" title="Ce que nous vous apportons" />
          <div className="mt-14 grid gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 sm:grid-cols-2">
            {ind.offer.map((o, i) => (
              <Link key={o.t} href={o.href} data-reveal style={d((i % 2) * 90)} className="group bg-navy-900 p-8 transition-colors duration-500 hover:bg-navy-800 md:p-10">
                <div className="flex items-start justify-between gap-6">
                  <h3 className="h3">{o.t}</h3>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-white/40 transition duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red" />
                </div>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/65">{o.d}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <RelatedServices keys={ind.services} title="Les solutions les plus demandées" />
      <FinalCta />
    </>
  );
}
