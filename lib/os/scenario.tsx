'use client';
/**
 * Moteur de scénario PacifiqueOS.
 * Les deux workflows centraux sont des machines à états partagées par tous les écrans :
 * une action dans un module fait avancer l'état, écrit une entrée d'audit et met à jour
 * les alertes, KPI, stocks et documents des autres modules.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { IDS, PEOPLE, type PersonKey } from './data';

/* ---------- Workflow 1 : maintenance / achats ---------- */
export const M = {
  ALERT: 0, ACK: 1, DIAG: 2, PR: 3, PR_OK: 4, RFQ: 5, QUOTES: 6, AWARDED: 7, PO_OK: 8, RECEIVED: 9, ISSUED: 10, DONE: 11, INVOICED: 12, REPORT: 13,
} as const;
/* ---------- Workflow 2 : agrégats ---------- */
export const A = {
  ORDER: 0, DISPATCHED: 1, WEIGHED: 2, TRANSIT: 3, DELIVERED: 4, EPOD: 5, INVOICED: 6, PAID: 7, REPORT: 8,
} as const;

export type AuditEvent = { id: string; at: number; who: PersonKey; action: string; ref: string; href: string; module: string; detail?: string };
export type Epod = { receiver: string; qty: number; comment: string; signature: string; hash: string; at: number; gps: string };
export type Toast = { id: number; tone: 'success' | 'error' | 'info'; title: string; body?: string; href?: string; cta?: string };

type State = {
  m: number; a: number; clock: number; ca: number; log: AuditEvent[];
  winner: string | null; tripStart: number | null; epod: Epod | null; degraded: boolean; seen: string[];
};

// Jeudi 18 décembre 2026, 08:12 heure de Douala (UTC+1)
export const DEMO_START = Date.UTC(2026, 11, 18, 7, 12);
export const TRIP_MS = 45_000; // trajet Yassa → Bonabéri rejoué en 45 s (×70)

const SEED: AuditEvent[] = [
  { id: 's1', at: DEMO_START - 24 * 60_000, who: 'system', action: 'Alerte critique levée par la télématique', ref: 'Camion #452', href: '/os/alerts/', module: 'Alertes', detail: 'Code C1202 — pression circuit de freinage 2 à 5,6 bar (seuil 6,5 bar)' },
  { id: 's2', at: DEMO_START - 95 * 60_000, who: 'aline', action: 'Commande de matériaux confirmée', ref: IDS.mo, href: '/os/geoaggregates/orders/mo-2026-0884/', module: 'GeoAggregates', detail: '20 t de gravier 10/20 pour Douala Project Site' },
  { id: 's3', at: DEMO_START - 70 * 60_000, who: 'system', action: 'Affectation bloquée : véhicule en alerte', ref: IDS.del, href: '/os/geoaggregates/dispatch/', module: 'Dispatch', detail: 'Camion #452 prévu sur la livraison #884' },
];

const INITIAL: State = { m: 0, a: 0, clock: DEMO_START, ca: DEMO_START, log: SEED, winner: null, tripStart: null, epod: null, degraded: false, seen: [] };

type Step = { stage: number; who: PersonKey; action: string; ref: string; href: string; module: string; mins: number; detail?: string };

