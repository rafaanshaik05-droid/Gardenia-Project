-- Lifestyle Group: leads table.
-- Run once in Supabase: Dashboard > SQL Editor > New query > paste this file > Run.

create table if not exists public.leads (
  id               bigint generated always as identity primary key,
  created_at       timestamptz not null default now(),
  source           text not null check (source in ('Welcome popup', 'Private Office')),
  name             text check (char_length(name) <= 120),
  mobile           text check (char_length(mobile) <= 30),
  email            text not null check (char_length(email) <= 160),
  interest         text check (char_length(interest) <= 60),
  budget           text check (char_length(budget) <= 20),
  architect        boolean not null default false,
  plot_size        text check (char_length(plot_size) <= 10),
  strategy         text check (char_length(strategy) <= 60),
  message          text check (char_length(message) <= 2000),
  mobile_verified  boolean not null default false,
  email_verified   boolean not null default false,
  consent          boolean not null default false,
  -- For the sales team, edit these in the Table Editor:
  status           text not null default 'New',
  notes            text
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);

-- Lock it down. Row Level Security is on with NO policies, so the public (anon) key and
-- signed-in users can neither read nor write leads. Only the website's server, using the
-- secret key, can insert and export. Your team views leads in the Supabase dashboard.
alter table public.leads enable row level security;
revoke all on table public.leads from anon, authenticated;

-- Supabase no longer gives any role automatic access to new tables, so grant the server's
-- role exactly what the website needs: add a lead, and read leads for the Excel export.
grant select, insert on table public.leads to service_role;
