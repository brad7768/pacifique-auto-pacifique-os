import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin, Clock, Truck, CalendarCheck } from 'lucide-react';
import { SERVICES, BRANDS, REASONS } from '@/lib/content';
import { Counter } from '@/components/ui/Motion';
import { NetworkMap } from '@/components/ui/NetworkMap';
import { cn } from '@/lib/cn';

const d = (ms: number) => ({ ['--d' as string]: `${ms}ms` });

export function Stats() {
  const stats = [
    { v: 2003, l: 'Année de création', raw: true },
    { v: 30, s: '+', l: "Ans d'expertise du fondateur" },
    { v: 500, s: '+', l: 'Clients satisfaits' },
    { v: 12, l: 'Marques représentées' },
  ];
  return (
    <section className="border-b border-line bg-white">
      <div className="wrap grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.l} data-reveal style={d(i * 90)} className={cn('py-10 lg:py-12', i % 2 === 1 && 'pl-6 lg:pl-0', i > 0 && 'lg:border-l lg:border-line lg:pl-10', i >= 2 && 'border-t border-line lg:border-t-0')}>
            <div className="font-display text-[44px] font-semibold leading-none tracking-[-0.04em] text-navy-900 md:text-[52px]">
              {s.raw ? s.v : <Counter value={s.v} suffix={s.s} />}
            </div>
            <div className="mt-2 text-[13px] font-medium uppercase tracking-[0.12em] text-ink-3">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Solutions() {
  return (
    <section id="solutions" className="section scroll-mt-24 bg-paper">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div data-reveal>
            <p className="eyebrow">Nos solutions</p>
            <h2 className="h2 mt-4 max-w-2xl text-navy-900">Tout ce dont vos opérations ont besoin, au même endroit</h2>
          </div>
          <p data-reveal style={d(100)} className="lead max-w-sm">Six métiers complémentaires, un seul interlocuteur, à Douala.</p>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Link key={s.key} href={s.href} data-reveal style={d((i % 3) * 90)} className="group relative flex flex-col bg-white p-8 transition-colors duration-500 hover:bg-navy-900 md:p-10">
              <div className="flex items-start justify-between">
                <s.icon className="h-9 w-9 text-red transition-colors duration-500" strokeWidth={1.4} />
                <ArrowUpRight className="h-5 w-5 text-ink-3 transition duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              </div>
              <h3 className="h3 mt-8 text-navy-900 transition-colors duration-500 group-hover:text-white">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2 transition-colors duration-500 group-hover:text-white/70">{s.promise}</p>
              <ul className="mt-6 space-y-2 border-t border-line pt-6 text-[14px] text-ink-2 transition-colors duration-500 group-hover:border-white/10 group-hover:text-white/70">
                {s.points.map((p) => <li key={p} className="flex gap-2"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-red" />{p}</li>)}
              </ul>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Chain() {
  const steps = ['Importer', 'Équiper', 'Financer', 'Approvisionner', 'Entretenir', 'Livrer'];
  const det = ['Négoce et douane', 'Camions neufs', 'Alios Finance', "Pièces d'origine", 'Maintenance', 'Agrégats sur chantier'];
  return (
    <section className="section bg-white">
      <div className="wrap">
        <div data-reveal className="max-w-2xl">
          <p className="eyebrow">Une chaîne intégrée</p>
          <h2 className="h2 mt-4 text-navy-900">Du port au chantier, nous gérons chaque étape</h2>
          <p className="lead mt-5">Moins d&apos;intermédiaires, des délais tenus et un seul responsable si quelque chose doit être corrigé.</p>
        </div>
        <div data-reveal className="relative mt-16">
          <div className="absolute left-0 right-0 top-[7px] hidden h-px bg-line md:block" />
          <div className="grow-x absolute left-0 right-0 top-[7px] hidden h-px bg-red md:block" />
          <ol className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-6">
            {steps.map((s, i) => (
              <li key={s} className="relative">
                <span className="block h-[15px] w-[15px] rounded-full border-2 border-red bg-white" />
                <span className="mt-6 block font-display text-[13px] font-semibold tracking-[0.14em] text-ink-3">0{i + 1}</span>
                <span className="mt-1 block font-display text-[22px] font-semibold tracking-[-0.02em] text-navy-900">{s}</span>
                <span className="mt-1 block text-[14px] text-ink-2">{det[i]}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Aggregates() {
  const grains = ['5/16', '16/25', '0/31', '10/15', '10/14'];
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div className="wrap section grid gap-14 lg:grid-cols-2 lg:items-center">
        <div data-reveal>
          <p className="eyebrow">Agrégats RAZEL</p>
          <h2 className="h2 mt-4">1 tonne achetée.<br /><span className="text-red">1 tonne livrée.</span></h2>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/70">
            Gravier et sable de carrière produits exclusivement par RAZEL. Enlèvement direct à la carrière ou livraison par nos camions, sans tricherie sur le tonnage.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/contact/?service=agregats#devis" className="btn-primary">Commander des agrégats <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
        <div data-reveal style={d(120)} className="grid gap-px overflow-hidden rounded-md border border-white/10 bg-white/10">
          <div className="bg-navy-900 p-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/50">Granulométries disponibles</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {grains.map((g) => <span key={g} className="rounded border border-white/15 px-4 py-2 font-display text-[22px] font-semibold">{g}</span>)}
              <span className="rounded border border-white/15 px-4 py-2 font-display text-[22px] font-semibold">Sable</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-px bg-white/10">
            <div className="bg-navy-900 p-8">
              <Truck className="h-6 w-6 text-red" strokeWidth={1.6} />
              <p className="mt-4 font-semibold">Livraison sur chantier</p>
              <p className="mt-1 text-[14px] text-white/60">ou enlèvement à la carrière</p>
            </div>
            <div className="bg-navy-900 p-8">
              <CalendarCheck className="h-6 w-6 text-red" strokeWidth={1.6} />
              <p className="mt-4 font-semibold">Dépôt de Yassa</p>
              <p className="mt-1 text-[14px] text-white/60">Ouverture en avril 2026</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Network() {
  return (
    <section className="bg-navy-950 text-white">
      <div className="wrap section grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div data-reveal>
          <p className="eyebrow">Notre présence</p>
          <h2 className="h2 mt-4">Basés à Douala, au service de tout le Cameroun</h2>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/70">
            Notre siège de Ngodi Akwa et notre nouveau dépôt de Yassa sont au cœur du premier pôle logistique du pays, au départ des grands axes vers vos chantiers.
          </p>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 sm:grid-cols-2">
            <li className="bg-navy-950 p-6"><MapPin className="h-5 w-5 text-red" /><p className="mt-3 font-semibold">Siège & magasin</p><p className="text-[14px] text-white/60">Ngodi Akwa, Douala</p></li>
            <li className="bg-navy-950 p-6"><MapPin className="h-5 w-5 text-red" /><p className="mt-3 font-semibold">Dépôt d&apos;agrégats</p><p className="text-[14px] text-white/60">Yassa, Douala · avril 2026</p></li>
            <li className="bg-navy-950 p-6 sm:col-span-2"><Clock className="h-5 w-5 text-red" /><p className="mt-3 font-semibold">Ouvert du lundi au samedi</p><p className="text-[14px] text-white/60">08h00 – 18h00</p></li>
          </ul>
        </div>
        <div data-reveal style={d(150)} className="mx-auto aspect-[420/400] w-full max-w-[560px]">
          <NetworkMap />
        </div>
      </div>
    </section>
  );
}

export function Reasons() {
  return (
    <section className="section bg-white">
      <div className="wrap grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">Pourquoi Pacifique Auto</p>
          <h2 className="h2 mt-4 text-navy-900">La confiance se mérite. Nous la construisons depuis 2003.</h2>
          <Link href="/a-propos/" className="link-arrow mt-8">Notre histoire <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {REASONS.map((r, i) => (
            <div key={r.n} data-reveal style={d(i * 80)} className="grid grid-cols-[56px_1fr] gap-4 py-8">
              <span className="font-display text-[20px] font-semibold text-red">{r.n}</span>
              <div>
                <h3 className="h3 text-navy-900">{r.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{r.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Brands() {
  const row = [...BRANDS, ...BRANDS];
  return (
    <section className="border-y border-line bg-paper py-14">
      <div className="wrap flex items-center justify-between gap-6">
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-ink-3">Distributeur et revendeur agréé</p>
        <Link href="/marques/" className="link-arrow hidden sm:inline-flex">Toutes nos marques <ArrowRight className="h-4 w-4" /></Link>
      </div>
      <div className="mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee flex w-max gap-14 pr-14">
          {row.map((b, i) => (
            <span key={i} aria-hidden={i >= BRANDS.length} className="whitespace-nowrap font-display text-[24px] font-semibold uppercase tracking-[0.12em] text-navy-900/35">{b.name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ title = 'Parlons de votre projet', text = 'Camion, financement, pièces, gravier ou maintenance : notre équipe vous répond sous 24 h ouvrées.' }: { title?: string; text?: string }) {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="wrap">
        <div data-reveal className="relative overflow-hidden rounded-md bg-red px-8 py-14 text-white md:px-16">
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="h2">{title.replace(/ ([?!:])/g, "\u00a0$1")}</h2>
              <p className="mt-4 max-w-xl text-[17px] text-white/85">{text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact/#devis" className="btn bg-white text-red hover:bg-navy-900 hover:text-white">Demander un devis <ArrowRight className="h-4 w-4" /></Link>
              <a href="tel:+237696651116" className="btn-ghost-light">(+237) 696 651 116</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