/** Chaque transition : avance l'horloge de démo et trace l'action. */
export const M_STEPS: Record<number, Omit<Step, 'stage'>> = {
  [M.ACK]: { who: 'jean', action: 'Alerte prise en charge', ref: 'Camion #452', href: '/os/fleet/452/', module: 'Alertes', mins: 3 },
  [M.DIAG]: { who: 'jean', action: 'Diagnostic confirmé, bon d’intervention ouvert', ref: IDS.wo, href: '/os/maintenance/work-orders/wo-2026-4421/', module: 'Diagnostics', mins: 14, detail: 'C1202 + usure plaquettes avant 2 mm → WABCO 4721950' },
  [M.PR]: { who: 'jean', action: 'Demande d’achat créée', ref: IDS.pr, href: '/os/procurement/requests/pr-2026-0311/', module: 'Achats', mins: 6, detail: '24 × WABCO 4721950 (2 pour WO-2026-4421, 22 réassort) + 20 × DOT4' },
  [M.PR_OK]: { who: 'alain', action: 'Demande d’achat approuvée', ref: IDS.pr, href: '/os/procurement/requests/pr-2026-0311/', module: 'Approbations', mins: 35 },
  [M.RFQ]: { who: 'jean', action: 'Appel d’offres envoyé à 3 fournisseurs', ref: IDS.rfq, href: '/os/procurement/rfq/rfq-2026-0487/', module: 'Achats', mins: 7 },
  [M.QUOTES]: { who: 'system', action: '3 offres fournisseurs reçues', ref: IDS.rfq, href: '/os/procurement/rfq/rfq-2026-0487/', module: 'Achats', mins: 160 },
  [M.AWARDED]: { who: 'jean', action: 'Offre retenue, bon de commande soumis', ref: IDS.po, href: '/os/procurement/orders/po-4398/', module: 'Achats', mins: 12 },
  [M.PO_OK]: { who: 'christelle', action: 'Bon de commande approuvé et transmis', ref: IDS.po, href: '/os/procurement/orders/po-4398/', module: 'Approbations', mins: 41 },
  [M.RECEIVED]: { who: 'tchinda', action: 'Marchandise réceptionnée en stock', ref: IDS.grn, href: '/os/inventory/', module: 'Stock', mins: 26 * 60, detail: '+24 WABCO 4721950, +20 DOT4 — emplacement A-14-03' },
  [M.ISSUED]: { who: 'tchinda', action: 'Pièces sorties vers le bon d’intervention', ref: IDS.wo, href: '/os/maintenance/work-orders/wo-2026-4421/', module: 'Stock', mins: 18, detail: '2 × WABCO 4721950, 2 × DOT4' },
  [M.DONE]: { who: 'tchinda', action: 'Intervention terminée, contrôle qualité validé', ref: IDS.wo, href: '/os/maintenance/work-orders/wo-2026-4421/', module: 'Maintenance', mins: 215, detail: 'Pression circuit 2 : 8,1 bar. Camion #452 remis en service.' },
  [M.INVOICED]: { who: 'system', action: 'Facture générée depuis le bon d’intervention', ref: IDS.invM, href: '/os/finance/invoices/inv-2026-00982/', module: 'Finance', mins: 9 },
  [M.REPORT]: { who: 'jean', action: 'Rapport d’incident publié', ref: 'RPT-452-1218', href: '/os/reports/maintenance-452/', module: 'Rapports', mins: 5 },
};
export const A_STEPS: Record<number, Omit<Step, 'stage'>> = {
  [A.DISPATCHED]: { who: 'jean', action: 'Livraison réaffectée et dispatchée', ref: IDS.del, href: '/os/geoaggregates/dispatch/', module: 'Dispatch', mins: 4, detail: 'Camion #418 · Paul Essomba (Camion #452 immobilisé)' },
  [A.WEIGHED]: { who: 'brice', action: 'Pesée validée au départ carrière', ref: IDS.ticket, href: '/os/geoaggregates/weighbridge/', module: 'Pont-bascule', mins: 38, detail: 'Net 20 150 kg — gravier 10/20' },
  [A.TRANSIT]: { who: 'paul', action: 'Départ carrière, livraison en transit', ref: IDS.del, href: '/os/geoaggregates/deliveries/884/', module: 'Livraison', mins: 3 },
  [A.DELIVERED]: { who: 'system', action: 'Arrivée sur chantier détectée (géorepérage)', ref: IDS.del, href: '/os/geoaggregates/deliveries/884/', module: 'Livraison', mins: 52 },
  [A.EPOD]: { who: 'aline', action: 'Preuve de livraison signée', ref: IDS.epod, href: '/os/geoaggregates/epod/884/', module: 'e-POD', mins: 6 },
  [A.INVOICED]: { who: 'system', action: 'Facture émise depuis l’e-POD', ref: IDS.invA, href: '/os/finance/invoices/inv-2026-01017/', module: 'Finance', mins: 4 },
  [A.PAID]: { who: 'christelle', action: 'Paiement rapproché', ref: IDS.pay, href: '/os/finance/payments/', module: 'Finance', mins: 75, detail: 'Virement Afriland First Bank' },
  [A.REPORT]: { who: 'jean', action: 'Rapport de projet mis à jour', ref: 'Axe Douala – Yassa', href: '/os/reports/project-douala-yassa/', module: 'Rapports', mins: 3 },
};

type Action =
  | { t: 'm'; to: number; winner?: string }
  | { t: 'a'; to: number; epod?: Epod }
  | { t: 'reset' } | { t: 'degraded'; on: boolean } | { t: 'hydrate'; s: State } | { t: 'seen'; id: string };

