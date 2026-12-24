'use client';
import Link from 'next/link';
import { Download } from 'lucide-react';
import { Badge, Btn, Card, CardHead, PageHead, Table, Timeline } from './ui';
import { fcfa } from '@/lib/os/format';

export type InvLine = { label: string; ref: string; qty: string; unit: number; total: number };
export function InvoiceView({ id, status, tone, from, lines, ht, tva, ttc, due, trace, actions, refs }: {
  id: string; status: string; tone: 'green' | 'amber' | 'blue' | 'gray'; from: string; lines: InvLine[]; ht: number; tva: number; ttc: number; due: string;
  trace: { title: string; sub?: string; href: string; at?: string; done: boolean }[]; actions?: React.ReactNode; refs: [string, React.ReactNode][];
}) {
  return (
    <>
      <PageHead eyebrow="Facture" title={id} badge={<Badge tone={tone}>{status}</Badge>} meta={[['Émetteur', from], ['Client', 'Pacific Fleet SARL'], ['Échéance', due]]}
        actions={<><Btn size="sm"><Download className="h-3.5 w-3.5" />PDF</Btn>{actions}</>} />
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card>
          <div className="flex flex-wrap justify-between gap-4 border-b border-[#EEF1F6] p-5 text-[12.5px]">
            <div><p className="font-bold text-[#09183A]">{from}</p><p className="text-[#5E6B86]">Ngodi Akwa, Douala · RC/DLA/2003/B/1187 · NIU M020300011872K</p></div>
            <div className="text-right"><p className="font-bold text-[#09183A]">Pacific Fleet SARL</p><p className="text-[#5E6B86]">Bonapriso, Douala · NIU M061500048211P</p></div>
          </div>
          <Table head={['Désignation', 'Référence', 'Qté', 'Prix unitaire', 'Total']} align={['l', 'l', 'r', 'r', 'r']}>
            {lines.map((l) => <tr key={l.label}><td className="font-semibold">{l.label}</td><td>{l.ref}</td><td className="text-right tabular-nums">{l.qty}</td><td className="text-right tabular-nums">{fcfa(l.unit)}</td><td className="text-right tabular-nums">{fcfa(l.total)}</td></tr>)}
            <tr className="bg-[#F7F9FC]"><td colSpan={4} className="text-right">Total HT</td><td className="text-right font-semibold tabular-nums">{fcfa(ht)}</td></tr>
            <tr className="bg-[#F7F9FC]"><td colSpan={4} className="text-right">TVA 19,25 %</td><td className="text-right tabular-nums">{fcfa(tva)}</td></tr>
            <tr className="bg-[#F7F9FC]"><td colSpan={4} className="text-right font-bold">Net à payer</td><td className="text-right text-[15px] font-bold tabular-nums text-[#D91A2A]">{fcfa(ttc)}</td></tr>
          </Table>
          <dl className="grid gap-4 border-t border-[#EEF1F6] p-5 text-[12.5px] sm:grid-cols-2">{refs.map(([k, v]) => <div key={k}><dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5E6B86]">{k}</dt><dd className="mt-0.5 font-semibold">{v}</dd></div>)}</dl>
        </Card>
        <Card>
          <CardHead title="Traçabilité" />
          <div className="p-5"><Timeline items={trace.map((t) => ({ title: t.title, sub: t.sub, at: t.at, state: t.done ? 'done' : 'todo' }))} /></div>
          <div className="flex flex-wrap gap-2 border-t border-[#EEF1F6] px-5 py-3">{trace.map((t) => <Link key={t.href + t.title} href={t.href} className="rounded border border-[#DCE2EE] px-2 py-1 font-mono text-[11px] text-[#1A56C4] hover:border-[#1A56C4]">{t.sub ?? t.title}</Link>)}</div>
        </Card>
      </div>
    </>
  );
}
