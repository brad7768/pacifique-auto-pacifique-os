import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export function PageHero({ crumbs, eyebrow, title, lead, children, image }: {
  crumbs: [string, string?][]; eyebrow: string; title: React.ReactNode; lead?: string; children?: React.ReactNode; image?: { src: string; alt: string };
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      {!image && (
        <div aria-hidden className="absolute inset-0">
          <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:96px_96px] [mask-image:radial-gradient(ellipse_at_70%_40%,#000,transparent_70%)]" />
          <div className="absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full bg-blue/20 blur-[140px]" />
          <div className="absolute bottom-0 right-[8%] h-px w-[38%] bg-gradient-to-r from-transparent via-red to-transparent" />
        </div>
      )}
      {image && (
        <div className="absolute inset-y-0 right-0 w-full overflow-hidden lg:w-[62%]">
          <div data-parallax="0.1" className="absolute -inset-y-[12%] inset-x-0"><img src={image.src} alt={image.alt} className="anim-kenburns h-full w-full object-cover object-[60%_45%]" fetchPriority="high" /></div>
          <div className="absolute inset-0 bg-navy-950/70 lg:bg-transparent lg:bg-gradient-to-r lg:from-navy-950 lg:via-navy-950/80 lg:to-navy-950/20" />
        </div>
      )}
      <div className="wrap relative pb-16 pt-14 md:pb-24 md:pt-20">
        <nav aria-label="Fil d'Ariane" className="anim-fade flex flex-wrap items-center gap-2 text-[13px] text-white/55">
          <Link href="/" className="transition hover:text-white">Accueil</Link>
          {crumbs.map(([l, h]) => (
            <span key={l} className="flex items-center gap-2">
              <ChevronRight className="h-3.5 w-3.5" />
              {h ? <Link href={h} className="transition hover:text-white">{l}</Link> : <span className="text-white">{l}</span>}
            </span>
          ))}
        </nav>
        <div className="mt-16 max-w-5xl md:mt-24">
          <p className="eyebrow anim-rise">{eyebrow}</p>
          <h1 className="anim-clip mt-6 font-display text-[clamp(46px,7vw,108px)] font-semibold leading-[0.94] tracking-[-0.045em]" style={{ ['--d' as string]: '100ms' }}>{title}</h1>
          {lead && <p className="anim-rise mt-8 max-w-2xl text-[17px] leading-relaxed text-white/75 md:text-lg" style={{ ['--d' as string]: '200ms' }}>{lead}</p>}
          {children && <div className="anim-rise mt-10 flex flex-wrap gap-3" style={{ ['--d' as string]: '300ms' }}>{children}</div>}
        </div>
      </div>
    </section>
  );
}
