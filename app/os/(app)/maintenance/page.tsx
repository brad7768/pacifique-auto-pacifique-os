'use client';
import Link from 'next/link';
import { Page } from '@/components/os/shell';
import { Badge, Card, CardHead, Kpi, STATUS_TONE, Table } from '@/components/os/ui';
import { IDS } from '@/lib/os/data';
import { useOS, M } from '@/lib/os/scenario';
import { woStatus } from '@/lib/os/derive';

export default function Maintenance() {
  const os = useOS();
  const s = woStatus(os.m);
  return (
    <Page>
      <div><h1 className="text-[24px] font-bold tracking-tight">Maintenance</h1><p className="text-[13px] text-[#5E6B86]">Interventions, préventif et ateliers.</p></div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Interventions ouvertes" value={6 + (s && s !== 'COMPLETED' ? 1 : 0)} sub="2 en attente pièces" />
        <Kpi label="Préventif < 7 j" value={9} tone="amber" sub="Dont #4318 dans 500 km" />
        <Kpi label="Urgentes" value={os.m < M.DONE ? 2 : 1} tone="red" sub="Freinage, turbo" />
        <Kpi label="Coût décembre" value="14,2M" sub="FCFA" />
      </div>
      <Card><CardHead title="Bons d’intervention" />
        <Table head={['Référence', 'Véhicule', 'Problème', 'Technicien', 'Statut']}>
          {s ? <tr><td><Link href="/os/maintenance/work-orders/wo-2026-4421/" className="font-semibold text-[#1A56C4]">{IDS.wo}</Link></td><td>Camion #452</td><td>Freinage — plaquettes avant</td><td>M. Tchinda</td><td><Badge tone={STATUS_TONE[s]}>{s}</Badge></td></tr>
            : <tr><td className="font-semibold text-[#8A96AE]">—</td><td>Camion #452</td><td>Alerte C1202 non diagnostiquée</td><td>—</td><td><Link href="/os/fleet/452/diagnostics/" className="font-semibold text-[#D91A2A]">Diagnostiquer →</Link></td></tr>}
          <tr><td className="font-semibold">WO-2026-4415</td><td>Camion #4227</td><td>Turbo moteur</td><td>R. Ekane</td><td><Badge tone="amber">WAITING PARTS</Badge></td></tr>
          <tr><td className="font-semibold">WO-2026-4409</td><td>Camion #4318</td><td>Vidange + filtres</td><td>J. Nana</td><td><Badge tone="blue">IN PROGRESS</Badge></td></tr>
          <tr><td className="font-semibold">WO-2026-4398</td><td>Camion #144</td><td>Pneus essieu 2</td><td>M. Tchinda</td><td><Badge tone="green">COMPLETED</Badge></td></tr>
        </Table>
      </Card>
    </Page>
  );
}
