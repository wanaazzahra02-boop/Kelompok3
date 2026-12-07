import { CheckCircle2, Database, Ticket } from 'lucide-react';
import { useState } from 'react';
import {
  FestivalButton,
  FormField,
  INPUT_BASE_CLS,
  PageHeader,
  StatusBanner,
  SurfaceCard,
} from '../components/ui/DesignSystem';
import { useFestival } from '../context/FestivalContext';
import { dataService } from '../lib/dataService';
import { isSupabaseConfigured } from '../lib/supabase';
import type { ParticipantCategory, Registration, TicketCategory } from '../types/festival';

const PARTICIPANT_CATEGORIES: ParticipantCategory[] = [
  'Umum',
  'Pelajar / Mahasiswa',
  'Keluarga',
  'Komunitas',
  'Pelaku UMKM',
  'Media / Kreator',
];

export function RegistrationPage() {
  const { bundle, navigate } = useFestival();
  const plan = bundle.settings.planning_content;
  const ticketOptions = plan.ticket_tiers;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [institution, setInstitution] = useState('');
  const [city, setCity] = useState('');
  const [participantCategory, setParticipantCategory] = useState<ParticipantCategory>('Umum');
  const [ticketCategory, setTicketCategory] = useState<TicketCategory>('Reguler Gratis');
  const [visitDay, setVisitDay] = useState(
    `${plan.three_day_themes[0]?.title || 'Hari 1: Selamat datang di MaMiMuRia'} (Jumat, 16 Juli 2027)`
  );
  const [notes, setNotes] = useState('');
  const [agreed, setAgreed] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedReg, setConfirmedReg] = useState<Registration | null>(null);

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 3) {
      next.fullName = 'Nama lengkap wajib diisi (minimal 3 karakter).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Masukkan alamat surel yang valid (contoh: nama@domain.com).';
    }
    const cleanPhone = phone.trim().replace(/[\s-]/g, '');
    if (!/^(\+62|62|0)[2-9][0-9]{7,12}$/.test(cleanPhone)) {
      next.phone =
        'Masukkan nomor telepon Indonesia yang valid (9–14 digit, contoh: 081234567890).';
    }
    if (institution.trim().length < 2) {
      next.institution = 'Nama lembaga, sekolah, kampus, komunitas, atau "Umum" wajib diisi.';
    }
    if (city.trim().length < 2) {
      next.city = 'Kota atau kabupaten asal wajib diisi.';
    }
    if (!participantCategory) {
      next.participantCategory = 'Pilih kategori peserta.';
    }
    if (!ticketCategory) {
      next.ticketCategory = 'Pilih kategori tiket.';
    }
    if (!visitDay.trim()) {
      next.visitDay = 'Pilih tanggal kehadiran.';
    }
    if (!agreed) {
      next.agreed = 'Centang kotak perjanjian & tata tertib festival untuk melanjutkan.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const resetForm = () => {
    setConfirmedReg(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setInstitution('');
    setCity('');
    setParticipantCategory('Umum');
    setTicketCategory('Reguler Gratis');
    setNotes('');
    setAgreed(false);
    setErrors({});
    setSubmitError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) {
      setSubmitError('Mohon periksa kembali bidang formulir yang ditandai sebelum mengirim.');
      return;
    }

    const ageGroupByCategory: Record<ParticipantCategory, string> = {
      Umum: '18–30 tahun',
      'Pelajar / Mahasiswa': '18–30 tahun',
      Keluarga: '25–45 tahun (Keluarga)',
      Komunitas: '18–30 tahun',
      'Pelaku UMKM': '25–45 tahun (Keluarga)',
      'Media / Kreator': '18–30 tahun',
    };

    setSubmitting(true);
    const res = await dataService.createRegistration({
      full_name: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim().replace(/[\s-]/g, ''),
      institution: institution.trim(),
      city: city.trim(),
      participant_category: participantCategory,
      age_group: ageGroupByCategory[participantCategory],
      visit_day: visitDay,
      ticket_category: ticketCategory,
      agreed_terms: agreed,
      notes: notes.trim(),
    });
    setSubmitting(false);

    if (!res.ok || !res.registration) {
      setSubmitError(
        res.error || 'Terjadi kesalahan saat menyimpan pendaftaran ke basis data. Silakan coba lagi.'
      );
      return;
    }

    setConfirmedReg(res.registration);
  };

  if (confirmedReg) {
    return (
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
        <SurfaceCard shadow="lg" padding="lg" className="space-y-6">
          <div className="inline-flex items-center gap-2 text-sm font-extrabold text-[#111111] bg-[#A3E635] px-3 py-1 rounded-lg border-2 border-[#111111]">
            <CheckCircle2 className="w-4 h-4" />
            <span>Pendaftaran Berhasil Tersimpan di Supabase</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl text-[#1E2A78]">
            Sampai Jumpa di {bundle.settings.event_name}!
          </h1>

          <div className="rounded-2xl bg-[#FDE68A]/50 border-2 border-[#111111] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#111111]/15 pb-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#111111]/75">
                Kode Tiket Digital
              </span>
              <span className="font-mono font-extrabold text-xl text-[#6B4CE6] tabular-nums">
                {confirmedReg.registration_code}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
              <div>
                <div className="text-xs text-[#111111]/70">Nama Lengkap</div>
                <div className="font-bold text-[#1E2A78]">{confirmedReg.full_name}</div>
              </div>
              <div>
                <div className="text-xs text-[#111111]/70">Lembaga / Instansi</div>
                <div className="font-bold text-[#1E2A78]">{confirmedReg.institution}</div>
              </div>
              <div>
                <div className="text-xs text-[#111111]/70">Kota Asal &amp; Kategori Peserta</div>
                <div className="font-bold text-[#1E2A78]">
                  {confirmedReg.city} · {confirmedReg.participant_category}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#111111]/70">Kategori Tiket</div>
                <div className="font-bold text-[#1E2A78]">{confirmedReg.ticket_category}</div>
              </div>
              <div className="sm:col-span-2">
                <div className="text-xs text-[#111111]/70">Tanggal Kehadiran &amp; Lokasi</div>
                <div className="font-bold text-[#1E2A78]">
                  {confirmedReg.visit_day} — {bundle.settings.venue} ({bundle.settings.operational_hours})
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs text-[#111111]/80 leading-relaxed">
            Data pendaftaran Anda telah tercatat secara permanen di database Supabase proyek festival.
            Simpan kode tiket di atas untuk proses verifikasi masuk di gerbang {bundle.settings.venue}.
          </p>

          <div className="flex flex-wrap gap-3">
            <FestivalButton variant="navy" onClick={resetForm}>
              Daftarkan Peserta Lain
            </FestivalButton>
            <FestivalButton variant="outline" onClick={() => navigate('/schedule')}>
              Lihat Jadwal 3 Hari
            </FestivalButton>
          </div>
        </SurfaceCard>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <PageHeader
        eyebrow="Pendaftaran Peserta Resmi"
        title={`Daftar & Amankan Tiket ${bundle.settings.event_name}`}
        description={plan.registration_guide}
      />

      {!isSupabaseConfigured && (
        <StatusBanner type="warning" title="Koneksi Basis Data Supabase Belum Dikonfigurasi">
          <p>
            Variabel lingkungan <span className="font-mono font-bold">VITE_SUPABASE_URL</span> dan{' '}
            <span className="font-mono font-bold">VITE_SUPABASE_ANON_KEY</span> belum tersedia di
            lingkungan aplikasi ini. Formulir tetap memvalidasi seluruh data secara penuh, namun{' '}
            <strong>pengiriman tidak disimulasikan berhasil</strong> sampai proyek Supabase aktif
            dihubungkan.
          </p>
          <p className="mt-1.5 text-xs">
            Jalankan <span className="font-mono font-bold">supabase/schema.sql</span> di SQL Editor
            Supabase Anda lalu atur kedua variabel di <span className="font-mono font-bold">.env</span>{' '}
            (lihat panduan lengkap di Dasbor Admin).
          </p>
        </StatusBanner>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Ticket Tier Selection */}
        <div className="lg:col-span-5 space-y-3">
          <h2 className="font-display font-extrabold text-lg text-[#1E2A78]">
            Pilih Kategori Tiket &amp; Kuota
          </h2>
          {ticketOptions.map((opt) => {
            const active = ticketCategory === opt.category;
            return (
              <button
                key={opt.category}
                type="button"
                onClick={() => setTicketCategory(opt.category)}
                className={`w-full text-left rounded-2xl p-4 border-2 transition-all cursor-pointer ${
                  active
                    ? 'bg-[#FFE600] border-[#111111] shadow-[4px_4px_0_#111111]'
                    : 'bg-white border-[#111111]/25 hover:bg-[#FDE68A]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-extrabold text-sm text-[#1E2A78]">
                    {opt.category}
                  </span>
                  <span className="font-mono text-xs font-extrabold text-[#6B4CE6] tabular-nums">
                    {opt.priceLabel}
                  </span>
                </div>
                <p className="text-[11px] font-extrabold text-[#111111] mt-0.5">{opt.quotaLabel}</p>
                <p className="text-xs text-[#111111]/80 mt-1 leading-relaxed">{opt.benefits}</p>
              </button>
            );
          })}
        </div>

        {/* Registration Form */}
        <div className="lg:col-span-7">
          <SurfaceCard shadow="lg" padding="lg">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#111111]/15 pb-4">
                <h2 className="font-display font-extrabold text-xl text-[#1E2A78] flex items-center gap-2">
                  <Ticket className="w-5 h-5 text-[#FF5CA8]" />
                  <span>Formulir Pendaftaran Peserta</span>
                </h2>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-extrabold px-2.5 py-1 rounded-lg border border-[#111111] ${
                    isSupabaseConfigured
                      ? 'bg-[#A3E635] text-[#111111]'
                      : 'bg-[#FDE68A] text-[#111111]'
                  }`}
                >
                  <Database className="w-3.5 h-3.5" />
                  <span>{isSupabaseConfigured ? 'Supabase Terhubung' : 'Menunggu Koneksi Supabase'}</span>
                </span>
              </div>

              {submitError && <StatusBanner type="error">{submitError}</StatusBanner>}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  htmlFor="reg-name"
                  label="Nama Lengkap"
                  required
                  error={errors.fullName}
                  className="sm:col-span-2"
                >
                  <input
                    id="reg-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    placeholder="Contoh: Siti Rahmawati"
                    className={INPUT_BASE_CLS}
                  />
                </FormField>

                <FormField htmlFor="reg-email" label="Alamat Surel" required error={errors.email}>
                  <input
                    id="reg-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="nama@email.com"
                    className={INPUT_BASE_CLS}
                  />
                </FormField>

                <FormField htmlFor="reg-phone" label="Nomor Telepon / WhatsApp" required error={errors.phone}>
                  <input
                    id="reg-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    placeholder="081234567890"
                    className={INPUT_BASE_CLS}
                  />
                </FormField>

                <FormField
                  htmlFor="reg-institution"
                  label="Lembaga / Instansi / Komunitas"
                  required
                  error={errors.institution}
                >
                  <input
                    id="reg-institution"
                    type="text"
                    required
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    aria-invalid={Boolean(errors.institution)}
                    placeholder="Contoh: PNJ / Komunitas Kuliner / Umum"
                    className={INPUT_BASE_CLS}
                  />
                </FormField>

                <FormField htmlFor="reg-city" label="Kota Asal" required error={errors.city}>
                  <input
                    id="reg-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    aria-invalid={Boolean(errors.city)}
                    placeholder="Contoh: Jakarta Selatan"
                    className={INPUT_BASE_CLS}
                  />
                </FormField>

                <FormField
                  htmlFor="reg-participant-cat"
                  label="Kategori Peserta"
                  required
                  error={errors.participantCategory}
                >
                  <select
                    id="reg-participant-cat"
                    value={participantCategory}
                    onChange={(e) =>
                      setParticipantCategory(e.target.value as ParticipantCategory)
                    }
                    className={INPUT_BASE_CLS}
                  >
                    {PARTICIPANT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField
                  htmlFor="reg-cat"
                  label="Kategori Tiket"
                  required
                  error={errors.ticketCategory}
                >
                  <select
                    id="reg-cat"
                    value={ticketCategory}
                    onChange={(e) => setTicketCategory(e.target.value as TicketCategory)}
                    className={INPUT_BASE_CLS}
                  >
                    {ticketOptions.map((opt) => (
                      <option key={opt.category} value={opt.category}>
                        {opt.category} ({opt.priceLabel})
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField
                  htmlFor="reg-day"
                  label="Tanggal Kehadiran"
                  required
                  error={errors.visitDay}
                  className="sm:col-span-2"
                >
                  <select
                    id="reg-day"
                    value={visitDay}
                    onChange={(e) => setVisitDay(e.target.value)}
                    className={INPUT_BASE_CLS}
                  >
                    {plan.three_day_themes.map((d) => (
                      <option key={d.dayNumber} value={`${d.title} (${d.dateLabel})`}>
                        {d.title} ({d.dateLabel})
                      </option>
                    ))}
                    <option value={`Semua Hari (${bundle.settings.event_dates})`}>
                      Semua Hari ({bundle.settings.event_dates})
                    </option>
                  </select>
                </FormField>

                <FormField
                  htmlFor="reg-notes"
                  label="Catatan / Aktivitas Diminati (Opsional)"
                  className="sm:col-span-2"
                >
                  <textarea
                    id="reg-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: Tertarik mengikuti Spicy Food Challenge atau Blind Taste..."
                    className={INPUT_BASE_CLS}
                  />
                </FormField>
              </div>

              <div>
                <label className="flex items-start gap-2.5 text-xs text-[#111111]/90 cursor-pointer">
                  <input
                    id="reg-agreed"
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    aria-invalid={Boolean(errors.agreed)}
                    className="mt-0.5 rounded border-[#111111]/40 accent-[#6B4CE6] w-4 h-4 shrink-0"
                  />
                  <span>
                    <strong>Perjanjian Peserta:</strong> Saya menyatakan data yang diisi benar,
                    menyetujui penggunaan data untuk proses check-in dan informasi{' '}
                    {bundle.settings.event_name}, serta bersedia mematuhi seluruh tata tertib kawasan{' '}
                    {bundle.settings.venue}.
                  </span>
                </label>
                {errors.agreed && (
                  <p role="alert" className="text-xs text-[#6B4CE6] mt-1.5 font-extrabold">
                    {errors.agreed}
                  </p>
                )}
              </div>

              <FestivalButton type="submit" variant="primary" size="lg" fullWidth disabled={submitting}>
                {submitting ? 'Menyimpan ke Database Supabase...' : 'Daftar & Simpan Tiket Sekarang'}
              </FestivalButton>
            </form>
          </SurfaceCard>
        </div>
      </div>
    </main>
  );
}
