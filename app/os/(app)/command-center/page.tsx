'use client';
import Link from 'next/link';
import { AlertTriangle, ClipboardList, Package, Receipt, Truck, Wallet, Wrench, Maximize2 } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, Kpi, Panel, SEV_LABEL, STATUS_TONE, Table, useLoad } from '@/components/os/ui';
import { OpsMap, Sparkline } from '@/components/os/viz';
import { useOS, M, A } from '@/lib/os/scenario';
import { alerts, kpis, nextA, nextM, woStatus, deliveryStatus } from '@/lib/os/derive';
import { DELIVERIES } from '@/lib/os/data';
import { ago, dt } from '@/lib/os/format';
import { cn } from '@/lib/cn';

const SEV_ICON = { critical: AlertTriangle, high: ClipboardList, medium: Package, info: Receipt } as const;

export default function CommandCenter() {
  const os = useOS();
  const k = kpis(os);
  const list = alerts(os);
  const load = useLoad();
  const nm = nextM(os.m); const na = nextA(os.a);
  return (
    <Page>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-[24px] font-bold tracking-tight">Command Center</h1><p className="text-[13px] text-[#5E6B86]">Vue opérationnelle du jour · Pacific Fleet SARL · 4 sites</p></div>
        <div className="flex gap-2"><Btn href="/os/workflows/" size="sm">Voir les workflows</Btn><Btn href="/os/reports/" size="sm" variant="dark">Rapport exécutif</Btn></div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <Kpi label="Disponibilité flotte" icon={Truck} value={<>{String(k.availability).replace('.', ',')}<span className="text-[18px]"> %</span></>} sub={`${k.avail} / 139 véhicules`} spark={<Sparkline data={[90, 91, 90.5, 92, 91.8, 92.4, k.availability]} />} />
        <Kpi label="Alertes ouvertes" icon={AlertTriangle} tone="red" value={k.openAlerts} sub={`${k.critical} critiques`} spark={<Sparkline color="#D91A2A" data={[9, 11, 10, 13, 12, 14, k.openAlerts]} />} />
        <Kpi label="Livraisons du jour" icon={Truck} value={k.deliveries} sub={`${k.deliveriesLive} en cours · 412 t prévues`} spark={<Sparkline data={[22, 25, 24, 27, 26, 29, 28]} />} />
        <Kpi label="À valider" icon={ClipboardList} tone={k.approvals > 6 ? 'amber' : undefined} value={k.approvals} sub="PR, PO, factures" spark={<Sparkline color="#C2620A" data={[5, 7, 6, 8, 6, 7, k.approvals]} />} />
        <Kpi label="Maintenances dues" icon={Wrench} tone="amber" value={k.maintenanceDue} sub="3 critiques · < 48 h" spark={<Sparkline color="#C2620A" data={[7, 8, 9, 8, 10, 9, k.maintenanceDue]} />} />
        <Kpi label="Exposition trésorerie" icon={Wallet} value={<>247<span className="text-[18px]">M FCFA</span></>} sub="Échéances à 7 jours" spark={<Sparkline data={[210, 230, 225, 240, 238, 251, 247]} />} />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <Card dark className="overflow-hidden">
          <CardHead dark title="Carte opérationnelle live — Cameroun" right={<span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#FF6B76]"><span className="h-2 w-2 animate-pulse rounded-full bg-[#FF4D5A]" />Temps réel</span>} />
          <div className="relative h-[420px] bg-[#071230]">
            <OpsMap incident={os.m < M.DONE} />
            <div className="absolute left-4 top-4 space-y-1.5 rounded-md border border-white/10 bg-[#0B1838]/90 px-3 py-2.5 text-[11.5px] text-white/80">
              <p className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#22C55E]" />Dépôt / site</p>
              <p className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#7FB5FF]" />Véhicule en mouvement</p>
              <p className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#D91A2A]" />Incident</p>
              <p className="flex items-center gap-2"><span className="h-px w-3 border-t border-dashed border-[#7FB5FF]" />Corridor portuaire</p>
            </div>
            <Link href="/os/geoaggregates/dispatch/" className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded border border-white/15 text-white/70 hover:text-white" aria-label="Ouvrir le dispatch"><Maximize2 className="h-4 w-4" /></Link>
          </div>
        </Card>

        <Card>
          <CardHead title="Actions requises" count={list.filter((a) => a.sev !== 'info').length} right={<Link href="/os/alerts/" className="text-[12px] font-semibold text-[#1A56C4]">Alert Center →</Link>} />
          <Panel load={load} rows={5}>
            <ul className="divide-y divide-[#EEF1F6]">
              {list.slice(0, 5).map((a) => { const I = SEV_ICON[a.sev]; return (
                <li key={a.id} className={cn('flex items-center gap-3 px-5 py-3.5 [animation:rise_.4s_both]', a.sev === 'critical' && 'bg-[#FFF7F8]')}>
                  <span className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-md', a.sev === 'critical' ? 'bg-[#FDECEE] text-[#D91A2A]' : a.sev === 'high' ? 'bg-[#FEF3E2] text-[#C2620A]' : 'bg-[#EEF1F6] text-[#5E6B86]')}><I className="h-[18px] w-[18px]" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2"><Badge tone={STATUS_TONE[a.sev]} dot={false}>{SEV_LABEL[a.sev]}</Badge><span className="truncate text-[13px] font-semibold">{a.title}</span></p>
                    <p className="mt-0.5 truncate text-[12px] text-[#5E6B86]">{a.sub} · {ago(Math.max(os.clock, os.ca) - a.minsAgo * 60000, Math.max(os.clock, os.ca))}</p>
                  </div>
                  <Btn size="sm" variant={a.sev === 'critical' || a.sev === 'high' ? 'primary' : 'secondary'} href={a.href}>{a.cta}</Btn>
                </li>
              ); })}
            </ul>
          </Panel>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHead title="Workflows en cours" />
          <div className="divide-y divide-[#EEF1F6]">
            {[
              { t: 'Incident freinage · Camion #452', s: os.m, max: M.REPORT, n: nm, st: woStatus(os.m) ?? 'Alerte ouverte' },
              { t: 'Livraison d’agrégats #884 · 20 t gravier 10/20', s: os.a, max: A.REPORT, n: na, st: deliveryStatus(os.a, os.tripProgress) },
            ].map((w) => (
              <div key={w.t} className="px-5 py-4">
                <div className="flex items-center justify-between gap-3"><p className="truncate text-[13.5px] font-semibold">{w.t}</p><Badge tone={STATUS_TONE[w.st] ?? 'red'}>{w.st}</Badge></div>
                <div className="mt-3 h-1.5 rounded-full bg-[#EEF1F6]"><div className="h-1.5 rounded-full bg-[#1A56C4] transition-[width] duration-700" style={{ width: `${(w.s / w.max) * 100}%` }} /></div>
                <div className="mt-2.5 flex items-center justify-between text-[12px]"><span className="text-[#5E6B86]">Étape {w.s}/{w.max}</span>{w.s < w.max ? <Link href={w.n.href} className="font-semibold text-[#D91A2A] hover:underline">{w.n.label} →</Link> : <span className="font-semibold text-[#0B7A4B]">Clôturé</span>}</div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHead title="Livraisons en cours" right={<Link href="/os/geoaggregates/" className="text-[12px] font-semibold text-[#1A56C4]">Voir toutes →</Link>} />
          <Panel load={load}>
            <Table head={['Référence', 'Origine', 'Destination', 'ETA', 'Statut']}>
              <tr><td><Link href="/os/geoaggregates/deliveries/884/" className="font-semibold text-[#1A56C4]">#884</Link></td><td>Yassa Quarry</td><td>Douala Project Site</td><td className="tabular-nums">{os.a >= A.DELIVERED ? 'Livrée' : '11:20'}</td><td><Badge tone={os.a === A.ORDER ? 'red' : STATUS_TONE[deliveryStatus(os.a, os.tripProgress)]}>{os.a === A.ORDER ? 'Retardée' : deliveryStatus(os.a, os.tripProgress)}</Badge></td></tr>
              {DELIVERIES.map((d) => <tr key={d.id}><td className="font-semibold">{d.id}</td><td>{d.from}</td><td>{d.to}</td><td className="tabular-nums">{d.eta}</td><td><Badge tone={d.status === 'late' ? 'amber' : d.status === 'planned' ? 'gray' : 'blue'}>{d.status === 'late' ? 'Retard' : d.status === 'planned' ? 'Planifiée' : 'En transit'}</Badge></td></tr>)}
            </Table>
          </Panel>
        </Card>
      </div>

      <Card>
        <CardHead title="Activité récente" right={<Link href="/os/settings/audit-log/" className="text-[12px] font-semibold text-[#1A56C4]">Journal d’audit →</Link>} />
        <ul className="divide-y divide-[#EEF1F6]">
          {os.log.slice(0, 5).map((e) => (
            <li key={e.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3 text-[13px] [animation:rise_.4s_both]">
              <span className="w-[110px] shrink-0 font-mono text-[12px] text-[#5E6B86]">{dt(e.at)}</span>
              <span className="font-semibold">{e.action}</span>
              <Link href={e.href} className="font-mono text-[12px] text-[#1A56C4] hover:underline">{e.ref}</Link>
              <span className="ml-auto text-[12px] text-[#8A96AE]">{e.module}</span>
            </li>
          ))}
        </ul>
      </Card>
    </Page>
  );
}
