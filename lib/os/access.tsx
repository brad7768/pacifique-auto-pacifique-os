'use client';
/**
 * Accès à PacifiqueOS — sur invitation uniquement.
 * Pacifique Auto crée l'espace (organisation) de chaque entreprise cliente et invite ses utilisateurs
 * avec un rôle. L'invité accepte, crée son mot de passe et arrive dans son organisation.
 * Il n'existe pas d'inscription publique.
 *
 * Prototype : stockage navigateur. En production, ces opérations passent par l'API (Supabase Auth +
 * tables organisations / memberships / invitations, jetons signés à usage unique, expiration 7 jours).
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type RoleId = 'SUPER_ADMIN' | 'ADMIN' | 'EXECUTIVE' | 'OPERATIONS_MANAGER' | 'FLEET_MANAGER' | 'MAINTENANCE_MANAGER' | 'PROCUREMENT_MANAGER' | 'FINANCE_MANAGER' | 'ACCOUNTANT' | 'TECHNICIAN' | 'DRIVER';
export type Section = 'pilotage' | 'fleet' | 'geo' | 'parts' | 'procurement' | 'finance' | 'data' | 'admin';

export const ROLES: Record<RoleId, { label: string; desc: string; sections: Section[]; canInvite?: boolean }> = {
  SUPER_ADMIN: { label: 'Super Admin', desc: 'Tous les modules, facturation du compte, sécurité.', sections: ['pilotage', 'fleet', 'geo', 'parts', 'procurement', 'finance', 'data', 'admin'], canInvite: true },
  ADMIN: { label: 'Admin', desc: 'Gère l’organisation, les sites et les utilisateurs.', sections: ['pilotage', 'fleet', 'geo', 'parts', 'procurement', 'finance', 'data', 'admin'], canInvite: true },
  EXECUTIVE: { label: 'Executive', desc: 'Vue direction : Command Center, rapports, approbations.', sections: ['pilotage', 'finance', 'data'] },
  OPERATIONS_MANAGER: { label: 'Operations Manager', desc: 'Pilotage complet des opérations et approbations.', sections: ['pilotage', 'fleet', 'geo', 'parts', 'procurement', 'finance', 'data', 'admin'], canInvite: true },
  FLEET_MANAGER: { label: 'Fleet Manager', desc: 'Flotte, télématique, coûts, carburant, dispatch.', sections: ['pilotage', 'fleet', 'geo', 'data'] },
  MAINTENANCE_MANAGER: { label: 'Maintenance Manager', desc: 'Interventions, diagnostics, pièces, demandes d’achat.', sections: ['pilotage', 'fleet', 'parts', 'procurement', 'data'] },
  PROCUREMENT_MANAGER: { label: 'Procurement Manager', desc: 'Demandes, appels d’offres, commandes, fournisseurs.', sections: ['pilotage', 'parts', 'procurement', 'data'] },
  FINANCE_MANAGER: { label: 'Finance Manager', desc: 'Factures, paiements, financement, approbations > seuil.', sections: ['pilotage', 'procurement', 'finance', 'data'] },
  ACCOUNTANT: { label: 'Comptable', desc: 'Factures et paiements, lecture des commandes.', sections: ['finance', 'data'] },
  TECHNICIAN: { label: 'Technicien', desc: 'Ses interventions, diagnostics, sorties de stock.', sections: ['parts'] },
  DRIVER: { label: 'Conducteur', desc: 'Ses missions, livraisons et e-POD (application mobile).', sections: ['geo'] },
};
export const ROLE_IDS = Object.keys(ROLES) as RoleId[];

export type Org = { id: string; name: string; city: string; sector: string; createdAt: string; demo: boolean; manager: string };
export type Member = { id: string; orgId: string; name: string; email: string; role: RoleId; jobTitle: string; status: 'active' | 'invited' | 'revoked'; token?: string; invitedBy: string; invitedAt: string; lastSeen?: string };
type Store = { orgs: Org[]; members: Member[]; session: { memberId: string } | null };

const SEED: Store = {
  orgs: [
    { id: 'PF-237-001', name: 'Pacific Fleet SARL', city: 'Douala, Cameroun', sector: 'Transport & BTP', createdAt: '2026-03-02', demo: true, manager: 'Sylvie Ngo' },
    { id: 'PF-237-014', name: 'Pacific Fleet Logistique', city: 'Kribi, Cameroun', sector: 'Logistique portuaire', createdAt: '2026-06-18', demo: false, manager: 'Sylvie Ngo' },
    { id: 'PF-237-022', name: 'Axe Douala–Yassa (JV)', city: 'Douala, Cameroun', sector: 'Projet BTP', createdAt: '2026-09-07', demo: false, manager: 'Hugues Eyenga' },
  ],
  members: [
    { id: 'u1', orgId: 'PF-237-001', name: 'Jean Kamdem', email: 'jean.kamdem@pacificfleet.cm', role: 'OPERATIONS_MANAGER', jobTitle: 'Operations Director', status: 'active', invitedBy: 'Sylvie Ngo (Pacifique Auto)', invitedAt: '2026-03-02', lastSeen: 'En ligne' },
    { id: 'u2', orgId: 'PF-237-001', name: 'Alain Nkoulou', email: 'alain.nkoulou@pacificfleet.cm', role: 'MAINTENANCE_MANAGER', jobTitle: 'Maintenance Manager', status: 'active', invitedBy: 'Jean Kamdem', invitedAt: '2026-03-04', lastSeen: 'il y a 2 h' },
    { id: 'u3', orgId: 'PF-237-001', name: 'Christelle Ewane', email: 'christelle.ewane@pacificfleet.cm', role: 'FINANCE_MANAGER', jobTitle: 'Finance Manager', status: 'active', invitedBy: 'Jean Kamdem', invitedAt: '2026-03-04', lastSeen: 'hier' },
    { id: 'u4', orgId: 'PF-237-001', name: 'M. Tchinda', email: 'm.tchinda@pacificfleet.cm', role: 'TECHNICIAN', jobTitle: 'Technicien senior', status: 'active', invitedBy: 'Alain Nkoulou', invitedAt: '2026-03-09', lastSeen: 'il y a 20 min' },
    { id: 'u5', orgId: 'PF-237-001', name: 'Paul Essomba', email: 'paul.essomba@pacificfleet.cm', role: 'DRIVER', jobTitle: 'Conducteur', status: 'active', invitedBy: 'Jean Kamdem', invitedAt: '2026-04-11', lastSeen: 'il y a 5 min' },
    { id: 'u6', orgId: 'PF-237-001', name: 'Sandrine Mbappe', email: 'sandrine.mbappe@pacificfleet.cm', role: 'FLEET_MANAGER', jobTitle: 'Fleet Manager', status: 'invited', token: 'inv-pf-sandrine-7d2a', invitedBy: 'Jean Kamdem', invitedAt: '2026-12-17' },
    { id: 'u7', orgId: 'PF-237-014', name: 'Jean Kamdem', email: 'jean.kamdem@pacificfleet.cm', role: 'EXECUTIVE', jobTitle: 'Operations Director', status: 'active', invitedBy: 'Sylvie Ngo (Pacifique Auto)', invitedAt: '2026-06-18' },
    { id: 'u8', orgId: 'PF-237-022', name: 'Jean Kamdem', email: 'jean.kamdem@pacificfleet.cm', role: 'EXECUTIVE', jobTitle: 'Approbateur JV', status: 'active', invitedBy: 'Hugues Eyenga (Pacifique Auto)', invitedAt: '2026-09-07' },
  ],
  session: { memberId: 'u1' },
};

const KEY = 'pacifiqueos.access.v1';
const today = () => new Date().toISOString().slice(0, 10);
const rid = (p: string) => `${p}-${Math.random().toString(36).slice(2, 8)}`;

type Ctx = Store & {
  ready: boolean;
  me: Member | null; org: Org | null;
  orgsFor: (email: string) => { org: Org; member: Member }[];
  findByEmail: (email: string) => Member[];
  createOrg: (o: Omit<Org, 'id' | 'createdAt' | 'demo'>) => Org;
  invite: (m: { orgId: string; name: string; email: string; role: RoleId; jobTitle: string; invitedBy: string }) => Member;
  revoke: (id: string) => void;
  resend: (id: string) => Member;
  byToken: (t: string) => Member | undefined;
  accept: (token: string) => Member | null;
  enter: (memberId: string) => void;
  logout: () => void;
  can: (s: Section) => boolean;
  resetAccess: () => void;
};
const C = createContext<Ctx | null>(null);

export function AccessProvider({ children }: { children: React.ReactNode }) {
  const [s, setS] = useState<Store>(SEED);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) setS(JSON.parse(raw)); } catch { /* état initial */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore */ } }, [s, ready]);

  const me = s.session ? s.members.find((m) => m.id === s.session!.memberId && m.status === 'active') ?? null : null;
  const org = me ? s.orgs.find((o) => o.id === me.orgId) ?? null : null;

  const findByEmail = useCallback((email: string) => s.members.filter((m) => m.email.toLowerCase() === email.trim().toLowerCase()), [s.members]);

  const value = useMemo<Ctx>(() => ({
    ...s, ready, me, org, findByEmail,
    orgsFor: (email) => findByEmail(email).filter((m) => m.status === 'active').map((m) => ({ member: m, org: s.orgs.find((o) => o.id === m.orgId)! })).filter((x) => x.org),
    createOrg: (o) => {
      const n: Org = { ...o, id: `PF-237-${String(100 + s.orgs.length).padStart(3, '0')}`, createdAt: today(), demo: false };
      setS((x) => ({ ...x, orgs: [...x.orgs, n] }));
      return n;
    },
    invite: (m) => {
      const n: Member = { ...m, email: m.email.trim().toLowerCase(), id: rid('u'), status: 'invited', token: rid('inv'), invitedAt: today() };
      setS((x) => ({ ...x, members: [...x.members, n] }));
      return n;
    },
    revoke: (id) => setS((x) => ({ ...x, members: x.members.map((m) => m.id === id ? { ...m, status: 'revoked', token: undefined } : m) })),
    resend: (id) => {
      const token = rid('inv'); let out = s.members.find((m) => m.id === id)!;
      out = { ...out, token, invitedAt: today() };
      setS((x) => ({ ...x, members: x.members.map((m) => m.id === id ? out : m) }));
      return out;
    },
    byToken: (t) => s.members.find((m) => m.token === t),
    accept: (token) => {
      const m = s.members.find((x) => x.token === token && x.status === 'invited');
      if (!m) return null;
      const a: Member = { ...m, status: 'active', token: undefined, lastSeen: 'En ligne' };
      setS((x) => ({ ...x, members: x.members.map((y) => y.id === m.id ? a : y), session: { memberId: m.id } }));
      return a;
    },
    enter: (memberId) => setS((x) => ({ ...x, session: { memberId } })),
    logout: () => setS((x) => ({ ...x, session: null })),
    can: (sec) => !me || ROLES[me.role].sections.includes(sec),
    resetAccess: () => setS(SEED),
  }), [s, ready, me, org, findByEmail]);

  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useAccess() {
  const c = useContext(C);
  if (!c) throw new Error('useAccess hors AccessProvider');
  return c;
}

export const inviteLink = (token: string) => `/os/invitation/?t=${encodeURIComponent(token)}`;
export const initials = (n: string) => n.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
