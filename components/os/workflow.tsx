'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import { cn } from '@/lib/cn';
import { A, M, useOS } from '@/lib/os/scenario';
import { nextA, nextM } from '@/lib/os/derive';

type Node = { label: string; href: string; at: number };
export const CHAIN_M: Node[] = [
  { label: 'Alerte', href: '/os/alerts/', at: M.ACK },
  { label: 'Camion #452', href: '/os/fleet/452/', at: M.ACK },
  { label: 'Diagnostic', href: '/os/fleet/452/diagnostics/', at: M.DIAG },
  { label: 'WABCO 4721950', href: '/os/parts/wabco-4721950/', at: M.PR },
  { label: 'Demande d’achat', href: '/os/procurement/requests/pr-2026-0311/', at: M.PR_OK },
  { label: 'RFQ', href: '/os/procurement/rfq/rfq-2026-0487/', at: M.AWARDED },
  { label: 'PO #4398', href: '/os/procurement/orders/po-4398/', at: M.PO_OK },
  { label: 'Stock', href: '/os/inventory/', at: M.RECEIVED },
  { label: 'WO-2026-4421', href: '/os/maintenance/work-orders/wo-2026-4421/', at: M.DONE },
  { label: 'Facture', href: '/os/finance/invoices/inv-2026-00982/', at: M.INVOICED },
  { label: 'Rapport', href: '/os/reports/maintenance-452/', at: M.REPORT },
];
export const CHAIN_A: Node[] = [
  { label: 'Commande', href: '/os/geoaggregates/orders/mo-2026-0884/', at: A.ORDER },
  { label: 'Dispatch', href: '/os/geoaggregates/dispatch/', at: A.DISPATCHED },
  { label: 'Pesée', href: '/os/geoaggregates/weighbridge/', at: A.WEIGHED },
  { label: 'Livraison #884', href: '/os/geoaggregates/deliveries/884/', at: A.DELIVERED },
  { label: 'e-POD', href: '/os/geoaggregates/epod/884/', at: A.EPOD },
  { label: 'Facture', href: '/os/finance/invoices/inv-2026-01017/', at: A.INVOICED },
  { label: 'Paiement', href: '/os/finance/payments/', at: A.PAID },
  { label: 'Rapport projet', href: '/os/reports/project-douala-yassa/', at: A.REPORT },
];

/** Fil du workflow : montre où l'on se trouve dans la chaîne et ce qui est déjà fait. */
export function WorkflowRail({ chain }: { chain: 'm' | 'a' }) {
  const os = useOS();
  const path = usePathname();
  const nodes = chain === 'm' ? CHAIN_M : CHAIN_A;
  const stage = chain === 'm' ? os.m : os.a;
  const next = chain === 'm' ? nextM(os.m) : nextA(os.a);
  const total = chain === 'm' ? M.REPORT : A.REPORT;
  const firstTodo = nodes.findIndex((n) => stage < n.at);
  return (
    <div className="rounded-lg border border-[#DCE2EE] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEF1F6] px-4 py-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#5E6B86]">
          {chain === 'm' ? 'Workflow · Incident freinage Camion #452' : 'Workflow · Livraison d’agrégats #884'}
          <span className="ml-2 font-mono text-[#09183A]">{Math.min(stage, total)}/{total}</span>
        </p>
        {stage < total ? (
          <Link href={next.href} className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#D91A2A] hover:underline">Prochaine étape : {next.label} <ArrowRight className="h-3.5 w-3.5" /></Link>
        ) : <span className="text-[12px] font-semibold text-[#0B7A4B]">Workflow clôturé</span>}
      </div>
      <ol className="flex overflow-x-auto px-2 py-2.5">
        {nodes.map((n, i) => {
          const done = stage >= n.at && !(chain === 'a' && n.at === A.ORDER && stage === A.ORDER);
          const here = path === n.href;
          const current = i === firstTodo;
          return (
            <li key={n.label} className="flex shrink-0 items-center">
              {i > 0 && <span className={cn('h-px w-4 transition-colors duration-500 sm:w-6', done || current ? 'bg-[#1A56C4]' : 'bg-[#DCE2EE]')} />}
              <Link href={n.href} className={cn('flex h-7 items-center gap-1.5 rounded-[4px] px-2 text-[11.5px] font-semibold transition-colors',
                here ? 'bg-[#09183A] text-white' : done ? 'text-[#1A56C4] hover:bg-[#E8F0FD]' : current ? 'text-[#D91A2A] ring-1 ring-inset ring-[#D91A2A]/40 hover:bg-[#FDECEE]' : 'text-[#8A96AE] hover:text-[#09183A]')}>
                {done ? <Check className="h-3 w-3" /> : <span className={cn('h-1.5 w-1.5 rounded-full', current ? 'animate-pulse bg-[#D91A2A]' : 'bg-current')} />}
                {n.label}
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
