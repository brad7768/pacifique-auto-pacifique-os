'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ChevronDown, Menu, X, Phone } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { NAV, SITE } from '@/lib/site';
import { cn } from '@/lib/cn';

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { setMobile(false); setOpen(null); }, [path]);
  useEffect(() => {
    document.body.style.overflow = mobile ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobile(false); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [mobile]);

  const active = (href: string) => href !== '/' && path.startsWith(href);
  // Sur l'accueil, l'en-tête est transparent au-dessus de l'image tant qu'on n'a pas défilé.
  const over = path === '/' && !scrolled && !open;

  return (
    <>
      <div className="bg-navy-900 text-white">
        <div className="wrap flex h-9 items-center justify-center text-center text-[11.5px] font-medium tracking-wide text-white/80 sm:justify-between">
          <p className="truncate"><span className="mr-2 font-semibold text-white">Nouveau</span>{SITE.announcement}</p>
          <a href={`tel:${SITE.phones[0].tel}`} className="hidden items-center gap-2 transition hover:text-white sm:flex">
            <Phone className="h-3.5 w-3.5" /> (+237) {SITE.phones[0].label}
          </a>
        </div>
      </div>
      <header className={cn('sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow,color] duration-500', over ? 'border-white/10 bg-transparent text-white' : 'bg-white/95 text-ink backdrop-blur', scrolled ? 'border-line shadow-[0_8px_24px_-20px_rgba(9,24,58,.5)]' : !over && 'border-transparent')}>
        <div className="wrap flex h-[76px] items-center justify-between gap-8">
          <Link href="/" aria-label="Pacifique Auto, accueil"><Logo light={over} /></Link>

          <nav className="hidden h-full items-stretch xl:flex" aria-label="Navigation principale" onMouseLeave={() => setOpen(null)}>
            {NAV.map((g) => (
              <div key={g.label} className="relative flex" onMouseEnter={() => setOpen(g.items ? g.label : null)}>
                <Link
                  href={g.href}
                  aria-expanded={g.items ? open === g.label : undefined}
                  onFocus={() => setOpen(g.items ? g.label : null)}
                  className={cn('relative flex items-center gap-1 whitespace-nowrap px-2.5 text-[14px] font-medium transition-colors xl:px-3.5', active(g.href) ? 'text-red' : over ? 'text-white/90 hover:text-white' : 'text-ink hover:text-red')}
                >
                  {g.label}
                  {g.items && <ChevronDown className={cn('h-3.5 w-3.5 transition-transform duration-300', open === g.label && 'rotate-180')} />}
                  <span className={cn('absolute inset-x-2.5 bottom-0 h-[2px] origin-left bg-red transition-transform duration-300 xl:inset-x-3.5', active(g.href) ? 'scale-x-100' : 'scale-x-0')} />
                </Link>
                {g.items && (
                  <div className={cn('absolute left-0 top-full w-[340px] pt-px transition-all duration-300 ease-out', open === g.label ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0')}>
                    <div className="rounded-b-md border border-line bg-white p-2 shadow-lift">
                      {g.items.map((i) => (
                        <Link key={i.href} href={i.href} className="group block rounded px-4 py-3 transition hover:bg-paper">
                          <span className="block text-[14px] font-semibold text-ink group-hover:text-red">{i.label}</span>
                          {i.desc && <span className="mt-0.5 block text-[13px] text-ink-3">{i.desc}</span>}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/os/login/" className={cn('hidden whitespace-nowrap text-[14px] font-medium transition-colors lg:inline', over ? 'text-white/90 hover:text-white' : 'text-ink hover:text-red')}>Espace client</Link>
            <Link href="/contact/#devis" className="btn-primary hidden h-11 px-5 sm:inline-flex">Demander un devis</Link>
            <button aria-label={mobile ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={mobile} aria-controls="menu-mobile" onClick={() => setMobile((m) => !m)} className={cn('grid h-11 w-11 place-items-center rounded xl:hidden', over ? 'text-white' : 'text-ink')}>
              {mobile ? <X /> : <Menu />}
            </button>
          </div>
        </div>

      </header>
        <div id="menu-mobile" className={cn('fixed inset-0 z-[60] overflow-y-auto bg-white transition-all duration-300 ease-out xl:hidden', mobile ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0')}>
          <div className="wrap flex h-[76px] items-center justify-between border-b border-line">
            <Link href="/" aria-label="Pacifique Auto, accueil" onClick={() => setMobile(false)}><Logo /></Link>
            <button aria-label="Fermer le menu" onClick={() => setMobile(false)} className="grid h-11 w-11 place-items-center rounded text-ink"><X /></button>
          </div>
          <nav className="wrap py-6" aria-label="Navigation mobile">
            {NAV.map((g) => (
              <div key={g.label} className="border-b border-line py-3">
                <Link href={g.href} onClick={() => setMobile(false)} className="block py-1 font-display text-[26px] font-semibold tracking-[-0.02em] text-ink">{g.label}</Link>
                {g.items && (
                  <div className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
                    {g.items.map((i) => <Link key={i.href} href={i.href} onClick={() => setMobile(false)} className="py-1.5 text-[15px] text-ink-2">{i.label}</Link>)}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-6 grid gap-3">
              <Link href="/contact/#devis" onClick={() => setMobile(false)} className="btn-primary">Demander un devis</Link>
              <Link href="/os/login/" onClick={() => setMobile(false)} className="btn-secondary">Espace client · PacifiqueOS</Link>
              <a href={`tel:${SITE.phones[0].tel}`} className="btn-secondary"><Phone className="h-4 w-4" /> (+237) {SITE.phones[0].label}</a>
            </div>
          </nav>
        </div>
    </>
  );
}
