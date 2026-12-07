-- MaMiMuRia Fest 2027 — PostgreSQL / Supabase Schema & Row Level Security (RLS)
-- Jalankan skrip ini di Supabase SQL Editor proyek Anda.

-- 1. Ekstensi UUID
create extension if not exists "pgcrypto";

-- 2. Trigger helper untuk updated_at otomatis
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 3. Tabel Admin Users (otorisasi RBAC terverifikasi Supabase Auth)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

-- 4. Tabel Pengaturan & Konten Perencanaan Acara (13 Bagian CMS)
create table if not exists public.event_settings (
  id uuid primary key default gen_random_uuid(),
  event_name text not null,
  tagline text not null,
  event_dates text not null,
  venue text not null,
  operational_hours text not null,
  target_visitors integer not null check (target_visitors > 0),
  target_tenants integer not null check (target_tenants > 0),
  min_umkm_tenants integer not null check (min_umkm_tenants >= 0),
  organizer_name text not null,
  organizer_description text not null,
  contact_email text not null,
  contact_phone text not null,
  planning_content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Tabel Tenants (UMKM & Mitra Kuliner)
create table if not exists public.tenants (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) >= 2),
  zone text not null check (zone in ('Foodie Market', 'Drink Station', 'Snack Attack Zone', 'Fun & Challenge Zone', 'Entertainment Stage')),
  booth_code text not null,
  category text not null check (category in ('Makanan', 'Minuman', 'Snack')),
  is_umkm boolean not null default true,
  owner_name text not null,
  description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Tabel Products (Menu Makanan, Minuman, dan Snack)
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  name text not null check (char_length(name) >= 2),
  category text not null check (category in ('Makanan', 'Minuman', 'Snack')),
  price integer not null check (price >= 0),
  image_url text not null default '',
  description text not null default '',
  is_available boolean not null default true,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 7. Tabel Performers
create table if not exists public.performers (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) >= 2),
  role text not null,
  genre text not null,
  stage text not null,
  bio text not null default '',
  photo_url text not null default '',
  instagram_handle text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 8. Tabel Schedules (Jadwal 3 Hari Dinamis)
