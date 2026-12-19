'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Download, Stethoscope, Wrench } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, KV, Notice, Table, Tabs, Timeline } from '@/components/os/ui';
import { LineChart } from '@/components/os/viz';
import { WorkflowRail } from '@/components/os/workflow';
import { FUEL_452, FUEL_MONTHS, IDS, vehicle } from '@/lib/os/data';
import { useOS, M } from '@/lib/os/scenario';
import { woStatus, invM } from '@/lib/os/derive';
import { fcfa, num } from '@/lib/os/format';
import { cn } from '@/lib/cn';

export default function Vehicle452() {
  const os = useOS();
  const v = vehicle('452');
  const [tab, setTab] = useState('Vue d’ensemble');
  const down = os.m >= M.ACK && os.m < M.DONE;
  const brake = os.m < M.DONE;
  const wo = woStatus(os.m);
  return (
    <Page>
      <WorkflowRail chain="m" />
      <div className="flex flex-col gap-4 rounded-lg border border-[#DCE2EE] bg-white p-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex gap-4">
          <img src="/images/hohan-8x4-800.webp" alt="SINOTRUK HOWO 8x4" className="hidden h-[72px] w-[108px] rounded object-cover sm:block" />
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5E6B86]">VIN {v.vin}</p>
            <div className="mt-1 flex flex-wrap items-center gap-3"><h1 className="text-[22px] font-bold tracking-tight sm:text-[24px]">Camion #452 — SINOTRUK HOWO T5G 8x4</h1><Badge tone={down ? 'red' : brake ? 'amber' : 'green'}>{down ? 'Immobilisé' : brake ? 'Alerte' : 'Actif'}</Badge></div>
            <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[12.5px] text-[#5E6B86]"><span>Site : <b className="text-[#09183A]">{v.site}</b></span><span>Kilométrage : <b className="text-[#09183A]">{num(v.mileage)} km</b></span><span>Conducteur : <b className="text-[#09183A]">{v.driver}</b></span><span>Plaque : <b className="text-[#09183A]">{v.plate}</b></span></p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Btn size="sm"><Download className="h-3.5 w-3.5" />Fiche PDF</Btn>
          {os.m < M.DIAG ? <Btn size="sm" variant="primary" href="/os/fleet/452/diagnostics/"><Stethoscope className="h-3.5 w-3.5" />Lancer le diagnostic</Btn>
            : <Btn size="sm" variant="primary" href="/os/maintenance/work-orders/wo-2026-4421/"><Wrench className="h-3.5 w-3.5" />{IDS.wo}</Btn>}
        </div>
      </div>

      {brake && <Notice tone="red" action={<Btn size="sm" variant="primary" href={os.m < M.DIAG ? '/os/fleet/452/diagnostics/' : '/os/maintenance/work-orders/wo-2026-4421/'}>{os.m < M.DIAG ? 'Diagnostiquer' : 'Voir l’intervention'}</Btn>}>
        <b>C1202 — Pression circuit de freinage 2 : 5,6 bar</b> (seuil 6,5 bar). {os.m < M.ACK ? 'Le véhicule est encore affecté à la livraison #884.' : down ? `Véhicule immobilisé par Jean Kamdem. ${wo ? `Intervention ${IDS.wo} : ${wo}.` : ''}` : ''}
      </Notice>}
      {!brake && <Notice tone="green"><b>Véhicule remis en service.</b> Pression circuit 2 : 8,1 bar après remplacement des plaquettes WABCO 4721950 ({IDS.wo}).</Notice>}

      <Tabs tabs={['Vue d’ensemble', 'Maintenance', 'Pièces', 'Finance', 'Historique']} active={tab} onChange={setTab} />

      {tab === 'Vue d’ensemble' && (
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="space-y-5">
            <Card>
              <CardHead title="État des systèmes" />
              <div className="grid gap-3 p-5 sm:grid-cols-3">
                {[['Moteur', 'Bon', 'green'], ['Freinage', brake ? 'Alerte' : 'Bon', brake ? 'red' : 'green'], ['Pneus', 'Bon', 'green'], ['Huile', 'Bon', 'green'], ['Batterie', '25,4 V', 'green'], ['Carburant', `${v.fuel} %`, 'blue']].map(([k, val, t]) => (
                  <div key={k} className={cn('rounded-md border p-3.5', t === 'red' ? 'border-[#F5C2C7] bg-[#FFF7F8]' : 'border-[#E6EBF3]')}>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5E6B86]">{k}</p>
                    <div className="mt-2"><Badge tone={t as 'green' | 'red' | 'blue'}>{val}</Badge></div>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <CardHead title="Informations liées" />
              <div className="p-5"><KV items={[['Financement', 'FIN-2024-0012 · Alios Finance'], ['Garantie', '24 mois / 200 000 km'], ['Assurance', 'Allianz Cameroun — AX-44210'], ['Heures moteur', `${num(v.hours)} h`], ['Coût / km', `${v.costKm} FCFA`], ['Consommation', `${String(v.consumption).replace('.', ',')} L/100`]]} /></div>
            </Card>
            <Card>
              <CardHead title="Carburant (litres / mois)" />
              <div className="p-4"><LineChart data={FUEL_452} labels={FUEL_MONTHS} avg={5900} /></div>
            </Card>
          </div>
          <div className="space-y-5">
            <Card>
              <CardHead title="Activité récente" />
              <div className="p-5"><Timeline items={[
                ...os.log.filter((e) => ['Camion #452', IDS.wo, IDS.pr, IDS.po].includes(e.ref)).slice(0, 4).map((e) => ({ title: e.action, sub: e.detail ?? e.ref, at: new Intl.DateTimeFormat('fr-FR', { timeZone: 'Africa/Douala', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(e.at), state: 'done' as const })),
                { title: 'Vidange effectuée', sub: 'Ngodi Akwa Depot', at: '12 déc.', state: 'done' },
                { title: 'Livraison agrégats #862', sub: 'Yassa Quarry → Bonabéri', at: '08 déc.', state: 'done' },
              ]} /></div>
            </Card>
            <Card>
              <CardHead title="Coût de l’incident" />
              <div className="space-y-2 p-5 text-[13px]">
                <p className="flex justify-between"><span className="text-[#5E6B86]">Pièces + main d’œuvre</span><b>{os.m >= M.DIAG ? fcfa(invM().ht) : '—'}</b></p>
                <p className="flex justify-between"><span className="text-[#5E6B86]">Immobilisation estimée</span><b>{os.m >= M.ACK ? fcfa(185000 * 2) : '—'}</b></p>
                <Link href="/os/reports/maintenance-452/" className="mt-2 inline-block text-[12.5px] font-semibold text-[#1A56C4]">Rapport d’incident →</Link>
              </div>
            </Card>
          </div>
        </div>
      )}
      {tab === 'Maintenance' && (
        <Card><CardHead title="Historique d’entretien" /><Table head={['Date', 'Intervention', 'Référence', 'Statut', 'Coût']} align={['l', 'l', 'l', 'l', 'r']}>
          {wo && <tr><td>18 déc. 2026</td><td>Remplacement plaquettes avant + purge</td><td><Link className="font-semibold text-[#1A56C4]" href="/os/maintenance/work-orders/wo-2026-4421/">{IDS.wo}</Link></td><td><Badge tone={wo === 'COMPLETED' ? 'green' : 'amber'}>{wo}</Badge></td><td className="text-right">{fcfa(invM().ht)}</td></tr>}
          <tr><td>12 déc. 2026</td><td>Vidange moteur + filtres</td><td>WO-2026-4302</td><td><Badge tone="green">COMPLETED</Badge></td><td className="text-right">{fcfa(148000)}</td></tr>
          <tr><td>03 oct. 2026</td><td>Révision 120 000 km</td><td>WO-2026-3517</td><td><Badge tone="green">COMPLETED</Badge></td><td className="text-right">{fcfa(612000)}</td></tr>
        </Table></Card>
      )}
      {tab === 'Pièces' && (
        <Card><CardHead title="Pièces compatibles fréquentes" /><Table head={['Référence', 'Désignation', 'Système', '']}>
          <tr><td><Link href="/os/parts/wabco-4721950/" className="font-semibold text-[#1A56C4]">WABCO 4721950</Link></td><td>Plaquettes de frein avant</td><td>Freinage</td><td className="text-right"><Btn size="sm" href="/os/parts/wabco-4721950/">Voir</Btn></td></tr>
          <tr><td>SINOTRUK VG1540080311</td><td>Filtre à carburant</td><td>Moteur</td><td /></tr>
          <tr><td>WABCO 9347140010</td><td>Valve de relais</td><td>Freinage</td><td /></tr>
        </Table></Card>
      )}
      {(tab === 'Finance' || tab === 'Historique') && <Card><div className="p-5"><KV items={[['Valeur d’acquisition', fcfa(68500000)], ['Mensualité', fcfa(1720000)], ['Encours', fcfa(41280000)], ['Coût total 12 mois', fcfa(31420000)]]} cols={4} /></div></Card>}
    </Page>
  );
}
