'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Building2, Check, Lock, ShieldCheck, XCircle } from 'lucide-react';
import { OSMark } from '@/components/os/shell';
import { useAccess, ROLES } from '@/lib/os/access';
import { cn } from '@/lib/cn';

const RULES: [string, (p: string) => boolean][] = [
  ['12 caractères minimum', (p) => p.length >= 12],
  ['Une majuscule et une minuscule', (p) => /[A-Z]/.test(p) && /[a-z]/.test(p)],
  ['Un chiffre', (p) => /\d/.test(p)],
  ['Un caractère spécial', (p) => /[^A-Za-z0-9]/.test(p)],
];

export default function Invitation() {
  const acc = useAccess();
  const r = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [pwd, setPwd] = useState('');
  const [pwd2, setPwd2] = useState('');
  const [phone, setPhone] = useState('+237 6');
  const [terms, setTerms] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => { setToken(new URLSearchParams(window.location.search).get('t') ?? ''); }, []);

  const m = token ? acc.byToken(token) : undefined;
  const org = m ? acc.orgs.find((o) => o.id === m.orgId) : undefined;
  const expires = m ? new Date(new Date(m.invitedAt).getTime() + 7 * 86400000) : null;
  const expired = !!expires && expires.getTime() < Date.now();

  const submit = (e: React.FormEvent) => {
    e.preventDefault(); setErr('');
    if (!RULES.every(([, f]) => f(pwd))) return setErr('Le mot de passe ne respecte pas toutes les règles.');
    if (pwd !== pwd2) return setErr('Les deux mots de passe ne correspondent pas.');
    if (phone.replace(/\D/g, '').length < 12) return setErr('Numéro de mobile requis pour la vérification en deux étapes (+237 6XX XX XX XX).');
    if (!terms) return setErr('Vous devez accepter les conditions d’utilisation.');
    setBusy(true);
    setTimeout(() => {
      const a = acc.accept(token!);
      if (!a) { setBusy(false); return setErr('Cette invitation n’est plus valide.'); }
      try { sessionStorage.setItem('pacifiqueos.email', a.email); } catch { /* ignore */ }
      r.push('/os/command-center/');
    }, 800);
  };

  const shell = (body: React.ReactNode) => (
    <div className="grid min-h-[100dvh] place-items-center bg-[#F4F6FB] px-5 py-10">
      <div className="w-full max-w-[480px]">
        <OSMark light={false} sub="Invitation" />
        <div className="mt-8 rounded-lg border border-[#DCE2EE] bg-white p-6 sm:p-8">{body}</div>
        <p className="mt-6 text-center text-[12px] text-[#8A96AE]">Un problème ? Support Pacifique Auto · +237 696 651 116</p>
      </div>
    </div>
  );

  if (token === null || !acc.ready) return shell(<p className="text-[14px] text-[#5E6B86]">Vérification de l’invitation…</p>);
  if (!m || m.status === 'revoked' || expired) return shell(
    <div className="text-center">
      <XCircle className="mx-auto h-8 w-8 text-[#D91A2A]" />
      <h1 className="mt-3 text-[20px] font-bold">Invitation invalide ou expirée</h1>
      <p className="mt-2 text-[13.5px] text-[#5E6B86]">Ce lien a été révoqué, a déjà servi ou a dépassé 7 jours. Demandez à la personne qui vous a invité de vous renvoyer une invitation.</p>
      <Link href="/os/login/" className="mt-5 inline-block text-[13px] font-semibold text-[#1A56C4]">Aller à la connexion</Link>
    </div>,
  );
  if (m.status === 'active') return shell(
    <div className="text-center">
      <Check className="mx-auto h-8 w-8 text-[#0B7A4B]" />
      <h1 className="mt-3 text-[20px] font-bold">Invitation déjà acceptée</h1>
      <p className="mt-2 text-[13.5px] text-[#5E6B86]">Votre compte {m.email} est actif. Connectez-vous avec votre mot de passe.</p>
      <Link href="/os/login/" className="mt-5 inline-flex h-10 items-center rounded-md bg-[#09183A] px-5 text-[13px] font-semibold text-white">Se connecter</Link>
    </div>,
  );

  return shell(
    <form onSubmit={submit} noValidate>
      <div className="flex items-start gap-3 rounded-md bg-[#F7F9FC] p-4">
        <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1A56C4]" />
        <p className="text-[13.5px] leading-relaxed text-[#09183A]"><b>{m.invitedBy}</b> vous invite à rejoindre <b>{org?.name}</b> sur PacifiqueOS en tant que <b>{ROLES[m.role].label}</b>.</p>
      </div>
      <h1 className="mt-6 text-[22px] font-bold tracking-tight">Activez votre compte</h1>
      <p className="mt-1 text-[13px] text-[#5E6B86]">{m.name} · {m.email} · lien valable jusqu’au {expires!.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}</p>
      <p className="mt-3 text-[12.5px] text-[#5E6B86]">Votre rôle donne accès à : {ROLES[m.role].desc}</p>

      <label className="mt-6 block text-[12.5px] font-semibold" htmlFor="p1">Mot de passe</label>
      <input id="p1" type="password" autoComplete="new-password" value={pwd} onChange={(e) => setPwd(e.target.value)} className="mt-1.5 h-11 w-full rounded-md border border-[#D5DCE8] px-3.5 text-[14px] outline-none focus:border-[#1A56C4] focus:ring-4 focus:ring-[#1A56C4]/10" />
      <ul className="mt-2 grid grid-cols-2 gap-1 text-[11.5px]">{RULES.map(([l, f]) => <li key={l} className={cn('flex items-center gap-1.5', f(pwd) ? 'text-[#0B7A4B]' : 'text-[#8A96AE]')}><Check className="h-3.5 w-3.5" />{l}</li>)}</ul>
      <label className="mt-4 block text-[12.5px] font-semibold" htmlFor="p2">Confirmer le mot de passe</label>
      <input id="p2" type="password" autoComplete="new-password" value={pwd2} onChange={(e) => setPwd2(e.target.value)} className="mt-1.5 h-11 w-full rounded-md border border-[#D5DCE8] px-3.5 text-[14px] outline-none focus:border-[#1A56C4] focus:ring-4 focus:ring-[#1A56C4]/10" />
      <label className="mt-4 block text-[12.5px] font-semibold" htmlFor="ph">Mobile pour la vérification en deux étapes</label>
      <input id="ph" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1.5 h-11 w-full rounded-md border border-[#D5DCE8] px-3.5 text-[14px] tabular-nums outline-none focus:border-[#1A56C4] focus:ring-4 focus:ring-[#1A56C4]/10" />
      <label className="mt-4 flex items-start gap-2 text-[12.5px] text-[#5E6B86]"><input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#09183A]" />J’accepte les conditions d’utilisation de PacifiqueOS et la politique de confidentialité de Pacifique Auto.</label>
      {err && <p role="alert" className="mt-4 rounded-md bg-[#FDF2F3] px-3 py-2 text-[12.5px] text-[#8F1019]">{err}</p>}
      <button disabled={busy} className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#09183A] text-[14px] font-semibold text-white hover:bg-[#0D2055] disabled:opacity-60"><Lock className="h-4 w-4" />{busy ? 'Activation du compte…' : `Activer et entrer dans ${org?.name}`}</button>
      <p className="mt-4 flex items-center gap-2 text-[11.5px] text-[#5E6B86]"><ShieldCheck className="h-4 w-4 text-[#0B7A4B]" />Lien à usage unique. Il ne fonctionnera plus après activation.</p>
    </form>,
  );
}
