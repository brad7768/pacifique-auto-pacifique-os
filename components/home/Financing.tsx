import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FinanceSimulator } from '@/components/ui/FinanceSimulator';

/** Accueil : le financement avec Alios Finance, mis en avant avec un calculateur indicatif. */
const STEPS = [
  { t: 'Choisissez votre camion', d: 'Benne, plateau, tracteur ou engin : nous définissons la configuration avec vous.' },
  { t: 'Nous montons le dossier', d: 'Liste des pièces, préparation et transmission à Alios Finance.' },
  { t: 'Alios Finance étudie', d: 'Décision et conditions communiquées par Alios Finance.' },
  { t: 'Le camion travaille', d: 'Livraison, mise en service, puis remboursement sur 36 ou 48 mois.' },
];

export function Financing() {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-red/20 blur-[140px]" />
      <div className="wrap section relative grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p data-reveal className="eyebrow">Financement · avec Alios Finance</p>
          <h2 data-reveal className="mt-6 font-display text-[clamp(44px,6.2vw,104px)] font-semibold leading-[0.9] tracking-[-0.045em]">
            Roulez maintenant<span className="text-red">.</span><br />Payez sur 48 mois<span className="text-red">.</span>
          </h2>
          <p data-reveal className="mt-7 max-w-lg text-[17px] leading-relaxed text-white/70">
            Avec notre partenaire Alios Finance, votre camion se met au travail tout de suite et se rembourse pendant qu’il génère du chiffre d’affaires. Nous préparons le dossier avec vous, du choix du véhicule à la livraison.
          </p>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 sm:grid-cols-2">
            {STEPS.map((s, k) => (
              <li key={s.t} data-reveal className="bg-navy-950 p-6">
                <span className="font-display text-[14px] font-semibold text-red">0{k + 1}</span>
                <p className="mt-2 font-semibold">{s.t}</p>
                <p className="mt-1 text-[14px] leading-relaxed text-white/60">{s.d}</p>
              </li>
            ))}
          </ol>
          <Link data-reveal href="/solutions/financement/" className="link-arrow mt-8 inline-flex text-white">Tout sur le financement <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div data-reveal>
          <FinanceSimulator dark />
        </div>
      </div>
    </section>
  );
}
