'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Check, FileText, ShieldCheck, X } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, KV, Notice, Table } from '@/components/os/ui';
import { IDS } from '@/lib/os/data';
import { useOS, M } from '@/lib/os/scenario';
import { poTotal, prAmount, supplier, winnerQuote } from '@/lib/os/derive';
import { fcfa } from '@/lib/os/format';
import { cn } from '@/lib/cn';

const STATIC = [
  { id: 'INV-SUP-2026-3381', type: 'Facture fournisseur', amount: 4860000, who: 'Christelle Ewane', since: '2 j', note: 'Pneumatiques Michelin X Works (12)' },
  { id: 'PR-2026-0304', type: 'Demande d’achat', amount: 1240000, who: 'Alain Nkoulou', since: '1 j', note: 'Kits filtres révision 120 000 km' },
  { id: 'CTR-2026-019', type: 'Contrat', amount: 38500000, who: 'Jean Kamdem', since: '3 j', note: 'Location 4 chargeuses — chantier Bonabéri' },
];

export default function Approvals() {
  const os = useOS();
  const r = useRouter();
  const [busy, setBusy] = useState(false);
  const [reject, setReject] = useState(false);
  const live = os.m === M.PR ? 'pr' : os.m === M.AWARDED ? 'po' : null;
  const approve = () => {
    setBusy(true);
    setTimeout(() => {
      if (live === 'pr') { os.advanceM(M.PR_OK, { toast: { tone: 'success', title: `${IDS.pr} approuvée`, body: 'Approbation enregistrée au nom d’Alain Nkoulou (simulation). Prochaine étape : appel d’offres.', href: '/os/procurement/rfq/rfq-2026-0487/', cta: 'Lancer l’appel d’offres' } }); r.push('/os/procurement/rfq/rfq-2026-0487/'); }
      else { os.advanceM(M.PO_OK, { toast: { tone: 'success', title: `${IDS.po} approuvé et transmis`, body: `Envoyé à ${supplier(os.winner ?? 'gpn').name}. Livraison sous 48 h.` } }); r.push('/os/procurement/orders/po-4398/'); }
      setBusy(false);
    }, 700);
  };
  return (
    <Page>
      <div><h1 className="text-[24px] font-bold tracking-tight">Centre d’approbation</h1><p className="text-[13px] text-[#5E6B86]">Qui doit approuver, montant, justification, pièces et historique. Séparation des tâches appliquée : on n’approuve jamais sa propre demande.</p></div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_440px]">
        <Card>
          <CardHead title="File d’approbation" count={STATIC.length + (live ? 1 : 0)} />
          <Table head={['Référence', 'Type', 'Montant', 'Approbateur', 'Depuis']} align={['l', 'l', 'r', 'l', 'r']}>
            {live && <tr className="bg-[#FFF7F8]"><td className="font-semibold text-[#D91A2A]">{live === 'pr' ? IDS.pr : IDS.po}</td><td>{live === 'pr' ? 'Demande d’achat' : 'Bon de commande'}</td><td className="text-right font-semibold tabular-nums">{fcfa(live === 'pr' ? prAmount() : poTotal(os.winner))}</td><td>{live === 'pr' ? 'Alain Nkoulou' : 'Christelle Ewane'}</td><td className="text-right">à l’instant</td></tr>}
            {STATIC.map((s) => <tr key={s.id}><td className="font-semibold">{s.id}</td><td>{s.type}</td><td className="text-right tabular-nums">{fcfa(s.amount)}</td><td>{s.who}</td><td className="text-right">{s.since}</td></tr>)}
          </Table>
        </Card>
        <Card className="xl:sticky xl:top-5 xl:self-start">
          <CardHead title="Demande sélectionnée" />
          {!live ? (
            <div className="p-5"><Notice tone="green">Aucune approbation en attente dans le workflow freinage. {os.m < M.PR ? 'La demande d’achat sera créée depuis la fiche pièce.' : 'Les étapes d’approbation sont validées.'}</Notice></div>
          ) : (
            <div className="space-y-5 p-5">
              <div><Badge tone="amber">En attente</Badge><h2 className="mt-2 text-[20px] font-bold">{live === 'pr' ? IDS.pr : IDS.po}</h2><p className="text-[13px] text-[#5E6B86]">{live === 'pr' ? '24 × WABCO 4721950 + 20 × DOT4 · freinage Camion #452 et réassort' : `${supplier(os.winner ?? 'gpn').name} · délai ${winnerQuote(os.winner).eta}`}</p></div>
              <p className="text-[30px] font-bold tabular-nums">{fcfa(live === 'pr' ? prAmount() : poTotal(os.winner))}</p>
              <KV cols={2} items={live === 'pr' ? [['Demandeur', 'Jean Kamdem'], ['Approbateur', 'Alain Nkoulou'], ['Budget', 'CC-MNT-DLA-01'], ['Seuil', '≤ 5 000 000 FCFA']] : [['Créé par', 'Jean Kamdem'], ['Approbateur', 'Christelle Ewane'], ['Contrat', 'CTR-2026-014'], ['Seuil', '> 1 500 000 FCFA']]} />
              <ul className="space-y-2 text-[12.5px]">
                <li className="flex items-center gap-2 text-[#0B7A4B]"><ShieldCheck className="h-4 w-4" />Budget disponible ({fcfa(18400000)} restants)</li>
                <li className="flex items-center gap-2 text-[#0B7A4B]"><ShieldCheck className="h-4 w-4" />{live === 'pr' ? 'Lié à un bon d’intervention ouvert (WO-2026-4421)' : '3 offres comparées, moins-disant ajusté du délai'}</li>
                <li className="flex items-center gap-2 text-[#5E6B86]"><FileText className="h-4 w-4" />{live === 'pr' ? 'Rapport de diagnostic C1202.pdf' : 'Comparatif RFQ-2026-0487.pdf · Offre GPN.pdf'}</li>
              </ul>
              <p className="rounded-md bg-[#F7F9FC] px-3 py-2 text-[11.5px] text-[#5E6B86]">Démo : vous approuvez au nom de {live === 'pr' ? 'Alain Nkoulou' : 'Christelle Ewane'}. En production, la demande arrive dans leur propre espace (et par notification mobile).</p>
              {reject && <Notice tone="red">Le rejet renvoie la demande à Jean Kamdem avec un commentaire obligatoire. (Désactivé dans la démo pour garder le scénario linéaire.)</Notice>}
              <div className="flex gap-2"><Btn variant="primary" loading={busy} onClick={approve} className="flex-1"><Check className="h-4 w-4" />Approuver</Btn><Btn onClick={() => setReject(true)}><X className="h-4 w-4" />Rejeter</Btn></div>
            </div>
          )}
        </Card>
      </div>
    </Page>
  );
}
