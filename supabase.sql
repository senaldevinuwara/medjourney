-- Run once in your own Supabase project SQL editor.
-- Create your own email/password account under Authentication > Users.
-- Never use or expose a service-role key in the static website.
create table if not exists public.ucat_workspace (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.ucat_workspace enable row level security;
revoke all on public.ucat_workspace from anon;
grant select, insert, update on public.ucat_workspace to authenticated;
create policy "Read own workspace" on public.ucat_workspace for select to authenticated using (auth.uid() = user_id);
create policy "Insert own workspace" on public.ucat_workspace for insert to authenticated with check (auth.uid() = user_id);
create policy "Update own workspace" on public.ucat_workspace for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
