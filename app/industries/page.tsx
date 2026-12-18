import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { d } from '@/components/ui/Blocks';
import { FinalCta, Brands } from '@/components/home/Sections';
import { INDUSTRIES } from '@/lib/industries';

export const metadata: Metadata = {
  title: 'Industries — BTP, mines et carrières, transport et logistique',
  description: 'Pacifique Auto équipe et approvisionne le BTP, les mines et carrières, et le transport et la logistique au Cameroun.',
};

export default function Industries() {
  return (
    <>
      <PageHero crumbs={[['Industries']]} eyebrow="Industries" title={<>Au service de ceux<br />qui construisent le pays</>} lead="BTP, mines et carrières, transport et logistique : nous comprenons vos contraintes et nous y répondons avec les bons véhicules, les bonnes pièces et les bons matériaux." />
      <section className="section bg-paper">
        <div className="wrap grid gap-px overflow-hidden rounded-md border border-line bg-line lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => (
            <Link key={ind.slug} href={`/industries/${ind.slug}/`} data-reveal style={d(i * 90)} className="group flex min-h-[360px] flex-col bg-white p-8 transition-colors duration-500 hover:bg-navy-900 md:p-10">
              <div className="flex items-start justify-between">
                <ind.icon className="h-10 w-10 text-red" strokeWidth={1.3} />
                <ArrowUpRight className="h-5 w-5 text-ink-3 transition duration-500 group-hover:text-white" />
              </div>
              <h2 className="mt-auto pt-10 font-display text-[30px] font-semibold leading-[1.1] tracking-[-0.025em] text-navy-900 transition-colors duration-500 group-hover:text-white">{ind.name}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2 transition-colors duration-500 group-hover:text-white/70">{ind.lead}</p>
            </Link>
          ))}
        </div>
      </section>
      <Brands />
      <FinalCta />
    </>
  );
}
