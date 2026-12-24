export type Lead = {
  first_name: string; last_name?: string; company?: string; phone: string; email?: string; service: string; message?: string; source_page?: string;
};

/** Enregistre la demande dans Supabase si les variables d'environnement sont définies. Ne bloque jamais l'envoi WhatsApp. */
export async function saveLead(lead: Lead): Promise<boolean> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return false;
  try {
    const r = await fetch(`${url}/rest/v1/leads`, {
      method: 'POST',
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(lead),
    });
    return r.ok;
  } catch {
    return false;
  }
}
