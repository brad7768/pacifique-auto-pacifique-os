'use client';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, KV, Notice, PageHead, Stepper, Table, Timeline } from '@/components/os/ui';
import { WorkflowRail } from '@/components/os/workflow';
import { BRAKE_FLUID, IDS, PART, PO_QTY_FLUID, PO_QTY_PADS } from '@/lib/os/data';
import { useOS, M } from '@/lib/os/scenario';
import { prAmount } from '@/lib/os/derive';
import { dt, fcfa } from '@/lib/os/format';

export default function PR() {
  const os = useOS();
  if (os.m < M.PR) return <Page><WorkflowRail chain="m" /><Notice tone="blue" action={<Btn href="/os/parts/wabco-4721950/" variant="primary">Aller à la pièce</Btn>}>Cette demande d’achat n’existe pas encore. Elle se crée depuis la fiche pièce WABCO 4721950 après le diagnostic.</Notice></Page>;
  const ev = (id: string) => os.log.find((e) => e.id === id);
  const status = os.m >= M.PR_OK ? 'APPROVED' : 'PENDING';
  return (
    <Page>
      <WorkflowRail chain="m" />
      <PageHead eyebrow="Demande d’achat" title={IDS.pr} badge={<Badge tone={status === 'APPROVED' ? 'green' : 'amber'}>{status === 'APPROVED' ? 'Approuvée' : 'En attente d’approbation'}</Badge>}
        meta={[['Demandeur', 'Jean Kamdem'], ['Département', 'Maintenance — Ngodi Akwa'], ['Lien', IDS.wo], ['Priorité', 'Haute']]}
        actions={os.m === M.PR ? <Btn variant="primary" href="/os/procurement/approvals/">Ouvrir dans les approbations</Btn> : <Btn variant="primary" href="/os/procurement/rfq/rfq-2026-0487/">{os.m === M.PR_OK ? 'Lancer l’appel d’offres' : IDS.rfq + ' →'}</Btn>} />
      <Card className="p-5"><Stepper steps={['Demandeur', 'Maintenance Manager', 'Achats (RFQ)', 'Commande']} current={os.m >= M.AWARDED ? 4 : os.m >= M.PR_OK ? 2 : 1} /></Card>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card>
          <CardHead title="Articles" />
          <Table head={['Article', 'Référence', 'Qté', 'Prix estimé', 'Total']} align={['l', 'l', 'r', 'r', 'r']}>
            <tr><td className="font-semibold">{PART.short}</td><td>{PART.ref}</td><td className="text-right">{PO_QTY_PADS}</td><td className="text-right tabular-nums">{fcfa(PART.unitPrice)}</td><td className="text-right tabular-nums">{fcfa(PART.unitPrice * PO_QTY_PADS)}</td></tr>
            <tr><td className="font-semibold">{BRAKE_FLUID.name}</td><td>{BRAKE_FLUID.ref}</td><td className="text-right">{PO_QTY_FLUID}</td><td className="text-right tabular-nums">{fcfa(BRAKE_FLUID.unitPrice)}</td><td className="text-right tabular-nums">{fcfa(BRAKE_FLUID.unitPrice * PO_QTY_FLUID)}</td></tr>
            <tr className="bg-[#F7F9FC]"><td colSpan={4} className="text-right font-semibold">Montant estimé HT</td><td className="text-right font-bold tabular-nums">{fcfa(prAmount())}</td></tr>
          </Table>
          <div className="border-t border-[#EEF1F6] p-5"><KV items={[['Justification', '2 pour WO-2026-4421, 22 réassort (seuil 8)'], ['Centre de coûts', 'CC-MNT-DLA-01'], ['Budget restant', fcfa(18400000)]]} /></div>
        </Card>
        <Card>
          <CardHead title="Historique" />
          <div className="p-5"><Timeline items={[
            { title: 'Créée par Jean Kamdem', sub: 'Depuis la fiche WABCO 4721950', at: ev('m3') ? dt(ev('m3')!.at) : undefined, state: 'done' },
            { title: os.m >= M.PR_OK ? 'Approuvée par Alain Nkoulou' : 'En attente — Alain Nkoulou', sub: 'Maintenance Manager · seuil 5 000 000 FCFA', at: ev('m4') ? dt(ev('m4')!.at) : undefined, state: os.m >= M.PR_OK ? 'done' : 'now' },
            { title: 'Convertie en appel d’offres', sub: IDS.rfq, at: ev('m5') ? dt(ev('m5')!.at) : undefined, state: os.m >= M.RFQ ? 'done' : os.m === M.PR_OK ? 'now' : 'todo' },
            { title: 'Convertie en bon de commande', sub: IDS.po, at: ev('m7') ? dt(ev('m7')!.at) : undefined, state: os.m >= M.AWARDED ? 'done' : 'todo' },
          ]} /></div>
        </Card>
      </div>
    </Page>
  );
}
