'use client';
import Link from 'next/link';
import { Page } from '@/components/os/shell';
import { Badge, Card, CardHead, Kpi, Table } from '@/components/os/ui';
import { IDS } from '@/lib/os/data';
import { useOS, M } from '@/lib/os/scenario';
import { poTotal, prAmount } from '@/lib/os/derive';
import { fcfa } from '@/lib/os/format';
import { Bars } from '@/components/os/viz';

export default function Procurement() {
  const os = useOS();
  const rows = [
    os.m >= M.PR && { ref: IDS.pr, href: '/os/procurement/requests/pr-2026-0311/', type: 'Demande d’achat', amount: prAmount(), st: os.m >= M.PR_OK ? ['Approuvée', 'green'] : ['En attente', 'amber'] },
    os.m >= M.PR_OK && { ref: IDS.rfq, href: '/os/procurement/rfq/rfq-2026-0487/', type: 'Appel d’offres', amount: 2300000, st: os.m >= M.AWARDED ? ['Attribué', 'green'] : os.m >= M.RFQ ? ['Envoyé', 'blue'] : ['Brouillon', 'gray'] },
    os.m >= M.AWARDED && { ref: IDS.po, href: '/os/procurement/orders/po-4398/', type: 'Bon de commande', amount: poTotal(os.winner), st: os.m >= M.RECEIVED ? ['Réceptionné', 'green'] : os.m >= M.PO_OK ? ['Transmis', 'blue'] : ['À approuver', 'amber'] },
  ].filter(Boolean) as { ref: string; href: string; type: string; amount: number; st: [string, 'green' | 'amber' | 'blue' | 'gray'] }[];
  return (
    <Page>
      <div><h1 className="text-[24px] font-bold tracking-tight">Procurement</h1><p className="text-[13px] text-[#5E6B86]">Demandes, appels d’offres, commandes et dépenses.</p></div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Demandes ouvertes" value={4 + (os.m === M.PR ? 1 : 0)} sub="2 urgentes" />
        <Kpi label="RFQ actifs" value={3 + (os.m >= M.RFQ && os.m < M.AWARDED ? 1 : 0)} sub="9 fournisseurs consultés" />
        <Kpi label="PO en cours" value={12 + (os.m >= M.AWARDED && os.m < M.RECEIVED ? 1 : 0)} sub="Livraison < 7 j" />
        <Kpi label="Dépenses décembre" value="48,6M" sub="FCFA · budget 61M" />
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card><CardHead title="Documents d’achat — workflow freinage" />
          <Table head={['Référence', 'Type', 'Montant', 'Statut']} align={['l', 'l', 'r', 'l']}>
            {rows.length === 0 && <tr><td colSpan={4} className="text-center text-[#5E6B86]">Aucun document. La chaîne démarre depuis l’alerte Camion #452.</td></tr>}
            {rows.map((r) => <tr key={r.ref}><td><Link href={r.href} className="font-semibold text-[#1A56C4]">{r.ref}</Link></td><td>{r.type}</td><td className="text-right tabular-nums">{fcfa(r.amount)}</td><td><Badge tone={r.st[1]}>{r.st[0]}</Badge></td></tr>)}
          </Table>
        </Card>
        <Card><CardHead title="Dépenses par catégorie" /><div className="p-5"><Bars unit=" M" items={[{ label: 'Pièces', value: 21.4 }, { label: 'Pneumatiques', value: 11.2 }, { label: 'Carburant (hors carte)', value: 8.7 }, { label: 'Sous-traitance atelier', value: 7.3 }]} /></div></Card>
      </div>
    </Page>
  );
}
