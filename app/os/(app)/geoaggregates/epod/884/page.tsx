'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Camera, Eraser, FileCheck2, MapPin } from 'lucide-react';
import { Page } from '@/components/os/shell';
import { Badge, Btn, Card, CardHead, KV, Notice } from '@/components/os/ui';
import { WorkflowRail } from '@/components/os/workflow';
import { IDS, WEIGHING } from '@/lib/os/data';
import { useOS, A } from '@/lib/os/scenario';
import { dt, kg } from '@/lib/os/format';

async function sha256(s: string) {
  try {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join('');
  } catch {
    let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(16).padStart(8, '0').repeat(8);
  }
}

function SignaturePad({ onChange }: { onChange: (url: string | null) => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const dirty = useRef(false);
  useEffect(() => {
    const c = ref.current!; const r = c.getBoundingClientRect(); const d = window.devicePixelRatio || 1;
    c.width = r.width * d; c.height = r.height * d;
    const ctx = c.getContext('2d')!; ctx.scale(d, d); ctx.lineWidth = 2.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#09183A';
  }, []);
  const pos = (e: React.PointerEvent) => { const r = ref.current!.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  return (
    <div>
      <canvas ref={ref} className="h-40 w-full touch-none rounded-md border border-dashed border-[#B8C3D6] bg-[#FBFCFE]" aria-label="Zone de signature"
        onPointerDown={(e) => { drawing.current = true; ref.current!.setPointerCapture(e.pointerId); const [x, y] = pos(e); const ctx = ref.current!.getContext('2d')!; ctx.beginPath(); ctx.moveTo(x, y); }}
        onPointerMove={(e) => { if (!drawing.current) return; const [x, y] = pos(e); const ctx = ref.current!.getContext('2d')!; ctx.lineTo(x, y); ctx.stroke(); dirty.current = true; }}
        onPointerUp={() => { drawing.current = false; if (dirty.current) onChange(ref.current!.toDataURL('image/png')); }} />
      <div className="mt-2 flex justify-between text-[12px] text-[#5E6B86]"><span>Signez avec le doigt ou la souris</span><button type="button" className="flex items-center gap-1 font-semibold text-[#1A56C4]" onClick={() => { const c = ref.current!; c.getContext('2d')!.clearRect(0, 0, c.width, c.height); dirty.current = false; onChange(null); }}><Eraser className="h-3.5 w-3.5" />Effacer</button></div>
    </div>
  );
}

export default function EPOD() {
  const os = useOS();
  const r = useRouter();
  const [sig, setSig] = useState<string | null>(null);
  const [receiver, setReceiver] = useState('Aline Mbarga');
  const [qty, setQty] = useState(String(WEIGHING.net));
  const [comment, setComment] = useState('Déchargé zone B, matériau conforme.');
  const [photo, setPhoto] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const gps = '4.0861 N, 9.6672 E (±6 m)';

  if (os.a < A.DELIVERED) return <Page><WorkflowRail chain="a" /><Notice tone="blue" action={<Btn href="/os/geoaggregates/deliveries/884/" variant="primary">Suivre la livraison</Btn>}>L’e-POD s’ouvre dès que le camion entre dans le géorepérage du chantier.</Notice></Page>;

  const submit = async () => {
    setErr('');
    if (!sig) return setErr('La signature du réceptionnaire est obligatoire.');
    if (!photo) return setErr('Ajoutez au moins une photo du déchargement.');
    const q = Number(qty);
    if (!q || q < 0) return setErr('Quantité reçue invalide.');
    setBusy(true);
    const at = os.ca + 6 * 60000;
    const hash = await sha256(JSON.stringify({ d: IDS.del, receiver, q, comment, gps, at, sig: sig.slice(-200) }));
    os.advanceA(A.EPOD, { epod: { receiver, qty: q, comment, signature: sig, hash, at, gps }, toast: { tone: 'success', title: 'e-POD signé', body: 'Document scellé (SHA-256) et classé dans Documents. Facture prête.', href: '/os/finance/invoices/inv-2026-01017/', cta: 'Émettre la facture' } });
    setBusy(false);
    r.push('/os/finance/invoices/inv-2026-01017/');
  };

  const e = os.epod;
  return (
    <Page>
      <WorkflowRail chain="a" />
      <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5E6B86]">{IDS.epod} · Electronic Proof of Delivery</p><h1 className="flex items-center gap-3 text-[24px] font-bold tracking-tight">Preuve de livraison #884 <Badge tone={e ? 'green' : 'amber'}>{e ? 'Signée' : 'À signer'}</Badge></h1></div></div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Card>
          <CardHead title={e ? 'Document signé' : 'Réception sur chantier'} />
          {e ? (
            <div className="space-y-5 p-5">
              <KV cols={2} items={[['Réceptionnaire', e.receiver], ['Quantité reçue', kg(e.qty)], ['Horodatage', dt(e.at)], ['GPS', e.gps]]} />
              <div><p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5E6B86]">Signature</p><img src={e.signature} alt="Signature du réceptionnaire" className="h-28 rounded border border-[#E6EBF3] bg-white" /></div>
              <p className="text-[13px]">« {e.comment} »</p>
              <div className="rounded-md bg-[#F7F9FC] p-3"><p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5E6B86]">Empreinte SHA-256</p><p className="mt-1 break-all font-mono text-[11.5px]">{e.hash}</p></div>
            </div>
          ) : (
            <div className="space-y-4 p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-[12.5px] font-semibold">Réceptionnaire<input value={receiver} onChange={(x) => setReceiver(x.target.value)} className="mt-1.5 h-10 w-full rounded-md border border-[#D5DCE8] px-3 text-[14px] font-normal outline-none focus:border-[#1A56C4]" /></label>
                <label className="block text-[12.5px] font-semibold">Quantité reçue (kg)<input inputMode="numeric" value={qty} onChange={(x) => setQty(x.target.value.replace(/\D/g, ''))} className="mt-1.5 h-10 w-full rounded-md border border-[#D5DCE8] px-3 text-[14px] font-normal tabular-nums outline-none focus:border-[#1A56C4]" /></label>
              </div>
              {Number(qty) !== WEIGHING.net && Number(qty) > 0 && <Notice tone="amber">Écart de {kg(Math.abs(WEIGHING.net - Number(qty)))} avec le ticket de pesée {IDS.ticket}. Un litige sera ouvert automatiquement.</Notice>}
              <label className="block text-[12.5px] font-semibold">Commentaire<textarea value={comment} onChange={(x) => setComment(x.target.value)} rows={2} className="mt-1.5 w-full rounded-md border border-[#D5DCE8] px-3 py-2 text-[14px] font-normal outline-none focus:border-[#1A56C4]" /></label>
              <div><p className="mb-1.5 text-[12.5px] font-semibold">Signature</p><SignaturePad onChange={setSig} /></div>
              {err && <p role="alert" className="rounded-md bg-[#FDF2F3] px-3 py-2 text-[12.5px] text-[#8F1019]">{err}</p>}
              <Btn variant="primary" className="w-full" loading={busy} onClick={submit}><FileCheck2 className="h-4 w-4" />Signer et sceller l’e-POD</Btn>
            </div>
          )}
        </Card>
        <div className="space-y-5">
          <Card><CardHead title="Photo du déchargement" />
            <div className="p-5">
              {photo || e ? <div className="relative overflow-hidden rounded-md"><img src="/images/hohan-8x4-800.webp" alt="Camion #418 au déchargement" className="h-48 w-full object-cover" /><span className="absolute bottom-2 left-2 rounded bg-[#09183A]/80 px-2 py-1 font-mono text-[10.5px] text-white">IMG_0884_01.jpg · {gps}</span></div>
                : <button onClick={() => setPhoto(true)} className="flex h-48 w-full flex-col items-center justify-center gap-2 rounded-md border border-dashed border-[#B8C3D6] text-[13px] text-[#5E6B86] hover:border-[#1A56C4] hover:text-[#1A56C4]"><Camera className="h-6 w-6" />Prendre une photo</button>}
            </div>
          </Card>
          <Card><CardHead title="Contrôles automatiques" /><ul className="space-y-2.5 p-5 text-[13px]">
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#0B7A4B]" />Position dans le géorepérage du chantier</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#0B7A4B]" />Ticket de pesée {IDS.ticket} rattaché</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#0B7A4B]" />Scellé benne 0884-A intact</li>
          </ul></Card>
        </div>
      </div>
    </Page>
  );
}
