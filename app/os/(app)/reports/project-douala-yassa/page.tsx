'use client';
import { useState } from 'react';
import { Download, RefreshCw } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, Kpi, Notice, Table } from '@/components/os/ui';
import { Bars, LineChart } from '@/components/os/viz';
import { WorkflowRail } from '@/components/os/workflow';
import { IDS } from '@/lib/os/data';
import { useOS, A } from '@/lib/os/scenario';
import { invA } from '@/lib/os/derive';
import { fcfa } from '@/lib/os/format';

export default function ProjectReport() {
  const os = useOS();
  const [busy, setBusy] = useState(false);
  const inc = os.a >= A.PAID;
  const t = 8400 + (inc ? 20.15 : 0);
  const update = () => { setBusy(true); setTimeout(() => { os.advanceA(A.REPORT, { toast: { tone: 'success', title: 'Rapport projet mis à jour', body: 'Livraison #884 consolidée : tonnage, coût et délais.' } }); setBusy(false); }, 600); };
  return (
    <Page>
      <WorkflowRail chain="a" />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5E6B86]">Rapport de projet · lot 2 Bonabéri</p><h1 className="text-[24px] font-bold tracking-tight">Axe Douala – Yassa</h1></div>
        <div className="flex gap-2"><Btn size="sm"><Download className="h-3.5 w-3.5" />PDF</Btn>{os.a === A.PAID && <Btn size="sm" variant="primary" loading={busy} onClick={update}><RefreshCw className="h-3.5 w-3.5" />Consolider #884</Btn>}{os.a >= A.REPORT && <Badge tone="green">À jour</Badge>}</div>
      </div>
      {os.a < A.PAID && <Notice tone="blue">La livraison #884 apparaîtra ici une fois payée. Le rapport ne compte que les livraisons prouvées (e-POD) et rapprochées.</Notice>}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Kpi label="Tonnage livré" value={`${new Intl.NumberFormat('fr-FR').format(Math.round(t))} t`} sub="Prévu 12 000 t" />
        <Kpi label="Livraisons" value={inc ? 421 : 420} sub="100 % avec e-POD" tone="green" />
        <Kpi label="Ponctualité" value="96,2 %" sub="Fenêtre client respectée" />
        <Kpi label="Coût matériaux" value="159,6M" sub="FCFA HT" />
        <Kpi label="Camions affectés" value="23" sub="0 incident HSE" />
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Card><CardHead title="Tonnage hebdomadaire" /><div className="p-4"><LineChart data={[610, 720, 690, 810, 760, 840, 880, 910]} labels={['S44', 'S45', 'S46', 'S47', 'S48', 'S49', 'S50', 'S51']} unit=" t" /></div></Card>
        <Card><CardHead title="Par matériau" /><div className="p-5"><Bars unit=" t" items={[{ label: 'Latérite', value: 4120 }, { label: 'Gravier 10/20', value: Math.round(2460 + (inc ? 20.15 : 0)) }, { label: 'Sable 0/4', value: 1820 }]} /></div></Card>
      </div>
      <Card><CardHead title="Dernières livraisons consolidées" />
        <Table head={['Livraison', 'Camion', 'Matériau', 'Net', 'e-POD', 'Facture', 'Statut']}>
          {inc && <tr className="bg-[#F5F8FE]"><td className="font-semibold">#884</td><td>#418</td><td>Gravier 10/20</td><td className="tabular-nums">20,15 t</td><td className="font-mono text-[11.5px]">{os.epod?.hash.slice(0, 10)}…</td><td>{IDS.invA} · {fcfa(invA().ttc)}</td><td><Badge tone="green">Payée</Badge></td></tr>}
          <tr><td className="font-semibold">#883</td><td>#509</td><td>Gravier 10/20</td><td className="tabular-nums">19,88 t</td><td className="font-mono text-[11.5px]">7c41e0a9b2…</td><td>INV-2026-01012</td><td><Badge tone="amber">Émise</Badge></td></tr>
          <tr><td className="font-semibold">#866</td><td>#310</td><td>Latérite</td><td className="tabular-nums">21,40 t</td><td className="font-mono text-[11.5px]">e09f1d24c8…</td><td>INV-2026-00917</td><td><Badge tone="green">Payée</Badge></td></tr>
        </Table>
      </Card>
    </Page>
  );
}
