'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowRight, Building2, MapPin } from 'lucide-react';
import { OSMark } from '@/components/os/shell';
import { ORGS, USER } from '@/lib/os/data';
import { useAccess, ROLES } from '@/lib/os/access';
import { cn } from '@/lib/cn';

export default function SelectOrg() {
  const r = useRouter();
  const acc = useAccess();
  const [email, setEmail] = useState(USER.email);
  const [busy, setBusy] = useState<string | null>(null);
  useEffect(() => { try { const e = sessionStorage.getItem('pacifiqueos.email'); if (e) setEmail(e); } catch { /* ignore */ } }, []);
  const list = acc.orgsFor(email);
  const pick = (memberId: string) => { setBusy(memberId); acc.enter(memberId); setTimeout(() => r.push('/os/command-center/'), 500); };
  const name = list[0]?.member.name ?? '';
  return (
    <div className="relative min-h-[100dvh] bg-[#09183A] text-white">
      <div className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] [background-size:40px_40px]" />
      <div className="relative mx-auto max-w-[1100px] px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-3"><OSMark /><span className="text-[12.5px] text-white/60">Connecté : <b className="text-white">{name}</b> · {email}</span></div>
        <h1 className="mt-16 text-[34px] font-bold tracking-tight">Sélectionnez votre organisation</h1>
        <p className="mt-2 text-[15px] text-white/60">Votre compte a été invité dans {list.length} organisation{list.length > 1 ? 's' : ''}. Votre rôle, donc ce que vous voyez, dépend de chacune.</p>
        {list.length === 0 && <p className="mt-10 rounded-md border border-white/15 p-5 text-[14px] text-white/70">Aucune organisation active pour ce compte. <a href="/os/login/" className="font-semibold text-white underline">Retour à la connexion</a></p>}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {list.map(({ org: o, member: m }, i) => {
            const stats = ORGS.find((x) => x.id === o.id)?.kpis ?? [['Flotte', '—'], ['Sites', '—'], ['Statut', 'Nouveau']];
            return (
              <button key={m.id} onClick={() => pick(m.id)} disabled={!!busy}
                className={cn('group flex flex-col rounded-lg border p-5 text-left transition', i === 0 ? 'border-[#D91A2A]/60 bg-white/[0.06]' : 'border-white/10 bg-white/[0.03] hover:border-white/30')}>
                <div className="flex items-center justify-between"><Building2 className="h-5 w-5 text-[#7FB5FF]" /><span className="rounded bg-white/10 px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider text-white/70">{ROLES[m.role].label}</span></div>
                <p className="mt-5 text-[17px] font-bold">{o.name}</p>
                <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-white/55"><MapPin className="h-3.5 w-3.5" />{o.city} · {o.sector}</p>
                <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">{stats.map(([k, v]) => <div key={k}><dt className="text-[10.5px] uppercase tracking-wider text-white/45">{k}</dt><dd className="mt-0.5 text-[16px] font-bold tabular-nums">{v}</dd></div>)}</dl>
                <span className={cn('mt-5 flex h-10 items-center justify-center gap-2 rounded-md text-[13px] font-semibold', i === 0 ? 'bg-[#D91A2A]' : 'bg-white/10 group-hover:bg-white/15')}>{busy === m.id ? 'Chargement de l’espace…' : <>Entrer <ArrowRight className="h-4 w-4" /></>}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
