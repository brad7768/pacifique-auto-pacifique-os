'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Page } from '@/components/os/shell';
import { Card, CardHead, Table } from '@/components/os/ui';
import { useOS, person } from '@/lib/os/scenario';
import { dt } from '@/lib/os/format';

export default function Audit() {
  const os = useOS();
  const [mod, setMod] = useState('Tous');
  const mods = ['Tous', ...Array.from(new Set(os.log.map((e) => e.module)))];
  const rows = os.log.filter((e) => mod === 'Tous' || e.module === mod);
  return (
    <Page>
      <div><h1 className="text-[24px] font-bold tracking-tight">Journal d’audit</h1><p className="text-[13px] text-[#5E6B86]">Chaque action importante : qui, quoi, quand, sur quelle ressource. Lecture seule, horodaté heure de Douala.</p></div>
      <Card>
        <CardHead title={`${rows.length} événements`} right={<select value={mod} onChange={(e) => setMod(e.target.value)} className="h-8 rounded border border-[#DCE2EE] bg-white px-2 text-[12.5px]">{mods.map((m) => <option key={m}>{m}</option>)}</select>} />
        <Table head={['Horodatage', 'Utilisateur', 'Action', 'Ressource', 'Module', 'Détail']}>
          {rows.map((e) => { const p = person(e.who); return (
            <tr key={e.id}><td className="font-mono text-[12px]">{dt(e.at)}</td><td><span className="font-semibold">{p.name}</span><span className="block text-[11.5px] text-[#5E6B86]">{p.role}</span></td><td>{e.action}</td><td><Link href={e.href} className="font-mono text-[12px] text-[#1A56C4] hover:underline">{e.ref}</Link></td><td>{e.module}</td><td className="max-w-[320px] truncate text-[12px] text-[#5E6B86]">{e.detail ?? '—'}</td></tr>
          ); })}
        </Table>
      </Card>
    </Page>
  );
}
