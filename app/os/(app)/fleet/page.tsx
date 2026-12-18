'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Search } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Card, CardHead, Kpi, Panel, Table, useLoad, type Tone } from '@/components/os/ui';
import { OpsMap } from '@/components/os/viz';
import { VEHICLES, type VehicleStatus } from '@/lib/os/data';
import { useOS, M } from '@/lib/os/scenario';
import { num } from '@/lib/os/format';
import { cn } from '@/lib/cn';

const ST: Record<VehicleStatus, [string, Tone]> = { active: ['Actif', 'green'], transit: ['En déplacement', 'blue'], maintenance: ['Maintenance', 'amber'], immobilised: ['Immobilisé', 'red'], idle: ['Disponible', 'gray'] };

export default function Fleet() {
  const os = useOS();
  const load = useLoad();
  const [q, setQ] = useState('');
  const [f, setF] = useState<VehicleStatus | 'all'>('all');
  const status = (id: string, s: VehicleStatus): VehicleStatus => id === '452' && os.m >= M.ACK && os.m < M.DONE ? 'immobilised' : id === '418' && os.a >= 1 && os.a < 5 ? 'transit' : s;
  const rows = VEHICLES.filter((v) => (f === 'all' || status(v.id, v.status) === f) && `${v.code} ${v.vin} ${v.driver} ${v.site} ${v.plate}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <Page>
      <div><h1 className="text-[24px] font-bold tracking-tight">Flotte</h1><p className="text-[13px] text-[#5E6B86]">139 véhicules · 10 affichés dans la démo · données télématiques toutes les 30 s</p></div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Kpi label="Véhicules" value="139" sub="4 sites" />
        <Kpi label="Disponibilité" value={os.m >= M.ACK && os.m < M.DONE ? '91,4 %' : '92,1 %'} sub="Objectif 94 %" />
        <Kpi label="Immobilisés" tone="red" value={os.m >= M.ACK && os.m < M.DONE ? 4 : 3} sub="Coût 512 000 FCFA/j" />
        <Kpi label="Conso. moyenne" value="41,2" sub="L / 100 km" />
        <Kpi label="Coût moyen" value="603" sub="FCFA / km" />
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card>
          <CardHead title="Véhicules" right={
            <div className="flex items-center gap-2">
              <label className="relative hidden sm:block"><Search className="absolute left-2.5 top-2 h-4 w-4 text-[#8A96AE]" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filtrer (code, VIN, conducteur)" className="h-8 w-56 rounded border border-[#DCE2EE] pl-8 pr-2 text-[12.5px] outline-none focus:border-[#1A56C4]" /></label>
              <select value={f} onChange={(e) => setF(e.target.value as VehicleStatus | 'all')} className="h-8 rounded border border-[#DCE2EE] bg-white px-2 text-[12.5px]"><option value="all">Tous statuts</option>{Object.entries(ST).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}</select>
            </div>
          } />
          <Panel load={load} rows={8} empty={rows.length === 0} emptyText="Aucun véhicule ne correspond à ce filtre.">
            <Table head={['Véhicule', 'Statut', 'Site', 'Conducteur', 'Km', 'Carburant', 'FCFA/km']} align={['l', 'l', 'l', 'l', 'r', 'r', 'r']}>
              {rows.map((v) => { const [l, t] = ST[status(v.id, v.status)]; return (
                <tr key={v.id} className={cn(v.id === '452' && os.m < M.DONE && 'bg-[#FFF7F8]')}>
                  <td><Link href={v.id === '452' ? '/os/fleet/452/' : '#'} className="font-semibold text-[#09183A] hover:text-[#1A56C4]">{v.code}</Link><span className="block text-[11.5px] text-[#5E6B86]">{v.brand} {v.model}</span></td>
                  <td><Badge tone={t}>{l}</Badge></td><td>{v.site}</td><td>{v.driver}</td>
                  <td className="text-right tabular-nums">{num(v.mileage)}</td>
                  <td className="text-right"><span className="inline-flex items-center gap-2"><span className="h-1.5 w-12 rounded-full bg-[#EEF1F6]"><span className={cn('block h-1.5 rounded-full', v.fuel < 35 ? 'bg-[#D91A2A]' : 'bg-[#1A56C4]')} style={{ width: `${v.fuel}%` }} /></span><span className="w-8 tabular-nums">{v.fuel}%</span></span></td>
                  <td className={cn('text-right tabular-nums', v.costKm > 700 && 'font-semibold text-[#D91A2A]')}>{v.costKm}</td>
                </tr>
              ); })}
            </Table>
          </Panel>
        </Card>
        <Card dark className="overflow-hidden"><CardHead dark title="Positions" /><div className="h-[460px] bg-[#071230]"><OpsMap incident={os.m < M.DONE} /></div></Card>
      </div>
    </Page>
  );
}
