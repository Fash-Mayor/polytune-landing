-- Run this in your Supabase SQL Editor to store PolyTune waitlist signups.
-- Then set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in your hosting environment.

create table if not exists public.waitlist_signups (
  id bigint generated always as identity primary key,
  email text not null,
  language text,
  source text not null default 'web',
  utm text,
  referrer text,
  created_at timestamptz not null default now()
);

create unique index if not exists waitlist_signups_email_uidx
  on public.waitlist_signups (lower(email));

-- Lock table down so only your server-side service_role key can insert or query signups.
alter table public.waitlist_signups enable row level security;
