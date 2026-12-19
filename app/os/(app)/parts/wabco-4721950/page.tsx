'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, KV, Notice, PageHead, Table } from '@/components/os/ui';
import { Sparkline } from '@/components/os/viz';
import { WorkflowRail } from '@/components/os/workflow';
import { IDS, PART, PO_QTY_FLUID, PO_QTY_PADS } from '@/lib/os/data';
import { useOS, M } from '@/lib/os/scenario';
import { prAmount, wabcoStock } from '@/lib/os/derive';
import { fcfa } from '@/lib/os/format';

export default function PartDetail() {
  const os = useOS();
  const r = useRouter();
  const [busy, setBusy] = useState(false);
  const st = wabcoStock(os.m);
  const create = () => {
    setBusy(true);
    setTimeout(() => {
      os.advanceM(M.PR, { toast: { tone: 'success', title: `${IDS.pr} soumise`, body: `${PO_QTY_PADS} × WABCO 4721950 + ${PO_QTY_FLUID} × DOT4 · ${fcfa(prAmount())} · en attente d’Alain Nkoulou.` } });
      r.push('/os/procurement/requests/pr-2026-0311/');
    }, 600);
  };
  return (
    <Page>
      <WorkflowRail chain="m" />
      <PageHead eyebrow={`Global Parts Network · OEM ${PART.oem}`} title={PART.name} badge={<Badge tone="green">Compatible Camion #452</Badge>}
        meta={[['Référence', PART.ref], ['Fabricant', PART.brand], ['Catégorie', PART.category]]}
        actions={os.m >= M.DIAG && os.m < M.PR ? <Btn variant="primary" loading={busy} onClick={create}><ShoppingCart className="h-4 w-4" />Créer la demande d’achat</Btn> : os.m >= M.PR ? <Btn href="/os/procurement/requests/pr-2026-0311/">{IDS.pr} →</Btn> : <Btn href="/os/fleet/452/diagnostics/">Diagnostic requis</Btn>} />
      {os.m >= M.DIAG && os.m < M.PR && (
        <Notice tone="amber"><b>Stock insuffisant à Ngodi Akwa :</b> {st.qty} disponible, 2 requises par {IDS.wo}, seuil minimum {st.min}. PacifiqueOS propose une demande groupée : 2 pour l’intervention + 22 pour revenir au-dessus du seuil.</Notice>
      )}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="space-y-5">
          <Card>
            <CardHead title="Disponibilité par dépôt" />
            <Table head={['Dépôt', 'Emplacement', 'En stock', 'Réservé', 'Disponible', 'Seuil']} align={['l', 'l', 'r', 'r', 'r', 'r']}>
              {PART.stockByDepot.map((d, i) => { const q = i === 0 ? st.qty : d.qty; const res = i === 0 ? st.reserved : d.reserved; const low = q - res < d.min; return (
                <tr key={d.depot}><td className="font-semibold">{d.depot}</td><td className="font-mono text-[12px]">{d.bin}</td><td className="text-right tabular-nums">{q}</td><td className="text-right tabular-nums">{res}</td><td className="text-right"><Badge tone={low ? 'red' : 'green'}>{q - res}</Badge></td><td className="text-right tabular-nums">{d.min}</td></tr>
              ); })}
            </Table>
            {st.onOrder > 0 && <p className="border-t border-[#EEF1F6] px-5 py-3 text-[12.5px] text-[#5E6B86]">En commande : <b className="text-[#09183A]">{st.onOrder}</b> via <Link href="/os/procurement/orders/po-4398/" className="font-semibold text-[#1A56C4]">{IDS.po}</Link> · livraison prévue sous 48 h</p>}
          </Card>
          <Card>
            <CardHead title="Compatibilité" right={<Badge tone="green" dot={false}>100 % VIN</Badge>} />
            <ul className="grid gap-2 p-5 sm:grid-cols-2">{PART.compat.map((c) => <li key={c} className="rounded-md border border-[#E6EBF3] px-3 py-2 text-[13px]">{c}</li>)}</ul>
          </Card>
          <Card>
            <CardHead title="Alternatives" />
            <Table head={['Référence', 'Désignation', 'Compatibilité', 'Prix', 'Stock']} align={['l', 'l', 'l', 'r', 'r']}>
              {PART.alternatives.map((a) => <tr key={a.ref}><td className="font-semibold">{a.ref}</td><td>{a.name}</td><td>{a.fit}</td><td className="text-right tabular-nums">{fcfa(a.price)}</td><td className="text-right tabular-nums">{a.stock}</td></tr>)}
            </Table>
          </Card>
        </div>
        <div className="space-y-5">
          <Card>
            <CardHead title="Prix & conditions" />
            <div className="space-y-4 p-5">
              <KV cols={2} items={[['Prix catalogue', fcfa(PART.unitPrice)], ['Prix accord-cadre', fcfa(PART.negotiated)], ['Délai', PART.leadTime], ['Garantie', PART.warranty]]} />
              <div><p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5E6B86]">Prix 12 mois</p><Sparkline data={PART.priceHistory} /></div>
            </div>
          </Card>
          <Card>
            <CardHead title="Historique" />
            <ul className="divide-y divide-[#EEF1F6] text-[13px]">
              {os.m >= M.ISSUED && <li className="flex justify-between px-5 py-2.5"><span>Sortie → {IDS.wo}</span><b className="text-[#D91A2A]">−2</b></li>}
              {os.m >= M.RECEIVED && <li className="flex justify-between px-5 py-2.5"><span>Réception {IDS.grn}</span><b className="text-[#0B7A4B]">+24</b></li>}
              <li className="flex justify-between px-5 py-2.5"><span>Sortie → WO-2026-4119 (Camion #310)</span><b className="text-[#D91A2A]">−2</b></li>
              <li className="flex justify-between px-5 py-2.5"><span>Réception GRN-2026-0788</span><b className="text-[#0B7A4B]">+6</b></li>
            </ul>
          </Card>
        </div>
      </div>
    </Page>
  );
}
