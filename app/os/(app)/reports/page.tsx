'use client';
import Link from 'next/link';
import { Page } from '@/components/os/shell';
import { Badge, Card, CardHead, Kpi } from '@/components/os/ui';
import { useOS, M, A } from '@/lib/os/scenario';

export default function Reports() {
  const os = useOS();
  return (
    <Page>
      <div><h1 className="text-[24px] font-bold tracking-tight">Rapports & Executive Report</h1><p className="text-[13px] text-[#5E6B86]">Que se passe-t-il ? Où perdons-nous de l’argent ? Quels risques demandent une décision ?</p></div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Coût d’immobilisation (déc.)" value="6,8M" sub="FCFA · 3 véhicules en cause" tone="red" />
        <Kpi label="Véhicule le plus coûteux" value="#4227" sub="812 FCFA/km" tone="amber" />
        <Kpi label="Fournisseur à risque" value="TruckTec" sub="3 retards en 90 j" tone="amber" />
        <Kpi label="Commandes en retard" value="2" sub="Livraisons agrégats" />
      </div>
      <Card><CardHead title="Rapports disponibles" />
        <ul className="divide-y divide-[#EEF1F6] text-[13px]">
          {[
            ['Rapport d’incident — Camion #452', '/os/reports/maintenance-452/', os.m >= M.REPORT ? ['Publié', 'green'] : os.m >= M.INVOICED ? ['Prêt', 'amber'] : ['En cours', 'gray']],
            ['Rapport projet — Axe Douala – Yassa', '/os/reports/project-douala-yassa/', os.a >= A.REPORT ? ['À jour', 'green'] : ['Livraison #884 en cours', 'gray']],
            ['Fleet Report — décembre', '/os/module/tco/', ['Phase 2', 'gray']],
            ['Fuel Report — décembre', '/os/module/fuel-intelligence/', ['Phase 2', 'gray']],
          ].map(([l, h, b]) => <li key={h as string}><Link href={h as string} className="flex items-center justify-between gap-3 px-5 py-3.5 hover:bg-[#F5F8FE]"><span className="font-semibold">{l as string}</span><Badge tone={(b as string[])[1] as 'green'}>{(b as string[])[0]}</Badge></Link></li>)}
        </ul>
      </Card>
    </Page>
  );
}
