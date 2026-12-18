'use client';
import { useState } from 'react';
import { Page } from '@/components/os/shell';
import { Btn, Notice } from '@/components/os/ui';
import { InvoiceView } from '@/components/os/invoice';
import { WorkflowRail } from '@/components/os/workflow';
import { IDS, MATERIAL } from '@/lib/os/data';
import { useOS, A } from '@/lib/os/scenario';
import { invA } from '@/lib/os/derive';
import { dt } from '@/lib/os/format';

export default function InvoiceA() {
  const os = useOS();
  const [busy, setBusy] = useState(false);
  if (os.a < A.EPOD) return <Page><WorkflowRail chain="a" /><Notice tone="blue" action={<Btn href="/os/geoaggregates/epod/884/" variant="primary">e-POD #884</Btn>}>La facture {IDS.invA} est calculée sur la quantité signée dans l’e-POD.</Notice></Page>;
  const v = invA();
  const ev = (id: string) => os.log.find((e) => e.id === id);
  const t = v.t.toFixed(2).replace('.', ',');
  const issue = () => { setBusy(true); setTimeout(() => { os.advanceA(A.INVOICED, { toast: { tone: 'success', title: `${IDS.invA} émise`, body: 'Transmise à Pacific Fleet SARL avec ticket de pesée et e-POD en pièces jointes.', href: '/os/finance/payments/', cta: 'Suivre le paiement' } }); setBusy(false); }, 600); };
  return (
    <Page>
      <WorkflowRail chain="a" />
      {os.a === A.EPOD && <Notice tone="amber" action={<Btn variant="primary" loading={busy} onClick={issue}>Émettre la facture</Btn>}><b>Brouillon calculé</b> sur {t} t signées dans l’e-POD (et non sur les 20 t commandées).</Notice>}
      <InvoiceView id={IDS.invA} from="Pacifique Auto SARL — GeoAggregates" status={os.a >= A.PAID ? 'PAID' : os.a >= A.INVOICED ? 'PENDING' : 'DRAFT'} tone={os.a >= A.PAID ? 'green' : os.a >= A.INVOICED ? 'amber' : 'gray'} due="17 janv. 2027"
        lines={[{ label: MATERIAL.name, ref: IDS.ticket, qty: `${t} t`, unit: MATERIAL.pricePerT, total: v.material }, { label: 'Transport Yassa → Bonabéri', ref: IDS.del, qty: `${t} t`, unit: MATERIAL.transportPerT, total: v.transport }]}
        ht={v.ht} tva={v.tva} ttc={v.ttc}
        actions={os.a === A.INVOICED ? <Btn size="sm" variant="primary" href="/os/finance/payments/">Paiement →</Btn> : undefined}
        refs={[['Commande', IDS.mo], ['Projet', MATERIAL.project], ['e-POD', `${IDS.epod} · ${os.epod?.hash.slice(0, 16) ?? ''}…`], ['Conditions', '30 jours · virement']]}
        trace={[
          { title: 'Commande', sub: IDS.mo, href: '/os/geoaggregates/orders/mo-2026-0884/', done: true },
          { title: 'Dispatch', sub: 'Camion #418', href: '/os/geoaggregates/dispatch/', at: ev('a1') && dt(ev('a1')!.at), done: true },
          { title: 'Pesée', sub: IDS.ticket, href: '/os/geoaggregates/weighbridge/', at: ev('a2') && dt(ev('a2')!.at), done: true },
          { title: 'Livraison', sub: IDS.del, href: '/os/geoaggregates/deliveries/884/', at: ev('a4') && dt(ev('a4')!.at), done: true },
          { title: 'e-POD signé', sub: IDS.epod, href: '/os/geoaggregates/epod/884/', at: ev('a5') && dt(ev('a5')!.at), done: true },
          { title: 'Facture émise', sub: IDS.invA, href: '/os/finance/invoices/inv-2026-01017/', at: ev('a6') && dt(ev('a6')!.at), done: os.a >= A.INVOICED },
        ]} />
    </Page>
  );
}
