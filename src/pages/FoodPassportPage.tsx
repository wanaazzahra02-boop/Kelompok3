import { Award, CheckCircle2, Clock, Lock, Search, ShieldCheck, Ticket } from 'lucide-react';
import { useState } from 'react';
import { ZoneIconSticker } from '../components/FoodDoodles';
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
import type { PassportLookupResult } from '../types/festival';

export function FoodPassportPage() {
  const { bundle, navigate } = useFestival();
  const zones = bundle.settings.planning_content.zones;

  const [ticketCode, setTicketCode] = useState('');
  const [email, setEmail] = useState('');
  const [checking, setChecking] = useState(false);
  const [lookupResult, setLookupResult] = useState<PassportLookupResult | null>(null);

  const stamps = lookupResult?.ok ? lookupResult.stamps : [];
  const collectedMap = new Map(stamps.map((s) => [s.zone, s]));
  const collectedCount = collectedMap.size;
  const progressPercent = zones.length > 0 ? Math.round((collectedCount / zones.length) * 100) : 0;
  const completedAll = zones.length > 0 && collectedCount === zones.length;

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setChecking(true);
    try {
      const res = await dataService.lookupPassportProgress(ticketCode, email);
      setLookupResult(res);
    } catch (err) {
      setLookupResult({
        ok: false,
        stamps: [],
        error: err instanceof Error ? err.message : 'Gagal memeriksa progres Paspor Makanan.',
      });
    } finally {
      setChecking(false);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <PageHeader
        eyebrow="Fitur Khusus Pengunjung Terdaftar"
        title="MaMiMuRia Food Passport"
        description={`Kumpulkan ${zones.length} cap digital resmi dari setiap zona utama ${bundle.settings.event_name} di ${bundle.settings.venue}. Setiap kunjungan zona dicatat oleh petugas atau administrator festival saat check-in di booth resmi.`}
        action={
          <FestivalButton variant="secondary" onClick={() => navigate('/registration')}>
            <Ticket className="w-4 h-4" />
            <span>Daftar Tiket Pengunjung</span>
          </FestivalButton>
        }
      />

      <StatusBanner type="info" title="Verifikasi Check-In Resmi oleh Petugas Festival">
        Demi keabsahan hadiah dan integritas data kunjungan, pengunjung tidak dapat mengklaim cap
        zona secara sepihak. Kunjungi booth zona untuk diproses petugas melalui Dasbor Admin, lalu
        cek progres stamp digital Anda di bawah menggunakan <strong>Kode Tiket</strong> dan{' '}
        <strong>Alamat Surel Terdaftar</strong>.
      </StatusBanner>

      {!isSupabaseConfigured && (
        <StatusBanner type="warning" title="Basis Data Supabase Belum Terhubung">
          Koneksi <span className="font-mono font-bold">VITE_SUPABASE_URL</span> dan{' '}
          <span className="font-mono font-bold">VITE_SUPABASE_ANON_KEY</span> belum dikonfigurasi.
          Pencarian status stamp terverifikasi hanya aktif setelah proyek Supabase dihubungkan.
        </StatusBanner>
      )}

      {/* Lookup Form & Digital Progress Card */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <form
          onSubmit={handleLookup}
          noValidate
          className="lg:col-span-5 rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-6 space-y-4 flex flex-col justify-between"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#6B4CE6]">
              <ShieldCheck className="w-4 h-4" />
              <span>Lacak Paspor Digital Anda</span>
            </div>

            <FormField
              htmlFor="passport-code"
              label="Kode Tiket Digital"
              required
              hint="Format: MMF27-XXXXX (diperoleh setelah registrasi)"
            >
              <input
                id="passport-code"
                type="text"
                required
                value={ticketCode}
                onChange={(e) => setTicketCode(e.target.value)}
                placeholder="Contoh: MMF27-10412"
                className={`${INPUT_BASE_CLS} font-mono uppercase`}
              />
            </FormField>

            <FormField htmlFor="passport-email" label="Alamat Surel Terdaftar" required>
              <input
                id="passport-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className={INPUT_BASE_CLS}
              />
            </FormField>
          </div>

          <FestivalButton type="submit" variant="primary" fullWidth disabled={checking}>
            <Search className="w-4 h-4" />
            <span>{checking ? 'Memeriksa Database...' : 'Cek Progres Stamp Terverifikasi'}</span>
          </FestivalButton>
        </form>

        <div className="lg:col-span-7 rounded-2xl bg-gradient-to-br from-[#1E2A78] to-[#2B3990] text-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-6 sm:p-7 flex flex-col justify-between gap-5">
          {lookupResult?.ok && lookupResult.participant ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold text-[#FFE600]">
                    Peserta Terverifikasi · {lookupResult.participant.registration_code}
                  </p>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl mt-1">
                    {lookupResult.participant.full_name}
                  </h2>
                  <p className="text-xs text-white/80 mt-1">
                    {lookupResult.participant.ticket_category} · {lookupResult.participant.visit_day}
                  </p>
                </div>
                <span className="font-mono text-xs font-extrabold px-3 py-1.5 rounded-xl bg-[#A3E635] text-[#111111] border-2 border-[#111111] tabular-nums">
                  {collectedCount} / {zones.length} Stamp ({progressPercent}%)
                </span>
              </div>

              <div className="w-full h-4 rounded-full bg-white/20 border-2 border-white/30 overflow-hidden">
                <div
                  className="h-full bg-[#A3E635] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {completedAll ? (
                <div className="rounded-xl bg-[#FFE600] text-[#111111] border-2 border-[#111111] p-4 flex items-center gap-3">
                  <Award className="w-8 h-8 shrink-0 text-[#1E2A78]" />
                  <div>
                    <p className="font-display font-extrabold text-base">
                      Status Selesai: Penjelajah Kuliner Nusantara 5/5!
                    </p>
                    <p className="text-xs font-medium mt-0.5">
                      Seluruh 5 zona telah diverifikasi petugas. Tunjukkan kode tiket{' '}
                      <span className="font-mono font-bold">
                        {lookupResult.participant.registration_code}
                      </span>{' '}
                      di Pusat Informasi Urban Forest Cipete untuk penukaran suvenir resmi.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl bg-white/10 border border-white/25 p-4 text-xs text-white/90 leading-relaxed">
                  <strong>Status Progres:</strong> {collectedCount} dari {zones.length} zona telah
                  tercatat. Kunjungi {zones.length - collectedCount} zona tersisa dan minta petugas
                  booth melakukan check-in pada kode tiket Anda.
                </div>
              )}
            </>
          ) : (
            <div className="my-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-white/15 border border-white/25 text-xs font-extrabold text-[#FFE600]">
                <Lock className="w-3.5 h-3.5" />
                <span>Status Paspor Terkunci Sampai Diverifikasi</span>
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
                5 Zona Kuliner &amp; Hiburan Menanti Anda
              </h2>
              <p className="text-sm text-white/85 leading-relaxed">
                Masukkan kode tiket dan email yang Anda gunakan saat pendaftaran untuk melihat jumlah
                stamp digital terverifikasi dan status penyelesaian tantangan Food Passport.
              </p>
              <div className="w-full h-3.5 rounded-full bg-white/15 border border-white/25 overflow-hidden">
                <div className="h-full bg-[#FFE600] w-0" />
              </div>
              <p className="text-xs text-white/75">
                Belum memiliki kode tiket?{' '}
                <button
                  type="button"
                  onClick={() => navigate('/registration')}
                  className="font-extrabold text-[#FFE600] underline cursor-pointer"
                >
                  Daftar gratis sekarang →
                </button>
              </p>
            </div>
          )}
        </div>
      </section>

      {lookupResult && !lookupResult.ok && lookupResult.error && (
        <StatusBanner
          type={lookupResult.notConfigured ? 'warning' : 'error'}
          title={
            lookupResult.notConfigured
              ? 'Verifikasi Memerlukan Supabase Aktif'
              : 'Data Paspor Tidak Ditemukan'
          }
        >
          {lookupResult.error}
        </StatusBanner>
      )}

      {/* 5 Zone Passport Cards */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display font-extrabold text-2xl text-[#1E2A78]">
            Daftar 5 Zona Paspor MaMiMuRia
          </h2>
          <span className="text-xs font-bold text-[#6B4CE6]">
            Check-in hanya dapat dicatat oleh Administrator Festival
          </span>
        </div>

        {zones.length === 0 ? (
          <SurfaceCard tone="canary" shadow="none" className="text-center py-8">
            <p className="font-display font-bold text-base text-[#1E2A78]">
              Belum ada daftar zona yang dikonfigurasi.
            </p>
          </SurfaceCard>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {zones.map((zone, idx) => {
              const stamp = collectedMap.get(zone.name);
              const collected = Boolean(stamp);

              return (
                <div
                  key={zone.id}
                  className={`rounded-2xl border-2 border-[#111111] shadow-[4px_4px_0_#111111] p-6 flex flex-col justify-between gap-5 transition-colors ${
                    collected ? 'bg-[#A3E635]/25' : 'bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <ZoneIconSticker index={idx} />
                      <span className="font-mono text-xs font-extrabold text-[#1E2A78] bg-[#56CCF2]/25 px-2 py-0.5 rounded border border-[#111111]">
                        {zone.code}
                      </span>
                    </div>
                    <h3 className="font-display font-extrabold text-xl text-[#1E2A78]">
                      {zone.name}
                    </h3>
                    <p className="text-xs font-bold text-[#6B4CE6] mt-0.5">{zone.subtitle}</p>
                    <p className="text-sm text-[#111111]/80 mt-2 leading-relaxed">
                      {zone.description}
                    </p>
                  </div>

                  {collected && stamp ? (
                    <div className="rounded-xl bg-[#1E2A78] text-[#FFE600] border-2 border-[#111111] p-3.5 space-y-1">
                      <div className="flex items-center gap-2 text-xs font-extrabold">
                        <CheckCircle2 className="w-4 h-4 text-[#A3E635] shrink-0" />
                        <span>Stamp Terverifikasi Petugas</span>
                      </div>
                      <p className="text-[11px] text-white/85 font-mono">
                        {new Date(stamp.created_at).toLocaleString('id-ID')}
                      </p>
                      {stamp.notes && (
                        <p className="text-[11px] text-white/90">Catatan: {stamp.notes}</p>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-xl bg-[#FDE68A]/45 text-[#111111] border-2 border-dashed border-[#111111]/40 px-3.5 py-2.5 flex items-center gap-2 text-xs font-bold">
                      <Clock className="w-4 h-4 text-[#6B4CE6] shrink-0" />
                      <span>Menunggu Check-In Petugas Zona</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
