-- Lifestyle Group: only for a leads table made before codes moved from text message to email (December 25, 2026).
-- Run once in Supabase: Dashboard > SQL Editor > New query > paste this file > Run. Your saved leads stay as they are.

alter table public.leads add column if not exists email_verified boolean not null default false;

-- Tell the API about the new column straight away.
notify pgrst, 'reload schema';
