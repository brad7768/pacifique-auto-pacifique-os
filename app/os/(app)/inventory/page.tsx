'use client';
import { useState } from 'react';
import { PackageCheck } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, Kpi, Notice, Panel, Table, useLoad } from '@/components/os/ui';
import { WorkflowRail } from '@/components/os/workflow';
import { IDS } from '@/lib/os/data';
import { useOS, M } from '@/lib/os/scenario';
import { wabcoStock } from '@/lib/os/derive';
import { dt } from '@/lib/os/format';

export default function Inventory() {
  const os = useOS();
  const load = useLoad();
  const [busy, setBusy] = useState(false);
  const st = wabcoStock(os.m);
  const ev = (id: string) => os.log.find((e) => e.id === id);
  const receive = () => { setBusy(true); setTimeout(() => { os.advanceM(M.RECEIVED, { toast: { tone: 'success', title: `${IDS.grn} — réception validée`, body: '+24 WABCO 4721950, +20 DOT4. 2 plaquettes réservées automatiquement pour WO-2026-4421.', href: '/os/maintenance/work-orders/wo-2026-4421/', cta: 'Ouvrir l’intervention' } }); setBusy(false); }, 700); };
  const moves = [
    os.m >= M.ISSUED && { t: 'ISSUED', l: 'Sortie', ref: IDS.wo, q: -2, at: ev('m10')?.at },
    os.m >= M.RECEIVED && { t: 'RESERVED', l: 'Réservation', ref: IDS.wo, q: 2, at: ev('m9')?.at },
    os.m >= M.RECEIVED && { t: 'RECEIVED', l: 'Réception', ref: `${IDS.grn} · ${IDS.po}`, q: 24, at: ev('m9')?.at },
    { t: 'TRANSFERRED', l: 'Transfert', ref: 'Yassa → Ngodi Akwa', q: 1, at: Date.UTC(2026, 11, 14, 9, 5) },
    { t: 'ISSUED', l: 'Sortie', ref: 'WO-2026-4119 (Camion #310)', q: -2, at: Date.UTC(2026, 11, 9, 14, 30) },
    { t: 'RETURNED', l: 'Retour', ref: 'WO-2026-4097', q: 1, at: Date.UTC(2026, 11, 6, 10, 12) },
  ].filter(Boolean) as { t: string; l: string; ref: string; q: number; at: number }[];
  return (
    <Page>
      <WorkflowRail chain="m" />
      <div><h1 className="text-[24px] font-bold tracking-tight">Stock — Ngodi Akwa Depot</h1><p className="text-[13px] text-[#5E6B86]">1 284 références · valeur 186,4 M FCFA · chaque mouvement est tracé.</p></div>
      {os.m === M.PO_OK && <Notice tone="amber" action={<Btn variant="primary" loading={busy} onClick={receive}><PackageCheck className="h-4 w-4" />Réceptionner {IDS.po}</Btn>}><b>Livraison arrivée au quai 2 :</b> {IDS.po}, 24 plaquettes WABCO 4721950 + 20 DOT4. Contrôle quantité et certificat d’origine OK.</Notice>}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Kpi label="WABCO 4721950 · stock" value={st.qty} tone={st.available < st.min ? 'red' : undefined} sub={`Seuil ${st.min}`} />
        <Kpi label="Réservé" value={st.reserved} sub={st.reserved ? IDS.wo : '—'} />
        <Kpi label="Disponible" value={st.available} tone={st.available < st.min ? 'red' : 'green'} sub={st.available < st.min ? 'Sous le seuil' : 'OK'} />
        <Kpi label="En commande" value={st.onOrder} sub={st.onOrder ? IDS.po : '—'} />
        <Kpi label="Références sous seuil" value={os.m >= M.RECEIVED ? 6 : 7} tone="amber" sub="Réassort suggéré" />
      </div>
      <Card>
        <CardHead title="Mouvements — WABCO 4721950" />
        <Panel load={load}>
          <Table head={['Date', 'Type', 'Référence', 'Quantité', 'Opérateur']} align={['l', 'l', 'l', 'r', 'l']}>
            {moves.map((m, i) => <tr key={i}><td className="font-mono text-[12px]">{dt(m.at)}</td><td><Badge tone={m.t === 'RECEIVED' ? 'green' : m.t === 'ISSUED' ? 'red' : m.t === 'RESERVED' ? 'amber' : 'blue'}>{m.l}</Badge></td><td>{m.ref}</td><td className={`text-right font-semibold tabular-nums ${m.q > 0 ? 'text-[#0B7A4B]' : 'text-[#D91A2A]'}`}>{m.t === 'RESERVED' ? `(${m.q})` : m.q > 0 ? `+${m.q}` : m.q}</td><td>{i < 3 && os.m >= M.RECEIVED ? 'M. Tchinda' : 'Magasin'}</td></tr>)}
          </Table>
        </Panel>
      </Card>
    </Page>
  );
}
