# MaMiMuRia Fest 2027 — Platform Manajemen Acara Terintegrasi

> **Makan Minum Murah Meriah** · Festival Kuliner Nasional  
> **Tanggal:** 16–18 Juli 2027 (3 Hari, 10.00–21.00 WIB)  
> **Lokasi:** Urban Forest Cipete, Jakarta Selatan, Indonesia  
> **Target Skala:** 10.000 Pengunjung · 80 Tenant (Minimal 50 UMKM Lokal) · Kisaran Menu Rp10.000–Rp25.000

---

## 1. Ringkasan Proyek (Project Overview)

**MaMiMuRia Fest 2027** adalah aplikasi web manajemen acara terintegrasi berbasis React, TypeScript, Tailwind CSS v4, dan Supabase PostgreSQL + Storage. Aplikasi ini tidak hanya berfungsi sebagai portal informasi publik festival, tetapi juga menyediakan sistem pendaftaran peserta, pencarian kuliner interaktif, pemungutan suara menu terfavorit (*People's Choice*), paspor zona digital (*MaMiMuRia Food Passport*), serta dasbor administrator yang dilindungi autentikasi dan otorisasi peran (*Role-Based Access Control* / RBAC).

Seluruh fitur AI generatif tidak digunakan di dalam aplikasi situs web ini guna menjaga konsistensi data kurasi dan aset fotografi kuliner asli.

---

## 2. Deskripsi Acara (Event Description)

MaMiMuRia Fest 2027 mempertemukan UMKM kuliner, komunitas hobi, keluarga muda (25–45 tahun), dewasa muda/mahasiswa (18–30 tahun), pecinta kuliner (*foodies*), serta mitra sponsor dalam suasana ruang terbuka hijau **Urban Forest Cipete**.

### Lima Zona Utama Festival
1. **Foodie Market (`ZONA-FM01`)** — Makanan utama, *street food*, *rice bowl* hemat, dan kuliner Nusantara (nasi bakar, ayam penyet, sate ayam, mie tek-tek pedas).
2. **Drink Station (`ZONA-DS02`)** — Es kopi susu gula aren, jus mangga segar, teh tarik, dan minuman tradisional seperti es cendol.
3. **Snack Attack Zone (`ZONA-SA03`)** — Camilan keluarga dan *dessert* lokal (dimsum kukus, siomay, takoyaki, kue cubit, dan jajanan pasar).
4. **Fun & Challenge Zone (`ZONA-FC04`)** — Arena interaktif *Tantangan Makanan Murah Meriah*, *Blind Taste Challenge*, *Spicy Food Challenge*, dan *Food Quiz*.
5. **Entertainment Stage (`ZONA-ES05`)** — Panggung utama untuk *live cooking*, musik akustik, lagu & tari daerah, pertunjukan komunitas, serta malam penganugerahan.

### Susunan Tema Acara 3 Hari
- **Hari 1 (Jumat, 16 Juli 2027):** *Selamat datang di MaMiMuRia*
- **Hari ke-2 (Sabtu, 17 Juli 2027):** *Cicipi, Mainkan, dan Nikmati*
- **Hari ke-3 (Minggu, 18 Juli 2027):** *Perayaan Kuliner yang Agung*

### Mitra & Sponsor Resmi (Status: Full Slot)
- **Main Sponsor:** PT Sasa Inti, PT Heinz ABC, & PT Indofood CBP
- **Official Partner (Mitra Pembayaran Digital):** myBCA
- **UMKM Supporter:** Jajanan Pasar, Kopi Lokal, & UMKM WASTRA
- **Media Partner:** Kompas.com, CNN, & Detik.com

> **Catatan Transparansi Data Akademik:** Data awal *tenant* dan *performer* yang bertanda `[Contoh]` disediakan sebagai data sampel perencanaan akademik dan dapat dikelola melalui Dasbor Admin atau skrip SQL Supabase.

---

## 3. Tumpukan Teknologi (Technologies Used)

| Lapisan | Teknologi / Paket | Kegunaan Utama |
| :--- | :--- | :--- |
| **Frontend Framework** | React 19 + TypeScript | Arsitektur komponen modular, *type safety*, *state context* terpusat (`FestivalContext`) |
| **Build Tool** | Vite 8 (`@vitejs/plugin-react`) | Server pengembangan cepat & *production bundling* (`dist/`) |
| **Styling & Tipografi** | Tailwind CSS v4 (`@tailwindcss/vite`) | Desain *retro-pop*, responsif *mobile-first*, font *Bricolage Grotesque*, *Plus Jakarta Sans*, & *JetBrains Mono* |
| **Ikonografi** | `lucide-react` | Ikon antarmuka konsisten di seluruh rute dan dasbor |
| **Backend & Database** | Supabase PostgreSQL (`@supabase/supabase-js`) | Penyimpanan 12 tabel relasional, fungsi RPC aman (`security definer`), & *Row Level Security* (RLS) |
| **Autentikasi & Storage** | Supabase Auth & Supabase Storage | Login administrator berbasis peran (`public.admin_users`) & unggah gambar ke bucket `festival-media` |
| **Target Hosting** | Vercel (`vercel.json`) | *Static SPA hosting* dengan *rewrite rule* `/(.*) -> /index.html` |

---

## 4. Struktur Proyek (Project Structure)

```text
.
├── .env.example              # Template variabel lingkungan (tanpa rahasia)
├── .gitignore                # Mengabaikan node_modules, dist, dan file .env*
├── index.html                # Entry HTML, metadata SEO & Google Fonts
├── metadata.json             # Metadata identitas applet
├── package.json              # Daftar dependensi & skrip npm
├── tsconfig.json             # Konfigurasi TypeScript
├── vercel.json               # Konfigurasi SPA fallback routing untuk Vercel
├── vite.config.ts            # Konfigurasi Vite + penyalin aset statis
├── README.md                 # Panduan instalasi, Supabase, GitHub, Vercel & Admin
├── docs/
│   └── DOKUMENTASI_AKADEMIK_MAMIMURIA_FEST_2027.md  # Dokumentasi akademik lengkap (22 bab)
├── public/
│   └── assets/
│       ├── aistudio/         # Poster hero resmi acara
│       └── food/             # Fotografi menu makanan, minuman, dan camilan
├── supabase/
│   ├── schema.sql            # Skema PostgreSQL (12 tabel, RPC, trigger, RLS, bucket storage)
│   └── seed.sql              # Data awal event_settings, sponsors (Full Slot), & contoh pendaftaran
└── src/
    ├── App.tsx               # Router utama 9 halaman aplikasi
    ├── main.tsx              # Entry point React DOM
    ├── index.css             # Token tema Tailwind CSS v4 & retro-grid utilities
    ├── types/
    │   └── festival.ts       # Definisi tipe TypeScript seluruh entitas & CMS 13 bagian
    ├── data/
    │   └── sampleData.ts     # Data referensi awal, 5 zona, 13 bagian CMS, menu, jadwal, sponsor
    ├── lib/
    │   ├── supabase.ts       # Inisialisasi aman Supabase client (VITE_SUPABASE_URL & ANON KEY)
    │   └── dataService.ts    # Lapisan akses data (Supabase + fallback localStorage untuk pratinjau lokal)
    ├── context/
    │   └── FestivalContext.tsx # State global aplikasi, sinkronisasi bundle, & navigasi SPA
    ├── components/
    │   ├── Navbar.tsx        # Navigasi responsif desktop dropdown & mobile drawer
    │   ├── Footer.tsx        # Footer informasi venue, kontak, tautan halaman, & portal admin
    │   ├── CountdownTimer.tsx # Hitung mundur waktu nyata menuju 16 Juli 2027 10.00 WIB
    │   ├── SafeImage.tsx     # Penampil gambar dengan fallback komponen ilustrasi
    │   ├── FestivalArtwork.tsx # Ilustrasi vektor fallback untuk kategori makanan/zona
    │   ├── FoodDoodles.tsx   # Ornamen grafis bertema kuliner
    │   ├── AdminPlanningCmsEditor.tsx # Editor CMS terstruktur untuk 13 bagian perencanaan acara
    │   └── ui/
    │       └── DesignSystem.tsx # Komponen tombol dan header halaman yang konsisten
    └── pages/
        ├── HomePage.tsx          # Beranda: Hero, countdown, ringkasan, 5 zona, highlight menu, jadwal, sponsor Full Slot
        ├── AboutPage.tsx         # Tentang Kami: 13 bagian dokumen perencanaan acara dinamis dari CMS
        ├── FoodBeveragePage.tsx  # Makanan & Minuman: Food Finder, filter zona/harga, & voting People's Choice
        ├── ActivitiesPage.tsx    # Kegiatan & Tantangan: informasi lomba, aturan, kuota, & hiburan
        ├── SchedulePage.tsx      # Jadwal: program 3 hari interaktif & direktori performer
        ├── RegistrationPage.tsx  # Pendaftaran: formulir tervalidasi + tiket digital MMF27-XXXXX
        ├── GalleryNewsPage.tsx   # Galeri & Berita: dokumentasi foto & artikel pengumuman
        ├── FoodPassportPage.tsx  # Paspor Makanan: lacak stamp 5 zona peserta secara terverifikasi
        └── AdminDashboardPage.tsx # Dasbor Admin: 10 tab modul manajemen + Paspor Check-In
```

---

## 5. Prasyarat & Petunjuk Instalasi (Installation)

### Prasyarat
- **Node.js** versi `>= 20.x` (disarankan LTS)
- **npm** versi `>= 10.x`
- Akun **Supabase** (untuk database PostgreSQL, autentikasi admin, dan *storage* media)
- Akun **GitHub** dan **Vercel** (untuk manajemen kode dan *deployment*)

### Langkah Instalasi Lokal
```bash
# 1. Klon repositori (ganti URL dengan repositori GitHub proyek Anda)
git clone https://github.com/<username-atau-organisasi>/mamimuria-fest-2027.git
cd mamimuria-fest-2027

# 2. Instal seluruh dependensi
npm install

# 3. Salin template environment variables
cp .env.example .env
```

---

## 6. Konfigurasi Environment Variables

Aplikasi hanya membaca variabel publik yang diawali `VITE_` di sisi klien:

| Nama Variabel | Wajib | Keterangan |
| :--- | :--- | :--- |
| `VITE_SUPABASE_URL` | Ya (Produksi) | URL Project Supabase Anda, misalnya `https://xxxxxxxxxxxx.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | Ya (Produksi) | *Anon / Public API Key* Supabase yang aman digunakan bersama kebijakan RLS |
| `APP_URL` | Opsional | URL utama aplikasi (mis. URL produksi Vercel atau `http://localhost:3000`) |
| `GEMINI_API_KEY` | Tidak digunakan | *Placeholder* bawaan lingkungan platform; situs MaMiMuRia Fest 2027 tidak memanggil Gemini API |

### Peringatan Keamanan Kredensial
- **JANGAN PERNAH** menaruh `SUPABASE_SERVICE_ROLE_KEY`, *database password*, atau kunci rahasia server di variabel `VITE_*` maupun di dalam kode frontend.
- File `.env` sudah dikecualikan oleh `.gitignore` agar kredensial lokal tidak ikut terunggah ke GitHub.
- Apabila `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` dikosongkan saat uji coba lokal, aplikasi otomatis berjalan pada **Mode Pratinjau Lokal (`localStorage`)** agar tata letak tetap dapat dievaluasi sebelum terhubung ke proyek Supabase aktif.

---

## 7. Perintah Pengembangan (Development Commands)

| Perintah | Fungsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server pengembangan Vite pada `http://localhost:3000` |
| `npm run lint` | Menjalankan pemeriksaan tipe TypeScript (`tsc --noEmit`) tanpa mengeluarkan file build |
| `npm run build` | Membangun bundel produksi ke direktori `dist/` dan menyalin aset statis |
| `npm run preview` | Menjalankan pratinjau lokal dari hasil `npm run build` |
| `npm run clean` | Menghapus direktori hasil build `dist/` |

---

## 8. Konfigurasi Supabase (Supabase Setup)

Ikuti langkah berikut secara berurutan pada [Supabase Dashboard](https://supabase.com/dashboard):

1. **Buat Proyek Baru:** Klik **New Project**, tentukan nama proyek (mis. `mamimuria-fest-2027`), *region* terdekat (`ap-southeast-1` / Singapore), dan kata sandi database yang kuat.
2. **Jalankan Skema Database (`supabase/schema.sql`):**
   - Buka menu **SQL Editor** -> **New Query**.
   - Salin seluruh isi file `supabase/schema.sql` dan klik **Run**.
   - Skrip ini secara otomatis membuat:
     - 12 tabel inti (`admin_users`, `event_settings`, `tenants`, `products`, `performers`, `schedules`, `registrations`, `gallery`, `news`, `sponsors`, `votes`, `passport_stamps`).
     - Fungsi helper `public.is_admin()` dan trigger `set_updated_at()`.
     - Tiga fungsi RPC aman (`security definer`): `get_vote_summary()`, `submit_food_vote(...)`, dan `get_passport_progress(...)`.
     - Kebijakan **Row Level Security (RLS)** di seluruh tabel (publik hanya dapat membaca data non-PII, mendaftar peserta, dan mengirim suara melalui RPC; hanya admin terverifikasi yang dapat mengubah data dan melihat data peserta).
     - Bucket Storage publik bernama **`festival-media`** beserta kebijakan unggah/hapus khusus admin.
3. **Isi Data Awal (`supabase/seed.sql`):**
   - Buka **SQL Editor** -> **New Query**, salin isi `supabase/seed.sql`, lalu klik **Run**.
   - Anda juga dapat menambahkan data tenant, produk, jadwal, performer, galeri, dan berita langsung melalui **Dasbor Admin**.
4. **Buat Akun Administrator (`Auth Users` + `public.admin_users`):**
   - Buka menu **Authentication** -> **Users** -> **Add user** -> **Create new user**.
   - Masukkan email dan password panitia admin (centang *Auto Confirm User*), lalu salin **User UID** yang dibuat.
   - Buka kembali **SQL Editor** dan daftarkan UID tersebut ke tabel `public.admin_users`:
     ```sql
     insert into public.admin_users (user_id, email, full_name)
     values ('<PASTE_USER_UID_DI_SINI>', 'admin@mamimuriafest.id', 'Administrator MaMiMuRia');
     ```
5. **Ambil Kredensial API:**
   - Buka **Project Settings** -> **API**, salin **Project URL** ke `VITE_SUPABASE_URL` dan **anon public key** ke `VITE_SUPABASE_ANON_KEY`.

---

## 9. Setup Repositori GitHub & Mengunggah Pembaruan

### A. Inisialisasi & Unggah Pertama Kali ke GitHub
1. Buat repositori kosong baru di GitHub (tanpa mencentang *Initialize with README* karena `README.md` sudah tersedia).
2. Pastikan tidak ada file `.env` yang ikut terlacak, lalu jalankan:
   ```bash
   git init
   git branch -M main
   git status
   git add .
   git commit -m "feat: inisialisasi platform web MaMiMuRia Fest 2027"
   git remote add origin https://github.com/<username>/<nama-repo>.git
   git push -u origin main
   ```

### B. Mengirim Pembaruan Kode Berikutnya (Push Updates)
Setiap kali tim melakukan perubahan fitur atau perbaikan:
```bash
# Tarik pembaruan terbaru dari branch main agar tidak terjadi konflik
git pull origin main

# Periksa status dan perubahan kode
git status

# Simpan perubahan dan buat pesan commit yang jelas
git add .
git commit -m "chore: pembaruan konten dan verifikasi build"

# Kirim ke GitHub
git push origin main
```

---

## 10. Panduan Deployment ke Vercel & Variabel Lingkungan

> **Status Deployment Saat Ini:** Aplikasi telah diverifikasi pada tahap kompilasi lokal (`npm run lint` dan `npm run build`), namun **belum dideploy secara langsung (*live*) ke Vercel** dari lingkungan pengembangan ini. Ikuti langkah di bawah ini untuk mempublikasikan aplikasi ke Vercel.

### A. Langkah Deployment di Vercel
1. Masuk ke [Vercel Dashboard](https://vercel.com/) menggunakan akun GitHub Anda.
2. Klik **Add New...** -> **Project** dan pilih repositori GitHub `mamimuria-fest-2027`.
3. Pastikan konfigurasi build berikut terdeteksi (atau atur secara manual):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. File `vercel.json` di root proyek sudah otomatis menangani *SPA client-side routing* (`/(.*) -> /index.html`), sehingga seluruh rute seperti `/about`, `/food-beverage`, `/registration`, dan `/admin` tidak akan menghasilkan error `404` saat halaman dimuat ulang (*refresh*).

### B. Mengatur Environment Variables di Vercel
Sebelum atau sesudah menekan tombol **Deploy**:
1. Buka proyek Anda di Vercel -> masuk ke tab **Settings** -> **Environment Variables**.
2. Tambahkan kedua variabel berikut untuk *environment* **Production** (serta **Preview** dan **Development** bila perlu):
   - `VITE_SUPABASE_URL` = `<Project URL Supabase Anda>`
   - `VITE_SUPABASE_ANON_KEY` = `<Anon Public Key Supabase Anda>`
3. Klik **Save**.
4. **Penting:** Karena Vite menyematkan variabel `VITE_*` pada saat *build*, setiap perubahan *Environment Variable* di Vercel mewajibkan Anda membuka tab **Deployments** -> klik ikon tiga titik pada deployment terbaru -> pilih **Redeploy** agar nilai baru aktif pada hasil build produksi.

---

## 11. Panduan Penggunaan Administrator (`/admin`)

Halaman administrator dapat diakses melalui tautan **Portal Admin & CMS Acara** di *Footer* atau langsung ke rute `/admin`.

1. **Login Administrator:**
   - Pada mode terhubung **Supabase**, masukkan email dan password akun yang sudah terdaftar pada `Supabase Auth` dan tabel `public.admin_users`. Sistem akan memverifikasi peran melalui `verifyAdminRole(user.id)` dan menolak akses apabila akun bukan admin terdaftar.
   - Pada mode pratinjau lokal (tanpa env Supabase), klik *"Atur Kredensial Pratinjau Lokal"* untuk menguji dasbor secara lokal di browser.
2. **10 Modul Manajemen di Dasbor Admin:**
   1. **Gambaran Umum:** Ringkasan total pendaftaran, jumlah tenant & persentase UMKM, jumlah produk kuliner, jadwal kegiatan, suara voting, dan total stamp paspor.
   2. **Pendaftaran:** Pencarian nama/kode tiket/kota, filter kategori peserta & status, pratinjau detail, ubah status (`Confirmed`, `Checked-In`, `Cancelled`), check-in zona **MaMiMuRia Food Passport** (5 zona), dan **Ekspor CSV**.
   3. **Penyewa (Tenant):** Tambah, edit, hapus tenant, tentukan zona (`Foodie Market`, `Drink Station`, `Snack Attack Zone`, dll.), kode booth, dan status UMKM.
   4. **Produk Kuliner:** Tambah, edit, hapus produk, atur harga & ketersediaan stok, tandai menu unggulan (*Featured*), serta unggah foto menu langsung ke bucket `festival-media`.
   5. **Jadwal Acara:** Tambah, edit, hapus agenda Hari 1, Hari ke-2, dan Hari ke-3, atur jam mulai/selesai, lokasi zona, serta kaitkan dengan *performer*.
   6. **Pemain (Performer):** Kelola nama penampil, peran, genre, panggung, biografi, Instagram, dan unggah foto profil ke Supabase Storage.
   7. **Galeri & Berita:** Kelola dokumentasi galeri foto (termasuk unggah media) dan publikasi artikel berita festival (*terbit / draf*).
   8. **Pemungutan Suara:** Pantau peringkat *People's Favorite Food* dan total suara per produk secara waktu nyata.
   9. **Sponsor & Mitra:** Kelola tier (`Main Sponsor`, `Official Partner`, `UMKM Supporter`, `Media Partner`), deskripsi, dan status (`Full Slot` / `Slot Terbuka`).
   10. **CMS Acara (13 Bagian):** Editor terstruktur untuk memperbarui seluruh dokumen perencanaan acara pada halaman `/about` dan `/schedule` (latar belakang, tujuan, audiens, pemangku kepentingan, 5 zona, kategori penyewa, tiket, tema 3 hari, fasilitas, SOP, indikator keberhasilan, dan strategi promosi) tanpa mengubah kode sumber.

---

## 12. Ringkasan Fitur Terimplementasi

1. **Portal Informasi Acara & CMS 13 Bagian (`/`, `/about`):** Menampilkan profil acara, 5 zona festival, kebijakan harga hemat Rp10.000–Rp25.000, hitungan mundur waktu nyata (`CountdownTimer`), mitra sponsor berstatus `Full Slot`, serta 13 komponen perencanaan acara yang dapat diedit dari Dasbor Admin.
2. **MaMiMuRia Food Finder & People's Favorite Voting (`/food-beverage`):** Pencarian menu berbasis kata kunci, filter kategori & zona, filter *Menu Hemat (<= Rp20.000)*, pengurutan harga/popularitas, serta voting terverifikasi (1 suara per email atau kode tiket `MMF27-XXXXX`).
3. **Program Aktivitas & Jadwal 3 Hari (`/activities`, `/schedule`):** Informasi lengkap 4 tantangan kuliner (*Murah Meriah*, *Blind Taste*, *Spicy Food*, *Food Quiz*) dan jadwal interaktif per hari dengan profil penampil.
4. **Pendaftaran Pengunjung & Tiket Digital (`/registration`):** Validasi nama, email (`regex`), nomor telepon Indonesia (9–14 digit), institusi, kota, kategori peserta, kategori tiket, tanggal kunjungan, dan persetujuan syarat; menghasilkan kode tiket unik `MMF27-XXXXX` yang langsung tersimpan di tabel `registrations`.
5. **MaMiMuRia Food Passport (`/passport`):** Pelacakan progres stempel 5 zona berdasarkan kode tiket + email peserta via RPC aman `get_passport_progress` (stempel dicatat oleh admin saat pengunjung *check-in*).
6. **Galeri & Berita (`/gallery-news`):** Koleksi dokumentasi foto dan artikel berita festival.

---

## 13. Daftar Periksa Pengujian Akhir (Final Testing Checklist)

Gunakan daftar periksa berikut sebelum dan sesudah proses *deployment* ke Vercel:

- [ ] **Konfigurasi Env & Keamanan:** `.env` tidak ada di repositori GitHub; `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` sudah diisi di Vercel Environment Variables; tidak ada `SUPABASE_SERVICE_ROLE_KEY` di kode frontend.
- [ ] **Verifikasi Build Produksi:** `npm run lint` dan `npm run build` selesai tanpa error TypeScript maupun Vite.
- [ ] **Navigasi & SPA Routing:** Seluruh 9 rute (`/`, `/about`, `/food-beverage`, `/activities`, `/schedule`, `/registration`, `/gallery-news`, `/passport`, `/admin`) terbuka lancar termasuk saat browser di-*refresh* langsung di Vercel.
- [ ] **Responsivitas & Konsol Browser:** Tampilan mobile (`375px`) dan desktop (`1280px`) bebas *horizontal overflow*, gambar seluruh menu/hero termuat (`naturalWidth > 0`), dan konsol bebas galat JavaScript.
- [ ] **Pendaftaran Supabase:** Pengisian form dengan data tidak valid ditolak dengan pesan jelas; pengiriman valid tersimpan ke tabel `registrations` dan menghasilkan kode tiket `MMF27-XXXXX`.
- [ ] **Voting & Food Passport:** Voting mencegah duplikasi identitas pemilih; admin dapat melakukan *check-in* zona paspor dan peserta dapat melacak progresnya di `/passport`.
- [ ] **Dasbor Admin & RBAC:** Akun non-admin ditolak masuk `/admin`; admin terverifikasi dapat melakukan CRUD tenant, produk (termasuk upload gambar ke `festival-media`), jadwal, performer, berita, galeri, sponsor, dan CMS 13 bagian serta mengekspor CSV peserta.
