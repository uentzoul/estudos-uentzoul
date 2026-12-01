-- PROPOSAL ONLY. Not applied to production. Only public keys.
-- Device fingerprints must be independently verified and pinned on clients.
begin;
create table public.psico_e2ee_device_keys (
  device_id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  public_key text not null check (length(public_key) between 100 and 32000 and public_key like '-----BEGIN PGP PUBLIC KEY BLOCK-----%' and public_key not like '%PRIVATE KEY%'),
  created_at timestamptz not null default now()
);
alter table public.psico_e2ee_device_keys enable row level security;
revoke all on public.psico_e2ee_device_keys from public,anon,authenticated;
grant select,insert,delete on public.psico_e2ee_device_keys to authenticated;
create policy e2ee_public_keys_read on public.psico_e2ee_device_keys for select to authenticated using (true);
create policy e2ee_own_keys_register on public.psico_e2ee_device_keys for insert to authenticated with check (user_id=(select auth.uid()));
create policy e2ee_own_keys_remove on public.psico_e2ee_device_keys for delete to authenticated using (user_id=(select auth.uid()));
commit;
