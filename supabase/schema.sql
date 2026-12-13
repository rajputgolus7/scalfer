-- Run in Supabase SQL editor. Public visitors can NOT insert/read directly:
-- enquiries are written only by the submit-enquiry edge function (service role).
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  client_key text unique,               -- idempotency key: blocks duplicate submits
  name text not null, phone text not null, email text not null,
  service text not null, budget text not null, message text not null,
  status text not null default 'New' check (status in ('New','Contacted','In Progress','Converted','Rejected')),
  notes text,
  email_sent boolean not null default false,
  whatsapp_status text not null default 'not_attempted'
);
create table if not exists public.admins (email text primary key);
alter table public.enquiries enable row level security;
alter table public.admins enable row level security;
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from public.admins where lower(email) = lower(auth.jwt() ->> 'email')) $$;
create policy "admins read" on public.enquiries for select to authenticated using (public.is_admin());
create policy "admins update" on public.enquiries for update to authenticated using (public.is_admin()) with check (public.is_admin());
-- After creating your admin user in Authentication > Users:
-- insert into public.admins(email) values ('you@example.com');
