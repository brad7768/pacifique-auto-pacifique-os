'use client';
import Link from 'next/link';
import { Page } from '@/components/os/shell';
import { Card, CardHead, Kpi } from '@/components/os/ui';
import { Bars, Donut, LineChart } from '@/components/os/viz';

export default function Finance() {
  return (
    <Page>
      <div><h1 className="text-[24px] font-bold tracking-tight">Finance</h1><p className="text-[13px] text-[#5E6B86]">Factures, dépenses, paiements, encours et financement de flotte.</p></div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Dépenses flotte (déc.)" value="94,8M" sub="FCFA · −4 % vs nov." />
        <Kpi label="Exposition 7 jours" value="247M" sub="FCFA" tone="amber" />
        <Kpi label="Encours financement" value="1,86 Md" sub="FCFA · 41 véhicules" />
        <Kpi label="Coût moyen / km" value="603" sub="FCFA" />
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Card><CardHead title="Dépenses mensuelles (M FCFA)" /><div className="p-4"><LineChart data={[88, 91, 86, 97, 102, 95, 99, 104, 98, 96, 99, 95]} labels={['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']} color="#09183A" /></div></Card>
        <Card><CardHead title="Répartition" /><div className="p-5"><Donut label="94,8M" sub="FCFA" parts={[{ label: 'Carburant', value: 41, color: '#09183A' }, { label: 'Maintenance & pièces', value: 23, color: '#1A56C4' }, { label: 'Financement', value: 22, color: '#7FB5FF' }, { label: 'Agrégats', value: 9, color: '#D91A2A' }, { label: 'Autres', value: 5, color: '#B8C3D6' }]} /></div></Card>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card><CardHead title="Accès rapides" /><ul className="divide-y divide-[#EEF1F6] text-[13px]">
          {[['Paiements & échéances', '/os/finance/payments/'], ['Facture INV-2026-00982 (maintenance)', '/os/finance/invoices/inv-2026-00982/'], ['Facture INV-2026-01017 (agrégats)', '/os/finance/invoices/inv-2026-01017/'], ['Fleet Finance (phase 2)', '/os/module/fleet-finance/']].map(([l, h]) => <li key={h}><Link href={h} className="flex justify-between px-5 py-3 hover:bg-[#F5F8FE]"><span className="font-semibold">{l}</span><span className="text-[#1A56C4]">→</span></Link></li>)}
        </ul></Card>
        <Card><CardHead title="Vieillissement des créances" /><div className="p-5"><Bars unit=" M" items={[{ label: '0–30 jours', value: 58.3 }, { label: '31–60 jours', value: 9.6, tone: '#E58A0B' }, { label: '> 60 jours', value: 4.1, tone: '#D91A2A' }]} /></div></Card>
      </div>
    </Page>
  );
}
