# Dokumentasi Akademik Proyek: Platform Web Manajemen Acara MaMiMuRia Fest 2027

**Judul Proyek:** Pengembangan Sistem Informasi Manajemen Acara Terintegrasi Berbasis Web untuk Festival Kuliner Nasional *MaMiMuRia Fest 2027*  
**Slogan Acara:** *Makan Minum Murah Meriah*  
**Lokasi & Tanggal Acara:** Urban Forest Cipete, Jakarta, Indonesia · 16–18 Juli 2027  

> **Catatan Penyusunan Akademik:**  
> Dokumen ini disusun sesuai implementasi aktual kode sumber proyek pada repositori ini. Bagian yang memerlukan verifikasi oleh anggota kelompok (daftar tim, log *prompt* harian, tangkapan layar hasil uji manual di perangkat tim, serta URL produksi pasca-deployment ke Vercel) ditandai secara eksplisit dengan `[PLACEHOLDER DOKUMENTASI TIM: ...]` agar tidak memuat klaim atau bukti fiktif.

---

## 1. Pendahuluan Proyek

Festival kuliner berskala nasional membutuhkan lebih dari sekadar laman informasi statis (*static landing page*). Penyelenggara membutuhkan platform digital terpusat yang mampu mengelola data pelaku Usaha Mikro, Kecil, dan Menengah (UMKM), daftar menu dengan batasan harga terjangkau, jadwal acara multi-hari, registrasi pengunjung secara daring, aktivitas interaktif pengunjung, hingga panel administrasi untuk pembaruan konten secara *real-time*.

Platform web **MaMiMuRia Fest 2027** dirancang untuk menjawab kebutuhan tersebut dalam bentuk aplikasi web satu halaman (*Single Page Application* / SPA) dengan 9 rute fungsional yang terhubung ke basis data relasional **Supabase PostgreSQL**, autentikasi **Supabase Auth**, dan penyimpanan media **Supabase Storage**.

---

## 2. Latar Belakang Acara

Tingginya minat masyarakat urban terhadap wisata kuliner sering kali terkendala oleh harga sajian festival yang relatif mahal serta kurangnya panggung yang berpihak kepada pelaku UMKM lokal. **MaMiMuRia Fest 2027** hadir di kawasan ruang terbuka hijau **Urban Forest Cipete, Jakarta Selatan** untuk menghadirkan pengalaman festival kuliner nasional yang modern, ramah keluarga, terkurasi, dan terjangkau dengan rentang harga menu **Rp10.000 hingga Rp25.000** serta komitmen penyediaan menu hemat di bawah Rp20.000.

Dengan menargetkan **10.000 pengunjung** selama tiga hari dan melibatkan **80 tenant** (minimal **50 tenant UMKM lokal**), dibutuhkan sistem manajemen acara berbasis web agar informasi acara konsisten, pendaftaran peserta tercatat rapi, serta keterlibatan pengunjung meningkat melalui fitur gamifikasi kuliner.

---

## 3. Tujuan Acara

