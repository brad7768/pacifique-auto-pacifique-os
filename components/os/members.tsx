'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Copy, Mail, RotateCw, UserPlus, X } from 'lucide-react';
import { useAccess, ROLES, ROLE_IDS, inviteLink, type Member, type RoleId } from '@/lib/os/access';
import { Badge, Btn, Table } from './ui';

export function InviteForm({ orgId, invitedBy, roles = ROLE_IDS, defaultRole = 'FLEET_MANAGER', onSent, submitLabel = 'Envoyer l’invitation' }: { orgId: string; invitedBy: string; roles?: RoleId[]; defaultRole?: RoleId; onSent: (m: Member) => void; submitLabel?: string }) {
  const acc = useAccess();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [job, setJob] = useState('');
  const [role, setRole] = useState<RoleId>(defaultRole);
  const [err, setErr] = useState('');
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); setErr('');
    if (name.trim().length < 3) return setErr('Nom complet requis.');
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('Adresse e-mail invalide.');
    const dup = acc.members.find((m) => m.orgId === orgId && m.email === email.trim().toLowerCase() && m.status !== 'revoked');
    if (dup) return setErr(dup.status === 'active' ? 'Cette personne est déjà membre de l’organisation.' : 'Une invitation est déjà en attente pour cette adresse.');
    const m = acc.invite({ orgId, name: name.trim(), email, role, jobTitle: job.trim() || ROLES[role].label, invitedBy });
    setName(''); setEmail(''); setJob('');
    onSent(m);
  };
  const f = 'mt-1.5 h-10 w-full rounded-md border border-[#D5DCE8] bg-white px-3 text-[13.5px] font-normal outline-none focus:border-[#1A56C4]';
  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-[12px] font-semibold">Nom complet<input value={name} onChange={(e) => setName(e.target.value)} className={f} placeholder="Sandrine Mbappe" /></label>
        <label className="block text-[12px] font-semibold">E-mail professionnel<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={f} placeholder="prenom.nom@entreprise.cm" /></label>
        <label className="block text-[12px] font-semibold">Fonction<input value={job} onChange={(e) => setJob(e.target.value)} className={f} placeholder="Fleet Manager" /></label>
        <label className="block text-[12px] font-semibold">Rôle<select value={role} onChange={(e) => setRole(e.target.value as RoleId)} className={f}>{roles.map((r) => <option key={r} value={r}>{ROLES[r].label}</option>)}</select></label>
      </div>
      <p className="text-[12px] text-[#5E6B86]">{ROLES[role].label} : {ROLES[role].desc}</p>
      {err && <p role="alert" className="rounded-md bg-[#FDF2F3] px-3 py-2 text-[12.5px] text-[#8F1019]">{err}</p>}
      <Btn type="submit" variant="primary"><UserPlus className="h-4 w-4" />{submitLabel}</Btn>
    </form>
  );
}

/** Confirmation d'envoi : en production, l'e-mail part automatiquement ; ici on montre le lien. */
export function InvitationSent({ m, onClose }: { m: Member; onClose: () => void }) {
  const acc = useAccess();
  const org = acc.orgs.find((o) => o.id === m.orgId);
  const [copied, setCopied] = useState(false);
  const link = m.token ? inviteLink(m.token) : '';
  const full = typeof window !== 'undefined' ? window.location.origin + link : link;
  return (
    <div className="rounded-lg border border-[#BDE5D1] bg-[#EFFAF4] p-4 text-[13px] text-[#0B5E3A]">
      <div className="flex items-start justify-between gap-3">
        <p><b>Invitation envoyée à {m.name}</b> ({m.email}) pour {org?.name}, rôle {ROLES[m.role].label}. Le lien expire dans 7 jours.</p>
        <button onClick={onClose} aria-label="Fermer"><X className="h-4 w-4" /></button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <code className="max-w-full truncate rounded bg-white px-2 py-1 font-mono text-[11.5px] text-[#09183A]">{full}</code>
        <Btn size="sm" onClick={() => { navigator.clipboard?.writeText(full); setCopied(true); }}><Copy className="h-3.5 w-3.5" />{copied ? 'Copié' : 'Copier le lien'}</Btn>
        <Btn size="sm" variant="dark" href={link}><Mail className="h-3.5 w-3.5" />Ouvrir l’invitation (démo de l’e-mail)</Btn>
      </div>
    </div>
  );
}

export function MembersTable({ orgId, canManage, onResent }: { orgId: string; canManage: boolean; onResent?: (m: Member) => void }) {
  const acc = useAccess();
  const rows = acc.members.filter((m) => m.orgId === orgId).sort((a, b) => (a.status === b.status ? 0 : a.status === 'invited' ? -1 : b.status === 'invited' ? 1 : a.status === 'active' ? -1 : 1));
  return (
    <Table head={['Utilisateur', 'Rôle', 'Statut', 'Invité par', 'Activité', '']}>
      {rows.length === 0 && <tr><td colSpan={6} className="text-center text-[#5E6B86]">Aucun utilisateur. Commencez par inviter l’administrateur de l’entreprise.</td></tr>}
      {rows.map((m) => (
        <tr key={m.id} className={m.status === 'revoked' ? 'opacity-50' : undefined}>
          <td><span className="font-semibold">{m.name}</span><span className="block text-[11.5px] text-[#5E6B86]">{m.email} · {m.jobTitle}</span></td>
          <td><Badge tone="navy" dot={false}>{ROLES[m.role].label}</Badge></td>
          <td><Badge tone={m.status === 'active' ? 'green' : m.status === 'invited' ? 'amber' : 'gray'}>{m.status === 'active' ? 'Actif' : m.status === 'invited' ? 'Invitation envoyée' : 'Révoqué'}</Badge></td>
          <td className="text-[12.5px]">{m.invitedBy}<span className="block text-[11.5px] text-[#8A96AE]">{new Date(m.invitedAt).toLocaleDateString('fr-FR')}</span></td>
          <td className="text-[12.5px] text-[#5E6B86]">{m.lastSeen ?? '—'}</td>
          <td className="text-right">
            {canManage && m.status === 'invited' && (
              <span className="inline-flex gap-1">
                {m.token && <Link href={inviteLink(m.token)} className="rounded px-2 py-1 text-[12px] font-semibold text-[#1A56C4] hover:bg-[#E8F0FD]">Ouvrir</Link>}
                <button onClick={() => onResent?.(acc.resend(m.id))} className="rounded px-2 py-1 text-[12px] font-semibold text-[#1A56C4] hover:bg-[#E8F0FD]" title="Renvoyer"><RotateCw className="inline h-3.5 w-3.5" /></button>
                <button onClick={() => acc.revoke(m.id)} className="rounded px-2 py-1 text-[12px] font-semibold text-[#D91A2A] hover:bg-[#FDECEE]">Révoquer</button>
              </span>
            )}
            {canManage && m.status === 'active' && m.id !== acc.me?.id && <button onClick={() => acc.revoke(m.id)} className="rounded px-2 py-1 text-[12px] font-semibold text-[#D91A2A] hover:bg-[#FDECEE]">Retirer l’accès</button>}
          </td>
        </tr>
      ))}
    </Table>
  );
}
