'use client';
import Link from 'next/link';
import { useState } from 'react';
import { CheckCircle2, PackageMinus } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, KV, Notice, PageHead, Stepper, STATUS_TONE, Table, Timeline } from '@/components/os/ui';
import { WorkflowRail } from '@/components/os/workflow';
import { IDS, WO_LABOUR, WO_LINES } from '@/lib/os/data';
import { useOS, M } from '@/lib/os/scenario';
import { woCost, woStatus } from '@/lib/os/derive';
import { dt, fcfa } from '@/lib/os/format';

const STEPS = ['OPEN', 'WAITING PARTS', 'IN PROGRESS', 'COMPLETED'];

export default function WorkOrder() {
  const os = useOS();
  const [busy, setBusy] = useState(false);
  const [qc, setQc] = useState({ pressure: false, test: false, torque: false });
  const s = woStatus(os.m);
  if (!s) return <Page><WorkflowRail chain="m" /><Notice tone="blue" action={<Btn href="/os/fleet/452/diagnostics/" variant="primary">Diagnostic</Btn>}>{IDS.wo} sera ouvert à la confirmation du diagnostic du Camion #452.</Notice></Page>;
  const c = woCost();
  const ev = (id: string) => os.log.find((e) => e.id === id);
  const issue = () => { setBusy(true); setTimeout(() => { os.advanceM(M.ISSUED, { toast: { tone: 'success', title: 'Pièces sorties du stock', body: '2 × WABCO 4721950, 2 × DOT4 imputées à WO-2026-4421. Intervention démarrée.' } }); setBusy(false); }, 600); };
  const complete = () => { setBusy(true); setTimeout(() => { os.advanceM(M.DONE, { toast: { tone: 'success', title: 'WO-2026-4421 terminé', body: 'Camion #452 remis en service. Alerte ALR-2026-7781 clôturée.', href: '/os/finance/invoices/inv-2026-00982/', cta: 'Voir la facture' } }); setBusy(false); }, 800); };
  const allQc = qc.pressure && qc.test && qc.torque;
  return (
    <Page>
      <WorkflowRail chain="m" />
      <PageHead eyebrow="Bon d’intervention" title={IDS.wo} badge={<><Badge tone="red" dot={false}>Critique</Badge><Badge tone={STATUS_TONE[s]}>{s}</Badge></>}
        meta={[['Véhicule', 'Camion #452 — SINOTRUK HOWO T5G'], ['Site', 'Ngodi Akwa Depot'], ['Technicien', 'M. Tchinda'], ['Alerte', IDS.alert]]}
        actions={os.m === M.RECEIVED ? <Btn variant="primary" loading={busy} onClick={issue}><PackageMinus className="h-4 w-4" />Sortir les pièces et démarrer</Btn> : os.m >= M.DONE ? <Btn variant="primary" href="/os/finance/invoices/inv-2026-00982/">Facture →</Btn> : null} />
      <Card className="p-5"><Stepper steps={STEPS} current={s === 'COMPLETED' ? 4 : STEPS.indexOf(s)} /></Card>
      {s === 'WAITING PARTS' && os.m < M.RECEIVED && <Notice tone="amber"><b>En attente de pièces.</b> 1 plaquette en stock pour 2 requises. Suivi : <Link className="font-semibold underline" href={os.m >= M.AWARDED ? '/os/procurement/orders/po-4398/' : '/os/procurement/requests/pr-2026-0311/'}>{os.m >= M.AWARDED ? IDS.po : IDS.pr}</Link>.</Notice>}
      {os.m === M.ISSUED && (
        <Notice tone="blue" action={<Btn variant="primary" loading={busy} disabled={!allQc} onClick={complete}><CheckCircle2 className="h-4 w-4" />Clôturer l’intervention</Btn>}>
          <p className="mb-2 font-semibold">Contrôle qualité avant remise en service</p>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            {([['pressure', 'Pression circuit 2 ≥ 7,5 bar (relevé 8,1)'], ['test', 'Essai de freinage sur 2 km'], ['torque', 'Couple de serrage étriers 180 Nm']] as const).map(([k, l]) => <label key={k} className="flex items-center gap-2"><input type="checkbox" checked={qc[k]} onChange={(e) => setQc({ ...qc, [k]: e.target.checked })} className="h-4 w-4 accent-[#1A56C4]" />{l}</label>)}
          </div>
        </Notice>
      )}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="space-y-5">
          <Card><CardHead title="Problème signalé" /><div className="space-y-4 p-5"><p className="text-[14px]">Alerte pression de freinage C1202 — remplacement des plaquettes avant, purge du circuit.</p><KV items={[['Localisation', 'Ngodi Akwa Depot, baie 3'], ['Technicien', 'M. Tchinda'], ['VIN', 'LZZ8CLVB6RB123452']]} /></div></Card>
          <Card><CardHead title="Pièces" />
            <Table head={['Pièce', 'Référence', 'Qté', 'Statut', 'Prix unitaire', 'Total']} align={['l', 'l', 'r', 'l', 'r', 'r']}>
              {WO_LINES.map((l) => <tr key={l.ref}><td className="font-semibold">{l.name}</td><td>{l.ref === 'WABCO 4721950' ? <Link href="/os/parts/wabco-4721950/" className="text-[#1A56C4]">{l.ref}</Link> : l.ref}</td><td className="text-right">{l.qty}</td><td><Badge tone={os.m >= M.ISSUED ? 'green' : os.m >= M.RECEIVED ? 'amber' : 'gray'}>{os.m >= M.ISSUED ? 'Sortie' : os.m >= M.RECEIVED ? 'Réservée' : 'Commandée'}</Badge></td><td className="text-right tabular-nums">{fcfa(l.unit)}</td><td className="text-right tabular-nums">{fcfa(l.unit * l.qty)}</td></tr>)}
            </Table>
          </Card>
          <Card><CardHead title="Temps & main d’œuvre" /><div className="p-5"><KV items={[['Heures', os.m >= M.DONE ? `${WO_LABOUR.hours} h` : os.m >= M.ISSUED ? 'En cours' : '—'], ['Taux horaire', fcfa(WO_LABOUR.rate)], ['Coût main d’œuvre', fcfa(c.labour)]]} /></div></Card>
        </div>
        <div className="space-y-5">
          <Card><CardHead title="Coût total" /><div className="space-y-2 p-5 text-[13.5px]"><p className="flex justify-between"><span className="text-[#5E6B86]">Pièces</span><b className="tabular-nums">{fcfa(c.parts)}</b></p><p className="flex justify-between"><span className="text-[#5E6B86]">Main d’œuvre</span><b className="tabular-nums">{fcfa(c.labour)}</b></p><p className="flex justify-between border-t border-[#EEF1F6] pt-2 text-[16px]"><b>Total HT</b><b className="tabular-nums text-[#D91A2A]">{fcfa(c.total)}</b></p></div></Card>
          <Card><CardHead title="Chronologie" /><div className="p-5"><Timeline items={[
            { title: 'Créé', sub: 'Depuis le diagnostic C1202', at: ev('m2') && dt(ev('m2')!.at), state: 'done' },
            { title: 'Pièces commandées', sub: os.m >= M.AWARDED ? IDS.po : IDS.pr, at: ev('m3') && dt(ev('m3')!.at), state: os.m >= M.PR ? 'done' : 'todo' },
            { title: 'Pièces réservées', at: ev('m9') && dt(ev('m9')!.at), state: os.m >= M.RECEIVED ? 'done' : 'todo' },
            { title: 'En cours', at: ev('m10') && dt(ev('m10')!.at), state: os.m >= M.DONE ? 'done' : os.m >= M.ISSUED ? 'now' : 'todo' },
            { title: 'Contrôle qualité & terminé', at: ev('m11') && dt(ev('m11')!.at), state: os.m >= M.DONE ? 'done' : 'todo' },
          ]} /></div></Card>
        </div>
      </div>
    </Page>
  );
}
