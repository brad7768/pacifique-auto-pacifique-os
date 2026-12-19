'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Bell, CheckCircle2, ChevronDown, ChevronsLeft, Info, LogOut, Menu, RotateCcw, Search, WifiOff, X, XCircle, ClipboardCheck, Truck, Wrench, LayoutGrid, Users } from 'lucide-react';
import { cn } from '@/lib/cn';
import { OS_NAV } from '@/lib/os/nav';
import { useAccess, initials, ROLES } from '@/lib/os/access';
import { Onboarding } from './onboarding';
import { useOS } from '@/lib/os/scenario';
import { alerts, kpis } from '@/lib/os/derive';
import { search, type Hit } from '@/lib/os/search';
import { day, time } from '@/lib/os/format';
import { SEV_LABEL } from './ui';

export function OSMark({ light = true, sub = 'Operate with Pacifique' }: { light?: boolean; sub?: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid h-8 w-8 place-items-center rounded-[5px] bg-[#D91A2A] font-mono text-[13px] font-bold text-white">P</span>
      <span className="leading-none">
        <span className={cn('block text-[15px] font-bold tracking-[0.02em]', light ? 'text-white' : 'text-[#09183A]')}>PACIFIQUE<span className="text-[#FF4D5A]">OS</span></span>
        <span className={cn('mt-1 block text-[9px] font-semibold uppercase tracking-[0.2em]', light ? 'text-white/50' : 'text-[#5E6B86]')}>{sub}</span>
      </span>
    </span>
  );
}

function Sidebar({ collapsed, onCollapse, mobile, onClose }: { collapsed: boolean; onCollapse: () => void; mobile?: boolean; onClose?: () => void }) {
  const path = usePathname();
  const os = useOS();
  const demo = useAccess().org?.demo !== false;
  const openAlerts = demo ? alerts(os).length : 0;
  const approvals = demo ? kpis(os).approvals - 6 : 0;
  const acc = useAccess();
  const isActive = (href: string) => path === href || (href !== '/os/procurement/' && href !== '/os/geoaggregates/' && href.length > 5 && path.startsWith(href));
  return (
    <aside className={cn('flex h-full flex-col bg-[#09183A] text-white', mobile ? 'w-[280px]' : collapsed ? 'w-[68px]' : 'w-[240px]')}>
      <div className="flex h-[64px] shrink-0 items-center justify-between border-b border-white/10 px-4">
        <Link href="/os/command-center/" aria-label="PacifiqueOS, Command Center">{collapsed && !mobile ? <span className="grid h-8 w-8 place-items-center rounded-[5px] bg-[#D91A2A] font-mono text-[13px] font-bold">P</span> : <OSMark />}</Link>
        {mobile && <button onClick={onClose} aria-label="Fermer le menu" className="p-1 text-white/70"><X className="h-5 w-5" /></button>}
      </div>
      <nav className="flex-1 overflow-y-auto px-2.5 py-3 [scrollbar-width:thin]" aria-label="Modules PacifiqueOS">
        {OS_NAV.filter((sec) => acc.can(sec.section)).map((sec) => (
          <div key={sec.title} className="mb-3">
            {!(collapsed && !mobile) && <p className="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/35">{sec.title}</p>}
            {sec.items.map((it) => {
              const on = isActive(it.href);
              const badge = it.href === '/os/alerts/' ? openAlerts : it.href === '/os/procurement/approvals/' ? approvals : 0;
              return (
                <Link key={it.href} href={it.href} title={it.label} onClick={onClose}
                  className={cn('group relative flex h-9 items-center gap-3 rounded-[5px] px-2.5 text-[13px] transition-colors', on ? 'bg-white/[0.08] font-semibold text-white' : 'text-white/70 hover:bg-white/[0.05] hover:text-white')}>
                  {on && <span className="absolute left-0 top-1.5 h-6 w-[3px] rounded-r bg-[#D91A2A]" />}
                  <it.icon className={cn('h-[17px] w-[17px] shrink-0', on ? 'text-white' : 'text-white/55')} />
                  {!(collapsed && !mobile) && <span className="truncate">{it.label}</span>}
                  {!(collapsed && !mobile) && !it.built && <span className="ml-auto text-[9px] font-semibold uppercase tracking-wider text-white/30">Phase 2</span>}
                  {badge > 0 && <span className={cn('grid h-[18px] min-w-[18px] place-items-center rounded bg-[#D91A2A] px-1 text-[10.5px] font-bold', collapsed && !mobile ? 'absolute right-1 top-0.5' : 'ml-auto')}>{badge}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="shrink-0 border-t border-white/10 p-3">
        {!(collapsed && !mobile) && (
          <Link href="/os/select-organisation/" className="mb-2 flex items-center gap-3 rounded-md bg-white/[0.05] p-2.5 hover:bg-white/[0.08]">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded bg-[#0D2055] text-[11px] font-bold">{initials(acc.org?.name ?? 'P')}</span>
            <span className="min-w-0 leading-tight"><span className="block truncate text-[12.5px] font-semibold">{acc.org?.name}</span><span className="text-[11px] text-white/50">ID {acc.org?.id}</span></span>
          </Link>
        )}
        {!mobile && <button onClick={onCollapse} className="flex w-full items-center justify-center gap-2 py-1 text-[11px] text-white/40 hover:text-white" aria-label="Réduire la barre latérale"><ChevronsLeft className={cn('h-4 w-4 transition-transform', collapsed && 'rotate-180')} />{!collapsed && 'v0.9 · vertical slice'}</button>}
      </div>
    </aside>
  );
}

const TYPE_ORDER = ['Véhicule', 'Pièce', 'Commande', 'Livraison', 'Intervention', 'Facture', 'Personne', 'Fournisseur', 'Document', 'Contrat', 'Site'];

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const hits = useMemo(() => search(q), [q]);
  useEffect(() => { if (open) { setQ(''); setSel(0); setTimeout(() => input.current?.focus(), 20); } }, [open]);
  useEffect(() => setSel(0), [q]);
  if (!open) return null;
  const go = (h: Hit) => { onClose(); router.push(h.href); };
  const examples = ['Camion 452', 'WABCO 4721950', 'PO #4398', 'Jean Kamdem', 'aggregate delivery 884'];
  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-[#050E24]/60 px-4 pt-[10vh] backdrop-blur-[2px]" onMouseDown={onClose}>
      <div role="dialog" aria-label="Recherche globale" className="w-full max-w-[640px] overflow-hidden rounded-lg border border-[#DCE2EE] bg-white shadow-[0_30px_80px_-20px_rgba(5,14,36,.5)]" onMouseDown={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-[#E6EBF3] px-4">
          <Search className="h-4 w-4 text-[#5E6B86]" />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Véhicule, pièce, PO, personne, livraison, facture…" className="h-14 flex-1 bg-transparent text-[15px] text-[#09183A] outline-none placeholder:text-[#8A96AE]"
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, hits.length - 1)); }
              if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
              if (e.key === 'Enter' && hits[sel]) go(hits[sel]);
              if (e.key === 'Escape') onClose();
            }} />
          <kbd className="rounded border border-[#DCE2EE] px-1.5 py-0.5 font-mono text-[10px] text-[#5E6B86]">ESC</kbd>
        </div>
        <div className="max-h-[56vh] overflow-y-auto p-2">
          {!q && (
            <div className="p-3">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5E6B86]">Essayez</p>
              <div className="flex flex-wrap gap-2">{examples.map((e) => <button key={e} onClick={() => setQ(e)} className="rounded border border-[#DCE2EE] px-2.5 py-1 text-[12.5px] text-[#09183A] hover:border-[#1A56C4] hover:text-[#1A56C4]">{e}</button>)}</div>
              <p className="mt-4 text-[12px] text-[#5E6B86]">Véhicules, pièces, personnes, fournisseurs, commandes, factures, documents, contrats, interventions, sites et livraisons.</p>
            </div>
          )}
          {q && hits.length === 0 && <p className="px-3 py-8 text-center text-[13px] text-[#5E6B86]">Aucun résultat pour « {q} ». Essayez une référence (PO #4398), un VIN ou un nom.</p>}
          {TYPE_ORDER.filter((t) => hits.some((h) => h.type === t)).map((t) => (
            <div key={t} className="mb-1">
              <p className="px-3 pb-1 pt-2 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#8A96AE]">{t}</p>
              {hits.filter((h) => h.type === t).map((h) => { const i = hits.indexOf(h); return (
                <button key={h.label} onMouseEnter={() => setSel(i)} onClick={() => go(h)} className={cn('flex w-full flex-col items-start rounded px-3 py-2 text-left', sel === i ? 'bg-[#E8F0FD]' : 'hover:bg-[#F5F8FE]')}>
                  <span className="text-[13.5px] font-semibold text-[#09183A]">{h.label}</span>
                  <span className="text-[12px] text-[#5E6B86]">{h.sub}</span>
                </button>
              ); })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Toasts() {
  const { toasts, dismiss } = useOS();
  return (
    <div className="pointer-events-none fixed bottom-20 right-4 z-[90] flex w-[min(380px,calc(100vw-2rem))] flex-col gap-2 lg:bottom-5">
      {toasts.map((t) => (
        <div key={t.id} role="status" className="pointer-events-auto flex gap-3 rounded-lg border border-[#DCE2EE] bg-white p-3.5 shadow-[0_16px_40px_-16px_rgba(9,24,58,.35)] [animation:rise_.35s_cubic-bezier(.22,1,.36,1)_both]">
          {t.tone === 'success' ? <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0B7A4B]" /> : t.tone === 'error' ? <XCircle className="h-5 w-5 shrink-0 text-[#D91A2A]" /> : <Info className="h-5 w-5 shrink-0 text-[#1A56C4]" />}
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold text-[#09183A]">{t.title}</p>
            {t.body && <p className="mt-0.5 text-[12.5px] text-[#5E6B86]">{t.body}</p>}
            {t.href && <Link href={t.href} onClick={() => dismiss(t.id)} className="mt-1.5 inline-block text-[12.5px] font-semibold text-[#D91A2A] hover:underline">{t.cta ?? 'Ouvrir'} →</Link>}
          </div>
          <button onClick={() => dismiss(t.id)} aria-label="Fermer" className="self-start text-[#8A96AE] hover:text-[#09183A]"><X className="h-4 w-4" /></button>
        </div>
      ))}
    </div>
  );
}

function Topbar({ onMenu, onSearch }: { onMenu: () => void; onSearch: () => void }) {
  const os = useOS();
  const acc = useAccess();
  const router = useRouter();
  const list = acc.org?.demo === false ? [] : alerts(os);
  const [bell, setBell] = useState(false);
  const [menu, setMenu] = useState(false);
  const path = usePathname();
  useEffect(() => { setBell(false); setMenu(false); }, [path]);
  return (
    <header className="sticky top-0 z-40 flex h-[64px] shrink-0 items-center gap-3 border-b border-[#DCE2EE] bg-white/95 px-4 backdrop-blur sm:px-6">
      <button onClick={onMenu} className="-ml-1 p-1.5 text-[#09183A] lg:hidden" aria-label="Ouvrir le menu"><Menu className="h-5 w-5" /></button>
      <button onClick={onSearch} className="flex h-10 min-w-0 flex-1 items-center gap-3 rounded-md border border-[#DCE2EE] bg-[#F7F9FC] px-3 text-left text-[13px] text-[#8A96AE] transition hover:border-[#B8C3D6] md:max-w-[440px]">
        <Search className="h-4 w-4 shrink-0" /><span className="truncate">Rechercher (véhicule, pièce, PO, livraison…)</span>
        <kbd className="ml-auto hidden rounded border border-[#DCE2EE] bg-white px-1.5 py-0.5 font-mono text-[10px] sm:block">⌘K</kbd>
      </button>
      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <span className="hidden text-right text-[11.5px] leading-tight text-[#5E6B86] xl:block"><span className="block font-semibold text-[#09183A]">{day(Math.max(os.clock, os.ca))}</span>Douala · {time(Math.max(os.clock, os.ca))}</span>
        {os.degraded && <span className="hidden items-center gap-1.5 rounded bg-[#FDECEE] px-2 py-1 text-[11px] font-semibold text-[#C01523] sm:flex"><WifiOff className="h-3.5 w-3.5" />Réseau dégradé</span>}
        <div className="relative">
          <button onClick={() => setBell((b) => !b)} className="relative grid h-10 w-10 place-items-center rounded-md border border-[#DCE2EE] text-[#09183A] hover:bg-[#F7F9FC]" aria-label={`${list.length} alertes ouvertes`}>
            <Bell className="h-[18px] w-[18px]" />
            <span key={list.length} className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-[#D91A2A] px-1 text-[10.5px] font-bold text-white [animation:rise_.4s_both]">{list.length}</span>
          </button>
          {bell && (
            <div className="absolute right-0 top-12 w-[min(380px,calc(100vw-2rem))] overflow-hidden rounded-lg border border-[#DCE2EE] bg-white shadow-[0_20px_50px_-20px_rgba(9,24,58,.4)]">
              <div className="flex items-center justify-between border-b border-[#EEF1F6] px-4 py-3"><p className="text-[12px] font-bold uppercase tracking-[0.06em]">Alertes</p><Link href="/os/alerts/" className="text-[12px] font-semibold text-[#1A56C4]">Alert Center →</Link></div>
              <ul className="max-h-[360px] overflow-y-auto">
                {list.slice(0, 6).map((a) => (
                  <li key={a.id}><Link href={a.href} className="flex gap-3 border-b border-[#F1F4F9] px-4 py-3 hover:bg-[#F5F8FE]">
                    <span className={cn('mt-1.5 h-2 w-2 shrink-0 rounded-full', a.sev === 'critical' ? 'bg-[#D91A2A]' : a.sev === 'high' ? 'bg-[#E58A0B]' : a.sev === 'medium' ? 'bg-[#1A56C4]' : 'bg-[#8A96AE]')} />
                    <span className="min-w-0"><span className="block text-[13px] font-semibold text-[#09183A]">{a.title}</span><span className="block truncate text-[12px] text-[#5E6B86]">{SEV_LABEL[a.sev]} · {a.sub}</span></span>
                  </Link></li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <Link href="/os/select-organisation/" className="hidden h-10 items-center gap-2 rounded-md border border-[#DCE2EE] px-3 text-[13px] font-semibold text-[#09183A] hover:bg-[#F7F9FC] md:flex">{acc.org?.name}<ChevronDown className="h-4 w-4 text-[#8A96AE]" /></Link>
        <div className="relative">
          <button onClick={() => setMenu((m) => !m)} className="flex items-center gap-2.5" aria-label="Menu utilisateur">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#0D2055] text-[13px] font-bold text-white">{initials(acc.me?.name ?? '?')}</span>
            <span className="hidden text-left leading-tight lg:block"><span className="block text-[13px] font-semibold text-[#09183A]">{acc.me?.name}</span><span className="text-[11.5px] text-[#5E6B86]">{acc.me && ROLES[acc.me.role].label}</span></span>
          </button>
          {menu && (
            <div className="absolute right-0 top-12 w-64 overflow-hidden rounded-lg border border-[#DCE2EE] bg-white py-1 text-[13px] shadow-[0_20px_50px_-20px_rgba(9,24,58,.4)]">
              <p className="px-4 pb-1 pt-2 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#8A96AE]">Démonstration</p>
              <button onClick={() => { os.reset(); setMenu(false); }} className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-[#09183A] hover:bg-[#F5F8FE]"><RotateCcw className="h-4 w-4" />Réinitialiser le scénario</button>
              <button onClick={() => os.setDegraded(!os.degraded)} className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-[#09183A] hover:bg-[#F5F8FE]"><WifiOff className="h-4 w-4" />{os.degraded ? 'Rétablir le réseau' : 'Simuler un réseau dégradé'}</button>
              <div className="my-1 border-t border-[#EEF1F6]" />
              <Link href="/os/settings/users/" className="flex items-center gap-2.5 px-4 py-2 text-[#09183A] hover:bg-[#F5F8FE]"><Users className="h-4 w-4" />Utilisateurs & invitations</Link>
              <button onClick={() => { acc.logout(); router.push('/os/login/'); }} className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-[#09183A] hover:bg-[#F5F8FE]"><LogOut className="h-4 w-4" />Se déconnecter</button>
              <Link href="/" className="block px-4 py-2 text-[12px] text-[#5E6B86] hover:bg-[#F5F8FE]">← Retour au site Pacifique Auto</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/** Barre mobile : priorité aux alertes, validations, véhicules, interventions, livraisons. */
function MobileBar() {
  const path = usePathname();
  const os = useOS();
  const items = [
    { href: '/os/command-center/', label: 'Accueil', icon: LayoutGrid },
    { href: '/os/alerts/', label: 'Alertes', icon: Bell, n: alerts(os).length },
    { href: '/os/procurement/approvals/', label: 'Valider', icon: ClipboardCheck, n: kpis(os).approvals - 6 },
    { href: '/os/fleet/', label: 'Flotte', icon: Truck },
    { href: '/os/maintenance/', label: 'Atelier', icon: Wrench },
  ];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-[#DCE2EE] bg-white pb-[env(safe-area-inset-bottom)] lg:hidden" aria-label="Navigation mobile">
      {items.map((it) => { const on = path.startsWith(it.href); return (
        <Link key={it.href} href={it.href} className={cn('relative flex h-14 flex-col items-center justify-center gap-0.5 text-[10.5px] font-semibold', on ? 'text-[#D91A2A]' : 'text-[#5E6B86]')}>
          <it.icon className="h-5 w-5" />{it.label}
          {!!it.n && it.n > 0 && <span className="absolute right-[22%] top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-[#D91A2A] px-1 text-[9.5px] text-white">{it.n}</span>}
        </Link>
      ); })}
    </nav>
  );
}

export function OSShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [palette, setPalette] = useState(false);
  const path = usePathname();
  const acc = useAccess();
  const router = useRouter();
  useEffect(() => setDrawer(false), [path]);
  // Pas de session active : retour à la connexion (l'accès se fait uniquement par compte invité).
  useEffect(() => { if (acc.ready && !acc.me) router.replace('/os/login/'); }, [acc.ready, acc.me, router]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((p) => !p); } if (e.key === '/' && !(e.target as HTMLElement).closest('input,textarea')) { e.preventDefault(); setPalette(true); } };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);
  return (
    <div className="flex h-[100dvh] overflow-hidden bg-[#F4F6FB] text-[#09183A]">
      <div className="hidden lg:block"><Sidebar collapsed={collapsed} onCollapse={() => setCollapsed((c) => !c)} /></div>
      {drawer && <div className="fixed inset-0 z-[70] flex lg:hidden"><Sidebar mobile collapsed={false} onCollapse={() => {}} onClose={() => setDrawer(false)} /><button aria-label="Fermer" className="flex-1 bg-[#050E24]/50" onClick={() => setDrawer(false)} /></div>}
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onMenu={() => setDrawer(true)} onSearch={() => setPalette(true)} />
        <div id="os-main" className="flex-1 overflow-y-auto pb-20 lg:pb-0">{!acc.ready || !acc.me ? null : acc.org && !acc.org.demo && !path.startsWith('/os/settings/users') ? <Onboarding /> : children}</div>
      </div>
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
      <Toasts />
      <MobileBar />
    </div>
  );
}

export function Page({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-[1480px] space-y-5 px-4 py-5 sm:px-6 sm:py-6', className)}>{children}</div>;
}
