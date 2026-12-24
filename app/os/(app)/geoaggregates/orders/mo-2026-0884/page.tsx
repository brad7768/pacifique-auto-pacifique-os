'use client';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, KV, Notice, PageHead, Timeline } from '@/components/os/ui';
import { WorkflowRail, CHAIN_A } from '@/components/os/workflow';
import { IDS, MATERIAL } from '@/lib/os/data';
import { useOS, A } from '@/lib/os/scenario';
import { invA, nextA } from '@/lib/os/derive';
import { dt, fcfa } from '@/lib/os/format';

export default function MO() {
  const os = useOS();
  const n = nextA(os.a);
  const ev = (id: string) => os.log.find((e) => e.id === id);
  const est = Math.round(MATERIAL.qtyOrdered * (MATERIAL.pricePerT + MATERIAL.transportPerT));
  return (
    <Page>
      <WorkflowRail chain="a" />
      <PageHead eyebrow="Commande de matériaux" title={IDS.mo} badge={<Badge tone={os.a >= A.REPORT ? 'green' : 'blue'}>{os.a >= A.PAID ? 'Payée' : os.a >= A.DELIVERED ? 'Livrée' : 'Confirmée'}</Badge>}
        meta={[['Client', MATERIAL.client], ['Projet', MATERIAL.project], ['Fenêtre', MATERIAL.window], ['Commandée par', 'Aline Mbarga']]}
        actions={os.a < A.REPORT ? <Btn variant="primary" href={n.href}>{n.label}</Btn> : undefined} />
      {os.a === A.ORDER && <Notice tone="red" action={<Btn variant="primary" href="/os/geoaggregates/dispatch/">Replanifier</Btn>}><b>Affectation bloquée.</b> Camion #452 était prévu mais il est en alerte freinage (C1202). Le dispatch propose un camion disponible.</Notice>}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card><CardHead title="Détail" /><div className="p-5"><KV items={[['Matériau', MATERIAL.name], ['Quantité', `${MATERIAL.qtyOrdered} t (1 rotation)`], ['Origine', MATERIAL.quarry], ['Destination', MATERIAL.destination], ['Prix matériau', `${fcfa(MATERIAL.pricePerT)}/t`], ['Transport', `${fcfa(MATERIAL.transportPerT)}/t`], ['Montant estimé HT', fcfa(est)], ['Montant facturé HT', os.a >= A.INVOICED ? fcfa(invA().ht) : '—'], ['Livraison', IDS.del]]} /></div></Card>
        <Card><CardHead title="Avancement" /><div className="p-5"><Timeline items={CHAIN_A.map((c, i) => {
          const id = i === 0 ? 's2' : `a${c.at}`; const e = ev(id); const done = i === 0 || os.a >= c.at;
          return { title: c.label, sub: e?.action, at: e && dt(e.at), state: done ? 'done' : (CHAIN_A[i - 1] && os.a >= CHAIN_A[i - 1].at) || i === 1 && os.a === 0 ? 'now' : 'todo' };
        })} /></div></Card>
      </div>
    </Page>
  );
}
