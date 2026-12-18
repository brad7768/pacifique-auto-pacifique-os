'use client';
import { useEffect, useState } from 'react';
import { Scale } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, KV, Notice, Table } from '@/components/os/ui';
import { WorkflowRail } from '@/components/os/workflow';
import { IDS, WEIGHING } from '@/lib/os/data';
import { useOS, A } from '@/lib/os/scenario';
import { kg } from '@/lib/os/format';

export default function Weighbridge() {
  const os = useOS();
  const [phase, setPhase] = useState<'idle' | 'reading' | 'stable'>(os.a >= A.WEIGHED ? 'stable' : 'idle');
  const [val, setVal] = useState(os.a >= A.WEIGHED ? WEIGHING.gross : 0);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (phase !== 'reading') return;
    let v = 0; const target = WEIGHING.gross;
    const i = setInterval(() => {
      v = v + (target - v) * 0.22 + (Math.random() - 0.5) * 300;
      if (Math.abs(target - v) < 120) { setVal(target); setPhase('stable'); clearInterval(i); } else setVal(Math.round(v / 10) * 10);
    }, 90);
    return () => clearInterval(i);
  }, [phase]);
  const validate = () => { setBusy(true); setTimeout(() => { os.advanceA(A.WEIGHED, { toast: { tone: 'success', title: `Ticket ${IDS.ticket} émis`, body: `Net ${kg(WEIGHING.net)} · conforme à la commande (20 t ± 2 %).`, href: '/os/geoaggregates/deliveries/884/', cta: 'Démarrer le trajet' } }); setBusy(false); }, 600); };
  const done = os.a >= A.WEIGHED;
  return (
    <Page>
      <WorkflowRail chain="a" />
      <div><h1 className="text-[24px] font-bold tracking-tight">Pont-bascule — Yassa Quarry</h1><p className="text-[13px] text-[#5E6B86]">Capacité 80 t · étalonné le 15 déc. 2026 · opérateur Brice Tchoua</p></div>
      {os.a < A.DISPATCHED && <Notice tone="amber" action={<Btn href="/os/geoaggregates/dispatch/" variant="primary">Dispatch</Btn>}>Aucun camion attendu : la livraison #884 doit d’abord être affectée.</Notice>}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Card dark>
          <CardHead dark title="Lecture en direct" right={<Badge tone={phase === 'stable' ? 'green' : phase === 'reading' ? 'amber' : 'gray'}>{phase === 'stable' ? 'Stable' : phase === 'reading' ? 'Stabilisation…' : 'En attente'}</Badge>} />
          <div className="p-6 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">Poids brut</p>
            <p className="mt-3 font-mono text-[64px] font-bold leading-none tabular-nums text-white sm:text-[80px]">{new Intl.NumberFormat('fr-FR').format(val).replace(/\u202f/g, ' ')}<span className="ml-2 text-[24px] text-white/50">kg</span></p>
            <div className="mx-auto mt-6 h-2 max-w-sm rounded-full bg-white/10"><div className="h-2 rounded-full bg-[#3B8BFF] transition-[width] duration-100" style={{ width: `${(val / 80000) * 100}%` }} /></div>
            <p className="mt-2 text-[11.5px] text-white/50">0 — 80 000 kg</p>
            {os.a === A.DISPATCHED && phase === 'idle' && <Btn variant="primary" className="mt-6" onClick={() => setPhase('reading')}><Scale className="h-4 w-4" />Peser le Camion #418</Btn>}
          </div>
        </Card>
        <Card>
          <CardHead title={`Ticket de pesée ${done || phase === 'stable' ? IDS.ticket : ''}`} />
          <div className="space-y-5 p-5">
            <KV cols={2} items={[['Véhicule', 'Camion #418 · LT-998-MN'], ['Conducteur', 'Paul Essomba'], ['Matériau', 'Gravier concassé 10/20'], ['Commande', IDS.mo], ['Origine', 'Yassa Quarry'], ['Destination', 'Douala Project Site']]} />
            <div className="grid grid-cols-3 gap-3 rounded-md bg-[#F7F9FC] p-4 text-center">
              <div><p className="text-[11px] font-semibold uppercase text-[#5E6B86]">Brut</p><p className="mt-1 text-[18px] font-bold tabular-nums">{phase === 'stable' ? kg(WEIGHING.gross) : '—'}</p></div>
              <div><p className="text-[11px] font-semibold uppercase text-[#5E6B86]">Tare</p><p className="mt-1 text-[18px] font-bold tabular-nums">{kg(WEIGHING.tare)}</p></div>
              <div><p className="text-[11px] font-semibold uppercase text-[#5E6B86]">Net</p><p className="mt-1 text-[18px] font-bold tabular-nums text-[#1A56C4]">{phase === 'stable' ? kg(WEIGHING.net) : '—'}</p></div>
            </div>
            {phase === 'stable' && !done && <Btn variant="primary" className="w-full" loading={busy} onClick={validate}>Valider la pesée et imprimer le ticket</Btn>}
            {done && <Notice tone="green" action={<Btn variant="primary" href="/os/geoaggregates/deliveries/884/">Livraison #884 →</Btn>}>Pesée validée par Brice Tchoua. Ticket joint à la livraison et à la future facture.</Notice>}
          </div>
        </Card>
      </div>
      <Card><CardHead title="Pesées récentes" />
        <Table head={['Heure', 'Véhicule', 'Matériau', 'Destination', 'Brut', 'Tare', 'Net', 'Ticket']} align={['l', 'l', 'l', 'l', 'r', 'r', 'r', 'l']}>
          {done && <tr className="bg-[#F5F8FE]"><td>09:02</td><td className="font-semibold">Camion #418</td><td>Gravier 10/20</td><td>Douala Project Site</td><td className="text-right tabular-nums">32 450</td><td className="text-right tabular-nums">12 300</td><td className="text-right font-semibold tabular-nums text-[#1A56C4]">20 150</td><td className="font-mono text-[12px]">{IDS.ticket}</td></tr>}
          <tr><td>08:41</td><td>Camion #509</td><td>Gravier 10/20</td><td>Douala Project Site</td><td className="text-right tabular-nums">31 980</td><td className="text-right tabular-nums">12 100</td><td className="text-right font-semibold tabular-nums">19 880</td><td className="font-mono text-[12px]">BP-2026-1218-009</td></tr>
          <tr><td>08:07</td><td>Camion #310</td><td>Sable 0/4</td><td>Site BTP — Yaoundé</td><td className="text-right tabular-nums">31 200</td><td className="text-right tabular-nums">12 050</td><td className="text-right font-semibold tabular-nums">19 150</td><td className="font-mono text-[12px]">BP-2026-1218-008</td></tr>
        </Table>
      </Card>
    </Page>
  );
}
