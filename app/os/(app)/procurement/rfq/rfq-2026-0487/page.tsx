'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Award, Loader2, Send } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, KV, Notice, PageHead, Table } from '@/components/os/ui';
import { WorkflowRail } from '@/components/os/workflow';
import { IDS, PO_QTY_FLUID, PO_QTY_PADS, QUOTES } from '@/lib/os/data';
import { useOS, M } from '@/lib/os/scenario';
import { supplier } from '@/lib/os/derive';
import { fcfa } from '@/lib/os/format';
import { cn } from '@/lib/cn';

export default function RFQ() {
  const os = useOS();
  const r = useRouter();
  const [busy, setBusy] = useState(false);
  const [pick, setPick] = useState('gpn');
  const [collecting, setCollecting] = useState(0);
  // Après envoi, les offres arrivent une par une.
  useEffect(() => {
    if (os.m !== M.RFQ) return;
    setCollecting(0);
    const ts = [800, 1700, 2600].map((ms, i) => setTimeout(() => setCollecting(i + 1), ms));
    const done = setTimeout(() => os.advanceM(M.QUOTES, { toast: { tone: 'info', title: '3 offres reçues', body: 'Comparatif prêt : prix, délai, garantie, fret.' } }), 3000);
    return () => { ts.forEach(clearTimeout); clearTimeout(done); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [os.m]);

  if (os.m < M.PR_OK) return <Page><WorkflowRail chain="m" /><Notice tone="blue" action={<Btn href="/os/procurement/approvals/" variant="primary">Approbations</Btn>}>L’appel d’offres s’ouvre une fois {IDS.pr} approuvée.</Notice></Page>;
  const send = () => { setBusy(true); setTimeout(() => { os.advanceM(M.RFQ, { toast: { tone: 'success', title: `${IDS.rfq} envoyé`, body: '3 fournisseurs notifiés par e-mail et portail. Date limite : 19 déc. 12:00.' } }); setBusy(false); }, 600); };
  const award = () => { setBusy(true); setTimeout(() => { os.advanceM(M.AWARDED, { winner: pick, toast: { tone: 'success', title: `Offre ${supplier(pick).name} retenue`, body: `${IDS.po} créé et soumis à Christelle Ewane (montant > 1 500 000 FCFA).` } }); r.push('/os/procurement/orders/po-4398/'); }, 700); };
  const visible = os.m >= M.QUOTES ? 3 : os.m === M.RFQ ? collecting : 0;
  const best = { price: Math.min(...QUOTES.map((q) => q.total)), eta: Math.min(...QUOTES.map((q) => q.etaDays)) };
  return (
    <Page>
      <WorkflowRail chain="m" />
      <PageHead eyebrow="Appel d’offres" title={IDS.rfq} badge={<Badge tone={os.m >= M.AWARDED ? 'green' : os.m >= M.RFQ ? 'blue' : 'gray'}>{os.m >= M.AWARDED ? 'Attribué' : os.m >= M.QUOTES ? 'Offres reçues' : os.m === M.RFQ ? 'Envoyé' : 'Brouillon'}</Badge>}
        meta={[['Origine', IDS.pr], ['Articles', `${PO_QTY_PADS} plaquettes WABCO + ${PO_QTY_FLUID} DOT4`], ['Date limite', '19 déc. 2026, 12:00'], ['Budget', fcfa(2300000)]]}
        actions={os.m === M.PR_OK ? <Btn variant="primary" loading={busy} onClick={send}><Send className="h-4 w-4" />Envoyer à 3 fournisseurs</Btn> : os.m >= M.AWARDED ? <Btn href="/os/procurement/orders/po-4398/">{IDS.po} →</Btn> : null} />
      <Card>
        <CardHead title="Comparatif des offres" right={os.m === M.RFQ && <span className="flex items-center gap-2 text-[12px] text-[#5E6B86]"><Loader2 className="h-3.5 w-3.5 animate-spin" />Collecte des offres {collecting}/3</span>} />
        <Table head={['', 'Fournisseur', 'Prix unitaire', 'Délai', 'Garantie', 'Fret', 'Total HT', 'Score']} align={['l', 'l', 'r', 'l', 'l', 'r', 'r', 'r']}>
          {QUOTES.map((q, i) => { const s = supplier(q.supplier); const shown = i < visible; return (
            <tr key={q.supplier} className={cn(pick === q.supplier && shown && os.m === M.QUOTES && 'bg-[#F1F6FE]', os.winner === q.supplier && 'bg-[#EFFAF4]')}>
              <td>{os.m === M.QUOTES && <input type="radio" name="w" checked={pick === q.supplier} onChange={() => setPick(q.supplier)} className="accent-[#D91A2A]" aria-label={`Choisir ${s.name}`} />}{os.winner === q.supplier && <Award className="h-4 w-4 text-[#0B7A4B]" />}</td>
              <td><span className="font-semibold">{s.name}</span><span className="block text-[11.5px] text-[#5E6B86]">{s.country}</span></td>
              {shown ? <>
                <td className="text-right tabular-nums">{fcfa(q.unit)}</td>
                <td>{q.eta} {q.etaDays === best.eta && <Badge tone="green" dot={false}>Meilleur</Badge>}</td>
                <td>{q.warranty}</td>
                <td className="text-right tabular-nums">{fcfa(q.freight)}</td>
                <td className="text-right font-semibold tabular-nums">{fcfa(q.total)} {q.total === best.price && <Badge tone="green" dot={false}>Moins cher</Badge>}</td>
                <td className="text-right"><Badge tone={q.score > 90 ? 'green' : q.score > 75 ? 'blue' : 'gray'} dot={false}>{q.score}/100</Badge></td>
              </> : <td colSpan={6} className="text-[12.5px] text-[#8A96AE]">{os.m >= M.RFQ ? 'En attente de réponse…' : 'Non envoyé'}</td>}
            </tr>
          ); })}
        </Table>
        {os.m >= M.QUOTES && <p className="border-t border-[#EEF1F6] px-5 py-3 text-[12.5px] text-[#5E6B86]">Score = prix 40 % · délai 30 % · garantie 15 % · historique fournisseur 15 %. {QUOTES.find((q) => q.supplier === pick)?.note}</p>}
      </Card>
      {os.m === M.QUOTES && <Notice tone="blue" action={<Btn variant="primary" loading={busy} onClick={award}><Award className="h-4 w-4" />Attribuer et créer la PO</Btn>}><b>Recommandation PacifiqueOS :</b> Pacifique Auto GPN. Plus cher que TruckTec à l’unité, mais 19 jours plus tôt : le Camion #452 coûte 185 000 FCFA par jour d’immobilisation.</Notice>}
      <Card><CardHead title="Exigences" /><div className="p-5"><KV items={[['Livraison', 'Ngodi Akwa Depot, quai 2'], ['Conditions', 'Paiement 30 jours fin de mois'], ['Documents', 'Certificat d’origine WABCO']]} /></div></Card>
    </Page>
  );
}
