'use client';
import Link from 'next/link';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, Kpi, STATUS_TONE, Table } from '@/components/os/ui';
import { Bars } from '@/components/os/viz';
import { WorkflowRail } from '@/components/os/workflow';
import { IDS, MATERIAL } from '@/lib/os/data';
import { useOS, A } from '@/lib/os/scenario';
import { deliveryStatus } from '@/lib/os/derive';

export default function Geo() {
  const os = useOS();
  const st = deliveryStatus(os.a, os.tripProgress);
  return (
    <Page>
      <WorkflowRail chain="a" />
      <div className="flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-[24px] font-bold tracking-tight">GeoAggregates — opérations matériaux</h1><p className="text-[13px] text-[#5E6B86]">Carrière → pesée → livraison → preuve → facturation. Projet {MATERIAL.project}.</p></div><Btn href="/os/geoaggregates/dispatch/" variant="dark" size="sm">Ouvrir le dispatch</Btn></div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Tonnage livré (jour)" value={`${os.a >= A.DELIVERED ? 412 : 392} t`} sub="Objectif 480 t" />
        <Kpi label="Rotations" value={`${os.a >= A.DELIVERED ? 21 : 20}/28`} sub="7 restantes" />
        <Kpi label="Retards" value={os.a === A.ORDER ? 2 : 1} tone={os.a === A.ORDER ? 'red' : 'amber'} sub="Fenêtre client" />
        <Kpi label="e-POD signés" value={`${os.a >= A.EPOD ? 21 : 20}`} sub="100 % avec GPS" tone="green" />
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card><CardHead title="Commandes de matériaux" />
          <Table head={['Commande', 'Matériau', 'Quantité', 'Origine → destination', 'Livraison', 'Statut']}>
            <tr className="bg-[#F5F8FE]"><td><Link href="/os/geoaggregates/orders/mo-2026-0884/" className="font-semibold text-[#1A56C4]">{IDS.mo}</Link></td><td>{MATERIAL.name}</td><td>20 t</td><td>Yassa Quarry → Bonabéri</td><td><Link href="/os/geoaggregates/deliveries/884/" className="text-[#1A56C4]">#884</Link></td><td><Badge tone={os.a === A.ORDER ? 'red' : STATUS_TONE[st]}>{os.a === A.ORDER ? 'Retardée' : st}</Badge></td></tr>
            <tr><td className="font-semibold">MO-2026-0881</td><td>Sable 0/4</td><td>60 t</td><td>Yassa Quarry → Yaoundé</td><td>#879–881</td><td><Badge tone="blue">IN TRANSIT</Badge></td></tr>
            <tr><td className="font-semibold">MO-2026-0877</td><td>Latérite</td><td>120 t</td><td>Yassa Quarry → Bonabéri</td><td>#861–866</td><td><Badge tone="green">DELIVERED</Badge></td></tr>
          </Table>
        </Card>
        <Card><CardHead title="Stock carrière" /><div className="p-5"><Bars unit=" t" items={[{ label: 'Gravier 10/20', value: os.a >= A.WEIGHED ? 1820 : 1840 }, { label: 'Sable 0/4', value: 2410 }, { label: 'Gravier 5/15', value: 960 }, { label: 'Latérite', value: 3150, tone: '#8A96AE' }]} /></div></Card>
      </div>
    </Page>
  );
}
