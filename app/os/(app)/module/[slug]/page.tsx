import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MODULES } from '@/lib/os/nav';

export function generateStaticParams() { return Object.keys(MODULES).map((slug) => ({ slug })); }
export const dynamicParams = false;

export default async function Module({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = MODULES[slug];
  if (!m) notFound();
  return (
    <div className="mx-auto w-full max-w-[900px] space-y-5 px-4 py-8 sm:px-6">
      <div>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5E6B86]">{m.group} · Phase 2</p>
        <h1 className="mt-1 text-[24px] font-bold tracking-tight">{m.title}</h1>
        <p className="mt-1 text-[13.5px] text-[#5E6B86]">Ce module est spécifié et sera construit après validation du vertical slice. Il se branche sur les mêmes données que les modules déjà en place.</p>
      </div>
      <section className="rounded-lg border border-[#DCE2EE] bg-white p-5">
        <h2 className="text-[12.5px] font-bold uppercase tracking-[0.06em]">Périmètre prévu</h2>
        <ul className="mt-3 space-y-2 text-[13.5px]">{m.what.map((w) => <li key={w} className="flex gap-2"><span className="text-[#D91A2A]">—</span>{w}</li>)}</ul>
      </section>
      <section className="rounded-lg border border-[#DCE2EE] bg-white p-5">
        <h2 className="text-[12.5px] font-bold uppercase tracking-[0.06em]">Déjà connecté à</h2>
        <div className="mt-3 flex flex-wrap gap-2">{m.links.map(([l, h]) => <Link key={h} href={h} className="rounded border border-[#DCE2EE] px-3 py-1.5 text-[13px] font-semibold text-[#1A56C4] hover:border-[#1A56C4]">{l} →</Link>)}</div>
      </section>
    </div>
  );
}
