'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import { STOCK, type StockItem } from '@/lib/stock';
import { cn } from '@/lib/cn';

const FILTERS = ['Tous', 'Benne', 'Plateau ridelles', 'Camion léger', 'Tracteur', 'Engin de chantier'] as const;
const BRANDS = ['Toutes marques', ...Array.from(new Set(STOCK.map((s) => s.brand))).sort()];

function Card({ it }: { it: StockItem }) {
  const [k, setK] = useState(0);
  const ph = it.photos[k];
  const name = [it.brand, it.model, it.body.toLowerCase(), it.config].join(' ');
  return (
    <article className={cn('group flex flex-col overflow-hidden rounded-lg border bg-white', it.offer ? 'border-red/60 ring-1 ring-red/20' : 'border-line')}>
      <div className="relative aspect-[4/3] overflow-hidden bg-navy-950">
        {ph.video ? (
          <video key={ph.video} className="h-full w-full object-cover" src={ph.video} poster={`${ph.src}.webp`} muted loop playsInline controls preload="none" aria-label={ph.alt} />
        ) : (
          <picture>
            <source media="(max-width: 700px)" srcSet={`${ph.src}-800.webp`} />
            <img key={ph.src} src={`${ph.src}.webp`} alt={ph.alt} loading="lazy" className="anim-fade h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
          </picture>
        )}
        <span className="absolute left-4 top-4 rounded-sm bg-white/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy-900">{it.body}</span>
        {it.offer && <span className="absolute bottom-4 left-4 rounded-sm bg-red px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white shadow-lg">{it.offer}</span>}
        {it.photos.some((x) => x.video) && <span className="pointer-events-none absolute right-4 top-4 flex items-center gap-1.5 rounded-sm bg-red px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white"><Play className="h-3 w-3" /> Vidéo</span>}
      </div>
      {it.photos.length > 1 && (
        <div className="flex gap-1.5 overflow-x-auto border-b border-line p-2">
          {it.photos.map((x, i) => (
            <button key={x.src} type="button" onClick={() => setK(i)} aria-label={`Voir la photo ${i + 1}`} className={cn('h-14 w-20 shrink-0 overflow-hidden rounded border-2 transition', i === k ? 'border-red' : 'border-transparent opacity-70 hover:opacity-100')}>
              <span className="relative block h-full w-full">
                <img src={`${x.src}-800.webp`} alt="" loading="lazy" className="h-full w-full object-cover" />
                {x.video && <Play className="absolute inset-0 m-auto h-5 w-5 fill-white text-white drop-shadow" />}
              </span>
            </button>
          ))}
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-ink-3">{it.brand}</p>
        <h3 className="mt-1 font-display text-[26px] font-semibold tracking-[-0.025em] text-navy-900">{it.config.includes('×') ? `${it.model} ${it.config}` : it.model}</h3>
        <p className="mt-1 text-[14px] text-ink-2">{it.config.includes('×') ? it.body : `${it.body}, ${it.config}`} · {it.color}</p>
        {it.condition && <p className="mt-3 text-[14px] font-medium text-navy-900">{it.condition}</p>}
        {it.tags && it.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {it.tags.map((t) => <span key={t} className="rounded-full border border-navy-900/20 bg-navy-900/[0.04] px-3 py-1 text-[12px] font-medium text-navy-900">{t}</span>)}
          </div>
        )}
        <div className="mt-auto flex items-center justify-between gap-4 pt-6">
          <span className="text-[13px] text-ink-3">Prix sur demande</span>
          <Link href={`/contact/?service=camion&modele=${encodeURIComponent(name)}#devis`} className="link-arrow text-[14px]">Demander un devis <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <Link href={`/contact/?service=financement&modele=${encodeURIComponent(name)}#devis`} className="mt-3 border-t border-line pt-3 text-[13px] text-ink-2 hover:text-red">Étudier un financement avec Alios Finance, 36 ou 48 mois →</Link>
      </div>
    </article>
  );
}

export function StockGallery() {
  const [f, setF] = useState<(typeof FILTERS)[number]>('Tous');
  const [b, setB] = useState(BRANDS[0]);
  const list = STOCK.filter((s) => (f === 'Tous' || s.body === f) && (b === BRANDS[0] || s.brand === b));
  return (
    <section id="stock" className="section scroll-mt-24 bg-paper">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div data-reveal>
            <p className="eyebrow">Nos véhicules en images</p>
            <h2 className="h2 mt-4 text-navy-900">Des camions prêts à travailler</h2>
            <p className="lead mt-5 max-w-xl">Bennes, plateaux, camions légers, tracteurs et engins de chantier. Disponibilité, année et prix : sur demande.</p>
          </div>
          <div data-reveal className="flex flex-col gap-2 md:items-end">
            <div className="flex flex-wrap gap-2 md:justify-end" role="group" aria-label="Type de carrosserie">
              {FILTERS.map((x) => (
                <button key={x} type="button" aria-pressed={f === x} onClick={() => setF(x)} className={cn('rounded-full border px-4 py-2 text-[14px] transition', f === x ? 'border-navy-900 bg-navy-900 text-white' : 'border-line bg-white text-ink hover:border-navy-900/40')}>{x}</button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 md:justify-end" role="group" aria-label="Marque">
              {BRANDS.map((x) => (
                <button key={x} type="button" aria-pressed={b === x} onClick={() => setB(x)} className={cn('rounded-full border px-3.5 py-1.5 text-[13px] transition', b === x ? 'border-red bg-red text-white' : 'border-line bg-white text-ink-2 hover:border-red/50')}>{x}</button>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((it) => <Card key={it.id} it={it} />)}
        </div>
        {list.length === 0 && <p className="mt-10 text-ink-2">Aucun véhicule pour ce filtre. <Link href="/contact/?service=camion#devis" className="link-arrow">Décrivez-nous votre besoin</Link></p>}
        <p className="mt-10 text-[13px] text-ink-3">Photos de véhicules transmises par Pacifique Auto. Année, état, disponibilité et prix à confirmer sur demande.</p>
      </div>
    </section>
  );
}
