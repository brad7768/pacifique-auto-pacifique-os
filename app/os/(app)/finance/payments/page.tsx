'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Landmark } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, Kpi, Notice, Panel, Table, useLoad } from '@/components/os/ui';
import { WorkflowRail } from '@/components/os/workflow';
import { IDS } from '@/lib/os/data';
import { useOS, A, M } from '@/lib/os/scenario';
import { invA, invM } from '@/lib/os/derive';
import { fcfa } from '@/lib/os/format';

export default function Payments() {
  const os = useOS();
  const load = useLoad();
  const [busy, setBusy] = useState(false);
  const reconcile = () => { setBusy(true); setTimeout(() => { os.advanceA(A.PAID, { toast: { tone: 'success', title: `Paiement ${IDS.pay} rapproché`, body: `${fcfa(invA().ttc)} reçus sur Afriland First Bank. ${IDS.invA} soldée.`, href: '/os/reports/project-douala-yassa/', cta: 'Rapport projet' } }); setBusy(false); }, 700); };
  return (
    <Page>
      <WorkflowRail chain="a" />
      <div><h1 className="text-[24px] font-bold tracking-tight">Paiements</h1><p className="text-[13px] text-[#5E6B86]">Encaissements, échéances, retards et références bancaires.</p></div>
      {os.a === A.INVOICED && <Notice tone="blue" action={<Btn variant="primary" loading={busy} onClick={reconcile}><Landmark className="h-4 w-4" />Rapprocher</Btn>}><b>Relevé bancaire importé :</b> virement entrant de {fcfa(invA().ttc)}, libellé « PACIFIC FLEET {IDS.invA} ». Correspondance automatique à 100 %.</Notice>}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Encaissé (déc.)" value="38,2M" sub="FCFA" tone="green" />
        <Kpi label="À recevoir" value="62,4M" sub="12 factures < 7 j" />
        <Kpi label="En retard" value="4,1M" sub="2 factures" tone="red" />
        <Kpi label="DSO" value="27 j" sub="Objectif 30 j" />
      </div>
      <Card><CardHead title="Factures & paiements" />
        <Panel load={load}>
          <Table head={['Facture', 'Objet', 'Montant TTC', 'Échéance', 'Statut', 'Référence']} align={['l', 'l', 'r', 'l', 'l', 'l']}>
            {os.a >= A.INVOICED && <tr><td><Link href="/os/finance/invoices/inv-2026-01017/" className="font-semibold text-[#1A56C4]">{IDS.invA}</Link></td><td>Agrégats livraison #884</td><td className="text-right tabular-nums">{fcfa(invA().ttc)}</td><td>17 janv. 2027</td><td><Badge tone={os.a >= A.PAID ? 'green' : 'amber'}>{os.a >= A.PAID ? 'PAID' : 'PENDING'}</Badge></td><td className="font-mono text-[12px]">{os.a >= A.PAID ? IDS.pay : '—'}</td></tr>}
            {os.m >= M.INVOICED && <tr><td><Link href="/os/finance/invoices/inv-2026-00982/" className="font-semibold text-[#1A56C4]">{IDS.invM}</Link></td><td>Maintenance Camion #452</td><td className="text-right tabular-nums">{fcfa(invM().ttc)}</td><td>17 janv. 2027</td><td><Badge tone="amber">PENDING</Badge></td><td>—</td></tr>}
            <tr><td className="font-semibold">INV-2026-00941</td><td>Pièces — réassort novembre</td><td className="text-right tabular-nums">{fcfa(3412000)}</td><td>02 déc. 2026</td><td><Badge tone="red">OVERDUE</Badge></td><td>—</td></tr>
            <tr><td className="font-semibold">INV-2026-00917</td><td>Agrégats MO-2026-0861</td><td className="text-right tabular-nums">{fcfa(8964000)}</td><td>28 nov. 2026</td><td><Badge tone="green">PAID</Badge></td><td className="font-mono text-[12px]">PAY-2026-0431</td></tr>
          </Table>
        </Panel>
      </Card>
    </Page>
  );
}
