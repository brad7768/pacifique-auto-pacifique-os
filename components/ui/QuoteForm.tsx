'use client';
import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SITE } from '@/lib/site';
import { saveLead } from '@/lib/leads';

const SERVICES: [string, string][] = [
  ['camion', 'Achat de camion (SINOTRUK HOHAN, Mercedes-Benz…)'],
  ['financement', 'Financement camion (Alios Finance)'],
  ['pieces', "Pièces d'origine (WABCO, MAHLE, Ren-Par…)"],
  ['maintenance', 'Maintenance & entretien'],
  ['agregats', 'Agrégats RAZEL (gravier, sable de carrière)'],
  ['livraison', 'Livraison de gravier sur chantier'],
  ['negoce', 'Négoce international (import / export)'],
  ['autre', 'Autre demande'],
];

export function QuoteForm() {
  const [service, setService] = useState('');
  const [modele, setModele] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const s = p.get('service');
    if (s && SERVICES.some(([k]) => k === s)) setService(s);
    setModele(p.get('modele') ?? '');
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? '').trim();
    const label = SERVICES.find(([k]) => k === get('service'))?.[1] ?? get('service');
    const lines = [
      'Bonjour Pacifique Auto,',
      `Je m'appelle ${get('first_name')} ${get('last_name')}${get('company') ? ` (${get('company')})` : ''}.`,
      `Ma demande concerne : ${label}${modele ? ` — ${modele}` : ''}.`,
      get('message') && `\n${get('message')}`,
      `\nTéléphone : ${get('phone')}${get('email') ? ` · Email : ${get('email')}` : ''}`,
    ].filter(Boolean);
    // Open WhatsApp synchronously (popup blockers), then store the lead in the background.
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    setBusy(true);
    await saveLead({
      first_name: get('first_name'), last_name: get('last_name'), company: get('company'), phone: get('phone'), email: get('email'),
      service: label + (modele ? ` — ${modele}` : ''), message: get('message'), source_page: window.location.pathname,
    });
    setBusy(false);
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-4 py-8" role="status">
        <CheckCircle2 className="h-10 w-10 text-[#16a34a]" strokeWidth={1.6} />
        <h3 className="h3 text-navy-900">Merci, votre demande est prête</h3>
        <p className="text-[15px] leading-relaxed text-ink-2">
          WhatsApp s&apos;est ouvert avec votre message : il ne reste qu&apos;à appuyer sur « Envoyer ». Notre équipe vous répond sous 24 h ouvrées. Vous pouvez aussi nous appeler au <a className="font-semibold text-ink underline" href={`tel:${SITE.phones[0].tel}`}>(+237) {SITE.phones[0].label}</a>.
        </p>
        <button onClick={() => setSent(false)} className="link-arrow mt-2">Nouvelle demande</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div><label htmlFor="first_name" className="field-label">Prénom *</label><input id="first_name" name="first_name" required autoComplete="given-name" className="field" /></div>
      <div><label htmlFor="last_name" className="field-label">Nom</label><input id="last_name" name="last_name" autoComplete="family-name" className="field" /></div>
      <div><label htmlFor="phone" className="field-label">Téléphone *</label><input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="+237 6XX XX XX XX" className="field" /></div>
      <div><label htmlFor="email" className="field-label">Email</label><input id="email" name="email" type="email" autoComplete="email" className="field" /></div>
      <div className="sm:col-span-2"><label htmlFor="company" className="field-label">Entreprise</label><input id="company" name="company" autoComplete="organization" className="field" /></div>
      <div className="sm:col-span-2">
        <label htmlFor="service" className="field-label">Votre demande concerne *</label>
        <select id="service" name="service" required value={service} onChange={(e) => setService(e.target.value)} className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230B1A33%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[right_16px_center] bg-no-repeat pr-10">
          <option value="" disabled>Choisir un service…</option>
          {SERVICES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
        {modele && <p className="mt-2 text-[13px] text-ink-3">Modèle : {modele}</p>}
      </div>
      <div className="sm:col-span-2"><label htmlFor="message" className="field-label">Message</label><textarea id="message" name="message" rows={5} placeholder="Quantité, lieu du chantier, délais…" className="field h-auto py-3" /></div>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-ink-3">Réponse sous 24 h ouvrées. Votre message s&apos;ouvre dans WhatsApp.</p>
        <button type="submit" disabled={busy} className="btn-primary">Envoyer ma demande <ArrowRight className="h-4 w-4" /></button>
      </div>
    </form>
  );
}
