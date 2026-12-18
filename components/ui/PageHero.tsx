import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export function PageHero({ crumbs, eyebrow, title, lead, children, image }: {
  crumbs: [string, string?][]; eyebrow: string; title: React.ReactNode; lead?: string; children?: React.ReactNode; image?: { src: string; alt: string };
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      {image && (
        <div className="absolute inset-y-0 right-0 w-full overflow-hidden lg:w-[55%]">
          <div data-parallax="0.1" className="absolute -inset-y-[12%] inset-x-0"><img src={image.src} alt={image.alt} className="anim-kenburns h-full w-full object-cover object-[60%_45%]" fetchPriority="high" /></div>
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/20" />
        </div>
      )}
      <div className="wrap relative py-16 md:py-24">
        <nav aria-label="Fil d'Ariane" className="anim-fade flex flex-wrap items-center gap-2 text-[13px] text-white/55">
          <Link href="/" className="transition hover:text-white">Accueil</Link>
          {crumbs.map(([l, h]) => (
            <span key={l} className="flex items-center gap-2">
              <ChevronRight className="h-3.5 w-3.5" />
              {h ? <Link href={h} className="transition hover:text-white">{l}</Link> : <span className="text-white">{l}</span>}
            </span>
          ))}
        </nav>
        <div className="mt-12 max-w-2xl">
          <p className="eyebrow anim-rise">{eyebrow}</p>
          <h1 className="h1 anim-clip mt-5" style={{ ['--d' as string]: '100ms' }}>{title}</h1>
          {lead && <p className="anim-rise mt-6 text-[17px] leading-relaxed text-white/75 md:text-lg" style={{ ['--d' as string]: '200ms' }}>{lead}</p>}
          {children && <div className="anim-rise mt-10 flex flex-wrap gap-3" style={{ ['--d' as string]: '300ms' }}>{children}</div>}
        </div>
      </div>
    </section>
  );
}