create table if not exists public.schedules (
  id uuid primary key default gen_random_uuid(),
  day_number integer not null check (day_number in (1, 2, 3)),
  day_title text not null,
  event_date date not null,
  start_time text not null,
  end_time text not null,
  title text not null,
  location text not null,
  description text not null default '',
  performer_id uuid references public.performers(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 9. Tabel Registrations (Pendaftaran Pengunjung — PII Terlindungi RLS)
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  registration_code text not null unique check (char_length(trim(registration_code)) >= 6),
  full_name text not null check (char_length(trim(full_name)) >= 3),
  email text not null check (email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  phone text not null check (char_length(regexp_replace(phone, '[^0-9+]', '', 'g')) between 9 and 15),
  institution text not null check (char_length(trim(institution)) >= 2),
  city text not null check (char_length(trim(city)) >= 2),
  participant_category text not null check (
    participant_category in (
      'Umum',
      'Pelajar / Mahasiswa',
      'Keluarga',
      'Komunitas',
      'Pelaku UMKM',
      'Media / Kreator'
    )
  ),
  age_group text not null default '18–30 tahun',
  visit_day text not null check (char_length(trim(visit_day)) >= 3),
  ticket_category text not null check (
    ticket_category in ('Reguler Gratis', 'VIP Culinary Pass', 'Family Pack', 'Foodie Challenger')
  ),
  agreed_terms boolean not null check (agreed_terms = true),
  notes text not null default '',
  status text not null default 'Confirmed' check (status in ('Confirmed', 'Checked-In', 'Cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_registrations_created_at on public.registrations (created_at desc);
create index if not exists idx_registrations_ticket_category on public.registrations (ticket_category);
create index if not exists idx_registrations_participant_category on public.registrations (participant_category);

-- 10. Tabel Gallery
create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  caption text not null default '',
  image_url text not null,
  taken_date text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 11. Tabel News
create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  summary text not null,
  content text not null,
  published_at date not null default current_date,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 12. Tabel Sponsors
create table if not exists public.sponsors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tier text not null check (tier in ('Main Sponsor', 'Official Partner', 'UMKM Supporter', 'Media Partner')),
  website text not null default '',
  description text not null default '',
  is_sample boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 13. Tabel Votes (People's Favorite Food Voting — anti duplicate vote)
create table if not exists public.votes (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  voter_identifier text not null unique,
  voter_name text not null default 'Pengunjung',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 14. Tabel Passport Stamps (Check-In Terverifikasi oleh Administrator — pengunjung tidak bisa klaim sepihak)
create table if not exists public.passport_stamps (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid not null references public.registrations(id) on delete cascade,
  zone text not null check (zone in ('Foodie Market', 'Drink Station', 'Snack Attack Zone', 'Fun & Challenge Zone', 'Entertainment Stage')),
  checked_in_by uuid references auth.users(id) on delete set null,
  checked_in_by_email text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (registration_id, zone)
);

create index if not exists idx_passport_stamps_registration_id on public.passport_stamps (registration_id);

-- Trigger updated_at pada seluruh tabel
drop trigger if exists trg_event_settings_updated on public.event_settings;
create trigger trg_event_settings_updated before update on public.event_settings for each row execute function public.set_updated_at();

drop trigger if exists trg_tenants_updated on public.tenants;
create trigger trg_tenants_updated before update on public.tenants for each row execute function public.set_updated_at();

drop trigger if exists trg_products_updated on public.products;
create trigger trg_products_updated before update on public.products for each row execute function public.set_updated_at();

drop trigger if exists trg_performers_updated on public.performers;
create trigger trg_performers_updated before update on public.performers for each row execute function public.set_updated_at();

drop trigger if exists trg_schedules_updated on public.schedules;
create trigger trg_schedules_updated before update on public.schedules for each row execute function public.set_updated_at();

drop trigger if exists trg_registrations_updated on public.registrations;
create trigger trg_registrations_updated before update on public.registrations for each row execute function public.set_updated_at();

drop trigger if exists trg_gallery_updated on public.gallery;
create trigger trg_gallery_updated before update on public.gallery for each row execute function public.set_updated_at();

drop trigger if exists trg_news_updated on public.news;
create trigger trg_news_updated before update on public.news for each row execute function public.set_updated_at();

drop trigger if exists trg_sponsors_updated on public.sponsors;
create trigger trg_sponsors_updated before update on public.sponsors for each row execute function public.set_updated_at();

drop trigger if exists trg_votes_updated on public.votes;
create trigger trg_votes_updated before update on public.votes for each row execute function public.set_updated_at();

drop trigger if exists trg_passport_stamps_updated on public.passport_stamps;
create trigger trg_passport_stamps_updated before update on public.passport_stamps for each row execute function public.set_updated_at();

-- 15. RPC Aman untuk Pengunjung Publik (Aggregasi Vote tanpa ekspos PII & Cek Paspor Terverifikasi)
create or replace function public.get_vote_summary()
returns table (product_id uuid, total_votes bigint)
language sql
stable
security definer
set search_path = public
as $$
  select v.product_id, count(*)::bigint as total_votes
  from public.votes v
  group by v.product_id;
$$;

create or replace function public.submit_food_vote(
  p_product_id uuid,
  p_voter_identifier text,
  p_voter_name text default 'Pengunjung'
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_clean_id text := trim(coalesce(p_voter_identifier, ''));
  v_reg_code text;
begin
  if v_clean_id = '' then
    return jsonb_build_object('ok', false, 'error', 'Identitas pemilih wajib diisi.');
  end if;

  if upper(v_clean_id) like 'REG:%' then
    v_reg_code := upper(trim(substring(v_clean_id from 5)));
    if not exists (
      select 1 from public.registrations
      where upper(registration_code) = v_reg_code
        and status <> 'Cancelled'
    ) then
      return jsonb_build_object('ok', false, 'error', 'Kode tiket pendaftaran tidak ditemukan atau sudah dibatalkan.');
    end if;
    v_clean_id := 'REG:' || v_reg_code;
  elsif v_clean_id !~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then
    return jsonb_build_object('ok', false, 'error', 'Gunakan alamat email valid atau kode tiket pendaftaran (MMF27-XXXXX).');
  else
    v_clean_id := lower(v_clean_id);
  end if;

  if exists (select 1 from public.votes where voter_identifier = v_clean_id) then
    return jsonb_build_object('ok', false, 'error', 'Identitas atau kode tiket ini sudah pernah memberikan suara pada People''s Choice.');
  end if;

  insert into public.votes (product_id, voter_identifier, voter_name)
  values (p_product_id, v_clean_id, coalesce(nullif(trim(p_voter_name), ''), 'Pengunjung'));

  return jsonb_build_object('ok', true);
end;
$$;

create or replace function public.get_passport_progress(
  p_registration_code text,
  p_email text
)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_reg record;
  v_stamps jsonb;
begin
  select id, registration_code, full_name, ticket_category, status, visit_day
  into v_reg
  from public.registrations
  where upper(registration_code) = upper(trim(coalesce(p_registration_code, '')))
    and lower(email) = lower(trim(coalesce(p_email, '')))
  limit 1;

  if not found then
    return jsonb_build_object('ok', false, 'error', 'Kombinasi kode tiket dan email tidak ditemukan di daftar peserta.');
  end if;

  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'id', ps.id,
        'zone', ps.zone,
        'checked_in_by_email', ps.checked_in_by_email,
        'notes', ps.notes,
        'created_at', ps.created_at
      )
      order by ps.created_at asc
    ),
    '[]'::jsonb
  )
  into v_stamps
  from public.passport_stamps ps
  where ps.registration_id = v_reg.id;

  return jsonb_build_object(
    'ok', true,
    'participant', jsonb_build_object(
      'registration_code', v_reg.registration_code,
      'full_name', v_reg.full_name,
      'ticket_category', v_reg.ticket_category,
      'status', v_reg.status,
      'visit_day', v_reg.visit_day
    ),
    'stamps', v_stamps
  );
end;
$$;

-- 15. Aktifkan Row Level Security (RLS)
alter table public.admin_users enable row level security;
alter table public.event_settings enable row level security;
alter table public.tenants enable row level security;
alter table public.products enable row level security;
alter table public.performers enable row level security;
alter table public.schedules enable row level security;
alter table public.registrations enable row level security;
alter table public.gallery enable row level security;
alter table public.news enable row level security;
alter table public.sponsors enable row level security;
alter table public.votes enable row level security;
alter table public.passport_stamps enable row level security;

create policy "Admin dapat melihat admin_users" on public.admin_users
  for select using (auth.uid() = user_id);

create policy "Publik baca event_settings" on public.event_settings for select using (true);
create policy "Admin kelola event_settings" on public.event_settings for all using (public.is_admin()) with check (public.is_admin());

create policy "Publik baca tenants" on public.tenants for select using (true);
create policy "Admin kelola tenants" on public.tenants for all using (public.is_admin()) with check (public.is_admin());

create policy "Publik baca products" on public.products for select using (true);
create policy "Admin kelola products" on public.products for all using (public.is_admin()) with check (public.is_admin());

create policy "Publik baca performers" on public.performers for select using (true);
create policy "Admin kelola performers" on public.performers for all using (public.is_admin()) with check (public.is_admin());

create policy "Publik baca schedules" on public.schedules for select using (true);
create policy "Admin kelola schedules" on public.schedules for all using (public.is_admin()) with check (public.is_admin());

create policy "Publik baca gallery" on public.gallery for select using (true);
create policy "Admin kelola gallery" on public.gallery for all using (public.is_admin()) with check (public.is_admin());

create policy "Publik baca news terbit" on public.news for select using (is_published = true or public.is_admin());
create policy "Admin kelola news" on public.news for all using (public.is_admin()) with check (public.is_admin());

create policy "Publik baca sponsors" on public.sponsors for select using (true);
create policy "Admin kelola sponsors" on public.sponsors for all using (public.is_admin()) with check (public.is_admin());

create policy "Publik daftar acara" on public.registrations for insert with check (
  status = 'Confirmed'
  and agreed_terms = true
  and char_length(trim(full_name)) >= 3
  and email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  and char_length(regexp_replace(phone, '[^0-9+]', '', 'g')) between 9 and 15
  and char_length(trim(institution)) >= 2
  and char_length(trim(city)) >= 2
  and char_length(trim(visit_day)) >= 3
);
create policy "Admin baca dan kelola registrations" on public.registrations for select using (public.is_admin());
create policy "Admin ubah registrations" on public.registrations for update using (public.is_admin()) with check (public.is_admin());
create policy "Admin hapus registrations" on public.registrations for delete using (public.is_admin());

create policy "Admin baca dan kelola votes" on public.votes for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin kelola passport_stamps" on public.passport_stamps for all using (public.is_admin()) with check (public.is_admin());

grant execute on function public.get_vote_summary() to anon, authenticated;
grant execute on function public.submit_food_vote(uuid, text, text) to anon, authenticated;
grant execute on function public.get_passport_progress(text, text) to anon, authenticated;

-- 16. Bucket Storage Media untuk Unggahan Foto Admin (Produk, Pemain, Galeri)
insert into storage.buckets (id, name, public)
values ('festival-media', 'festival-media', true)
on conflict (id) do nothing;

drop policy if exists "Publik baca media festival" on storage.objects;
create policy "Publik baca media festival" on storage.objects
  for select using (bucket_id = 'festival-media');

drop policy if exists "Admin unggah media festival" on storage.objects;
create policy "Admin unggah media festival" on storage.objects
  for insert with check (bucket_id = 'festival-media' and public.is_admin());

drop policy if exists "Admin ubah media festival" on storage.objects;
create policy "Admin ubah media festival" on storage.objects
  for update using (bucket_id = 'festival-media' and public.is_admin());

drop policy if exists "Admin hapus media festival" on storage.objects;
create policy "Admin hapus media festival" on storage.objects
  for delete using (bucket_id = 'festival-media' and public.is_admin());
