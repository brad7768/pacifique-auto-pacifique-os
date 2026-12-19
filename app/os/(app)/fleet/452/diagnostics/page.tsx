'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Check, RefreshCw } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, Notice, Table } from '@/components/os/ui';
import { WorkflowRail } from '@/components/os/workflow';
import { useOS, M } from '@/lib/os/scenario';
import { cn } from '@/lib/cn';

const FAULTS = [
  { code: 'C1202', sys: 'Freinage', desc: 'Pression circuit 2 — 5,6 bar (seuil 6,5)', sev: 'Critique', tone: 'red' as const },
  { code: 'C1311', sys: 'Freinage', desc: 'Capteur d’usure plaquettes avant gauche — 2 mm', sev: 'Majeur', tone: 'amber' as const },
  { code: 'P0113', sys: 'Moteur', desc: 'Température air d’admission — signal élevé (intermittent)', sev: 'Mineur', tone: 'blue' as const },
];

export default function Diagnostics() {
  const os = useOS();
  const r = useRouter();
  const [scan, setScan] = useState(false);
  const [busy, setBusy] = useState(false);
  const done = os.m >= M.DIAG;
  const confirm = () => {
    setBusy(true);
    setTimeout(() => {
      os.advanceM(M.DIAG, { toast: { tone: 'success', title: 'Diagnostic confirmé', body: 'WO-2026-4421 ouvert. Pièce requise : WABCO 4721950 (×2).', href: '/os/parts/wabco-4721950/', cta: 'Trouver la pièce' } });
      r.push('/os/parts/wabco-4721950/');
    }, 600);
  };
  return (
    <Page>
      <WorkflowRail chain="m" />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5E6B86]">Camion #452 · LZZ8CLVB6RB123452 · en ligne</p><h1 className="text-[24px] font-bold tracking-tight">Diagnostics</h1></div>
        <Btn size="sm" loading={scan} onClick={() => { setScan(true); setTimeout(() => setScan(false), 1400); }}><RefreshCw className="h-3.5 w-3.5" />Relire les codes défaut</Btn>
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Card>
          <CardHead title="Codes défaut actifs" count={done && os.m >= M.DONE ? 1 : 3} />
          <Table head={['Code', 'Système', 'Description', 'Gravité', 'Statut']}>
            {FAULTS.map((f) => { const cleared = os.m >= M.DONE && f.sys === 'Freinage'; return (
              <tr key={f.code} className={cn(f.code === 'C1202' && !cleared && 'bg-[#FFF7F8]')}>
                <td className={cn('font-mono font-bold', f.tone === 'red' ? 'text-[#D91A2A]' : f.tone === 'amber' ? 'text-[#C2620A]' : 'text-[#1A56C4]')}>{f.code}</td>
                <td>{f.sys}</td><td className="!whitespace-normal">{f.desc}</td><td><Badge tone={f.tone}>{f.sev}</Badge></td><td><Badge tone={cleared ? 'green' : 'gray'}>{cleared ? 'Effacé' : 'Actif'}</Badge></td>
              </tr>
            ); })}
          </Table>
        </Card>
        <Card>
          <CardHead title="Arbre de diagnostic" />
          <ol className="space-y-0 p-5">
            {[
              ['Symptôme', 'Alerte pression freinage · voyant tableau de bord'],
              ['Diagnostic', 'C1202 + C1311 corrélés : usure plaquettes avant, fuite exclue (test d’étanchéité OK)'],
              ['Système', 'WABCO — frein à disque pneumatique, essieu avant'],
              ['Pièce requise', 'WABCO 4721950 · plaquettes avant × 2 jeux + DOT4'],
              ['Action', 'Bon d’intervention + demande d’achat (stock dépôt : 1)'],
            ].map(([k, v], i) => (
              <li key={k} className="relative flex gap-3 pb-4 last:pb-0">
                {i < 4 && <span className="absolute left-[11px] top-6 h-full w-px bg-[#DCE2EE]" />}
                <span className={cn('relative grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold', done || i < 3 ? 'bg-[#1A56C4] text-white' : 'border border-[#CBD3E1] bg-white text-[#8A96AE]')}>{done || i < 3 ? <Check className="h-3.5 w-3.5" /> : i + 1}</span>
                <div><p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#5E6B86]">{k}</p><p className="text-[13px] font-semibold">{v}</p></div>
              </li>
            ))}
          </ol>
        </Card>
      </div>
      {!done ? (
        <Notice tone="amber" action={<Btn variant="primary" loading={busy} onClick={confirm}>Confirmer et ouvrir WO-2026-4421</Btn>}>
          <b>Recommandation :</b> remplacer les plaquettes avant (WABCO 4721950). Temps estimé 3 h 30, technicien M. Tchinda disponible à Ngodi Akwa.
        </Notice>
      ) : (
        <Notice tone="green" action={<Btn href="/os/parts/wabco-4721950/" variant="primary">Voir la pièce</Btn>}><b>Diagnostic confirmé.</b> Bon d’intervention WO-2026-4421 ouvert, technicien M. Tchinda.</Notice>
      )}
    </Page>
  );
}
