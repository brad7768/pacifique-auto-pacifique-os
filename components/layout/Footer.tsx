import Link from 'next/link';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { NAV, SITE } from '@/lib/site';

export function Footer() {
  const solutions = NAV[0].items!;
  const industries = NAV[1].items!;
  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-6 max-w-xs text-[14px] leading-relaxed">
            Agrégats RAZEL livrés sur chantier, camions, pièces d&apos;origine, maintenance et négoce international. Votre partenaire depuis 2003, à Douala.
          </p>
        </div>
        <div>
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white">Solutions</h2>
          <ul className="mt-5 space-y-3 text-[14px]">
            {solutions.map((s) => <li key={s.href}><Link href={s.href} className="transition hover:text-white">{s.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white">Entreprise</h2>
          <ul className="mt-5 space-y-3 text-[14px]">
            {industries.map((s) => <li key={s.href}><Link href={s.href} className="transition hover:text-white">{s.label}</Link></li>)}
            <li><Link href="/marques/" className="transition hover:text-white">Nos marques</Link></li>
            <li><Link href="/a-propos/" className="transition hover:text-white">À propos</Link></li>
            <li><Link href="/ressources/actualites/" className="transition hover:text-white">Actualités</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white">Contact</h2>
          <ul className="mt-5 space-y-4 text-[14px]">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-red" />{SITE.address}</li>
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-red" />
              <span className="space-y-1">{SITE.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="block transition hover:text-white">(+237) {p.label}</a>)}</span>
            </li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-red" /><a href={`mailto:${SITE.email}`} className="transition hover:text-white">{SITE.email}</a></li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-red" />{SITE.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-3 py-6 text-[12.5px] text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {SITE.legal}. Tous droits réservés.</p>
          <div className="flex gap-6">
            <Link href="/mentions-legales/" className="transition hover:text-white">Mentions légales</Link>
            <Link href="/confidentialite/" className="transition hover:text-white">Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Bonjour Pacifique Auto, ')}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift transition hover:scale-105"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.03c-.24.68-1.42 1.3-1.96 1.35-.5.05-1.13.07-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.26-.29.57-.36.76-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.62-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.21.55.33.07.12.07.69-.17 1.37z" /></svg>
    </a>
  );
}
