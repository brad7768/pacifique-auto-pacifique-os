import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { QuoteForm } from '@/components/ui/QuoteForm';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact et demande de devis',
  description: 'Contactez Pacifique Auto à Douala : camions, financement, pièces, agrégats RAZEL ou maintenance. Réponse sous 24 h ouvrées.',
};

export default function Contact() {
  return (
    <>
      <PageHero
        crumbs={[['Contact']]}
        eyebrow="Contact & devis"
        title={<>Parlons de<br />votre projet</>}
        lead="Camion, financement, pièces, gravier ou maintenance : notre équipe répond à toutes vos demandes sous 24 h ouvrées."
      />
      <section className="section bg-paper">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="self-start space-y-px overflow-hidden rounded-md border border-line bg-line" data-reveal>
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="group flex gap-5 bg-white p-7 transition hover:bg-navy-900">
              <MessageCircle className="h-6 w-6 shrink-0 text-red" strokeWidth={1.6} />
              <div><p className="font-semibold text-ink group-hover:text-white">WhatsApp</p><p className="mt-1 text-[15px] text-ink-2 group-hover:text-white/70">(+237) {SITE.phones[0].label} · réponse rapide</p></div>
            </a>
            <div className="flex gap-5 bg-white p-7">
              <Phone className="h-6 w-6 shrink-0 text-red" strokeWidth={1.6} />
              <div><p className="font-semibold text-ink">Téléphones</p>
                {SITE.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="mt-1 block text-[15px] text-ink-2 transition hover:text-red">(+237) {p.label}</a>)}
              </div>
            </div>
            <div className="flex gap-5 bg-white p-7">
              <Mail className="h-6 w-6 shrink-0 text-red" strokeWidth={1.6} />
              <div><p className="font-semibold text-ink">Email</p><a href={`mailto:${SITE.email}`} className="mt-1 block text-[15px] text-ink-2 transition hover:text-red">{SITE.email}</a></div>
            </div>
            <div className="flex gap-5 bg-white p-7">
              <MapPin className="h-6 w-6 shrink-0 text-red" strokeWidth={1.6} />
              <div><p className="font-semibold text-ink">Siège principal</p><p className="mt-1 text-[15px] text-ink-2">{SITE.address}</p>
                <p className="mt-4 font-semibold text-ink">Dépôt d&apos;agrégats</p><p className="mt-1 text-[15px] text-ink-2">{SITE.depot}</p></div>
            </div>
            <div className="flex gap-5 bg-white p-7">
              <Clock className="h-6 w-6 shrink-0 text-red" strokeWidth={1.6} />
              <div><p className="font-semibold text-ink">Horaires</p><p className="mt-1 text-[15px] text-ink-2">{SITE.hours}</p></div>
            </div>
          </div>

          <div id="devis" className="scroll-mt-28 rounded-md border border-line bg-white p-7 md:p-12" data-reveal style={{ ['--d' as string]: '120ms' }}>
            <p className="eyebrow">Demande de devis</p>
            <h2 className="mt-4 font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] text-navy-900">Décrivez votre besoin</h2>
            <p className="mt-3 text-[15px] text-ink-2">Les champs marqués * sont obligatoires.</p>
            <div className="mt-10"><QuoteForm /></div>
          </div>
        </div>
      </section>
    </>
  );
}
