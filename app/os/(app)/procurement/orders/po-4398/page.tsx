'use client';
import { Download } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, KV, Notice, PageHead, Table, Timeline } from '@/components/os/ui';
import { WorkflowRail } from '@/components/os/workflow';
import { BRAKE_FLUID, IDS, PART, PO_QTY_FLUID, PO_QTY_PADS, TVA } from '@/lib/os/data';
import { useOS, M } from '@/lib/os/scenario';
import { supplier, winnerQuote } from '@/lib/os/derive';
import { dt, fcfa } from '@/lib/os/format';

export default function PO() {
  const os = useOS();
  if (os.m < M.AWARDED) return <Page><WorkflowRail chain="m" /><Notice tone="blue" action={<Btn href="/os/procurement/rfq/rfq-2026-0487/" variant="primary">Voir l’appel d’offres</Btn>}>{IDS.po} sera créé à l’attribution de {IDS.rfq}.</Notice></Page>;
  const q = winnerQuote(os.winner); const s = supplier(q.supplier);
  const tva = Math.round(q.total * TVA);
  const ev = (id: string) => os.log.find((e) => e.id === id);
  const st = os.m >= M.RECEIVED ? 'Réceptionné' : os.m >= M.PO_OK ? 'Transmis' : 'En attente d’approbation';
  return (
    <Page>
      <WorkflowRail chain="m" />
      <PageHead eyebrow="Bon de commande" title={IDS.po} badge={<Badge tone={os.m >= M.RECEIVED ? 'green' : os.m >= M.PO_OK ? 'blue' : 'amber'}>{st}</Badge>}
        meta={[['Fournisseur', s.name], ['Origine', `${IDS.pr} → ${IDS.rfq}`], ['Livraison', 'Ngodi Akwa Depot'], ['Délai', q.eta]]}
        actions={<><Btn size="sm"><Download className="h-3.5 w-3.5" />PDF</Btn>{os.m === M.AWARDED && <Btn size="sm" variant="primary" href="/os/procurement/approvals/">Approuver</Btn>}{os.m === M.PO_OK && <Btn size="sm" variant="primary" href="/os/inventory/">Réceptionner</Btn>}</>} />
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card>
          <CardHead title="Lignes" />
          <Table head={['Article', 'Référence', 'Qté', 'Prix unitaire', 'Total']} align={['l', 'l', 'r', 'r', 'r']}>
            <tr><td className="font-semibold">{PART.short}</td><td>{PART.ref}</td><td className="text-right">{PO_QTY_PADS}</td><td className="text-right tabular-nums">{fcfa(q.unit)}</td><td className="text-right tabular-nums">{fcfa(q.unit * PO_QTY_PADS)}</td></tr>
            <tr><td className="font-semibold">{BRAKE_FLUID.name}</td><td>{BRAKE_FLUID.ref}</td><td className="text-right">{PO_QTY_FLUID}</td><td className="text-right tabular-nums">{fcfa(BRAKE_FLUID.unitPrice)}</td><td className="text-right tabular-nums">{fcfa(BRAKE_FLUID.unitPrice * PO_QTY_FLUID)}</td></tr>
            <tr><td className="font-semibold">Transport</td><td>—</td><td className="text-right">1</td><td className="text-right tabular-nums">{fcfa(q.freight)}</td><td className="text-right tabular-nums">{fcfa(q.freight)}</td></tr>
            <tr className="bg-[#F7F9FC]"><td colSpan={4} className="text-right">Total HT</td><td className="text-right font-semibold tabular-nums">{fcfa(q.total)}</td></tr>
            <tr className="bg-[#F7F9FC]"><td colSpan={4} className="text-right">TVA 19,25 %</td><td className="text-right tabular-nums">{fcfa(tva)}</td></tr>
            <tr className="bg-[#F7F9FC]"><td colSpan={4} className="text-right font-bold">Total TTC</td><td className="text-right font-bold tabular-nums text-[#D91A2A]">{fcfa(q.total + tva)}</td></tr>
          </Table>
        </Card>
        <div className="space-y-5">
          <Card><CardHead title="Approbation & suivi" /><div className="p-5"><Timeline items={[
            { title: 'Créé depuis l’offre retenue', sub: 'Jean Kamdem', at: ev('m7') && dt(ev('m7')!.at), state: 'done' },
            { title: 'Approbation Finance', sub: 'Christelle Ewane · > 1 500 000 FCFA', at: ev('m8') && dt(ev('m8')!.at), state: os.m >= M.PO_OK ? 'done' : 'now' },
            { title: 'Transmis au fournisseur', sub: 'Portail fournisseur + e-mail', at: ev('m8') && dt(ev('m8')!.at), state: os.m >= M.PO_OK ? 'done' : 'todo' },
            { title: 'Réception en stock', sub: IDS.grn, at: ev('m9') && dt(ev('m9')!.at), state: os.m >= M.RECEIVED ? 'done' : os.m === M.PO_OK ? 'now' : 'todo' },
          ]} /></div></Card>
          <Card><CardHead title="Fournisseur" /><div className="p-5"><KV cols={2} items={[['Société', s.name], ['Pays', s.country], ['Score', `${s.score}/100`], ['Contrat', s.contract]]} /></div></Card>
        </div>
      </div>
    </Page>
  );
}
