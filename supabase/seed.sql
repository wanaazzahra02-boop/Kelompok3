-- MaMiMuRia Fest 2027 — Data Awal & Kemitraan Full Slot (Seed Data)
-- Jalankan setelah supabase/schema.sql.

insert into public.event_settings (
  event_name, tagline, event_dates, venue, operational_hours,
  target_visitors, target_tenants, min_umkm_tenants,
  organizer_name, organizer_description, contact_email, contact_phone,
  planning_content
) values (
  'MaMiMuRia Fest 2027',
  'Makan Minum Murah Meriah',
  '16–18 Juli 2027',
  'Urban Forest Cipete, Jakarta, Indonesia',
  '10.00–21.00 WIB',
  10000, 80, 50,
  'Panitia Pelaksana Akademik & Komunitas Kuliner Nusantara (Data Contoh)',
  'Tim penyelenggara festival kuliner berskala nasional berbasis kajian manajemen acara akademik yang berfokus pada pemberdayaan UMKM makanan dan minuman, kolaborasi komunitas kreatif, serta hiburan keluarga yang inklusif dan terjangkau.',
  'halo@mamimuriafest.id',
  '0812-MAMIMURIA-2027',
  '{
    "event_type": "Festival Kuliner Nasional",
    "affordable_price_cap": 20000
  }'::jsonb
);

insert into public.sponsors (name, tier, website, description, is_sample) values
  ('PT Sasa Inti, PT Heinz ABC, & PT Indofood CBP', 'Main Sponsor', '', 'Main sponsor resmi pendukung panggung kuliner nasional dan subsidi booth festival.', false),
  ('myBCA (Mitra Pembayaran Digital)', 'Official Partner', '', 'Mitra pembayaran digital resmi untuk transaksi nontunai di seluruh 80 booth tenant.', false),
  ('Jajanan Pasar, Kopi Lokal, & UMKM WASTRA', 'UMKM Supporter', '', 'Mitra pendukung pemberdayaan serta kurasi 50+ pelaku UMKM kuliner lokal Nusantara.', false),
  ('Kompas.com, CNN, & Detik.com', 'Media Partner', '', 'Media partner resmi untuk publikasi nasional dan liputan festival selama tiga hari.', false);

insert into public.registrations (
  registration_code, full_name, email, phone, institution, city,
  participant_category, age_group, visit_day, ticket_category,
  agreed_terms, notes, status
) values
  (
    'MMF27-1041',
    'Andini Larasati (Data Contoh)',
    'andini.contoh@example.id',
    '081234567890',
    'Politeknik Negeri Jakarta (Contoh)',
    'Jakarta Selatan',
    'Pelajar / Mahasiswa',
    '18–30 tahun',
    'Hari 1: Selamat datang di MaMiMuRia (Jumat, 16 Juli 2027)',
    'Reguler Gratis',
    true,
    'Tertarik berburu menu nasi bakar dan es cendol.',
    'Confirmed'
  ),
  (
    'MMF27-1042',
    'Budi Santoso (Data Contoh)',
    'budi.contoh@example.id',
    '081398765432',
    'Komunitas Keluarga Cipete (Contoh)',
    'Tangerang Selatan',
    'Keluarga',
    '25–45 tahun (Keluarga)',
    'Semua Hari (16–18 Juli 2027)',
    'Family Pack',
    true,
    'Datang bersama 2 anak untuk Live Cooking dan Food Quiz.',
    'Confirmed'
  )
on conflict (registration_code) do nothing;

