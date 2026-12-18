import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, type LucideIcon } from 'lucide-react';
import { SERVICES } from '@/lib/content';
import { Faq } from '@/components/ui/Faq';

export const d = (ms: number) => ({ ['--d' as string]: `${ms}ms` });

/** En-tête de section : sur-titre rouge, titre, texte d'introduction. */
export function SectionHead({ eyebrow, title, lead, light, className }: { eyebrow: string; title: React.ReactNode; lead?: string; light?: boolean; className?: string }) {
  return (
    <div data-reveal className={className ?? 'max-w-2xl'}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={`h2 mt-4 ${light ? 'text-white' : 'text-navy-900'}`}>{title}</h2>
      {lead && <p className={`mt-5 text-[17px] leading-relaxed md:text-lg ${light ? 'text-white/70' : 'text-ink-2'}`}>{lead}</p>}
    </div>
  );
}

/** Bloc « en bref » : texte à gauche, liste de points forts à droite. */
export function Intro({ eyebrow, title, text, points }: { eyebrow: string; title: React.ReactNode; text: string[]; points: string[] }) {
  return (
    <section className="section bg-white">
      <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div data-reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="h2 mt-4 text-navy-900">{title}</h2>
          {text.map((t) => <p key={t} className="lead mt-6">{t}</p>)}
        </div>
        <ul data-reveal style={d(120)} className="divide-y divide-line rounded-md border border-line bg-paper">
          {points.map((p) => (
            <li key={p} className="flex gap-4 px-7 py-5 text-[16px] text-ink"><Check className="mt-0.5 h-5 w-5 shrink-0 text-red" />{p}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export type Feature = { icon: LucideIcon; t: string; d: string };

/** Grille de 3 ou 4 cartes avec icône. */
export function Features({ eyebrow, title, lead, items, tone = 'paper' }: { eyebrow: string; title: React.ReactNode; lead?: string; items: Feature[]; tone?: 'paper' | 'white' }) {
  const cols = items.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3';
  return (
    <section className={`section ${tone === 'paper' ? 'bg-paper' : 'bg-white'}`}>
      <div className="wrap">
        <SectionHead eyebrow={eyebrow} title={title} lead={lead} />
        <div className={`mt-14 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 ${cols}`}>
          {items.map((f, i) => (
            <div key={f.t} data-reveal style={d((i % 4) * 90)} className="bg-white p-8 md:p-10">
              <f.icon className="h-8 w-8 text-red" strokeWidth={1.4} />
              <h3 className="h3 mt-7 text-navy-900">{f.t}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{f.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Étapes numérotées avec trait supérieur. */
export function Steps({ eyebrow, title, items }: { eyebrow: string; title: React.ReactNode; items: { t: string; d: string }[] }) {
  return (
    <section className="section bg-white">
      <div className="wrap">
        <SectionHead eyebrow={eyebrow} title={title} />
        <ol className={`mt-14 grid gap-10 md:grid-cols-2 ${items.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
          {items.map((s, i) => (
            <li key={s.t} data-reveal style={d(i * 90)} className="border-t-2 border-navy-900 pt-6">
              <span className="font-display text-[15px] font-semibold text-red">0{i + 1}</span>
              <h3 className="h3 mt-4 text-navy-900">{s.t}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Bandeau sombre avec un message fort et un bouton. */
export function Band({ eyebrow, title, href, cta }: { eyebrow: string; title: React.ReactNode; href: string; cta: string }) {
  return (
    <section className="bg-navy-900 text-white">
      <div className="wrap grid gap-10 py-16 md:grid-cols-[1fr_auto] md:items-center">
        <div data-reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-4 max-w-3xl font-display text-[30px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[40px]">{title}</h2>
        </div>
        <Link data-reveal href={href} className="btn-primary">{cta} <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </section>
  );
}

export function FaqSection({ title = 'Questions fréquentes', items }: { title?: string; items: { q: string; a: string }[] }) {
  return (
    <section className="section bg-white">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal>
          <p className="eyebrow">Questions fréquentes</p>
          <h2 className="h2 mt-4 text-navy-900">{title}</h2>
        </div>
        <div data-reveal style={d(100)}><Faq items={items} /></div>
      </div>
    </section>
  );
}

/** Liens vers d'autres solutions (exclut la page en cours). */
export function RelatedServices({ keys, title = 'Pour aller plus loin' }: { keys: string[]; title?: string }) {
  const list = SERVICES.filter((s) => keys.includes(s.key));
  return (
    <section className="section bg-paper">
      <div className="wrap">
        <SectionHead eyebrow="Solutions associées" title={title} />
        <div className={`mt-14 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 ${list.length >= 3 ? 'lg:grid-cols-3' : ''}`}>
          {list.map((s, i) => (
            <Link key={s.key} href={s.href} data-reveal style={d(i * 90)} className="group flex flex-col bg-white p-8 transition-colors duration-500 hover:bg-navy-900 md:p-10">
              <div className="flex items-start justify-between">
                <s.icon className="h-8 w-8 text-red" strokeWidth={1.4} />
                <ArrowUpRight className="h-5 w-5 text-ink-3 transition duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              </div>
              <h3 className="h3 mt-7 text-navy-900 transition-colors duration-500 group-hover:text-white">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2 transition-colors duration-500 group-hover:text-white/70">{s.promise}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Page de texte simple (mentions légales, confidentialité). */
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <section className="section bg-white">
      <div className="wrap max-w-3xl space-y-10 text-[16px] leading-relaxed text-ink-2 [&_h2]:font-display [&_h2]:text-[26px] [&_h2]:font-semibold [&_h2]:tracking-[-0.02em] [&_h2]:text-navy-900 [&_p]:mt-3 [&_a]:text-red [&_a]:underline [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}
