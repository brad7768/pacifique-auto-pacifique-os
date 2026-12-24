import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { d } from '@/components/ui/Blocks';

/** Gros plans d'un tracteur FAW JH6 (photos transmises par Pacifique Auto). */
const DETAILS = [
  { img: 'faw-jh6-detail-roue', t: 'Roues et pneumatiques', d: 'Jantes, pneus et moyeux, vus de près.' },
  { img: 'faw-jh6-detail-suspension', t: 'Suspension à lames', d: 'Ressorts à lames et pont moteur, qui portent la charge.' },
  { img: 'faw-jh6-detail-reservoirs', t: 'Réservoirs et équipements', d: 'Carburant, filtres et réservoirs d’air fixés sur le châssis.' },
  { img: 'faw-jh6-detail-chassis', t: 'Châssis', d: 'Longerons, faisceaux et organes accessibles pour l’entretien.' },
];

export function TruckDetails() {
  return (
    <section className="bg-navy-950 pb-24 text-white md:pb-32">
      <div className="wrap">
        <div className="grid gap-6 border-t border-white/10 pt-14 md:grid-cols-[1fr_auto] md:items-end">
          <div data-reveal>
            <p className="eyebrow">Dans le détail</p>
            <h2 className="mt-5 font-display text-[clamp(34px,4.2vw,60px)] font-semibold leading-[0.98] tracking-[-0.04em]">Ce qui ne se voit pas<br />sur une fiche technique<span className="text-red">.</span></h2>
          </div>
          <Link data-reveal href="/solutions/maintenance/" className="link-arrow text-white">Notre atelier <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DETAILS.map((x, k) => (
            <figure key={x.img} data-reveal style={d(k * 90)} className="group overflow-hidden rounded-lg border border-white/10 bg-navy-900">
              <div className="aspect-[4/5] overflow-hidden">
                <picture>
                  <source media="(max-width: 700px)" srcSet={`/images/stock/${x.img}-800.webp`} />
                  <img src={`/images/stock/${x.img}.webp`} alt={x.t} loading="lazy" className="h-full w-full object-cover transition duration-[1200ms] ease-out group-hover:scale-[1.05]" />
                </picture>
              </div>
              <figcaption className="p-5">
                <p className="font-display text-[19px] font-semibold tracking-[-0.02em]">{x.t}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-white/60">{x.d}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 text-[12px] text-white/40">Photos : tracteur FAW JH6 420 6×4.</p>
      </div>
    </section>
  );
}
