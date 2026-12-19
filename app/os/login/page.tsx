'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { BarChart3, Boxes, HardHat, KeyRound, Lock, ShieldCheck, Truck, Wrench } from 'lucide-react';
import { OSMark } from '@/components/os/shell';
import { USER } from '@/lib/os/data';
import { useAccess } from '@/lib/os/access';

export default function Login() {
  const r = useRouter();
  const [email, setEmail] = useState(USER.email);
  const [pwd, setPwd] = useState('demo-pacifique');
  const [step, setStep] = useState<'form' | 'mfa'>('form');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const acc = useAccess();
  /** Seuls les comptes créés par invitation et activés peuvent se connecter. */
  const check = (): boolean => {
    const found = acc.findByEmail(email);
    if (found.some((m) => m.status === 'active')) return true;
    if (found.some((m) => m.status === 'invited')) { setErr('Votre invitation n’est pas encore acceptée. Ouvrez le lien reçu par e-mail pour créer votre mot de passe.'); return false; }
    if (found.some((m) => m.status === 'revoked')) { setErr('Votre accès a été révoqué par l’administrateur de votre organisation.'); return false; }
    setErr('Aucun compte PacifiqueOS pour cette adresse. L’accès se fait uniquement sur invitation : contactez votre chargé de compte Pacifique Auto ou l’administrateur de votre entreprise.');
    return false;
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); setErr('');
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('Adresse e-mail invalide.');
    if (pwd.length < 6) return setErr('Mot de passe trop court.');
    if (!check()) return;
    setBusy(true); setTimeout(() => { setBusy(false); setStep('mfa'); }, 700);
  };
  const verify = (e: React.FormEvent) => {
    e.preventDefault(); setErr('');
    if (!/^\d{6}$/.test(code)) return setErr('Saisissez les 6 chiffres reçus.');
    const orgs = acc.orgsFor(email);
    try { sessionStorage.setItem('pacifiqueos.email', email.trim().toLowerCase()); } catch { /* ignore */ }
    setBusy(true);
    setTimeout(() => {
      if (orgs.length === 1) { acc.enter(orgs[0].member.id); r.push('/os/command-center/'); }
      else r.push('/os/select-organisation/');
    }, 600);
  };

  return (
    <div className="grid min-h-[100dvh] bg-[#F4F6FB] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="flex flex-col justify-between px-6 py-8 sm:px-12">
        <Link href="/" className="text-[12px] text-[#5E6B86] hover:text-[#09183A]">← pacifiqueauto.cm</Link>
        <div className="mx-auto w-full max-w-[400px] py-10">
          <OSMark light={false} sub="Plateforme opérationnelle" />
          {step === 'form' ? (
            <form onSubmit={submit} className="mt-10" noValidate>
              <h1 className="text-[26px] font-bold tracking-tight">Connexion</h1>
              <p className="mt-1 text-[14px] text-[#5E6B86]">Accédez à l’espace opérationnel de votre organisation.</p>
              <label className="mt-8 block text-[12.5px] font-semibold" htmlFor="email">Adresse e-mail</label>
              <input id="email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5 h-11 w-full rounded-md border border-[#D5DCE8] bg-white px-3.5 text-[14px] outline-none focus:border-[#1A56C4] focus:ring-4 focus:ring-[#1A56C4]/10" />
              <div className="mt-5 flex items-center justify-between"><label className="text-[12.5px] font-semibold" htmlFor="pwd">Mot de passe</label><button type="button" onClick={() => setErr('Un lien de réinitialisation a été envoyé à ' + email + '.')} className="text-[12px] font-semibold text-[#1A56C4]">Mot de passe oublié ?</button></div>
              <input id="pwd" type="password" autoComplete="current-password" value={pwd} onChange={(e) => setPwd(e.target.value)} className="mt-1.5 h-11 w-full rounded-md border border-[#D5DCE8] bg-white px-3.5 text-[14px] outline-none focus:border-[#1A56C4] focus:ring-4 focus:ring-[#1A56C4]/10" />
              <label className="mt-4 flex items-center gap-2 text-[13px] text-[#5E6B86]"><input type="checkbox" defaultChecked className="h-4 w-4 accent-[#09183A]" />Se souvenir de cet appareil</label>
              {err && <p role="alert" className="mt-4 rounded-md bg-[#FDF2F3] px-3 py-2 text-[12.5px] text-[#8F1019]">{err}</p>}
              <button disabled={busy} className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#09183A] text-[14px] font-semibold text-white transition hover:bg-[#0D2055] disabled:opacity-60"><Lock className="h-4 w-4" />{busy ? 'Vérification…' : 'Se connecter'}</button>
              <div className="my-5 flex items-center gap-3 text-[11px] uppercase tracking-wider text-[#8A96AE]"><span className="h-px flex-1 bg-[#DCE2EE]" />ou<span className="h-px flex-1 bg-[#DCE2EE]" /></div>
              <button type="button" onClick={() => { setErr(''); if (check()) setStep('mfa'); }} className="flex h-11 w-full items-center justify-center gap-2 rounded-md border border-[#D5DCE8] bg-white text-[14px] font-semibold hover:border-[#09183A]/40"><KeyRound className="h-4 w-4" />SSO entreprise (Azure AD / Google)</button>
            </form>
          ) : (
            <form onSubmit={verify} className="mt-10" noValidate>
              <h1 className="text-[26px] font-bold tracking-tight">Vérification en deux étapes</h1>
              <p className="mt-1 text-[14px] text-[#5E6B86]">Code envoyé par SMS au +237 6•• •• 42 10. Démo : n’importe quels 6 chiffres.</p>
              <input autoFocus inputMode="numeric" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} placeholder="••••••" className="mt-8 h-14 w-full rounded-md border border-[#D5DCE8] bg-white text-center font-mono text-[24px] tracking-[0.5em] outline-none focus:border-[#1A56C4] focus:ring-4 focus:ring-[#1A56C4]/10" aria-label="Code à 6 chiffres" />
              {err && <p role="alert" className="mt-4 rounded-md bg-[#FDF2F3] px-3 py-2 text-[12.5px] text-[#8F1019]">{err}</p>}
              <button disabled={busy} className="mt-6 flex h-11 w-full items-center justify-center rounded-md bg-[#09183A] text-[14px] font-semibold text-white hover:bg-[#0D2055] disabled:opacity-60">{busy ? 'Ouverture de session…' : 'Vérifier et continuer'}</button>
              <button type="button" onClick={() => setCode('418452')} className="mt-3 w-full text-[12.5px] font-semibold text-[#1A56C4]">Remplir un code de démo</button>
            </form>
          )}
          <p className="mt-8 text-[12.5px] leading-relaxed text-[#5E6B86]"><b className="text-[#09183A]">Pas encore d’accès ?</b> PacifiqueOS est réservé aux entreprises clientes de Pacifique Auto. Votre chargé de compte crée l’espace de votre entreprise et vous envoie une invitation par e-mail. <Link href="/contact/" className="font-semibold text-[#1A56C4]">Devenir client</Link></p>
          <div className="mt-4 flex gap-3 rounded-md border border-[#C9DAF8] bg-[#F1F6FE] p-3.5 text-[12.5px] text-[#163E8C]"><ShieldCheck className="h-5 w-5 shrink-0" /><p><b>Accès sécurisé.</b> Sessions chiffrées, MFA obligatoire pour les rôles d’approbation, journal d’audit sur chaque action.</p></div>
        </div>
        <p className="flex flex-wrap justify-between gap-2 text-[12px] text-[#8A96AE]"><span>Support 24/7 · +237 696 651 116 · © 2026 Pacifique Auto SARL</span><Link href="/os/admin/" className="hover:text-[#09183A]">Console Pacifique Auto (personnel)</Link></p>
      </div>
      <div className="relative hidden overflow-hidden bg-[#09183A] text-white lg:block">
        <img src="/images/hohan-8x4-1500.webp" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-luminosity" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#09183A] via-[#09183A]/85 to-[#2A0A14]/80" />
        <div className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] [background-size:40px_40px]" />
        <div className="relative flex h-full flex-col justify-between p-14">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/50">Operate with Pacifique</p>
            <h2 className="mt-4 text-[54px] font-bold leading-[1.02] tracking-tight">Pilotez.<br />Optimisez.<br /><span className="text-[#FF4D5A]">Performez.</span></h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/70">Flotte, maintenance, pièces, achats, agrégats et finance dans un seul système opérationnel connecté.</p>
          </div>
          <div className="grid grid-cols-5 gap-4 border-t border-white/10 pt-6">
            {[[Truck, 'Flotte'], [HardHat, 'Agrégats'], [Boxes, 'Pièces'], [Wrench, 'Maintenance'], [BarChart3, 'Reporting']].map(([I, l]) => { const Icon = I as React.ElementType; return <div key={l as string}><Icon className="h-5 w-5 text-[#7FB5FF]" /><p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-white/70">{l as string}</p></div>; })}
          </div>
        </div>
      </div>
    </div>
  );
}
