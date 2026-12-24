'use client';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Mountain, Package, Truck, Wrench, Landmark, Globe2, type LucideIcon } from 'lucide-react';
import { SITE } from '@/lib/site';
import { saveLead } from '@/lib/leads';
import { cn } from '@/lib/cn';

type Field = { id: string; label: string; options?: string[]; placeholder?: string };
type Need = { key: string; icon: LucideIcon; label: string; hint: string; fields: Field[] };

/** Mini-questionnaire en 4 étapes : besoin → détails → lieu et délai → coordonnées. La demande part rédigée sur WhatsApp. */
const NEEDS: Need[] = [
  { key: 'agregats', icon: Mountain, label: 'Gravier, gravats ou sable', hint: 'Livraison sur chantier ou enlèvement', fields: [
    { id: 'Matériau', label: 'Quel matériau ?', options: ['Gravier concassé', 'Gros gravier', 'Gravats', 'Sable fin', 'Sable de mer', 'Je ne sais pas encore'] },
    { id: 'Quantité', label: 'Quelle quantité ?', options: ['Moins de 30 t', '30 à 100 t', '100 à 500 t', 'Plus de 500 t'] },
    { id: 'Usage', label: 'Pour quel usage ? (facultatif)', placeholder: 'Béton, fondation, voirie, remblai…' },
  ] },
  { key: 'pieces', icon: Package, label: 'Pièces de rechange', hint: 'Camions et voitures', fields: [
    { id: 'Véhicule', label: 'Pour quel véhicule ?', options: ['Camion', 'Semi-remorque', 'Voiture'] },
    { id: 'Marque', label: 'Quelle marque ?', options: ['SINOTRUK', 'Mercedes-Benz', 'Volvo', 'DAF', 'Renault Trucks', 'Autre'] },
    { id: 'Pièce', label: 'Quelle pièce ?', placeholder: 'Référence, nom de la pièce ou numéro de châssis' },
  ] },
  { key: 'camion', icon: Truck, label: 'Camion neuf', hint: 'SINOTRUK, Mercedes-Benz et plus', fields: [
    { id: 'Marque', label: 'Une marque en tête ?', options: ['SINOTRUK HOHAN 8×4', 'Mercedes-Benz', 'Volvo', 'DAF', 'Renault Trucks', 'À conseiller'] },
    { id: 'Nombre', label: 'Combien de véhicules ?', options: ['1', '2 à 5', 'Plus de 5'] },
    { id: 'Financement', label: 'Besoin d’un financement ?', options: ['Oui, avec Alios Finance', 'Non', 'À étudier'] },
  ] },
  { key: 'maintenance', icon: Wrench, label: 'Maintenance', hint: 'Entretien, panne, urgence', fields: [
    { id: 'Type', label: 'Quel type d’intervention ?', options: ['Entretien préventif', 'Panne / réparation', 'Urgence'] },
    { id: 'Véhicule', label: 'Quel véhicule ?', placeholder: 'Marque, modèle, kilométrage…' },
  ] },
  { key: 'financement', icon: Landmark, label: 'Financement', hint: 'Avec Alios Finance', fields: [
    { id: 'Durée', label: 'Quelle durée ?', options: ['36 mois', '48 mois', 'À conseiller'] },
    { id: 'Véhicule', label: 'Quel véhicule envisagez-vous ?', placeholder: 'Modèle, nombre…' },
  ] },
  { key: 'negoce', icon: Globe2, label: 'Import / export', hint: 'Marchandises et véhicules', fields: [
    { id: 'Sens', label: 'Import ou export ?', options: ['Import', 'Export'] },
    { id: 'Marchandise', label: 'Quelle marchandise ?', placeholder: 'Nature, volume, pays…' },
  ] },
];
const DELAIS = ['Urgent (sous 48 h)', 'Cette semaine', 'Ce mois-ci', 'Je me renseigne'];
const STEPS = ['Votre besoin', 'Les détails', 'Lieu et délai', 'Vos coordonnées'];

