'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Check, ChevronRight, MapPin } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, Kpi, Panel, SEV_LABEL, STATUS_TONE, useLoad } from '@/components/os/ui';
import { useOS, M } from '@/lib/os/scenario';
import { alerts, type Sev } from '@/lib/os/derive';
import { ago } from '@/lib/os/format';
import { cn } from '@/lib/cn';

export default function AlertCenter() {
  const os = useOS();
  const r = useRouter();
  const list = alerts(os);
  const [filter, setFilter] = useState<Sev | 'all'>('all');
  const [selId, setSelId] = useState<string>(list[0]?.id);
  const load = useLoad();
  const shown = list.filter((a) => filter === 'all' || a.sev === filter);
  const sel = list.find((a) => a.id === selId) ?? shown[0];
  const count = (s: Sev) => list.filter((a) => a.sev === s).length;

  const takeCharge = () => {
    os.advanceM(M.ACK, { toast: { tone: 'success', title: 'Alerte prise en charge', body: 'Vous êtes responsable de ALR-2026-7781. Ouverture du Camion #452.' } });
    r.push('/os/fleet/452/');
  };

  return (
    <Page>
      <div><h1 className="text-[24px] font-bold tracking-tight">Alert Center</h1><p className="text-[13px] text-[#5E6B86]">Toutes les anomalies de la flotte, du stock, des achats, des livraisons et de la finance. Chaque alerte mène à une action.</p></div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Critiques" tone="red" value={count('critical')} sub="Action immédiate" />
        <Kpi label="Hautes" tone="amber" value={count('high')} sub="Sous 4 h" />
        <Kpi label="Moyennes" value={count('medium')} sub="Sous 48 h" />
        <Kpi label="Info" value={count('info')} sub="À examiner" />
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_420px]">
        <Card>
          <CardHead title="Alertes ouvertes" count={list.length} right={
            <div className="flex gap-1">{(['all', 'critical', 'high', 'medium', 'info'] as const).map((f) => <button key={f} onClick={() => setFilter(f)} className={cn('h-7 rounded px-2.5 text-[11.5px] font-semibold', filter === f ? 'bg-[#09183A] text-white' : 'text-[#5E6B86] hover:bg-[#EEF1F6]')}>{f === 'all' ? 'Toutes' : SEV_LABEL[f]}</button>)}</div>
          } />
          <Panel load={load} rows={6} empty={shown.length === 0} emptyText="Aucune alerte de ce niveau. Tout est sous contrôle.">
            <ul className="divide-y divide-[#EEF1F6]">
              {shown.map((a) => (
                <li key={a.id}>
                  <button onClick={() => setSelId(a.id)} className={cn('flex w-full items-center gap-3 px-5 py-3.5 text-left transition-colors', sel?.id === a.id ? 'bg-[#F1F6FE]' : 'hover:bg-[#F7F9FC]')}>
                    <span className={cn('h-9 w-1 shrink-0 rounded-full', a.sev === 'critical' ? 'bg-[#D91A2A]' : a.sev === 'high' ? 'bg-[#E58A0B]' : a.sev === 'medium' ? 'bg-[#1A56C4]' : 'bg-[#B8C3D6]')} />
                    <div className="min-w-0 flex-1">
                      <p className="flex flex-wrap items-center gap-2"><span className="text-[13.5px] font-semibold">{a.title}</span><Badge tone={STATUS_TONE[a.sev]} dot={false}>{SEV_LABEL[a.sev]}</Badge></p>
                      <p className="mt-0.5 truncate text-[12px] text-[#5E6B86]">{a.module} · {a.sub}</p>
                    </div>
                    <div className="hidden shrink-0 text-right sm:block"><p className="text-[12px] font-semibold">{a.status}</p><p className="text-[11.5px] text-[#8A96AE]">{ago(Math.max(os.clock, os.ca) - a.minsAgo * 60000, Math.max(os.clock, os.ca))}</p></div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[#B8C3D6]" />
                  </button>
                </li>
              ))}
            </ul>
          </Panel>
        </Card>

        {sel && (
          <Card className="xl:sticky xl:top-5 xl:self-start">
            <CardHead title="Détail de l’alerte" right={<span className="font-mono text-[11.5px] text-[#5E6B86]">{sel.id}</span>} />
            <div className="space-y-5 p-5">
              <div>
                <Badge tone={STATUS_TONE[sel.sev]}>{SEV_LABEL[sel.sev]}</Badge>
                <h2 className="mt-2 text-[18px] font-bold">{sel.title}</h2>
                <p className="mt-1 text-[13px] text-[#5E6B86]">{sel.sub}</p>
                {sel.id === 'ALR-2026-7781' && <p className="mt-2 flex items-center gap-1.5 text-[12.5px] text-[#5E6B86]"><MapPin className="h-3.5 w-3.5" />Ngodi Akwa Depot · 4.0611 N, 9.7063 E · conducteur Marc Ndi</p>}
              </div>
              {sel.chain ? (
                <div>
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.07em] text-[#5E6B86]">Chaîne de résolution</p>
                  <ol className="space-y-1">
                    {sel.chain.map((c, i) => (
                      <li key={c.label}><Link href={c.href} className="flex items-center gap-3 rounded px-2 py-1.5 text-[13px] hover:bg-[#F5F8FE]">
                        <span className={cn('grid h-5 w-5 place-items-center rounded-full text-[10px] font-bold', c.done ? 'bg-[#1A56C4] text-white' : 'border border-[#CBD3E1] text-[#8A96AE]')}>{c.done ? <Check className="h-3 w-3" /> : i + 1}</span>
                        <span className={c.done ? 'text-[#09183A]' : 'text-[#5E6B86]'}>{c.label}</span>
                      </Link></li>
                    ))}
                  </ol>
                </div>
              ) : <p className="rounded-md bg-[#F7F9FC] p-3 text-[12.5px] text-[#5E6B86]">Statut : <b className="text-[#09183A]">{sel.status}</b>. L’action recommandée ouvre le module concerné avec le contexte de l’alerte.</p>}
              <div className="flex flex-wrap gap-2 border-t border-[#EEF1F6] pt-4">
                {sel.id === 'ALR-2026-7781' && os.m === M.ALERT
                  ? <><Btn variant="primary" onClick={takeCharge}>Prendre en charge</Btn><Btn href="/os/fleet/452/">Ouvrir le véhicule</Btn></>
                  : <Btn variant="primary" href={sel.href}>{sel.cta}</Btn>}
              </div>
            </div>
          </Card>
        )}
      </div>
    </Page>
  );
}
