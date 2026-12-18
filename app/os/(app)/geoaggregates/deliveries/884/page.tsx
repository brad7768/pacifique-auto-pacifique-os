'use client';
import { useState } from 'react';
import { Navigation, Phone } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, KV, Notice, Stepper, STATUS_TONE } from '@/components/os/ui';
import { DeliveryMap } from '@/components/os/viz';
import { WorkflowRail } from '@/components/os/workflow';
import { IDS, WEIGHING } from '@/lib/os/data';
import { useOS, A, TRIP_MS } from '@/lib/os/scenario';
import { deliveryStatus } from '@/lib/os/derive';
import { kg, time } from '@/lib/os/format';

const STEPS = ['DISPATCHED', 'IN TRANSIT', 'ARRIVING', 'DELIVERED'];

export default function Live() {
  const os = useOS();
  const [busy, setBusy] = useState(false);
  const p = os.tripProgress;
  const st = deliveryStatus(os.a, p);
  const km = 24.6; const left = Math.max(0, km * (1 - p));
  const etaMin = Math.round(52 * (1 - p));
  const start = () => { setBusy(true); setTimeout(() => { os.advanceA(A.TRANSIT, { toast: { tone: 'info', title: 'Livraison #884 en transit', body: `Trajet rejoué en accéléré (${TRIP_MS / 1000} s pour 52 min réelles).` } }); setBusy(false); }, 400); };
  return (
    <Page>
      <WorkflowRail chain="a" />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5E6B86]">{IDS.mo} · ticket {os.a >= A.WEIGHED ? IDS.ticket : '—'}</p><h1 className="flex items-center gap-3 text-[24px] font-bold tracking-tight">Livraison d’agrégats #884 <Badge tone={STATUS_TONE[st]}>{st}</Badge></h1></div>
        {os.a === A.WEIGHED && <Btn variant="primary" loading={busy} onClick={start}><Navigation className="h-4 w-4" />Démarrer le trajet</Btn>}
        {os.a >= A.DELIVERED && os.a < A.EPOD && <Btn variant="primary" href="/os/geoaggregates/epod/884/">Signer l’e-POD</Btn>}
      </div>
      {os.a < A.WEIGHED && <Notice tone="amber" action={<Btn href={os.a < A.DISPATCHED ? '/os/geoaggregates/dispatch/' : '/os/geoaggregates/weighbridge/'} variant="primary">{os.a < A.DISPATCHED ? 'Dispatch' : 'Pont-bascule'}</Btn>}>Le camion doit être {os.a < A.DISPATCHED ? 'affecté' : 'pesé au départ'} avant de partir.</Notice>}
      <Card className="p-5"><Stepper steps={STEPS} current={st === 'DELIVERED' ? 4 : Math.max(0, STEPS.indexOf(st))} /></Card>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card dark className="overflow-hidden">
          <CardHead dark title="Suivi en temps réel" right={os.a === A.TRANSIT && <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#7FB5FF]"><span className="h-2 w-2 animate-pulse rounded-full bg-[#3B8BFF]" />GPS · 2 s</span>} />
          <div className="h-[400px]"><DeliveryMap progress={p} active={os.a === A.TRANSIT} /></div>
          <div className="grid grid-cols-2 border-t border-[#1B2D5C] sm:grid-cols-4">
            {[['Distance restante', `${left.toFixed(1).replace('.', ',')} km`], ['ETA', os.a >= A.DELIVERED ? 'Arrivé' : os.a === A.TRANSIT ? `${etaMin} min · ${time(os.ca + etaMin * 60000)}` : '52 min'], ['Vitesse', os.a === A.TRANSIT ? `${Math.round(34 + Math.sin(p * 20) * 8)} km/h` : '0 km/h'], ['Charge', kg(WEIGHING.net)]].map(([k, v]) => (
              <div key={k} className="border-[#1B2D5C] p-4 [&:not(:last-child)]:border-r"><p className="text-[10.5px] font-semibold uppercase tracking-[0.07em] text-white/50">{k}</p><p className="mt-1 text-[16px] font-bold tabular-nums text-white">{v}</p></div>
            ))}
          </div>
        </Card>
        <div className="space-y-5">
          <Card><CardHead title="Mission" /><div className="p-5"><KV cols={2} items={[['Camion', '#418 · SINOTRUK HOWO 371'], ['Conducteur', 'Paul Essomba'], ['Origine', 'Yassa Quarry'], ['Destination', 'Douala Project Site'], ['Réceptionnaire', 'Aline Mbarga'], ['Fenêtre', '09:00 – 12:00']]} /><Btn size="sm" className="mt-4"><Phone className="h-3.5 w-3.5" />Appeler le conducteur</Btn></div></Card>
          <Card><CardHead title="Événements" /><ul className="divide-y divide-[#EEF1F6] text-[13px]">
            {os.a >= A.DELIVERED && <li className="px-5 py-2.5"><b>Entrée géorepérage chantier</b><span className="block text-[12px] text-[#5E6B86]">Douala Project Site · rayon 150 m</span></li>}
            {p > 0.55 && <li className="px-5 py-2.5"><b>Pont du Wouri franchi</b><span className="block text-[12px] text-[#5E6B86]">Trafic fluide</span></li>}
            {p > 0.25 && <li className="px-5 py-2.5"><b>Carrefour Ndokoti</b><span className="block text-[12px] text-[#5E6B86]">Ralentissement 4 min</span></li>}
            {os.a >= A.TRANSIT && <li className="px-5 py-2.5"><b>Départ carrière</b><span className="block text-[12px] text-[#5E6B86]">Scellé benne n° 0884-A</span></li>}
            {os.a < A.TRANSIT && <li className="px-5 py-6 text-center text-[12.5px] text-[#5E6B86]">Aucun événement : le trajet n’a pas commencé.</li>}
          </ul></Card>
        </div>
      </div>
    </Page>
  );
}
