'use client';
import { useState } from 'react';
import { Page } from '@/components/os/shell';
import { Btn, Notice } from '@/components/os/ui';
import { InvoiceView } from '@/components/os/invoice';
import { WorkflowRail } from '@/components/os/workflow';
import { IDS, WO_LABOUR, WO_LINES } from '@/lib/os/data';
import { useOS, M } from '@/lib/os/scenario';
import { invM } from '@/lib/os/derive';
import { dt } from '@/lib/os/format';

export default function InvoiceM() {
  const os = useOS();
  const [busy, setBusy] = useState(false);
  if (os.m < M.DONE) return <Page><WorkflowRail chain="m" /><Notice tone="blue" action={<Btn href="/os/maintenance/work-orders/wo-2026-4421/" variant="primary">Voir l’intervention</Btn>}>La facture {IDS.invM} est générée automatiquement à la clôture de {IDS.wo}.</Notice></Page>;
  const v = invM();
  const ev = (id: string) => os.log.find((e) => e.id === id);
  const issue = () => { setBusy(true); setTimeout(() => { os.advanceM(M.INVOICED, { toast: { tone: 'success', title: `${IDS.invM} émise`, body: 'Envoyée à la comptabilité de Pacific Fleet SARL. Échéance 30 jours.', href: '/os/reports/maintenance-452/', cta: 'Publier le rapport' } }); setBusy(false); }, 600); };
  return (
    <Page>
      <WorkflowRail chain="m" />
      {os.m === M.DONE && <Notice tone="amber" action={<Btn variant="primary" loading={busy} onClick={issue}>Valider et émettre</Btn>}><b>Brouillon pré-rempli</b> depuis {IDS.wo} : pièces sorties du stock, heures pointées, tarifs de l’accord-cadre.</Notice>}
      <InvoiceView id={IDS.invM} from="Pacifique Auto SARL — Atelier & pièces" status={os.m >= M.INVOICED ? 'PENDING' : 'DRAFT'} tone={os.m >= M.INVOICED ? 'amber' : 'gray'} due="17 janv. 2027"
        lines={[...WO_LINES.map((l) => ({ label: l.name, ref: l.ref, qty: String(l.qty), unit: l.unit, total: l.unit * l.qty })), { label: 'Main d’œuvre atelier', ref: IDS.wo, qty: `${WO_LABOUR.hours} h`, unit: WO_LABOUR.rate, total: v.labour }]}
        ht={v.ht} tva={v.tva} ttc={v.ttc}
        actions={os.m >= M.INVOICED ? <Btn size="sm" variant="primary" href="/os/reports/maintenance-452/">Rapport →</Btn> : undefined}
        refs={[['Bon d’intervention', IDS.wo], ['Véhicule', 'Camion #452 · LZZ8CLVB6RB123452'], ['Commande d’origine', IDS.po], ['Conditions', '30 jours fin de mois · virement']]}
        trace={[
          { title: 'Alerte télématique', sub: IDS.alert, href: '/os/alerts/', done: true },
          { title: 'Diagnostic', sub: 'C1202', href: '/os/fleet/452/diagnostics/', at: ev('m2') && dt(ev('m2')!.at), done: true },
          { title: 'Achat', sub: IDS.po, href: '/os/procurement/orders/po-4398/', at: ev('m8') && dt(ev('m8')!.at), done: true },
          { title: 'Réception stock', sub: IDS.grn, href: '/os/inventory/', at: ev('m9') && dt(ev('m9')!.at), done: true },
          { title: 'Intervention terminée', sub: IDS.wo, href: '/os/maintenance/work-orders/wo-2026-4421/', at: ev('m11') && dt(ev('m11')!.at), done: true },
          { title: 'Facture émise', sub: IDS.invM, href: '/os/finance/invoices/inv-2026-00982/', at: ev('m12') && dt(ev('m12')!.at), done: os.m >= M.INVOICED },
        ]} />
    </Page>
  );
}
