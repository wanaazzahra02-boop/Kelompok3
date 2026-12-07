import {
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  MapPin,
  Megaphone,
  Mic2,
  ShieldCheck,
  Store,
  Target,
  Ticket,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { FestivalButton, PageHeader } from '../components/ui/DesignSystem';
import { formatRupiah, useFestival } from '../context/FestivalContext';
import { FESTIVAL_IMAGES } from '../data/sampleData';

type PlanningSectionGroup = 'semua' | 'profil' | 'operasional' | 'program' | 'evaluasi';

export function AboutPage() {
  const { bundle, navigate } = useFestival();
  const { settings, performers, sponsors } = bundle;
  const plan = settings.planning_content;
  const [filterGroup, setFilterGroup] = useState<PlanningSectionGroup>('semua');

  const show = (group: Exclude<PlanningSectionGroup, 'semua'>) =>
    filterGroup === 'semua' || filterGroup === group;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Header & Navigasi Sistem Informasi Acara 13 Bagian */}
      <section className="space-y-6">
        <PageHeader
          eyebrow="Sistem Informasi & Perencanaan Acara Terintegrasi (13 Bagian CMS)"
          title={`Tentang Kami & Rencana Lengkap ${settings.event_name}`}
          description="Seluruh informasi perencanaan di halaman ini tersinkronisasi langsung dengan sistem manajemen konten administrator agar tetap konsisten di seluruh situs web."
          action={
            <FestivalButton variant="secondary" size="sm" onClick={() => navigate('/admin')}>
              <ShieldCheck className="w-4 h-4 text-[#1E2A78]" />
              <span>Edit Konten di Dasbor Admin</span>
            </FestivalButton>
          }
        />

        {/* Filter Kelompok Perencanaan */}
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter bagian perencanaan">
          {[
            { id: 'semua' as const, label: 'Semua 13 Bagian' },
            { id: 'profil' as const, label: '01–04. Profil, Tujuan, Audiens & Zona' },
            { id: 'program' as const, label: '05–09. Tenant, Tiket, Program & Hiburan' },
            { id: 'operasional' as const, label: '10–11. Sponsor, Fasilitas & Operasional' },
            { id: 'evaluasi' as const, label: '12–13. Indikator Sukses & Promosi' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterGroup(tab.id)}
              className={`text-left px-4 py-2 rounded-xl text-xs font-extrabold border-2 transition-colors cursor-pointer ${
                filterGroup === tab.id
                  ? 'bg-[#1E2A78] text-[#FFE600] border-[#111111] shadow-[2px_2px_0_#111111]'
                  : 'bg-white text-[#111111] border-[#111111]/25 hover:bg-[#FDE68A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* 1. Profil Acara dan Ringkasan Acara */}
      {show('profil') && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-5 sm:p-7 space-y-5">
            <div className="text-xs font-mono font-extrabold text-[#6B4CE6]">
              01. PROFIL &amp; RINGKASAN ACARA
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1E2A78]">
              {settings.event_name} — {settings.tagline}
            </h2>
            <p className="text-sm sm:text-base text-[#111111]/85 leading-relaxed text-justify">
              {plan.event_summary}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm">
              {[
                { icon: Calendar, label: 'Tanggal Pelaksanaan', value: `${settings.event_dates} (3 Hari)`, bg: 'bg-[#FDE68A]/60' },
                { icon: Clock, label: 'Jam Operasional', value: settings.operational_hours, bg: 'bg-[#56CCF2]/25' },
                { icon: MapPin, label: 'Lokasi', value: settings.venue, bg: 'bg-[#A3E635]/35' },
                { icon: Users, label: 'Target Skala', value: `${settings.target_visitors.toLocaleString('id-ID')} Pengunjung · ${settings.target_tenants} Tenant`, bg: 'bg-[#FF85C0]/25' },
              ].map((row) => (
                <div key={row.label} className={`rounded-xl ${row.bg} border border-[#111111]/20 p-3.5`}>
                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1E2A78]">
                    <row.icon className="w-3.5 h-3.5" />
                    <span>{row.label}</span>
                  </div>
                  <div className="font-bold text-[#111111] mt-1">{row.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="rounded-2xl overflow-hidden border-2 border-[#111111] shadow-[4px_4px_0_#111111] flex-1 min-h-[220px] bg-[#FDE68A]">
              <SafeImage
                src={FESTIVAL_IMAGES.sateAyam}
                alt="Sajian kuliner Nusantara MaMiMuRia Fest 2027 di Urban Forest Cipete"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-[#1E2A78] to-[#2B3990] text-white border-2 border-[#111111] shadow-[4px_4px_0_#111111] p-5 space-y-1.5">
              <p className="text-xs font-extrabold text-[#FFE600]">Penyelenggara</p>
              <h3 className="font-display font-bold text-base text-white">{settings.organizer_name}</h3>
              <p className="text-xs text-white/85 leading-relaxed text-justify">{settings.organizer_description}</p>
              <p className="text-xs font-mono font-bold text-[#A3E635] pt-1">
                {settings.contact_email} · {settings.contact_phone}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 2. Latar Belakang dan Tujuan Acara */}
      {show('profil') && (
        <section className="rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-5 sm:p-7 space-y-6">
          <div className="text-xs font-mono font-extrabold text-[#6B4CE6]">
            02. LATAR BELAKANG, TUJUAN &amp; MANFAAT ACARA
          </div>
          <p className="text-sm sm:text-base text-[#111111]/85 leading-relaxed max-w-4xl text-justify">
            {plan.background_text}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="font-display font-extrabold text-lg text-[#1E2A78]">Tujuan Strategis</h3>
              <ul className="space-y-2.5 text-sm text-[#111111]/85">
                {plan.goals.map((g, i) => (
                  <li key={g} className="flex items-start gap-2.5">
                    <span className="font-mono font-extrabold text-[#6B4CE6] mt-0.5">0{i + 1}.</span>
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="font-display font-extrabold text-lg text-[#1E2A78]">Manfaat Ekosistem</h3>
              <ul className="space-y-2.5 text-sm text-[#111111]/85">
                {plan.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 3. Target Audiens dan Pemangku Kepentingan */}
      {show('profil') && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#FDE68A]/50 border-2 border-[#111111] shadow-[4px_4px_0_#111111] p-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-extrabold text-[#1E2A78]">
              <Target className="w-4 h-4 text-[#6B4CE6]" />
              <span>03A. TARGET AUDIENS</span>
            </div>
            <div className="space-y-3">
              {plan.audiences.map((aud) => (
                <div key={aud.segment} className="rounded-xl bg-white p-4 border-2 border-[#111111]">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-sm text-[#1E2A78]">{aud.segment}</h3>
                    <span className="font-mono text-xs font-extrabold text-[#111111] bg-[#A3E635] px-2 py-0.5 rounded border border-[#111111]">
                      {aud.ageRange}
                    </span>
                  </div>
                  <p className="text-xs text-[#111111]/80 mt-1.5">{aud.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white border-2 border-[#111111] shadow-[4px_4px_0_#111111] p-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-extrabold text-[#1E2A78]">
              <Users className="w-4 h-4 text-[#279AF1]" />
              <span>03B. PEMANGKU KEPENTINGAN (STAKEHOLDERS)</span>
            </div>
            <div className="space-y-3">
              {plan.stakeholders.map((st) => (
                <div key={st.role} className="rounded-xl bg-[#56CCF2]/15 p-4 border border-[#111111]/25">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-sm text-[#1E2A78]">{st.role}</h3>
                    {st.isSample && (
                      <span className="text-[11px] font-bold text-[#6B4CE6]">Sampel Perencanaan</span>
                    )}
                  </div>
                  <p className="text-xs text-[#111111]/80 mt-1">{st.involvement}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Konsep Festival dan Lima Zona Festival */}
      {show('profil') && (
        <section className="rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-5 sm:p-7 space-y-5">
          <div className="text-xs font-mono font-extrabold text-[#6B4CE6]">
            04. KONSEP FESTIVAL &amp; LIMA ZONA UTAMA
          </div>
          <p className="text-sm sm:text-base text-[#111111]/85 leading-relaxed max-w-4xl text-justify">
            {plan.festival_concept}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {plan.zones.map((z, i) => (
              <div key={z.id} className="rounded-xl bg-[#FDE68A]/35 border-2 border-[#111111] p-4 space-y-2">
                <div className="text-xs font-mono font-extrabold text-[#6B4CE6]">
                  0{i + 1} · {z.code}
                </div>
                <h3 className="font-display font-extrabold text-base text-[#1E2A78]">{z.name}</h3>
                <p className="text-xs text-[#111111]/80 leading-relaxed">{z.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Kategori Penyewa dan Harga Menu Terjangkau */}
      {show('program') && (
        <section className="rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-5 sm:p-7 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono font-extrabold text-[#6B4CE6]">
            <Store className="w-4 h-4" />
            <span>05. KATEGORI PENYEWA (TENANT) &amp; KEBIJAKAN HARGA TERJANGKAU</span>
          </div>
          <p className="text-sm text-[#111111]/85 leading-relaxed max-w-4xl">
            {plan.tenant_policy_summary} (Batas harga menu wajib hemat:{' '}
            <strong className="bg-[#A3E635] px-1.5 py-0.5 rounded border border-[#111111]">
              &lt; {formatRupiah(plan.affordable_price_cap)}
            </strong>
            )
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plan.tenant_categories.map((tc) => (
              <div key={tc.category} className="rounded-xl bg-[#A3E635]/20 border-2 border-[#111111] p-5 space-y-2">
                <h3 className="font-display font-extrabold text-base text-[#1E2A78]">{tc.category}</h3>
                <div className="text-xs font-mono font-extrabold text-[#6B4CE6]">
                  {tc.quota} · {tc.priceRange}
                </div>
                <p className="text-xs text-[#111111]/80 leading-relaxed">{tc.notes}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. Kategori Tiket dan Informasi Pendaftaran */}
      {show('program') && (
        <section className="rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono font-extrabold text-[#6B4CE6]">
              <Ticket className="w-4 h-4" />
              <span>06. KATEGORI TIKET &amp; INFORMASI PENDAFTARAN</span>
            </div>
            <button
              type="button"
              onClick={() => navigate('/registration')}
              className="text-xs font-extrabold text-[#1E2A78] hover:text-[#FF5CA8] hover:underline cursor-pointer"
            >
              Buka Formulir Registrasi →
            </button>
          </div>
          <p className="text-sm text-[#111111]/85 leading-relaxed">{plan.registration_guide}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {plan.ticket_tiers.map((tier) => (
              <div key={tier.category} className="rounded-xl bg-[#56CCF2]/15 border-2 border-[#111111] p-4 space-y-2">
                <h3 className="font-display font-extrabold text-base text-[#1E2A78]">{tier.category}</h3>
                <div className="text-xs font-mono font-extrabold text-[#6B4CE6]">{tier.priceLabel}</div>
                <div className="text-[11px] font-bold text-[#111111]">{tier.quotaLabel}</div>
                <p className="text-xs text-[#111111]/80 leading-relaxed">{tier.benefits}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7 & 8. Program Acara Tiga Hari & Rincian Acara */}
      {show('program') && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-5 sm:p-7 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-mono font-extrabold text-[#6B4CE6]">
                07. PROGRAM ACARA TIGA HARI
              </span>
              <button
                type="button"
                onClick={() => navigate('/schedule')}
                className="text-xs font-extrabold text-[#1E2A78] hover:text-[#FF5CA8] hover:underline cursor-pointer"
              >
                Lihat Rundown Jam →
              </button>
            </div>
            <div className="space-y-4">
              {plan.three_day_themes.map((d) => (
                <div key={d.dayNumber} className="rounded-xl bg-[#FDE68A]/35 border border-[#111111]/25 p-4 space-y-2">
                  <div className="text-xs font-mono font-extrabold text-[#6B4CE6]">{d.dateLabel}</div>
                  <h3 className="font-display font-extrabold text-lg text-[#1E2A78]">{d.title}</h3>
                  <p className="text-xs text-[#111111]/80">{d.summary}</p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-bold text-[#1E2A78] pt-1">
                    {d.keyPrograms.map((kp, i) => (
                      <span key={kp}>
                        {i > 0 && <span className="text-[#FF5CA8] mr-3">·</span>}
                        {kp}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl bg-gradient-to-br from-[#1E2A78] to-[#2B3990] text-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-5 sm:p-7 space-y-4">
            <div className="text-xs font-mono font-extrabold text-[#FFE600]">08. RINCIAN ACARA</div>
            <h3 className="font-display font-bold text-xl text-white">
              Ketentuan &amp; Alur Pengunjung
            </h3>
            <p className="text-sm text-white/90 leading-relaxed text-justify">{plan.event_details_notes}</p>
            <div className="pt-3 border-t border-white/20 space-y-2 text-xs">
              <button
                type="button"
                onClick={() => navigate('/activities')}
                className="block font-extrabold text-[#FFE600] hover:text-[#FF85C0] hover:underline cursor-pointer"
              >
                • Ketentuan 8 Aktivitas &amp; Lomba →
              </button>
              <button
                type="button"
                onClick={() => navigate('/passport')}
                className="block font-extrabold text-[#A3E635] hover:text-[#FFE600] hover:underline cursor-pointer"
              >
                • Cek Progres MaMiMuRia Food Passport →
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 9. Informasi Pemain dan Hiburan */}
      {show('program') && (
        <section className="rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-5 sm:p-7 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono font-extrabold text-[#6B4CE6]">
            <Mic2 className="w-4 h-4" />
            <span>09. INFORMASI PEMAIN, PERFORMER &amp; HIBURAN (DATA CONTOH)</span>
          </div>
          <p className="text-sm text-[#111111]/85 leading-relaxed">{plan.entertainment_overview}</p>
          {performers.length === 0 ? (
            <div className="rounded-xl bg-[#FDE68A]/40 border border-[#111111]/25 p-6 text-center text-xs font-bold text-[#1E2A78]">
              Belum ada data performer yang terdaftar saat ini.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {performers.map((p) => (
                <div
                  key={p.id}
                  className="rounded-xl bg-[#FF85C0]/15 border-2 border-[#111111] overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/10] bg-[#FDE68A]/40 border-b-2 border-[#111111] overflow-hidden">
                    <SafeImage
                      src={p.photo_url || FESTIVAL_IMAGES.hero}
                      alt={p.name}
                      fallbackLabel={p.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 space-y-1.5 flex-1">
                    <div className="text-xs font-extrabold text-[#6B4CE6]">{p.stage}</div>
                    <h3 className="font-display font-bold text-base text-[#1E2A78]">{p.name}</h3>
                    <div className="text-xs font-bold text-[#111111]/75">
                      {p.role} · {p.genre}
                    </div>
                    <p className="text-xs text-[#111111]/80">{p.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 10. Informasi Sponsor dan Kemitraan */}
      {show('operasional') && (
        <section className="rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-5 sm:p-7 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono font-extrabold text-[#6B4CE6]">
            <Award className="w-4 h-4" />
            <span>10. INFORMASI SPONSOR &amp; KEMITRAAN (FULL SLOT)</span>
          </div>
          <p className="text-sm text-[#111111]/85 leading-relaxed">{plan.sponsorship_overview}</p>
          {sponsors.length === 0 ? (
            <div className="rounded-xl bg-[#FDE68A]/40 border border-[#111111]/25 p-6 text-center text-xs font-bold text-[#1E2A78]">
              Belum ada data sponsor atau mitra yang ditampilkan.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {sponsors.map((sp) => (
                <div key={sp.id} className="rounded-xl bg-[#FDE68A]/35 border-2 border-[#111111] p-4 flex flex-col justify-between gap-2">
                  <div className="space-y-1.5">
                    <div className="text-xs font-extrabold text-[#6B4CE6]">{sp.tier}</div>
                    <h3 className="font-display font-bold text-sm text-[#1E2A78]">{sp.name}</h3>
                    <p className="text-xs text-[#111111]/80">{sp.description}</p>
                  </div>
                  <span className="inline-flex w-fit items-center text-[11px] font-extrabold px-2 py-0.5 rounded bg-[#A3E635] border border-[#111111] text-[#111111]">
                    {sp.is_sample ? 'Status: Slot Terbuka' : 'Status: Full Slot'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 11. Fasilitas Acara dan Informasi Operasional */}
      {show('operasional') && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-5 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-extrabold text-[#6B4CE6]">
              <Building2 className="w-4 h-4" />
              <span>11A. FASILITAS ACARA DI URBAN FOREST CIPETE</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {plan.facilities.map((fac) => (
                <div key={fac.name} className="rounded-xl bg-[#56CCF2]/15 border border-[#111111]/25 p-4">
                  <h3 className="font-display font-bold text-sm text-[#1E2A78]">{fac.name}</h3>
                  <div className="text-xs font-bold text-[#6B4CE6] mt-0.5">{fac.location}</div>
                  <p className="text-xs text-[#111111]/80 mt-1.5">{fac.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#FDE68A]/50 border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-5 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-extrabold text-[#1E2A78]">
              <ClipboardCheck className="w-4 h-4 text-[#6B4CE6]" />
              <span>11B. INFORMASI &amp; SOP OPERASIONAL</span>
            </div>
            <ul className="space-y-3 text-sm text-[#111111]/85">
              {plan.operational_sop.map((sop, i) => (
                <li key={sop} className="flex items-start gap-2.5">
                  <span className="font-mono font-extrabold text-[#6B4CE6]">0{i + 1}.</span>
                  <span>{sop}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 12. Indikator Keberhasilan Acara */}
      {show('evaluasi') && (
        <section className="rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-5 sm:p-7 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono font-extrabold text-[#6B4CE6]">
            <TrendingUp className="w-4 h-4" />
            <span>12. INDIKATOR KEBERHASILAN ACARA (KEY PERFORMANCE INDICATORS)</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b-2 border-[#111111] text-xs font-extrabold text-[#1E2A78]">
                  <th className="py-2.5 pr-4">Indikator Kinerja</th>
                  <th className="py-2.5 pr-4">Target Keberhasilan</th>
                  <th className="py-2.5">Metode Pengukuran</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#111111]/15">
                {plan.success_indicators.map((ind) => (
                  <tr key={ind.metric}>
                    <td className="py-3 pr-4 font-bold text-[#1E2A78]">{ind.metric}</td>
                    <td className="py-3 pr-4 font-mono font-extrabold text-[#6B4CE6]">{ind.target}</td>
                    <td className="py-3 text-xs text-[#111111]/80">{ind.measurementMethod}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 13. Strategi Promosi Acara */}
      {show('evaluasi') && (
        <section className="rounded-2xl bg-gradient-to-br from-[#1E2A78] to-[#2B3990] text-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-5 sm:p-7 sm:p-9 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono font-extrabold text-[#FFE600]">
            <Megaphone className="w-4 h-4" />
            <span>13. STRATEGI PROMOSI &amp; KOMUNIKASI ACARA</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plan.promotion_channels.map((promo) => (
              <div key={promo.phase} className="rounded-2xl bg-white/10 border-2 border-white/25 p-5 space-y-2">
                <div className="text-xs font-mono font-extrabold text-[#FFE600]">{promo.phase}</div>
                <h3 className="font-display font-bold text-base text-white">{promo.channel}</h3>
                <p className="text-xs text-white/85 leading-relaxed">{promo.tactic}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
