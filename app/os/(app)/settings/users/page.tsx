'use client';
import { useState } from 'react';
import { Check, Minus } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Card, CardHead, Kpi, Notice, Table } from '@/components/os/ui';
import { InviteForm, InvitationSent, MembersTable } from '@/components/os/members';
import { useAccess, ROLES, ROLE_IDS, type Member, type Section } from '@/lib/os/access';

const SECTIONS: [Section, string][] = [['pilotage', 'Pilotage'], ['fleet', 'Flotte'], ['geo', 'GeoAggregates'], ['parts', 'Pièces & maintenance'], ['procurement', 'Achats'], ['finance', 'Finance'], ['data', 'Rapports & documents'], ['admin', 'Administration']];

export default function Users() {
  const acc = useAccess();
  const [sent, setSent] = useState<Member | null>(null);
  if (!acc.me || !acc.org) return null;
  const canInvite = !!ROLES[acc.me.role].canInvite;
  const team = acc.members.filter((m) => m.orgId === acc.org!.id);
  // Un client ne peut pas créer de Super Admin : ce rôle est attribué par Pacifique Auto.
  const roles = ROLE_IDS.filter((r) => r !== 'SUPER_ADMIN');
  return (
    <Page>
      <div><h1 className="text-[24px] font-bold tracking-tight">Utilisateurs & rôles</h1><p className="text-[13px] text-[#5E6B86]">{acc.org.name} · l’accès se fait uniquement sur invitation. Chaque rôle ne voit que les modules dont il a besoin.</p></div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi label="Membres actifs" value={team.filter((m) => m.status === 'active').length} />
        <Kpi label="Invitations en attente" value={team.filter((m) => m.status === 'invited').length} tone="amber" />
        <Kpi label="Accès révoqués" value={team.filter((m) => m.status === 'revoked').length} />
        <Kpi label="Votre rôle" value={<span className="text-[20px]">{ROLES[acc.me.role].label}</span>} />
      </div>
      {sent && <InvitationSent m={sent} onClose={() => setSent(null)} />}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card><CardHead title="Membres de l’organisation" /><MembersTable orgId={acc.org.id} canManage={canInvite} onResent={setSent} /></Card>
        <Card>
          <CardHead title="Inviter un utilisateur" />
          <div className="p-5">{canInvite ? <InviteForm orgId={acc.org.id} invitedBy={acc.me.name} roles={roles} onSent={setSent} /> : <Notice tone="blue">Votre rôle ({ROLES[acc.me.role].label}) ne permet pas d’inviter. Demandez à un administrateur de {acc.org.name}.</Notice>}</div>
        </Card>
      </div>
      <Card>
        <CardHead title="Rôles & permissions" />
        <Table head={['Rôle', ...SECTIONS.map(([, l]) => l)]}>
          {ROLE_IDS.map((r) => (
            <tr key={r}><td><span className="font-semibold">{ROLES[r].label}</span><span className="block max-w-[260px] truncate text-[11.5px] text-[#5E6B86]">{ROLES[r].desc}</span></td>
              {SECTIONS.map(([s]) => <td key={s} className="text-center">{ROLES[r].sections.includes(s) ? <Check className="mx-auto h-4 w-4 text-[#0B7A4B]" /> : <Minus className="mx-auto h-4 w-4 text-[#CBD3E1]" />}</td>)}
            </tr>
          ))}
        </Table>
      </Card>
    </Page>
  );
}