function apply(s: State, chain: 'm' | 'a', to: number): State {
  const steps = chain === 'm' ? M_STEPS : A_STEPS;
  // Chaque workflow a sa propre horloge : la réception d'une commande (+26 h) ne décale pas la livraison du jour.
  const key = chain === 'm' ? 'clock' : 'ca';
  let clock = s[key];
  const log = [...s.log];
  for (let st = s[chain] + 1; st <= to; st++) {
    const d = steps[st];
    if (!d) continue;
    clock += d.mins * 60_000;
    log.unshift({ id: `${chain}${st}`, at: clock, who: d.who, action: d.action, ref: d.ref, href: d.href, module: d.module, detail: d.detail });
  }
  log.sort((x, y) => y.at - x.at);
  return { ...s, [chain]: Math.max(s[chain], to), [key]: clock, log };
}

function reducer(s: State, a: Action): State {
  switch (a.t) {
    case 'm': {
      if (a.to <= s.m) return s;
      const n = apply(s, 'm', a.to);
      return a.winner ? { ...n, winner: a.winner } : n;
    }
    case 'a': {
      if (a.to <= s.a) return s;
      const n = apply(s, 'a', a.to);
      return {
        ...n,
        tripStart: a.to === A.TRANSIT ? Date.now() : n.tripStart,
        epod: a.epod ?? n.epod,
      };
    }
    case 'reset': return { ...INITIAL, degraded: s.degraded };
    case 'degraded': return { ...s, degraded: a.on };
    case 'hydrate': return a.s;
    case 'seen': return s.seen.includes(a.id) ? s : { ...s, seen: [...s.seen, a.id] };
  }
}

type Ctx = State & {
  advanceM: (to: number, opts?: { winner?: string; toast?: Omit<Toast, 'id'> }) => void;
  advanceA: (to: number, opts?: { epod?: Epod; toast?: Omit<Toast, 'id'> }) => void;
  reset: () => void;
  setDegraded: (on: boolean) => void;
  toast: (t: Omit<Toast, 'id'>) => void;
  toasts: Toast[];
  dismiss: (id: number) => void;
  tripProgress: number;
  ready: boolean;
};

const C = createContext<Ctx | null>(null);
const KEY = 'pacifiqueos.scenario.v1';

export function ScenarioProvider({ children }: { children: React.ReactNode }) {
  const [s, dispatch] = useReducer(reducer, INITIAL);
  const [ready, setReady] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [now, setNow] = useState(() => Date.now());
  const tid = useRef(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) dispatch({ t: 'hydrate', s: { ...INITIAL, ...JSON.parse(raw) } });
    } catch { /* stockage indisponible : on garde l'état initial */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore */ } }, [s, ready]);

  const toast = useCallback((t: Omit<Toast, 'id'>) => {
    const id = ++tid.current;
    setToasts((x) => [...x.slice(-2), { ...t, id }]);
    setTimeout(() => setToasts((x) => x.filter((y) => y.id !== id)), 6000);
  }, []);
  const dismiss = useCallback((id: number) => setToasts((x) => x.filter((y) => y.id !== id)), []);

  // Le trajet de la livraison #884 progresse en temps réel tant qu'il est en transit.
  useEffect(() => {
    if (s.a !== A.TRANSIT) return;
    const i = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(i);
  }, [s.a]);
  const tripProgress = s.a >= A.DELIVERED ? 1 : s.a === A.TRANSIT && s.tripStart ? Math.min(1, (now - s.tripStart) / TRIP_MS) : 0;
  useEffect(() => {
    if (s.a === A.TRANSIT && tripProgress >= 1) {
      dispatch({ t: 'a', to: A.DELIVERED });
      toast({ tone: 'success', title: 'Livraison #884 arrivée sur chantier', body: 'Géorepérage Douala Project Site. La preuve de livraison peut être signée.', href: '/os/geoaggregates/epod/884/', cta: 'Signer l’e-POD' });
    }
  }, [s.a, tripProgress, toast]);

  const value = useMemo<Ctx>(() => ({
    ...s, ready, toasts, dismiss, toast, tripProgress,
    advanceM: (to, o) => { dispatch({ t: 'm', to, winner: o?.winner }); if (o?.toast) toast(o.toast); },
    advanceA: (to, o) => { dispatch({ t: 'a', to, epod: o?.epod }); if (o?.toast) toast(o.toast); },
    reset: () => { dispatch({ t: 'reset' }); toast({ tone: 'info', title: 'Scénario réinitialisé', body: 'Retour au 18 déc. 2026, 08:12 — alerte freinage Camion #452.' }); },
    setDegraded: (on) => dispatch({ t: 'degraded', on }),
  }), [s, ready, toasts, dismiss, toast, tripProgress]);

  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useOS() {
  const c = useContext(C);
  if (!c) throw new Error('useOS hors ScenarioProvider');
  return c;
}

export const person = (k: PersonKey) => PEOPLE[k];
