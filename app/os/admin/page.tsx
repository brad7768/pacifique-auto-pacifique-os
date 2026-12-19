'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Building2, Plus, ShieldCheck, X } from 'lucide-react';
import { Badge, Btn, Card, CardHead, Kpi, Table } from '@/components/os/ui';
import { InviteForm, InvitationSent, MembersTable } from '@/components/os/members';
import { useAccess, ROLES, type Member } from '@/lib/os/access';
import { cn } from '@/lib/cn';

const STAFF = 'Sylvie Ngo (Pacifique Auto)';

/**
 * Console interne Pacifique Auto : le personnel crée l'espace de chaque entreprise cliente et invite
 * son premier administrateur, qui invite ensuite son équipe depuis PacifiqueOS.
 * En production : réservée aux comptes @pacifiqueauto.cm avec MFA, sur un sous-domaine séparé.
 */
export default function AdminConsole() {
  const acc = useAccess();
  const [sel, setSel] = useState<string>('PF-237-001');
  const [creating, setCreating] = useState(false);
  const [sent, setSent] = useState<Member | null>(null);
  const [form, setForm] = useState({ name: '', city: 'Douala, Cameroun', sector: 'Transport & BTP' });
  const [err, setErr] = useState('');
  const [step, setStep] = useState<1 | 2>(1);
  const [newOrg, setNewOrg] = useState<string | null>(null);
  const org = acc.orgs.find((o) => o.id === sel);

  const create = (e: React.FormEvent) => {
    e.preventDefault(); setErr('');
    if (form.name.trim().length < 3) return setErr('Raison sociale requise.');
    if (acc.orgs.some((o) => o.name.toLowerCase() === form.name.trim().toLowerCase())) return setErr('Une organisation porte déjà ce nom.');
    const o = acc.createOrg({ name: form.name.trim(), city: form.city, sector: form.sector, manager: 'Sylvie Ngo' });
    setNewOrg(o.id); setSel(o.id); setStep(2);
  };
  const close = () => { setCreating(false); setStep(1); setNewOrg(null); setForm({ name: '', city: 'Douala, Cameroun', sector: 'Transport & BTP' }); };

  return (
    <div className="min-h-[100dvh] bg-[#F4F6FB] text-[#09183A]">
      <header className="flex h-[60px] items-center justify-between gap-3 bg-[#050E24] px-5 text-white">
        <div className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-[5px] bg-[#D91A2A] font-mono text-[13px] font-bold">P</span><span className="leading-none"><span className="block text-[14px] font-bold tracking-[0.06em]">PACIFIQUE AUTO</span><span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.2em] text-white/50">Console clients PacifiqueOS · interne</span></span></div>
        <div className="flex items-center gap-4 text-[12.5px]"><span className="hidden items-center gap-1.5 text-white/60 sm:flex"><ShieldCheck className="h-4 w-4 text-[#22C55E]" />Sylvie Ngo · Account Manager</span><Link href="/os/login/" className="text-white/70 hover:text-white">PacifiqueOS →</Link></div>
      </header>
      <div className="mx-auto max-w-[1400px] space-y-5 px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><h1 className="text-[24px] font-bold tracking-tight">Organisations clientes</h1><p className="text-[13px] text-[#5E6B86]">Créez l’espace d’une entreprise cliente, puis invitez son administrateur. Il n’existe pas d’inscription publique.</p></div>
          <Btn variant="primary" onClick={() => setCreating(true)}><Plus className="h-4 w-4" />Nouvelle organisation</Btn>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Kpi label="Organisations" value={acc.orgs.length} />
          <Kpi label="Utilisateurs actifs" value={acc.members.filter((m) => m.status === 'active').length} />
          <Kpi label="Invitations en attente" value={acc.members.filter((m) => m.status === 'invited').length} tone="amber" />
          <Kpi label="Espaces sans utilisateur" value={acc.orgs.filter((o) => !acc.members.some((m) => m.orgId === o.id && m.status === 'active')).length} />
        </div>
        {sent && <InvitationSent m={sent} onClose={() => setSent(null)} />}
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <Card>
            <CardHead title="Clients" />
            <Table head={['Organisation', 'Utilisateurs', 'Chargé de compte', 'Statut']}>
              {acc.orgs.map((o) => { const n = acc.members.filter((m) => m.orgId === o.id && m.status === 'active').length; const p = acc.members.filter((m) => m.orgId === o.id && m.status === 'invited').length; return (
                <tr key={o.id} onClick={() => setSel(o.id)} className={cn('cursor-pointer', sel === o.id && '!bg-[#F1F6FE]')}>
                  <td><span className="font-semibold">{o.name}</span><span className="block font-mono text-[11px] text-[#5E6B86]">{o.id} · {o.city}</span></td>
                  <td>{n}{p > 0 && <span className="text-[#C2620A]"> +{p} invité{p > 1 ? 's' : ''}</span>}</td>
                  <td>{o.manager}</td>
                  <td><Badge tone={n > 0 ? 'green' : p > 0 ? 'amber' : 'gray'}>{n > 0 ? 'Actif' : p > 0 ? 'Invitation envoyée' : 'À configurer'}</Badge></td>
                </tr>
              ); })}
            </Table>
          </Card>
          {org && (
            <div className="space-y-5">
              <Card>
                <CardHead title={<span className="flex items-center gap-2"><Building2 className="h-4 w-4" />{org.name}</span>} right={<span className="font-mono text-[11.5px] text-[#5E6B86]">{org.sector}</span>} />
                <MembersTable orgId={org.id} canManage onResent={setSent} />
              </Card>
              <Card><CardHead title={`Inviter dans ${org.name}`} /><div className="p-5"><InviteForm orgId={org.id} invitedBy={STAFF} defaultRole="ADMIN" onSent={setSent} /></div></Card>
            </div>
          )}
        </div>
      </div>

      {creating && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#050E24]/50" onMouseDown={close}>
          <aside className="h-full w-full max-w-[520px] overflow-y-auto bg-white p-6 shadow-2xl" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-label="Nouvelle organisation">
            <div className="flex items-center justify-between"><p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5E6B86]">Étape {step} sur 2</p><button onClick={close} aria-label="Fermer"><X className="h-5 w-5" /></button></div>
            {step === 1 ? (
              <form onSubmit={create} noValidate className="mt-3 space-y-4">
                <h2 className="text-[20px] font-bold">Créer l’espace client</h2>
                <label className="block text-[12px] font-semibold">Raison sociale<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 h-10 w-full rounded-md border border-[#D5DCE8] px-3 text-[13.5px] font-normal outline-none focus:border-[#1A56C4]" placeholder="Ex. Sotraco BTP SA" /></label>
                <label className="block text-[12px] font-semibold">Ville<input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="mt-1.5 h-10 w-full rounded-md border border-[#D5DCE8] px-3 text-[13.5px] font-normal outline-none focus:border-[#1A56C4]" /></label>
                <label className="block text-[12px] font-semibold">Secteur<select value={form.sector} onChange={(e) => setForm({ ...form, sector: e.target.value })} className="mt-1.5 h-10 w-full rounded-md border border-[#D5DCE8] bg-white px-3 text-[13.5px] font-normal">{['Transport & BTP', 'Mines & carrières', 'Logistique portuaire', 'Projet BTP', 'Agro-industrie'].map((s) => <option key={s}>{s}</option>)}</select></label>
                {err && <p role="alert" className="rounded-md bg-[#FDF2F3] px-3 py-2 text-[12.5px] text-[#8F1019]">{err}</p>}
                <Btn type="submit" variant="primary">Créer l’organisation</Btn>
              </form>
            ) : (
              <div className="mt-3 space-y-4">
                <h2 className="text-[20px] font-bold">Inviter l’administrateur de {acc.orgs.find((o) => o.id === newOrg)?.name}</h2>
                <p className="text-[13px] text-[#5E6B86]">Cette personne activera le compte, puis invitera elle-même son équipe ({ROLES.ADMIN.desc.toLowerCase()})</p>
                <InviteForm orgId={newOrg!} invitedBy={STAFF} defaultRole="ADMIN" submitLabel="Envoyer l’invitation" onSent={(m) => { setSent(m); close(); }} />
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