export function Questionnaire() {
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState<Need | null>(null);
  const [a, setA] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const set = (k: string, v: string) => setA((x) => ({ ...x, [k]: v }));

  const canNext = [
    !!need,
    !!need && need.fields.filter((f) => f.options).every((f) => a[f.id]),
    !!a['Lieu'] && !!a['Délai'],
    !!a['Nom'] && (a['Téléphone'] ?? '').replace(/\D/g, '').length >= 8,
  ][step];

  async function submit() {
    if (!need) return;
    const details = need.fields.filter((f) => a[f.id]).map((f) => `• ${f.id} : ${a[f.id]}`);
    const lines = [
      'Bonjour Pacifique Auto,',
      `Je m'appelle ${a['Nom']}${a['Entreprise'] ? ` (${a['Entreprise']})` : ''}.`,
      `Mon besoin : ${need.label}.`,
      ...details,
      `• Lieu : ${a['Lieu']}`,
      `• Délai : ${a['Délai']}`,
      `\nTéléphone : ${a['Téléphone']}`,
    ];
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    setSent(true);
    await saveLead({
      first_name: a['Nom'], company: a['Entreprise'], phone: a['Téléphone'], service: need.label,
      message: [...details, `• Lieu : ${a['Lieu']}`, `• Délai : ${a['Délai']}`].join('\n'), source_page: `${window.location.pathname}#questionnaire`,
    });
  }

  const chip = (on: boolean) => cn('rounded-md border px-4 py-2.5 text-left text-[14px] transition duration-300',
    on ? 'border-navy-900 bg-navy-900 text-white' : 'border-line bg-white text-ink hover:border-navy-900/40');

  if (sent) {
    return (
      <div className="rounded-lg bg-white p-8 text-ink shadow-lift md:p-10" role="status">
        <CheckCircle2 className="h-10 w-10 text-[#16a34a]" strokeWidth={1.6} />
        <h3 className="mt-5 font-display text-[28px] font-semibold tracking-[-0.025em] text-navy-900">Merci, votre demande est prête</h3>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-2">WhatsApp s&apos;est ouvert avec votre demande rédigée : il ne reste qu&apos;à appuyer sur « Envoyer ». Vous pouvez aussi nous appeler au <a className="font-semibold text-ink underline" href={`tel:${SITE.phones[0].tel}`}>(+237) {SITE.phones[0].label}</a>.</p>
        <button onClick={() => { setSent(false); setStep(0); setNeed(null); setA({}); }} className="link-arrow mt-6">Faire une autre demande</button>
      </div>
    );
  }

  return (
    <div id="questionnaire" className="scroll-mt-28 rounded-lg bg-white p-6 text-ink shadow-lift md:p-10">
      {/* progression */}
      <div className="flex items-center justify-between gap-4">
        <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-red">Étape {step + 1} sur 4</p>
        <p className="text-[13px] text-ink-3">Moins d&apos;une minute</p>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {STEPS.map((s, i) => <span key={s} className={cn('h-1 rounded-full transition-colors duration-500', i <= step ? 'bg-red' : 'bg-line')} />)}
      </div>
      <h3 className="mt-7 font-display text-[26px] font-semibold tracking-[-0.025em] text-navy-900 md:text-[30px]">{STEPS[step]}</h3>

      <div key={step} className="anim-rise mt-6 min-h-[220px]">
        {step === 0 && (
          <div className="grid gap-2.5 sm:grid-cols-2">
            {NEEDS.map((n) => (
              <button key={n.key} type="button" onClick={() => { setNeed(n); setA({}); setStep(1); }}
                className={cn('group flex items-center gap-4 rounded-md border p-4 text-left transition duration-300', need?.key === n.key ? 'border-navy-900 bg-navy-900 text-white' : 'border-line hover:border-navy-900/40')}>
                <n.icon className={cn('h-6 w-6 shrink-0', need?.key === n.key ? 'text-white' : 'text-red')} strokeWidth={1.5} />
                <span><span className="block text-[15px] font-semibold">{n.label}</span><span className={cn('block text-[13px]', need?.key === n.key ? 'text-white/70' : 'text-ink-3')}>{n.hint}</span></span>
              </button>
            ))}
          </div>
        )}

        {step === 1 && need && (
          <div className="space-y-6">
            {need.fields.map((f) => (
              <div key={f.id}>
                <p className="mb-2.5 text-[14px] font-medium text-ink">{f.label}</p>
                {f.options ? (
                  <div className="flex flex-wrap gap-2">{f.options.map((o) => <button key={o} type="button" onClick={() => set(f.id, o)} className={chip(a[f.id] === o)}>{o}</button>)}</div>
                ) : (
                  <input className="field" value={a[f.id] ?? ''} placeholder={f.placeholder} onChange={(e) => set(f.id, e.target.value)} />
                )}
              </div>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <label htmlFor="q-lieu" className="mb-2.5 block text-[14px] font-medium text-ink">Où ? (ville, quartier ou chantier)</label>
              <input id="q-lieu" className="field" value={a['Lieu'] ?? ''} placeholder="Ex. Douala, Bonabéri" onChange={(e) => set('Lieu', e.target.value)} />
            </div>
            <div>
              <p className="mb-2.5 text-[14px] font-medium text-ink">Pour quand ?</p>
              <div className="flex flex-wrap gap-2">{DELAIS.map((o) => <button key={o} type="button" onClick={() => set('Délai', o)} className={chip(a['Délai'] === o)}>{o}</button>)}</div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <div><label htmlFor="q-nom" className="field-label">Nom *</label><input id="q-nom" className="field" autoComplete="name" value={a['Nom'] ?? ''} onChange={(e) => set('Nom', e.target.value)} /></div>
            <div><label htmlFor="q-tel" className="field-label">Téléphone / WhatsApp *</label><input id="q-tel" className="field" type="tel" autoComplete="tel" placeholder="+237 6XX XX XX XX" value={a['Téléphone'] ?? ''} onChange={(e) => set('Téléphone', e.target.value)} /></div>
            <div className="sm:col-span-2"><label htmlFor="q-ent" className="field-label">Entreprise (facultatif)</label><input id="q-ent" className="field" autoComplete="organization" value={a['Entreprise'] ?? ''} onChange={(e) => set('Entreprise', e.target.value)} /></div>
            {need && (
              <div className="rounded-md bg-paper p-4 text-[13px] leading-relaxed text-ink-2 sm:col-span-2">
                <span className="font-semibold text-ink">Récapitulatif : </span>{need.label}{need.fields.filter((f) => a[f.id]).map((f) => ` · ${a[f.id]}`).join('')} · {a['Lieu']} · {a['Délai']}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-6">
        {step > 0 ? <button type="button" onClick={() => setStep(step - 1)} className="link-arrow"><ArrowLeft className="h-4 w-4" /> Retour</button> : <span className="text-[13px] text-ink-3">Choisissez votre besoin pour commencer</span>}
        {step < 3 ? (
          <button type="button" disabled={!canNext} onClick={() => setStep(step + 1)} className="btn-primary disabled:cursor-not-allowed disabled:opacity-40">Continuer <ArrowRight className="h-4 w-4" /></button>
        ) : (
          <button type="button" disabled={!canNext} onClick={submit} className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"><Check className="h-4 w-4" /> Envoyer ma demande</button>
        )}
      </div>
    </div>
  );
}
