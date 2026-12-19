'use client';
import Link from 'next/link';
import { Page } from '@/components/os/shell';
import { Card, CardHead } from '@/components/os/ui';
import { WorkflowRail } from '@/components/os/workflow';

const LAYERS = [
  ['PACIFIQUEAUTO.CM', 'Site institutionnel et commercial', 'Discover Pacifique', '/'],
  ['MARKETPLACE', 'Véhicules · pièces · agrégats', 'Phase 3', null],
  ['PACIFIQUEOS', 'Gestion opérationnelle des clients', 'Operate with Pacifique', '/os/command-center/'],
  ['GLOBAL PARTS NETWORK', 'Recherche et approvisionnement de pièces', 'Intégré à PacifiqueOS', '/os/parts/'],
  ['FLEET FINANCE', 'Simulation et financement de flotte', 'Phase 2', '/os/module/fleet-finance/'],
  ['ENTERPRISE PORTAL', 'Achats · appels d’offres · commandes · contrats', 'Intégré à PacifiqueOS', '/os/procurement/'],
] as const;

export default function Workflows() {
  return (
    <Page>
      <div><h1 className="text-[24px] font-bold tracking-tight">Workflows connectés</h1><p className="text-[13px] text-[#5E6B86]">PacifiqueOS n’est pas 48 pages indépendantes : chaque action fait avancer une chaîne et met à jour les autres modules. Cliquez sur une étape pour l’ouvrir.</p></div>
      <WorkflowRail chain="m" />
      <WorkflowRail chain="a" />
      <Card>
        <CardHead title="Chaîne industrielle Pacifique" />
        <ol className="flex flex-wrap items-center gap-2 p-5 text-[12px] font-semibold uppercase tracking-[0.05em]">
          {['Mine / carrière', 'GeoAggregates', 'Flotte & mobilité', 'Chantier', 'Livraison', 'Pièces', 'Maintenance', 'Approvisionnement', 'Financement', 'Reporting'].map((s, i) => <li key={s} className="flex items-center gap-2">{i > 0 && <span className="text-[#D91A2A]">→</span>}<span className="rounded border border-[#DCE2EE] bg-[#F7F9FC] px-2.5 py-1.5">{s}</span></li>)}
        </ol>
      </Card>
      <Card>
        <CardHead title="Architecture de l’écosystème" />
        <div className="grid gap-3 p-5 sm:grid-cols-2 xl:grid-cols-3">
          {LAYERS.map(([n, d, s, h]) => { const inner = <><p className="font-mono text-[12px] font-bold tracking-[0.08em] text-[#09183A]">{n}</p><p className="mt-1 text-[13px] text-[#5E6B86]">{d}</p><p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-[#D91A2A]">{s}</p></>; return h ? <Link key={n} href={h} className="rounded-md border border-[#DCE2EE] p-4 hover:border-[#1A56C4]">{inner}</Link> : <div key={n} className="rounded-md border border-dashed border-[#DCE2EE] p-4 opacity-70">{inner}</div>; })}
        </div>
      </Card>
    </Page>
  );
}
