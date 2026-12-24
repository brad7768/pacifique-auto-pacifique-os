'use client';
import Link from 'next/link';
import { Check, Plug, Truck, Users, Warehouse } from 'lucide-react';
import { useAccess, ROLES } from '@/lib/os/access';
import { cn } from '@/lib/cn';

/** Espace d'une organisation qui vient d'être créée : pas encore de données, on guide la mise en route. */
export function Onboarding() {
  const { org, me, members } = useAccess();
  if (!org || !me) return null;
  const team = members.filter((m) => m.orgId === org.id && m.status !== 'revoked');
  const steps = [
    { t: 'Compte activé', d: `${me.name} · ${ROLES[me.role].label}`, done: true, icon: Check, href: null },
    { t: 'Inviter votre équipe', d: `${team.length} membre${team.length > 1 ? 's' : ''} · rôles et permissions`, done: team.length > 1, icon: Users, href: '/os/settings/users/' },
    { t: 'Déclarer vos sites', d: 'Dépôts, carrières, chantiers', done: false, icon: Warehouse, href: null },
    { t: 'Importer votre flotte', d: 'Fichier Excel ou saisie par VIN', done: false, icon: Truck, href: null },
    { t: 'Connecter la télématique', d: 'Votre chargé de compte Pacifique Auto s’en occupe', done: false, icon: Plug, href: null },
  ];
  return (
    <div className="mx-auto w-full max-w-[920px] space-y-5 px-4 py-8 sm:px-6">
      <div>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5E6B86]">{org.id} · créé le {new Date(org.createdAt).toLocaleDateString('fr-FR')}</p>
        <h1 className="mt-1 text-[26px] font-bold tracking-tight">Bienvenue dans l’espace {org.name}</h1>
        <p className="mt-1 text-[14px] text-[#5E6B86]">Votre espace PacifiqueOS est prêt mais encore vide. Le Command Center se remplira dès que vos véhicules et vos sites seront déclarés. Chargé de compte Pacifique Auto : <b className="text-[#09183A]">{org.manager}</b>.</p>
      </div>
      <ol className="divide-y divide-[#EEF1F6] rounded-lg border border-[#DCE2EE] bg-white">
        {steps.map((s, i) => {
          const body = (
            <div className="flex items-center gap-4 px-5 py-4">
              <span className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-full', s.done ? 'bg-[#1A56C4] text-white' : 'border border-[#CBD3E1] text-[#5E6B86]')}>{s.done ? <Check className="h-4 w-4" /> : <s.icon className="h-4 w-4" />}</span>
              <div className="min-w-0 flex-1"><p className="text-[14px] font-semibold">{i + 1}. {s.t}</p><p className="text-[12.5px] text-[#5E6B86]">{s.d}</p></div>
              {s.href && !s.done && <span className="text-[12.5px] font-semibold text-[#D91A2A]">Commencer →</span>}
              {!s.href && !s.done && <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8A96AE]">Bientôt</span>}
            </div>
          );
          return <li key={s.t}>{s.href ? <Link href={s.href} className="block hover:bg-[#F7F9FC]">{body}</Link> : body}</li>;
        })}
      </ol>
      <p className="text-[12.5px] text-[#5E6B86]">Pour voir un espace en pleine activité, connectez-vous avec le compte de démonstration jean.kamdem@pacificfleet.cm (Pacific Fleet SARL).</p>
    </div>
  );
}
