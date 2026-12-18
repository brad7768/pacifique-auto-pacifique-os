'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AlertTriangle, Check, Truck } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, Notice } from '@/components/os/ui';
import { DeliveryMap } from '@/components/os/viz';
import { WorkflowRail } from '@/components/os/workflow';
import { IDS, MATERIAL, VEHICLES } from '@/lib/os/data';
import { useOS, A, M } from '@/lib/os/scenario';
import { cn } from '@/lib/cn';

export default function Dispatch() {
  const os = useOS();
  const r = useRouter();
  const [truck, setTruck] = useState('418');
  const [busy, setBusy] = useState(false);
  const candidates = VEHICLES.filter((v) => ['452', '418', '509', '144'].includes(v.id)).map((v) => {
    const blocked = v.id === '452' && os.m < M.DONE;
    const busyTruck = v.id === '509' ? 'Rotation #883 en cours' : v.id === '144' ? 'Bafoussam — 260 km' : null;
    return { ...v, blocked, busyTruck, eta: v.id === '418' ? '12 min' : v.id === '452' ? '—' : v.id === '509' ? '1 h 40' : '4 h 30' };
  });
  const go = () => {
    setBusy(true);
    setTimeout(() => { os.advanceA(A.DISPATCHED, { toast: { tone: 'success', title: 'Livraison #884 dispatchée', body: 'Camion #418 · Paul Essomba. Mission envoyée sur l’application conducteur.', href: '/os/geoaggregates/weighbridge/', cta: 'Aller au pont-bascule' } }); r.push('/os/geoaggregates/weighbridge/'); }, 700);
  };
  return (
    <Page>
      <WorkflowRail chain="a" />
      <div><h1 className="text-[24px] font-bold tracking-tight">Dispatch</h1><p className="text-[13px] text-[#5E6B86]">Carte + opérations live + livraisons + véhicules. Affecter un camion, un conducteur, une commande.</p></div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Card dark className="overflow-hidden"><CardHead dark title="Zone Douala — live" right={<span className="text-[11px] font-semibold uppercase tracking-wider text-[#7FB5FF]">{os.a >= A.DISPATCHED ? 'Mission #884 active' : 'En attente d’affectation'}</span>} /><div className="h-[380px]"><DeliveryMap progress={os.tripProgress} active={os.a === A.TRANSIT} /></div></Card>
        <Card>
          <CardHead title={`Mission · ${IDS.del}`} />
          <div className="space-y-4 p-5">
            <div className="rounded-md bg-[#F7F9FC] p-3 text-[13px]"><p className="font-semibold">{MATERIAL.name} · 20 t</p><p className="text-[#5E6B86]">{MATERIAL.quarry} → {MATERIAL.destination}</p><p className="text-[#5E6B86]">Fenêtre client {MATERIAL.window}</p></div>
            {os.a === A.ORDER ? (
              <>
                <p className="text-[11px] font-bold uppercase tracking-[0.07em] text-[#5E6B86]">Choisir un camion</p>
                <ul className="space-y-2">
                  {candidates.map((v) => (
                    <li key={v.id}>
                      <button disabled={v.blocked || !!v.busyTruck} onClick={() => setTruck(v.id)} className={cn('flex w-full items-center gap-3 rounded-md border p-3 text-left transition', truck === v.id ? 'border-[#1A56C4] bg-[#F1F6FE]' : 'border-[#E6EBF3] hover:border-[#B8C3D6]', (v.blocked || v.busyTruck) && 'cursor-not-allowed opacity-70')}>
                        <Truck className="h-5 w-5 shrink-0 text-[#5E6B86]" />
                        <span className="min-w-0 flex-1"><span className="block text-[13px] font-semibold">{v.code} · {v.driver}</span><span className="block text-[12px] text-[#5E6B86]">{v.blocked ? 'Alerte freinage C1202 — immobilisé' : v.busyTruck ?? `Disponible · ${v.site} · à ${v.eta} de la carrière`}</span></span>
                        {v.blocked ? <Badge tone="red"><AlertTriangle className="h-3 w-3" />Bloqué</Badge> : v.busyTruck ? <Badge tone="gray">Occupé</Badge> : truck === v.id ? <Check className="h-4 w-4 text-[#1A56C4]" /> : <Badge tone="green">Libre</Badge>}
                      </button>
                    </li>
                  ))}
                </ul>
                <Btn variant="primary" className="w-full" loading={busy} onClick={go}>Affecter #418 et envoyer la mission</Btn>
              </>
            ) : <Notice tone="green"><b>Camion #418 · Paul Essomba</b> affecté. Mission acceptée sur l’application conducteur.</Notice>}
          </div>
        </Card>
      </div>
    </Page>
  );
}
