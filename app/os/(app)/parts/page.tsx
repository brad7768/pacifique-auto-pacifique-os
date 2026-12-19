'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Search } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Card, CardHead, Table } from '@/components/os/ui';
import { PART } from '@/lib/os/data';
import { fcfa } from '@/lib/os/format';

const ROWS = [
  { ref: PART.ref, name: PART.short, cat: 'Freinage', fit: '100 %', price: PART.negotiated, stock: 147, href: '/os/parts/wabco-4721950/' },
  ...PART.alternatives.map((a) => ({ ref: a.ref, name: a.name, cat: 'Freinage', fit: a.fit, price: a.price, stock: a.stock, href: '/os/parts/wabco-4721950/' })),
  { ref: 'WABCO 9347140010', name: 'Valve de relais', cat: 'Freinage', fit: '100 %', price: 214000, stock: 9, href: '#' },
  { ref: 'SINOTRUK VG1540080311', name: 'Filtre à carburant', cat: 'Moteur', fit: '100 %', price: 18500, stock: 64, href: '#' },
];

export default function Parts() {
  const [q, setQ] = useState('WABCO 4721950');
  const [mode, setMode] = useState('Référence');
  const rows = ROWS.filter((r) => !q || `${r.ref} ${r.name} ${r.cat}`.toLowerCase().includes(q.toLowerCase().split(' ')[0]));
  return (
    <Page>
      <div><h1 className="text-[24px] font-bold tracking-tight">Global Parts Network</h1><p className="text-[13px] text-[#5E6B86]">Recherche par référence, VIN, véhicule, OEM, symptôme. Stock Pacifique Auto + 3 fournisseurs connectés.</p></div>
      <Card className="p-4">
        <div className="flex flex-wrap gap-1">{['Référence', 'VIN', 'Véhicule', 'OEM', 'Symptôme'].map((m) => <button key={m} onClick={() => setMode(m)} className={`h-8 rounded px-3 text-[12.5px] font-semibold ${mode === m ? 'bg-[#09183A] text-white' : 'text-[#5E6B86] hover:bg-[#EEF1F6]'}`}>{m}</button>)}</div>
        <label className="relative mt-3 block"><Search className="absolute left-3 top-3 h-4 w-4 text-[#8A96AE]" /><input value={q} onChange={(e) => setQ(e.target.value)} className="h-10 w-full rounded-md border border-[#DCE2EE] pl-9 pr-3 text-[14px] outline-none focus:border-[#1A56C4]" placeholder={mode === 'VIN' ? 'LZZ8CLVB6RB123452' : 'WABCO 4721950'} /></label>
        <p className="mt-2 text-[12px] text-[#5E6B86]">Contexte véhicule : <b className="text-[#09183A]">Camion #452 · SINOTRUK HOWO T5G 8x4 · VIN LZZ8CLVB6RB123452</b></p>
      </Card>
      <Card>
        <CardHead title={`Résultats (${rows.length})`} />
        <Table head={['Référence', 'Désignation', 'Catégorie', 'Compatibilité', 'Prix', 'Stock réseau']} align={['l', 'l', 'l', 'l', 'r', 'r']}>
          {rows.map((r) => <tr key={r.ref}><td><Link href={r.href} className="font-semibold text-[#1A56C4]">{r.ref}</Link></td><td>{r.name}</td><td>{r.cat}</td><td><Badge tone={r.fit === '100 %' ? 'green' : 'blue'}>{r.fit}</Badge></td><td className="text-right tabular-nums">{fcfa(r.price)}</td><td className="text-right tabular-nums">{r.stock}</td></tr>)}
        </Table>
      </Card>
    </Page>
  );
}
