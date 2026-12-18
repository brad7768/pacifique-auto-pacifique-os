-- Demandes de devis / contact envoyées depuis le site.
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  first_name text not null,
  last_name text,
  company text,
  phone text not null,
  email text,
  service text not null,
  message text,
  source_page text
);

alter table public.leads enable row level security;

-- Le site (clé publique "anon") peut uniquement AJOUTER une demande, jamais lire les autres.
create policy "site can insert leads" on public.leads
  for insert to anon with check (char_length(first_name) between 1 and 120 and char_length(phone) between 6 and 40);
