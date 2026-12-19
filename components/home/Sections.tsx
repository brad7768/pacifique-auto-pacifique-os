import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin, Clock, Truck, CalendarCheck } from 'lucide-react';
import { SERVICES, BRANDS, REASONS } from '@/lib/content';
import { Counter } from '@/components/ui/Motion';
import { NetworkMap } from '@/components/ui/NetworkMap';
import { cn } from '@/lib/cn';
import { Questionnaire } from '@/components/ui/Questionnaire';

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
    <section id="solutions" className="scroll-mt-24 bg-white py-24 md:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-[0.75fr_1.25fr]">
        <div data-reveal className="lg:sticky lg:top-36 lg:self-start">
          <p className="eyebrow">Nos solutions</p>
          <h2 className="h2 mt-5 text-navy-900">Nos métiers,<br />réunis à Douala.</h2>
          <p className="lead mt-6 max-w-sm">Tout ce dont vos chantiers, vos flottes et vos approvisionnements ont besoin, réuni à Douala.</p>
          <Link href="/solutions/" className="link-arrow mt-10">Toutes nos solutions <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <ol className="border-t border-navy-900">
          {SERVICES.map((s, i) => (
            <li key={s.key} data-reveal style={d(60)}>
              <Link href={s.href} className="group relative grid grid-cols-[48px_1fr_auto] items-start gap-x-4 border-b border-line py-9 md:grid-cols-[72px_1fr_auto] md:py-11">
                <span className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left scale-x-0 bg-red transition-transform duration-700 ease-out group-hover:scale-x-100" />
                <span className="pt-2 font-display text-[15px] font-medium tabular-nums text-ink-3">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-[34px] font-semibold leading-[1.02] tracking-[-0.03em] text-navy-900 transition-colors duration-500 group-hover:text-red md:text-[52px]">{s.title}</h3>
                  <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-ink-2">{s.promise}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.points.map((p) => <li key={p} className="rounded-full border border-line px-3.5 py-1.5 text-[13px] text-ink-2">{p}</li>)}
                  </ul>
                </div>
                <span className="mt-2 grid h-12 w-12 place-items-center rounded-full border border-line text-navy-900 transition duration-500 group-hover:border-red group-hover:bg-red group-hover:text-white md:h-14 md:w-14">
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Chain() {
  const steps = ['Importer', 'Équiper', 'Financer', 'Approvisionner', 'Entretenir', 'Livrer'];
  const det = ['Négoce et douane', 'Camions neufs', 'Alios Finance', "Pièces d'origine", 'Maintenance', 'Agrégats sur chantier'];
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 text-white md:py-36">
      <div className="wrap">
        <div data-reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2 className="font-display text-[clamp(44px,7vw,112px)] font-semibold leading-[0.92] tracking-[-0.04em]">Du port<br />au chantier<span className="text-red">.</span></h2>
          <p className="max-w-sm text-[17px] leading-relaxed text-white/65">Une chaîne intégrée : moins d&apos;intermédiaires, des délais tenus et un seul responsable à chaque étape.</p>
        </div>
        <div data-reveal className="relative mt-20">
          <div className="absolute left-0 right-0 top-[7px] hidden h-px bg-white/15 md:block" />
          <div className="grow-x absolute left-0 right-0 top-[7px] hidden h-px bg-red md:block" />
          <ol className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-6">
            {steps.map((st, i) => (
              <li key={st} className="relative">
                <span className="block h-[15px] w-[15px] rounded-full border-2 border-red bg-navy-950" />
                <span className="mt-7 block font-display text-[13px] font-medium tracking-[0.18em] text-white/40">0{i + 1}</span>
                <span className="mt-2 block font-display text-[24px] font-semibold tracking-[-0.02em] lg:text-[28px]">{st}</span>
                <span className="mt-1 block text-[14px] text-white/55">{det[i]}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Aggregates() {
  const grains = ['5/16', '16/25', '0/31', '10/15', '10/14', 'Gravats', 'Sable'];
  return (
    <section className="bg-white py-24 md:py-36">
      <div className="wrap">
        <div data-reveal className="flex items-center justify-between gap-6">
          <p className="eyebrow">Gravier, gravats, sable · notre engagement</p>
          <Link href="/solutions/agregats/" className="link-arrow hidden sm:inline-flex">En savoir plus <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div data-reveal className="mt-10">
          <h2 className="font-display text-[clamp(54px,11vw,184px)] font-semibold leading-[0.88] tracking-[-0.05em] text-navy-900">
            1 tonne achetée<span className="text-red">.</span><br /><span className="text-red">1 tonne livrée.</span>
          </h2>
        </div>
        <figure data-reveal className="relative mt-14 aspect-[4/3] overflow-hidden rounded-lg bg-navy-950 sm:aspect-[21/9]">
          <div data-parallax="0.08" className="absolute -inset-y-[8%] inset-x-0">
            <picture>
              <source media="(max-width: 700px)" srcSet="/images/materiaux/sdlg-gravier-900.webp" />
              <img src="/images/materiaux/sdlg-gravier.webp" alt="Chargeuse sur pneus devant un tas de gravier concassé" loading="lazy" className="h-full w-full object-cover object-[50%_35%]" />
            </picture>
          </div>
          <figcaption className="absolute bottom-4 left-4 rounded-sm bg-white/95 px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-navy-900">Chargement de gravier concassé</figcaption>
        </figure>
        <div className="mt-16 grid gap-12 border-t border-navy-900 pt-10 lg:grid-cols-[1fr_1.2fr]">
          <p data-reveal className="max-w-md text-[17px] leading-relaxed text-ink-2">
            Nous achetons, revendons et livrons gravier, gravats et sable de carrière, dont les agrégats produits par RAZEL. Enlèvement direct à la carrière ou livraison par nos camions, sans tricherie sur le tonnage. Dépôt de Yassa, Douala, dès avril 2026.
          </p>
          <div data-reveal style={d(120)}>
            <div className="flex flex-wrap gap-2">
              {grains.map((g) => <span key={g} className="rounded-md border border-line px-5 py-3 font-display text-[22px] font-semibold tracking-[-0.02em] text-navy-900">{g}</span>)}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact/?service=agregats#devis" className="btn-primary">Commander des agrégats <ArrowRight className="h-4 w-4" /></Link>
              <span className="inline-flex items-center gap-2 text-[14px] text-ink-2"><Truck className="h-4 w-4 text-red" /> Livraison sur chantier ou enlèvement</span>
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
          <h2 className="mt-5 font-display text-[clamp(40px,5.2vw,76px)] font-semibold leading-[0.95] tracking-[-0.04em]">Basés à Douala.<br />Partout au Cameroun<span className="text-red">.</span></h2>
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
    <section className="bg-paper py-24 md:py-36">
      <div className="wrap">
        <div data-reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2 className="h2 max-w-3xl text-navy-900">La confiance se mérite.<br />Nous la construisons depuis 2003.</h2>
          <Link href="/a-propos/" className="link-arrow">Notre histoire <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-16 grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-2">
          {REASONS.map((r, i) => (
            <div key={r.n} data-reveal style={d((i % 2) * 100)} className="group bg-white p-8 transition-colors duration-500 hover:bg-navy-900 md:p-12">
              <span className="font-display text-[64px] font-semibold leading-none tracking-[-0.05em] text-red/90 md:text-[88px]">{r.n}</span>
              <h3 className="mt-8 font-display text-[28px] font-semibold tracking-[-0.025em] text-navy-900 transition-colors duration-500 group-hover:text-white">{r.t}</h3>
              <p className="mt-3 max-w-md text-[16px] leading-relaxed text-ink-2 transition-colors duration-500 group-hover:text-white/70">{r.d}</p>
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

export function FinalCta({ title = 'Parlons de votre projet.', text = 'Répondez à quelques questions : nous comprenons votre besoin et vous répondons sous 24 h ouvrées.' }: { title?: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-red text-white">
      <div className="wrap grid gap-12 py-24 md:py-32 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div data-reveal className="lg:sticky lg:top-32">
          <h2 className="font-display text-[clamp(44px,6vw,96px)] font-semibold leading-[0.92] tracking-[-0.045em]">{title.replace(/ ([?!:])/g, '\u00a0$1')}</h2>
          <p className="mt-8 max-w-md text-[17px] leading-relaxed text-white/85">{text}</p>
          <div className="mt-10 border-t border-white/25 pt-8">
            <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-white/60">Ou directement</p>
            <a href="tel:+237696651116" className="mt-3 block font-display text-[30px] font-semibold tracking-[-0.02em] hover:underline">(+237) 696 651 116</a>
            <a href="https://wa.me/237696651116" target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-[15px] text-white/80 underline-offset-4 hover:underline">Écrire sur WhatsApp</a>
          </div>
        </div>
        <div data-reveal style={d(120)}>
          <Questionnaire />
        </div>
      </div>
    </section>
  );
}
