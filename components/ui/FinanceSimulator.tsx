'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';

/**
 * Calculateur indicatif : montant à financer et mensualité hors intérêts.
 * Aucun taux n'est affiché ni supposé : les conditions réelles sont fixées par Alios Finance.
 */
const fcfa = (n: number) => `${Math.round(n).toLocaleString('fr-FR').replace(/\u202f/g, ' ')} FCFA`;
const DUREES = [36, 48] as const;

export function FinanceSimulator({ dark = false, modele = '' }: { dark?: boolean; modele?: string }) {
  const [prix, setPrix] = useState(45_000_000);
  const [apportPct, setApportPct] = useState(20);
  const [duree, setDuree] = useState<(typeof DUREES)[number]>(48);
  const { apport, finance, mensuel } = useMemo(() => {
    const apport = (prix * apportPct) / 100;
    const finance = Math.max(0, prix - apport);
    return { apport, finance, mensuel: finance / duree };
  }, [prix, apportPct, duree]);

  const query = new URLSearchParams({
    service: 'financement',
    modele: `${modele ? `${modele} — ` : ''}prix ${fcfa(prix)}, apport ${apportPct} %, ${duree} mois`,
  }).toString();

  const label = dark ? 'text-white/60' : 'text-ink-3';
  const strong = dark ? 'text-white' : 'text-navy-900';
  const line = dark ? 'border-white/15' : 'border-line';

  return (
    <div className={cn('rounded-lg border p-6 md:p-8', dark ? 'border-white/15 bg-white/[0.04]' : 'border-line bg-white')}>
      <div className="grid gap-7">
        <label className="block">
          <span className={cn('flex items-baseline justify-between text-[13px] font-medium uppercase tracking-[0.14em]', label)}>
            Prix du véhicule <b className={cn('font-display text-[20px] normal-case tracking-[-0.02em]', strong)}>{fcfa(prix)}</b>
          </span>
          <input type="range" min={5_000_000} max={150_000_000} step={500_000} value={prix} onChange={(e) => setPrix(+e.target.value)} className="mt-3 w-full accent-[#D91A2A]" aria-label="Prix du véhicule en FCFA" />
        </label>
        <label className="block">
          <span className={cn('flex items-baseline justify-between text-[13px] font-medium uppercase tracking-[0.14em]', label)}>
            Apport <b className={cn('font-display text-[20px] normal-case tracking-[-0.02em]', strong)}>{apportPct} % · {fcfa(apport)}</b>
          </span>
          <input type="range" min={0} max={60} step={5} value={apportPct} onChange={(e) => setApportPct(+e.target.value)} className="mt-3 w-full accent-[#D91A2A]" aria-label="Apport en pourcentage" />
        </label>
        <div>
          <span className={cn('text-[13px] font-medium uppercase tracking-[0.14em]', label)}>Durée</span>
          <div className="mt-3 grid grid-cols-2 gap-2" role="group" aria-label="Durée du financement">
            {DUREES.map((d) => (
              <button key={d} type="button" aria-pressed={duree === d} onClick={() => setDuree(d)}
                className={cn('rounded-md border py-3 font-display text-[18px] font-semibold transition', duree === d ? 'border-red bg-red text-white' : dark ? 'border-white/20 text-white/80 hover:border-white/50' : 'border-line text-navy-900 hover:border-navy-900/40')}>
                {d} mois
              </button>
            ))}
          </div>
        </div>
      </div>
      <dl className={cn('mt-8 grid grid-cols-2 gap-6 border-t pt-6', line)}>
        <div>
          <dt className={cn('text-[12px] uppercase tracking-[0.14em]', label)}>Montant à financer</dt>
          <dd className={cn('mt-1 font-display text-[26px] font-semibold tracking-[-0.03em]', strong)}>{fcfa(finance)}</dd>
        </div>
        <div>
          <dt className={cn('text-[12px] uppercase tracking-[0.14em]', label)}>Par mois, hors intérêts</dt>
          <dd className="mt-1 font-display text-[26px] font-semibold tracking-[-0.03em] text-red">{fcfa(mensuel)}</dd>
        </div>
      </dl>
      <p className={cn('mt-4 text-[12px] leading-relaxed', label)}>
        Estimation indicative, hors intérêts, assurance et frais de dossier. Le taux, la décision et les conditions sont fixés par Alios Finance après étude de votre dossier.
      </p>
      <Link href={`/contact/?${query}#devis`} className="btn-primary mt-6 w-full justify-center">Étudier mon financement <ArrowRight className="h-4 w-4" /></Link>
    </div>
  );
}
