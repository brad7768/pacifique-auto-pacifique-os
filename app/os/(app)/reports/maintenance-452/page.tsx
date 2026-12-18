'use client';
import { useState } from 'react';
import { Download, Send } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, Kpi, Notice, Table } from '@/components/os/ui';
import { Donut } from '@/components/os/viz';
import { WorkflowRail } from '@/components/os/workflow';
import { IDS } from '@/lib/os/data';
import { useOS, M } from '@/lib/os/scenario';
import { invM, poTotal, supplier } from '@/lib/os/derive';
import { dt, fcfa } from '@/lib/os/format';

export default function ReportM() {
  const os = useOS();
  const [busy, setBusy] = useState(false);
  if (os.m < M.INVOICED) return <Page><WorkflowRail chain="m" /><Notice tone="blue">Le rapport d’incident se publie une fois la facture émise. Il assemble automatiquement les données de chaque module.</Notice></Page>;
  const v = invM();
  const first = os.log.find((e) => e.id === 's1')!.at; const done = os.log.find((e) => e.id === 'm11')!.at;
  const hours = Math.round((done - first) / 3600000);
  const downCost = Math.round((hours / 24) * 185000);
  const publish = () => { setBusy(true); setTimeout(() => { os.advanceM(M.REPORT, { toast: { tone: 'success', title: 'Rapport publié', body: 'Partagé avec la direction (Executive Report) et archivé dans Documents.' } }); setBusy(false); }, 600); };
  return (
    <Page>
      <WorkflowRail chain="m" />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5E6B86]">RPT-452-1218 · Rapport d’incident maintenance</p><h1 className="text-[24px] font-bold tracking-tight">Camion #452 — Avarie freinage, de l’alerte à la facture</h1></div>
        <div className="flex gap-2"><Btn size="sm"><Download className="h-3.5 w-3.5" />PDF</Btn>{os.m < M.REPORT ? <Btn size="sm" variant="primary" loading={busy} onClick={publish}><Send className="h-3.5 w-3.5" />Publier</Btn> : <Badge tone="green">Publié</Badge>}</div>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Kpi label="Alerte → remise en service" value={`${hours} h`} sub="Objectif 48 h" tone={hours <= 48 ? 'green' : 'amber'} />
        <Kpi label="Coût direct" value={`${Math.round(v.ht / 1000)} k`} sub="FCFA HT (pièces + MO)" />
        <Kpi label="Immobilisation" value={`${Math.round(downCost / 1000)} k`} sub="FCFA (185 000/j)" tone="red" />
        <Kpi label="Réassort stock" value="+22" sub="Seuil WABCO rétabli" tone="green" />
        <Kpi label="Étapes tracées" value={os.log.filter((e) => e.id.startsWith('m') || e.id === 's1').length} sub="Journal d’audit" />
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card>
          <CardHead title="Chaîne complète" />
          <Table head={['Heure', 'Étape', 'Acteur', 'Référence']}>
            {[...os.log].reverse().filter((e) => e.id.startsWith('m') || e.id === 's1').map((e) => <tr key={e.id}><td className="font-mono text-[12px]">{dt(e.at)}</td><td>{e.action}</td><td>{e.who === 'system' ? 'PacifiqueOS' : e.who === 'alain' ? 'Alain Nkoulou' : e.who === 'christelle' ? 'Christelle Ewane' : e.who === 'tchinda' ? 'M. Tchinda' : 'Jean Kamdem'}</td><td className="font-mono text-[12px] text-[#1A56C4]">{e.ref}</td></tr>)}
          </Table>
        </Card>
        <div className="space-y-5">
          <Card><CardHead title="Coût total de l’incident" /><div className="p-5"><Donut label={`${Math.round((v.ht + downCost) / 1000)}k`} sub="FCFA" parts={[{ label: 'Pièces', value: v.parts, color: '#1A56C4' }, { label: 'Main d’œuvre', value: v.labour, color: '#09183A' }, { label: 'Immobilisation', value: downCost, color: '#D91A2A' }]} /></div></Card>
          <Card><CardHead title="Enseignements" /><ul className="space-y-3 p-5 text-[13px]">
            <li>• Le stock WABCO 4721950 à Ngodi Akwa était sous le seuil (1/8) : le réassort groupé évite 2 commandes urgentes par trimestre.</li>
            <li>• Offre retenue : {supplier(os.winner ?? 'gpn').name} ({fcfa(poTotal(os.winner))}). Délai court préféré au prix unitaire le plus bas.</li>
            <li>• Recommandation : ajouter l’usure plaquettes (C1311) aux alertes préventives à 4 mm.</li>
          </ul></Card>
        </div>
      </div>
    </Page>
  );
}