1. **Memberikan hiburan kuliner yang terjangkau bagi masyarakat:** Menghadirkan variasi makanan utama, minuman segar, dan camilan berkualitas dengan harga ramah kantong (Rp10.000–Rp25.000) di ruang terbuka yang nyaman.
2. **Mendukung promosi dan pengembangan UMKM lokal:** Mengalokasikan minimal 50 dari 80 slot *booth* bagi UMKM lokal sekaligus menyediakan kanal promosi digital (*Food Finder* dan *People's Choice Voting*).
3. **Mendorong kolaborasi serta pertumbuhan ekonomi kreatif:** Mempertemukan pelaku UMKM, komunitas seni/musik, generasi muda, keluarga, sponsor industri pangan, mitra pembayaran digital, dan media nasional dalam satu ekosistem acara.

---

## 4. Target Audiens

Berdasarkan dokumen perencanaan acara pada sistem (`INITIAL_PLANNING_CONTENT.audiences`), target audiens dikelompokkan ke dalam empat segmen utama:

| Segmen Audiens | Rentang Usia | Karakteristik & Aktivitas Utama di Festival |
| :--- | :--- | :--- |
| **Dewasa Muda & Mahasiswa** | 18–30 tahun | Penggemar *street food*, kopi kekinian, tantangan rasa viral (*Spicy Food Challenge*), dan hiburan musik sore hingga malam. |
| **Keluarga Muda** | 25–45 tahun | Pengunjung akhir pekan bersama anak yang mencari area kuliner teduh, aman, *Food Quiz* keluarga, dan camilan jajanan pasar. |
| **Komunitas Foodies & Kreator** | 18–40 tahun | Penjelajah wisata rasa yang aktif mengumpulkan *stamp* pada *MaMiMuRia Food Passport* dan berpartisipasi dalam *People's Choice Voting*. |
| **Masyarakat Umum Jakarta Selatan** | Semua usia | Pengunjung kawasan Cipete dan pengguna akses MRT Cipete yang ingin menikmati ragam kuliner Nusantara. |

---

## 5. Konsep Acara dan Lima Zona Festival

Mengusung semangat **"Makan Minum Murah Meriah"**, tata letak festival di Urban Forest Cipete dirancang menggunakan gaya visual *retro-pop* yang ceria, penuh warna, dan ramah keluarga, serta dibagi menjadi lima zona tematik yang terintegrasi dengan sistem *MaMiMuRia Food Passport*:

| Kode Zona | Nama Zona | Fokus Pengalaman & Kategori Utama |
| :--- | :--- | :--- |
| `ZONA-FM01` | **Foodie Market** | Pusat makanan utama mengenyangkan, *street food*, *rice bowl* hemat, nasi bakar, ayam penyet, sate ayam, dan mie tek-tek pedas (target 35 *booth*, min. 24 UMKM, kisaran Rp12.000–Rp25.000). |
| `ZONA-DS02` | **Drink Station** | Penyegar dahaga: es kopi susu gula aren, jus mangga segar, teh tarik, dan es cendol tradisional (target 25 *booth*, min. 16 UMKM, kisaran Rp10.000–Rp20.000). |
| `ZONA-SA03` | **Snack Attack Zone** | Camilan keluarga, dimsum kukus, siomay Bandung, takoyaki, kue cubit, *dessert*, dan jajanan pasar (target 20 *booth*, min. 10 UMKM, kisaran Rp10.000–Rp22.000). |
| `ZONA-FC04` | **Fun & Challenge Zone** | Arena permainan dan kompetisi berhadiah voucher jajan: *Tantangan Makanan Murah Meriah*, *Blind Taste Challenge*, *Spicy Food Challenge*, dan *Food Quiz*. |
| `ZONA-ES05` | **Entertainment Stage** | Panggung utama hiburan keluarga: *opening ceremony*, *live cooking*, musik akustik, lagu & tari daerah, serta *Awarding & Closing Night*. |

### Informasi Kemitraan & Sponsor Resmi (`Full Slot`)
- **Main Sponsor:** PT Sasa Inti, PT Heinz ABC, & PT Indofood CBP
- **Official Partner (Mitra Pembayaran Digital):** myBCA
- **UMKM Supporter:** Jajanan Pasar, Kopi Lokal, & UMKM WASTRA
- **Media Partner:** Kompas.com, CNN, & Detik.com

---

## 6. Jadwal dan Rundown Acara (3 Hari)

Festival berlangsung selama tiga hari berturut-turut mulai pukul **10.00 hingga 21.00 WIB** dengan tema harian sebagai berikut:

### Hari 1 — Jumat, 16 Juli 2027: *Selamat datang di MaMiMuRia*
| Waktu (WIB) | Nama Agenda | Zona | Penampil / Pemandu (`[Contoh]`) |
| :--- | :--- | :--- | :--- |
| `10:00 – 11:30` | Opening Ceremony & Pembukaan 5 Zona | Entertainment Stage | Sanggar Tari & Musik Nusantara |
| `13:00 – 14:30` | Live Cooking: Menu Usaha Modal Hemat | Entertainment Stage | Chef Ardi Prakoso |
| `15:30 – 17:00` | Blind Taste Challenge & Interactive Games | Fun & Challenge Zone | MC Raka & Tari |
| `19:00 – 21:00` | Live Music Malam Pembukaan | Entertainment Stage | Senja Akustik Cipete |

### Hari ke-2 — Sabtu, 17 Juli 2027: *Cicipi, Mainkan, dan Nikmati*
| Waktu (WIB) | Nama Agenda | Zona | Penampil / Pemandu (`[Contoh]`) |
| :--- | :--- | :--- | :--- |
| `10:30 – 12:00` | Food Quiz Keluarga & Jelajah Zona | Fun & Challenge Zone | MC Raka & Tari |
| `13:30 – 15:00` | Tantangan Makanan Murah Meriah | Fun & Challenge Zone | MC Raka & Tari |
| `16:00 – 17:30` | Spicy Food Challenge Babak Kualifikasi | Fun & Challenge Zone | MC Raka & Tari |
| `18:30 – 21:00` | Community Performance & Lagu Tari Daerah | Entertainment Stage | Sanggar Tari & Musik Nusantara |

### Hari ke-3 — Minggu, 18 Juli 2027: *Perayaan Kuliner yang Agung*
| Waktu (WIB) | Nama Agenda | Zona | Penampil / Pemandu (`[Contoh]`) |
| :--- | :--- | :--- | :--- |
| `10:30 – 13:00` | Final Tantangan Kuliner & Cooking Demo | Fun & Challenge Zone | Chef Ardi Prakoso |
| `14:00 – 16:30` | Puncak Voting People's Favorite Food | Foodie Market | Seluruh Tenant & Pengunjung |
| `17:30 – 19:00` | Pengumuman Pemenang & Best Tenant Awards | Entertainment Stage | MC Raka & Tari |
| `19:15 – 21:00` | Closing Ceremony & Grand Live Music | Entertainment Stage | Senja Akustik Cipete |

---

## 7. Kebutuhan Sistem Website (Website Requirements)

### 7.1 Kebutuhan Fungsional
1. **Penyajian Informasi Acara Terpusat:** Menampilkan profil acara, 5 zona festival, 13 bagian dokumen perencanaan acara, berita, dan galeri foto yang bersumber dari basis data dinamis.
2. **Pencarian Kuliner (*Food Finder*) & Voting Terverifikasi:** Pengunjung dapat mencari menu berdasarkan nama/deskripsi/tenant, memfilter berdasarkan kategori, zona, dan batas harga hemat (`<= Rp20.000`), serta memberikan maksimal 1 suara pada *People's Choice Voting*.
3. **Registrasi Peserta Daring:** Pengunjung dapat mendaftarkan diri dengan validasi format surel dan nomor telepon Indonesia, kemudian memperoleh kode tiket unik (`MMF27-XXXXX`).
4. **Pelacakan Paspor Makanan (*Food Passport*):** Pengunjung dapat mengecek jumlah *stamp* zona yang telah diverifikasi panitia menggunakan kombinasi kode tiket dan surel pendaftaran.
5. **Dasbor Pengelolaan Administrator (CMS):** Administrator terautentikasi dapat mengelola seluruh data pendaftaran, *check-in* paspor, tenant, produk, jadwal, penampil, galeri, berita, sponsor, pemungutan suara, dan 13 bagian perencanaan acara tanpa menyunting kode sumber.

### 7.2 Kebutuhan Non-Fungsional
1. **Keamanan Data & Privasi (PII Protection):** Data pribadi pendaftar (`registrations`) dan riwayat pemilih (`votes`) tidak boleh dapat dibaca secara bebas oleh pengguna anonim; dilindungi oleh *Row Level Security* (RLS) dan fungsi RPC `security definer`.
2. **Responsivitas (*Mobile-First*):** Antarmuka harus berjalan optimal pada layar ponsel (`375px`) maupun desktop (`1280px+`) tanpa *horizontal overflow*.
3. **Aksesibilitas & Ketahanan Aset:** Kontras teks tinggi, fokus keyboard terlihat (`focus-visible`), dukungan `prefers-reduced-motion`, serta komponen `SafeImage` yang mencegah gambar rusak.
4. **Kemandirian Tanpa Ketergantungan AI Runtime:** Website beroperasi deterministik tanpa memanggil API AI eksternal maupun gambar AI.

---

## 8. Peta Situs (Sitemap)

Aplikasi memiliki 9 rute utama yang terdefinisi pada `src/App.tsx`:

```text
MaMiMuRia Fest 2027 (/)
├── /                   -> Beranda (Hero, Countdown, Ringkasan, 5 Zona, Highlight Kuliner, Jadwal, Sponsor Full Slot)
├── /about              -> Tentang Kami (13 Bagian Manajemen & Perencanaan Acara dari CMS)
├── /food-beverage      -> Makanan & Minuman (Food Finder, Filter Harga/Zona, People's Choice Voting)
├── /activities         -> Kegiatan & Tantangan (4 Tantangan Kuliner, Aturan, Kuota, Hiburan)
├── /schedule           -> Jadwal 3 Hari (Filter Hari 1–3 & Direktori Performer)
├── /passport           -> MaMiMuRia Food Passport (Cek Progres Stamp 5 Zona Terverifikasi)
├── /gallery-news       -> Galeri & Berita (Galeri Foto & Artikel Pengumuman)
├── /registration       -> Pendaftaran Pengunjung (Formulir Validasi & Tiket Digital MMF27-XXXXX)
└── /admin              -> Dasbor Admin (Login RBAC + 10 Modul Manajemen Terintegrasi)
```

---

## 9. Alur Pengguna (User Flow)

### 9.1 Alur Pendaftaran & Aktivitas Pengunjung
```text
[Pengunjung Membuka Beranda (/)]
        │
        ├──> Jelajah Kuliner (/food-beverage) ──> Filter Zona / Menu Hemat ──> Vote 1x (Email / Kode Tiket)
        │
        ├──> Lihat Jadwal & Tantangan (/activities, /schedule)
        │
        └──> Daftar Acara (/registration)
                  │
                  ▼
          Validasi Formulir (Nama, Email, Telp ID, Kategori, Tiket, Persetujuan)
                  │
         ┌────────┴────────┐
      [Gagal]          [Valid]
         │                 │
         ▼                 ▼
  Pesan Error Jelas   Simpan ke `registrations` (Supabase)
                           │
                           ▼
                    Tampil Kode Tiket `MMF27-XXXXX`
                           │
                           ▼
         Kunjungi Zona Acara di Urban Forest Cipete
                           │
                           ▼
         Petugas Admin Melakukan Check-In Stamp Zona (/admin)
                           │
                           ▼
         Pengunjung Cek Progres Stamp (/passport) ──> 5/5 Zona Lengkap (Penukaran Hadiah)
```

> `[PLACEHOLDER DOKUMENTASI TIM: Lampirkan diagram User Flow grafis (Figma / Draw.io / Lucidchart) jika disyaratkan oleh dosen pengampu]`

---

## 10. Diagram Alir Administrator (Admin Flowchart)

```text
[Admin Membuka /admin]
        │
        ▼
[Input Email & Password] ──> Supabase Auth (`signInWithPassword`)
        │
        ▼
Cek Otorisasi Tabel `public.admin_users` (`verifyAdminRole`)
        │
   ┌────┴───────────────┐
[Tidak Terdaftar]   [Terdaftar sebagai Admin]
   │                    │
   ▼                    ▼
Sign Out Otomatis   Masuk Dasbor Admin (10 Modul)
& Pesan Penolakan       ├── 1. Gambaran Umum (Statistik Live)
                        ├── 2. Pendaftaran (Cari, Filter, Status, Check-In Paspor, Ekspor CSV)
                        ├── 3. Penyewa / Tenant (CRUD Tenant & Kategori UMKM)
                        ├── 4. Produk Kuliner (CRUD Menu + Upload Foto ke `festival-media`)
                        ├── 5. Jadwal Acara (CRUD Agenda 3 Hari + Relasi Performer)
                        ├── 6. Pemain / Performer (CRUD Bio + Upload Foto ke `festival-media`)
                        ├── 7. Galeri & Berita (CRUD Konten + Upload Foto ke `festival-media`)
                        ├── 8. Pemungutan Suara (Peringkat Popularitas Menu)
                        ├── 9. Sponsor & Mitra (CRUD Sponsor & Status Full Slot)
                        └── 10. CMS Acara 13 Bagian (Edit Profil, Zona, Tiket, SOP, KPI, Promosi)
```

> `[PLACEHOLDER DOKUMENTASI TIM: Lampirkan diagram alir/activity diagram UML resmi buatan tim apabila diperlukan pada laporan akhir]`

---

## 11. Penjelasan Desain UI/UX

Pendekatan visual aplikasi mengusung estetika **Retro-Pop Street Food** yang ceria, penuh warna, dan mudah dibaca lintas usia, serta menghindari tampilan korporat yang kaku:

- **Palet Warna Wajib (`src/index.css`):**
  - Ungu Grid: `#6B4CE6` hingga `#9B6BFF`
  - Biru Grid: `#279AF1` hingga `#56CCF2`
  - Kuning Grid: `#F7D046` hingga `#FDE68A`
  - Pink / Magenta Aksen & Stiker: `#FF5CA8` hingga `#FF85C0`
  - Kuning Kenari (Sorotan & Venue): `#FFE600`
  - Hijau Lime (Pita Harga & Status): `#A3E635` hingga `#84CC16`
  - Biru Dongker / Navy (Footer & Elemen Kontras Tinggi): `#1E2A78` hingga `#2B3990`
  - Hitam Pekat (Outline Kartu, Stiker, dan Teks Utama): `#111111`
- **Tipografi:**
  - *Display Heading:* `Bricolage Grotesque` (tebal, ekspresif, *playful*).
  - *Body Copy:* `Plus Jakarta Sans` (bersih dan nyaman dibaca pada paragraf rata kanan-kiri).
  - *Kode Tiket, Jam & Harga:* `JetBrains Mono` dengan `.tabular-nums` agar angka sejajar rapi.
- **Sistem Komponen & Responsivitas:**
  - Kartu menggunakan garis tepi tegas `border-2 border-[#111111]` dan bayangan keras bergaya komik (`shadow-[5px_5px_0_#111111]`).
  - Navigasi menggunakan `Navbar` responsif dengan 5 menu utama pada desktop (termasuk *dropdown* Kegiatan & Jadwal), 1 CTA utama **Pendaftaran**, serta *drawer* lengkap di perangkat seluler.
  - Tata letak mengikuti prinsip *mobile-first* dengan grid adaptif Tailwind (`grid-cols-1` -> `sm:grid-cols-2` -> `lg:grid-cols-3/4`).

---

## 12. Tumpukan Teknologi Website (Technology Stack)

- **Bahasa Pemrograman:** TypeScript (`~7.0.2` dalam `package.json`, `strict` checking via `tsc --noEmit`)
- **Library Antarmuka:** React `19.0.1` & React DOM `19.0.1`
- **Bundler & Dev Server:** Vite `8.3.0` dengan `@vitejs/plugin-react`
- **Framework CSS:** Tailwind CSS `4.3.3` via `@tailwindcss/vite`
- **Ikon:** `lucide-react` `0.546.0`
- **Klien Basis Data & Backend-as-a-Service:** `@supabase/supabase-js` `2.120.0` (PostgreSQL, Auth, RLS, RPC, Storage)
- **Platform Deployment Target:** Vercel (`vercel.json`) & Repositori GitHub

---

## 13. Arsitektur Basis Data (Database Architecture)

Basis data menggunakan **Supabase PostgreSQL** yang didefinisikan dalam `supabase/schema.sql`. Arsitektur keamanannya menerapkan tiga lapisan perlindungan:

1. **Row Level Security (RLS):** Aktif pada seluruh 12 tabel.
   - Tabel publik (`event_settings`, `tenants`, `products`, `performers`, `schedules`, `gallery`, `sponsors`) dapat dibaca oleh `anon` dan `authenticated`, sedangkan `news` hanya menampilkan artikel dengan `is_published = true` bagi publik.
   - Tabel sensitif (`registrations`, `votes`, `passport_stamps`, `admin_users`) **tidak membuka akses baca publik langsung (`SELECT`)** agar surel dan nomor telepon pengunjung tidak bocor.
2. **Otorisasi RBAC (`public.is_admin()`):** Fungsi SQL `security definer` memeriksa apakah `auth.uid()` pengguna terdaftar pada tabel `public.admin_users`. Seluruh operasi `INSERT`, `UPDATE`, `DELETE` oleh administrator (termasuk unggah/hapus file di bucket `festival-media`) diverifikasi melalui fungsi ini.
3. **Remote Procedure Calls (RPC) Aman:**
   - `get_vote_summary()`: Mengembalikan agregasi jumlah suara per `product_id` tanpa membocorkan kolom `voter_identifier`.
   - `submit_food_vote(p_product_id, p_voter_identifier, p_voter_name)`: Memvalidasi format email atau kode tiket aktif (`REG:MMF27-XXXXX`) di sisi server serta mencegah suara ganda.
   - `get_passport_progress(p_registration_code, p_email)`: Memverifikasi kecocokan kode tiket + email peserta dan mengembalikan daftar stempel zona miliknya saja.

---

## 14. Deskripsi Tabel Basis Data

| No | Nama Tabel | Fungsi Utama | Kolom Kunci & Relasi Penting |
| :--- | :--- | :--- | :--- |
| 1 | `admin_users` | Daftar administrator berwenang (RBAC) | `user_id` (PK, FK -> `auth.users`), `email` (unique), `full_name` |
| 2 | `event_settings` | Pengaturan global & konten CMS 13 bagian | `id` (PK), `event_name`, `venue`, `target_visitors`, `target_tenants`, `min_umkm_tenants`, `planning_content` (`jsonb`) |
| 3 | `tenants` | Direktori tenant makanan/minuman/snack | `id` (PK), `name`, `zone` (check 5 zona), `booth_code`, `category`, `is_umkm`, `owner_name` |
| 4 | `products` | Katalog menu makanan, minuman & snack | `id` (PK), `tenant_id` (FK -> `tenants.id` cascade), `category`, `price`, `image_url`, `is_available`, `is_featured` |
| 5 | `performers` | Profil pengisi acara dan host | `id` (PK), `name`, `role`, `genre`, `stage`, `bio`, `photo_url`, `instagram_handle` |
| 6 | `schedules` | Rundown agenda festival 3 hari | `id` (PK), `day_number` (1..3), `event_date`, `start_time`, `end_time`, `location`, `performer_id` (FK -> `performers.id` set null) |
| 7 | `registrations` | Data pendaftar pengunjung & tiket | `id` (PK), `registration_code` (unique), `full_name`, `email`, `phone`, `institution`, `city`, `participant_category`, `visit_day`, `ticket_category`, `agreed_terms`, `status` |
| 8 | `gallery` | Dokumentasi foto festival | `id` (PK), `title`, `category`, `caption`, `image_url`, `taken_date` |
| 9 | `news` | Pengumuman dan artikel berita | `id` (PK), `title`, `category`, `summary`, `content`, `published_at`, `is_published` |
| 10 | `sponsors` | Daftar sponsor & mitra resmi | `id` (PK), `name`, `tier` (`Main Sponsor`, `Official Partner`, `UMKM Supporter`, `Media Partner`), `description`, `is_sample` |
| 11 | `votes` | Rekam suara *People's Choice* | `id` (PK), `product_id` (FK -> `products.id` cascade), `voter_identifier` (unique), `voter_name` |
| 12 | `passport_stamps` | Rekaman stempel zona oleh admin | `id` (PK), `registration_id` (FK -> `registrations.id` cascade), `zone`, `checked_in_by`, `checked_in_by_email`, `unique(registration_id, zone)` |

**Storage Bucket:** `festival-media` (publik untuk baca, khusus `public.is_admin()` untuk `INSERT`, `UPDATE`, `DELETE`) digunakan untuk menyimpan gambar produk, foto profil *performer*, dan foto galeri yang diunggah melalui Dasbor Admin.

---

## 15. Penjelasan Fitur Website

1. **Beranda Terpadu (`HomePage.tsx`):** Menampilkan poster resmi acara, *Countdown Timer* waktu nyata menuju `16 Juli 2027 10.00 WIB`, statistik target (10.000 pengunjung, 80 tenant, min. 50 UMKM), deskripsi singkat acara rata kanan-kiri, ringkasan 5 zona, menu unggulan (*highlight* dengan foto asli), jadwal 3 hari, dan bagian **Sponsor & Mitra Resmi (Status: Full Slot)**.
2. **Sistem Informasi Perencanaan 13 Bagian (`AboutPage.tsx`):** Menyajikan 13 modul informasi acara lengkap (Profil, Latar Belakang & Tujuan, Audiens & Stakeholder, Konsep & 5 Zona, Kebijakan Tenant & Harga, Tiket & Pendaftaran, Program 3 Hari, Rincian Operasional, Hiburan, Sponsor Full Slot, Fasilitas & SOP, Indikator Keberhasilan, dan Strategi Promosi) yang tersinkronisasi langsung dengan CMS Admin.
3. **MaMiMuRia Food Finder & People's Favorite Voting (`FoodBeveragePage.tsx`):** Pencarian menu berbasis kata kunci, filter kategori (`Makanan`, `Minuman`, `Snack`), filter 5 zona, *toggle* khusus *Menu Hemat (<= Rp20.000)*, pengurutan harga dan peringkat suara, serta modal pemungutan suara terverifikasi.
4. **Program Tantangan & Hiburan (`ActivitiesPage.tsx`):** Menjelaskan mekanisme, kuota, aturan keselamatan, dan jadwal 4 tantangan utama festival beserta jajaran pengisi acara.
5. **Jadwal 3 Hari Interaktif (`SchedulePage.tsx`):** Pemilahan tab Hari 1, Hari ke-2, dan Hari ke-3 lengkap dengan kartu penampil acara.
6. **Sistem Registrasi Pengunjung (`RegistrationPage.tsx`):** Validasi klien & server atas seluruh kolom wajib, verifikasi format email dan nomor telepon Indonesia, pencegahan pengiriman tidak valid, penyimpanan ke Supabase, serta penerbitan kartu tiket digital `MMF27-XXXXX`.
7. **MaMiMuRia Food Passport (`FoodPassportPage.tsx`):** Pelacakan progres kunjungan 5 zona peserta secara aman melalui pencocokan kode tiket dan email.
8. **Galeri & Berita (`GalleryNewsPage.tsx`):** Tampilan grid foto dengan pratinjau ukuran penuh dan artikel berita terkurasi.

---

## 16. Penjelasan Dasbor Admin (`/admin`)

Dasbor admin pada `src/pages/AdminDashboardPage.tsx` dibangun dengan mekanisme rute terproteksi (*protected route*) yang mengecek sesi **Supabase Auth** dan verifikasi tabel `public.admin_users`:

- **Tab 1 — Gambaran Umum:** Menampilkan KPI jumlah pendaftaran, total tenant & porsi UMKM, jumlah menu makanan/minuman, total aktivitas jadwal, total suara masuk, dan status peserta *check-in*.
- **Tab 2 — Manajemen Pendaftaran & Paspor Check-In:** Pencarian peserta, filter kategori & status, modal detail pendaftaran, pembaruan status kehadiran, pencatatan *stamp* 5 zona (*Food Passport Check-In*), serta tombol **Ekspor CSV**.
- **Tab 3 — Manajemen Penyewa:** Tambah, ubah, dan hapus data tenant beserta penetapan zona, kode booth, dan kategori UMKM.
- **Tab 4 — Manajemen Produk:** Tambah, ubah, hapus menu, pengaturan harga, status ketersediaan, status unggulan, dan unggah foto menu ke `festival-media`.
- **Tab 5 — Manajemen Jadwal:** Tambah, ubah, hapus agenda Hari 1–3, jam mulai/selesai, zona lokasi, dan tautan *performer*.
- **Tab 6 — Manajemen Pemain:** Tambah, edit biografi, unggah foto profil, dan hapus data penampil.
- **Tab 7 — Galeri & Berita:** Pengelolaan artikel berita (*terbit / draf*) dan item galeri beserta unggah gambar.
- **Tab 8 — Pemungutan Suara:** Papan peringkat statistik popularitas makanan berdasarkan hasil voting *People's Choice*.
- **Tab 9 — Sponsor & Mitra:** Pengelolaan daftar sponsor, tingkatan (*tier*), deskripsi, dan status (`Full Slot` / `Slot Terbuka`).
- **Tab 10 — CMS Acara (13 Bagian):** Integrasi komponen `AdminPlanningCmsEditor.tsx` untuk menyunting seluruh teks perencanaan dan pengaturan acara tanpa mengubah kode sumber.

---

## 17. Dokumentasi Prompt AI (Pengembangan Proyek)

Selama proses perancangan dan pengembangan aplikasi ini, asisten AI digunakan sebagai alat bantu rekayasa perangkat lunak untuk menyusun arsitektur komponen React/TypeScript, merancang skema basis data PostgreSQL + RLS Supabase, menyempurnakan tata letak responsif Tailwind CSS, serta menyusun dokumentasi teknis. Di sisi lain, aplikasi website **MaMiMuRia Fest 2027** sendiri **tidak menggunakan API AI maupun gambar hasil generasi AI** pada antarmuka publiknya.

> `[PLACEHOLDER DOKUMENTASI TIM: Lengkapi tabel log prompt di bawah ini sesuai riwayat interaksi aktual yang dilakukan oleh masing-masing anggota tim]`

| No | Tanggal | Anggota Tim | Ringkasan Prompt / Instruksi yang Diberikan | Output / Bagian Sistem yang Dihasilkan |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `[Diisi Tim]` | `[Nama Anggota]` | `[Ringkasan prompt inisialisasi konsep & UI]` | `[Struktur proyek & halaman awal]` |
| 2 | `[Diisi Tim]` | `[Nama Anggota]` | `[Ringkasan prompt integrasi Supabase & registrasi]` | `[Skema SQL, validasi & tabel registrations]` |
| 3 | `[Diisi Tim]` | `[Nama Anggota]` | `[Ringkasan prompt dasbor admin, sponsor & finalisasi]` | `[Dasbor Admin 10 tab & dokumentasi]` |

---

## 18. Kolaborasi Tim dan Tanggung Jawab

> `[PLACEHOLDER DOKUMENTASI TIM: Isikan nama lengkap, NIM, peran, dan kontribusi aktual setiap anggota kelompok pada tabel berikut]`

| No | Nama Mahasiswa | NIM | Peran dalam Tim | Tanggung Jawab & Kontribusi Spesifik |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `[Nama Anggota 1]` | `[NIM]` | `[Project Lead / Event Concept]` | `[Diisi kontribusi nyata]` |
| 2 | `[Nama Anggota 2]` | `[NIM]` | `[UI/UX Designer]` | `[Diisi kontribusi nyata]` |
| 3 | `[Nama Anggota 3]` | `[NIM]` | `[Frontend Developer]` | `[Diisi kontribusi nyata]` |
| 4 | `[Nama Anggota 4]` | `[NIM]` | `[Backend / Supabase Engineer]` | `[Diisi kontribusi nyata]` |
| 5 | `[Nama Anggota 5]` | `[NIM]` | `[QA Tester & Dokumentasi]` | `[Diisi kontribusi nyata]` |

---

## 19. Alur Kerja GitHub (GitHub Workflow)

Pengelolaan kode sumber proyek mengikuti alur kerja kolaboratif Git & GitHub berikut:

1. **Setup Repositori:**
   - Buat repositori di GitHub (mis. `mamimuria-fest-2027`) dengan file `.gitignore` yang melindungi `node_modules/`, `dist/`, dan seluruh file `.env*` (kecuali `.env.example`).
   - Hubungkan proyek lokal dengan `git remote add origin <URL_REPO_GITHUB>`.
2. **Strategi Percabangan (*Branching*):**
   - `main`: Branch stabil yang siap dideploy ke Vercel.
   - `feat/<nama-fitur>` / `fix/<nama-perbaikan>`: Branch kerja anggota tim sebelum digabung ke `main`.
3. **Konvensi Pesan Commit (*Conventional Commits*):**
   - `feat: ...` untuk penambahan fitur baru.
   - `fix: ...` untuk perbaikan bug atau validasi.
   - `docs: ...` untuk pembaruan `README.md` atau dokumentasi akademik.
   - `chore: ...` untuk pembersihan kode atau pembaruan konfigurasi.
4. **Mengirim Pembaruan & Pull Request:**
   - Sinkronkan perubahan (`git pull origin main`), lakukan *commit*, lalu `git push origin <nama-branch>` dan ajukan *Pull Request* di GitHub untuk ditinjau rekan tim sebelum di-*merge* ke `main`.

> `[PLACEHOLDER DOKUMENTASI TIM: Lampirkan tautan repositori GitHub tim dan screenshot riwayat commit / kontributor GitHub setelah diunggah]`

---

## 20. Laporan Pengujian Website

Bagian ini hanya mencantumkan hasil verifikasi yang benar-benar telah dijalankan terhadap kode sumber di lingkungan pengembangan lokal.

### 20.1 Pengujian Otomatis yang Telah Diverifikasi
| Jenis Pengujian | Cakupan Pengujian | Hasil Aktual | Catatan |
| :--- | :--- | :--- | :--- |
| **Pemeriksaan Tipe & Unused Code** (`tsc --noEmit --noUnusedLocals --noUnusedParameters`) | Seluruh file `.ts` dan `.tsx` di `src/` | **LULUS (Exit Code 0)** | Tidak ada error tipe, variabel tidak terpakai, ataupun parameter menganggur. |
| **Kompilasi & Lint Produksi** (`npm run lint` & `vite build`) | Bundel Vite ke `dist/` + penyalinan aset | **LULUS (Exit Code 0)** | Build produksi dan pemeriksaan TypeScript selesai tanpa error. |
| **Pemeriksaan Visual & Rute Headless Browser** | Rute `/`, `/about`, `/food-beverage`, `/registration` pada Desktop (`1280x800`) & Mobile (`375x812`) | **LULUS (0 console/page error)** | 0 horizontal overflow, seluruh 7 gambar pada beranda termuat (`brokenImgs: []`), serta keempat sponsor berstatus `Status: Full Slot` tampil tanpa label `slot contoh`. |

### 20.2 Pengujian Fungsional Manual Tim (Wajib Dilengkapi Setelah Setup Supabase & Vercel)
> `[PLACEHOLDER DOKUMENTASI TIM: Lengkapi kolom Hasil & Lampirkan Screenshot Bukti Uji setelah tim menghubungkan proyek Supabase aktif dan melakukan deployment ke Vercel]`

| No | Skenario Uji | Ekspektasi Sistem | Status Uji Tim | Bukti Screenshot |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Registrasi valid & penyimpanan ke tabel `registrations` Supabase | Tiket `MMF27-XXXXX` muncul & data masuk di Supabase | `[Belum Diuji Live]` | `[Screenshot Tiket & Tabel Supabase]` |
| 2 | Registrasi tidak valid (email salah / nomor telepon < 9 digit) | Pengiriman ditolak dengan pesan error jelas | `[Belum Diuji Live]` | `[Screenshot Validasi Error]` |
| 3 | *People's Choice Voting* & pencegahan duplikasi suara | Suara pertama masuk; suara kedua dari identitas sama ditolak | `[Belum Diuji Live]` | `[Screenshot Voting]` |
| 4 | Login Admin & *RBAC* (`admin_users`) | Akun terdaftar masuk dasbor; akun non-admin ditolak | `[Belum Diuji Live]` | `[Screenshot Dasbor Admin]` |
| 5 | CRUD Admin + Upload Gambar ke `festival-media` & Refleksi ke Halaman Publik | Perubahan langsung tampil di halaman publik | `[Belum Diuji Live]` | `[Screenshot Storage & Halaman Publik]` |
| 6 | Check-in *Food Passport* oleh Admin & Lacak di `/passport` | Stamp zona tercatat dan progres `/passport` bertambah | `[Belum Diuji Live]` | `[Screenshot Food Passport]` |

---

## 21. Dokumentasi Deployment

### Status Deployment Saat Ini
Aplikasi **sudah siap untuk dideploy** (terdapat `vercel.json` untuk *SPA rewrite* dan `.env.example` untuk konfigurasi variabel lingkungan), namun **proses publikasi langsung (*live deployment*) ke Vercel belum dijalankan dari lingkungan kerja ini**. Tim pengembang wajib menyelesaikan langkah di bawah ini dan memverifikasi URL produksi sebelum pengumpulan akhir.

### Alur Deployment Terintegrasi (GitHub -> Supabase -> Vercel)
1. **Tahap 1 — Supabase Production:**
   - Buat proyek Supabase, jalankan `supabase/schema.sql` dan `supabase/seed.sql`, buat akun Admin di `Authentication -> Users`, lalu daftarkan UID pada `public.admin_users`.
2. **Tahap 2 — GitHub Repository:**
   - Pastikan file `.env` tidak ikut terunggah (`git status`), lalu *push* seluruh repositori ke branch `main` GitHub.
3. **Tahap 3 — Vercel Hosting:**
   - Impor repositori GitHub di Vercel (`Framework: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
   - Masukkan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` pada **Project Settings -> Environment Variables**.
   - Jalankan **Deploy** (atau **Redeploy** jika variabel ditambahkan setelah deploy pertama).
4. **Tahap 4 — Verifikasi Pasca-Deployment:**
   - Uji akses seluruh 9 rute di URL `*.vercel.app` (termasuk *hard refresh* pada `/admin`, `/registration`, dan `/food-beverage`) serta uji transaksi baca-tulis Supabase.

> `[PLACEHOLDER DOKUMENTASI TIM: Cantumkan URL Vercel produksi (https://....vercel.app), tanggal deployment, serta tangkapan layar dashboard Vercel & aplikasi live setelah berhasil dideploy]`

---

## 22. Kesimpulan dan Saran Pengembangan

### Kesimpulan
Platform web **MaMiMuRia Fest 2027** berhasil dibangun sebagai sistem informasi dan manajemen acara kuliner terintegrasi yang mencakup 9 halaman publik dan administrator, 5 fitur interaktif (*Food Finder*, *People's Choice Voting*, *MaMiMuRia Food Passport*, *Countdown Timer*, dan *Sistem Pendaftaran Tervalidasi*), serta CMS 13 bagian untuk pengelolaan konten acara secara mandiri. Skema basis data Supabase PostgreSQL telah dilengkapi *Row Level Security* (RLS), otorisasi RBAC administrator, fungsi RPC anti-duplikasi suara, serta *storage bucket* terproteksi.

### Saran Pengembangan Lanjutan
1. Integrasi pemindaian kode QR (*QR Code Scanner*) pada kamera perangkat petugas saat proses *check-in* tiket masuk dan pemberian stempel *MaMiMuRia Food Passport*.
2. Pengiriman konfirmasi tiket otomatis ke surel pengunjung menggunakan *Supabase Edge Functions* atau layanan transaksional resmi (*Resend* / *Postmark*).
3. Integrasi gerbang pembayaran digital resmi (seperti QRIS mitra **myBCA**) apabila sistem tiket berbayar (*VIP Culinary Pass* dan *Family Pack*) diaktifkan pada fase komersial nyata.
