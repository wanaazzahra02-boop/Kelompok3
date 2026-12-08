import { ArrowRight, Calendar, Compass, MapPin, Store, Ticket, Users, Utensils } from 'lucide-react';
import { CountdownTimer } from '../components/CountdownTimer';
import { StreetFoodStickers, ZoneIconSticker } from '../components/FoodDoodles';
import { SafeImage } from '../components/SafeImage';
import { FestivalButton } from '../components/ui/DesignSystem';
import { formatRupiah, useFestival } from '../context/FestivalContext';
import { ACTIVITIES_CATALOG, FESTIVAL_IMAGES } from '../data/sampleData';

export function HomePage() {
  const { bundle, navigate } = useFestival();
  const { settings, products, tenants, schedules, sponsors } = bundle;
  const plan = settings.planning_content;

  const featuredProducts = products.filter((p) => p.is_available).slice(0, 6);
  const tenantMap = new Map(tenants.map((t) => [t.id, t]));

  const dayPreviews = plan.three_day_themes.map((theme) => ({
    ...theme,
    highlights: schedules.filter((s) => s.day_number === theme.dayNumber).slice(0, 3),
  }));

  return (
    <main className="bg-white text-[#111111]">
      {/* Hero Section with Retro-Grid Neo-Pop Gradient */}
      <section className="relative bg-gradient-to-br from-[#6B4CE6] via-[#279AF1] to-[#F7D046] border-b-4 border-[#111111] overflow-hidden">
        <div className="bg-retro-grid">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
            {/* Lime Price Ribbon */}
            <div className="mb-6 rounded-xl bg-gradient-to-r from-[#A3E635] to-[#84CC16] border-2 border-[#111111] shadow-[4px_4px_0_#111111] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[#111111]">
              <span className="font-display font-extrabold text-xs sm:text-sm tracking-wide uppercase">
                HARGA MURAH MERIAH RP 10.000 – RP 25.000 · {settings.event_dates} · {settings.operational_hours}
              </span>
              <span className="font-mono text-xs font-extrabold px-2.5 py-0.5 rounded-lg bg-[#1E2A78] text-[#FFE600] border border-[#111111]">
                {plan.event_type}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                <div className="rounded-3xl bg-white/95 backdrop-blur border-2 border-[#111111] shadow-[6px_6px_0_#111111] p-6 sm:p-7">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#1E2A78] text-[#FFE600] border-2 border-[#111111] text-xs sm:text-sm font-extrabold mb-4">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>{settings.venue}</span>
                  </div>

                  <h1 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.06] tracking-tight text-[#1E2A78] text-balance">
                    {settings.event_name}:{' '}
                    <span className="text-[#6B4CE6]">{settings.tagline}</span>
                  </h1>

                  <p className="text-sm sm:text-base text-[#111111] mt-4 leading-relaxed text-justify font-medium">
                    {plan.event_summary}
                  </p>
                </div>

                <div className="space-y-5">
                  <CountdownTimer />

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <FestivalButton
                      variant="primary"
                      size="lg"
                      onClick={() => navigate('/registration')}
                      className="w-full sm:w-auto"
                    >
                      <Ticket className="w-4 h-4 shrink-0" />
                      <span>Daftar Peserta Sekarang</span>
                    </FestivalButton>
                    <FestivalButton
                      variant="secondary"
                      size="lg"
                      onClick={() => navigate('/food-beverage')}
                      className="w-full sm:w-auto"
                    >
                      <span>Cari Menu &lt; {formatRupiah(plan.affordable_price_cap)}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </FestivalButton>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col gap-3">
                <div className="rounded-3xl overflow-hidden border-2 border-[#111111] shadow-[6px_6px_0_#111111] bg-[#1E2A78] aspect-[16/9]">
                  <SafeImage
                    src={FESTIVAL_IMAGES.hero}
                    alt="Poster Resmi MaMiMuRia Fest 2027 di Urban Forest Cipete, Jakarta"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl bg-[#1E2A78] text-white border-2 border-[#111111] shadow-[4px_4px_0_#111111] px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display font-bold text-sm sm:text-base text-[#FFE600]">
                    {settings.venue}
                  </span>
                  <span className="text-xs font-semibold text-white/90">
                    {plan.zones.length} Zona · {settings.min_umkm_tenants}+ UMKM · Panggung Hiburan
                  </span>
                </div>
              </div>
            </div>

            {/* 4-Column KPI Strip Below Hero Split */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-8">
              {[
                {
                  icon: Calendar,
                  value: '3 Hari',
                  label: `${settings.event_dates} · ${settings.operational_hours}`,
                  accent: 'bg-[#FF85C0]',
                },
                {
                  icon: Users,
                  value: `${settings.target_visitors.toLocaleString('id-ID')}+`,
                  label: 'Target Pengunjung Festival',
                  accent: 'bg-[#56CCF2]',
                },
                {
                  icon: Store,
                  value: `${settings.target_tenants} Tenant`,
                  label: `Minimal ${settings.min_umkm_tenants} UMKM Kuliner Lokal`,
                  accent: 'bg-[#A3E635]',
                },
                {
                  icon: Utensils,
                  value: `< ${formatRupiah(plan.affordable_price_cap)}`,
                  label: 'Pilihan Menu Hemat Setiap Zona',
                  accent: 'bg-[#FFE600]',
                },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-2xl bg-white border-2 border-[#111111] shadow-[4px_4px_0_#111111] p-3.5 sm:p-5 flex items-start gap-2.5 sm:gap-3.5 min-w-0"
                >
                  <div
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${kpi.accent} border-2 border-[#111111] text-[#111111] flex items-center justify-center shrink-0`}
                  >
                    <kpi.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-extrabold text-lg sm:text-2xl text-[#1E2A78] tabular-nums leading-tight">
                      {kpi.value}
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#111111]/80 font-medium mt-0.5 leading-snug">{kpi.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Festival Introduction & Concise Core Goals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <StreetFoodStickers className="w-40 h-14" />
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1E2A78] text-balance">
              Pesta Rasa Terjangkau untuk Semua Kalangan
            </h2>
            <p className="text-[#111111]/85 leading-relaxed text-justify">
              {plan.background_text}
            </p>
            <button
              type="button"
              onClick={() => navigate('/about')}
              className="inline-flex items-center gap-2 font-extrabold text-sm text-[#6B4CE6] hover:text-[#FF5CA8] hover:underline cursor-pointer"
            >
              <span>Lihat 13 Dokumen Perencanaan &amp; Profil Lengkap</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {plan.goals.slice(0, 3).map((goalText, idx) => {
              const cardTheme =
                idx === 0
                  ? 'bg-gradient-to-br from-[#6B4CE6] to-[#9B6BFF] text-white'
                  : idx === 1
                  ? 'bg-gradient-to-br from-[#279AF1] to-[#56CCF2] text-[#111111]'
                  : 'bg-gradient-to-br from-[#F7D046] to-[#FDE68A] text-[#111111]';
              const numBadge =
                idx === 0
                  ? 'bg-[#FFE600] text-[#111111]'
                  : idx === 1
                  ? 'bg-[#1E2A78] text-[#FFE600]'
                  : 'bg-[#FF5CA8] text-[#111111]';
              return (
                <div
                  key={goalText}
                  className={`rounded-2xl border-2 border-[#111111] shadow-[4px_4px_0_#111111] p-5 ${cardTheme} flex flex-col justify-between gap-3`}
                >
                  <span
                    className={`font-mono font-extrabold text-xs px-2.5 py-1 rounded-lg border-2 border-[#111111] w-fit ${numBadge}`}
                  >
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display font-extrabold text-base">
                      Tujuan Strategis 0{idx + 1}
                    </h3>
                    <p
                      className={`text-sm mt-1.5 leading-relaxed ${
                        idx === 0 ? 'text-white/95' : 'text-[#111111]/90'
                      }`}
                    >
                      {goalText}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lima Zona Utama MaMiMuRia */}
      <section className="bg-retro-grid-light bg-[#FDE68A]/30 border-y-4 border-[#111111] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#6B4CE6] mb-1">
                Konsep Kawasan {settings.venue}
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1E2A78]">
                Lima Zona Utama MaMiMuRia
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/passport')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E2A78] hover:bg-[#2B3990] text-[#FFE600] border-2 border-[#111111] shadow-[3px_3px_0_#111111] text-sm font-extrabold transition-colors w-fit cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              <span>Buka Food Passport (5 Stamp)</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {plan.zones.map((zone, idx) => (
              <article
                key={zone.id}
                className={`rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-6 flex flex-col justify-between gap-5 ${
                  idx === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-start sm:items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <ZoneIconSticker index={idx} />
                      <div className="min-w-0">
                        <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#1E2A78]">{zone.name}</h3>
                        <p className="text-xs font-bold text-[#6B4CE6]">{zone.subtitle}</p>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] sm:text-xs font-bold text-[#1E2A78] bg-[#56CCF2]/30 px-2 py-0.5 rounded border border-[#111111] shrink-0">
                      {zone.code}
                    </span>
                  </div>
                  <p className="text-sm text-[#111111]/85 leading-relaxed">{zone.description}</p>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-3 border-t border-[#111111]/15 text-xs font-bold text-[#1E2A78]">
                  {zone.highlights.map((hl, i) => (
                    <span key={hl}>
                      {i > 0 && <span className="text-[#FF5CA8] mr-3 font-extrabold">·</span>}
                      {hl}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Highlight Makanan & Minuman (Real Authentic Photos) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#FF5CA8] mb-1">
              Kurasi Tenant &amp; UMKM · Foto Makanan Asli (Data Contoh)
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1E2A78]">
              Highlight Makanan &amp; Minuman
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/food-beverage')}
            className="inline-flex items-center gap-2 text-sm font-extrabold text-[#6B4CE6] hover:text-[#FF5CA8] hover:underline cursor-pointer"
          >
            <span>Lihat Semua di Food Finder</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {featuredProducts.length === 0 ? (
          <div className="rounded-2xl bg-[#FDE68A]/40 border-2 border-[#111111] p-10 text-center">
            <p className="font-display font-bold text-lg text-[#1E2A78]">
              Belum ada produk makanan atau minuman yang tersedia saat ini.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => {
              const tenant = tenantMap.get(product.tenant_id);
              const originMap: Record<string, string> = {
                'p-1': 'Makanan Khas Jawa Barat',
                'Nasi Bakar Ayam Kemangi + Sambal': 'Makanan Khas Jawa Barat',
                'p-2': 'Makanan Khas Surabaya',
                'Paket Ayam Penyet Sambal Korek': 'Makanan Khas Surabaya',
                'p-3': 'Makanan Khas Jawa Tengah',
                'Mie Goreng Tek-Tek Pedas Spesial': 'Makanan Khas Jawa Tengah',
                'p-4': 'Makanan Khas Madura',
                'Sate Ayam Bumbu Kacang (10 Tusuk)': 'Makanan Khas Madura',
                'p-5': 'Minuman khas Jawa Barat',
                'Es Cendol Gula Aren Tradisional': 'Minuman khas Jawa Barat',
                'p-6': 'Mangga Asli Indramayu',
                'Jus Mangga Gedong Segar Cipete': 'Mangga Asli Indramayu',
              };
              const highlightSub =
                originMap[product.id] || originMap[product.name] || tenant?.name || 'Tenant UMKM';

              return (
                <article
                  key={product.id}
                  className="rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="aspect-[4/3] bg-[#FDE68A] border-b-2 border-[#111111] overflow-hidden">
                    <SafeImage
                      src={product.image_url}
                      alt={product.name}
                      fallbackLabel={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="text-xs font-bold text-[#6B4CE6] mb-1">
                        <span>{product.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{tenant?.zone || 'Area Kuliner'}</span>
                        {product.price < plan.affordable_price_cap && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span className="inline-block px-1.5 py-0.5 rounded bg-[#A3E635] text-[#111111] border border-[#111111] font-extrabold">
                              Hemat &lt; {formatRupiah(plan.affordable_price_cap)}
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="font-display font-extrabold text-lg text-[#1E2A78] leading-snug">
                        {product.name}
                      </h3>
                      <p className="text-xs font-medium text-[#111111]/75 mt-1">{highlightSub}</p>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#111111]/15">
                      <span className="font-mono font-extrabold text-base text-[#111111] bg-[#A3E635] px-2.5 py-1 rounded-lg border border-[#111111] tabular-nums">
                        {formatRupiah(product.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => navigate('/food-beverage')}
                        className="px-3 py-2 rounded-lg text-xs font-extrabold text-[#1E2A78] hover:text-[#FF5CA8] hover:bg-[#FDE68A]/50 cursor-pointer"
                      >
                        Pilih &amp; Vote →
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Aktivitas Unggulan */}
      <section className="bg-gradient-to-br from-[#1E2A78] to-[#2B3990] text-white border-y-4 border-[#111111] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#A3E635] mb-1">
                Interaktif &amp; Ramah Keluarga
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#FFE600]">
                Aktivitas Unggulan Selama 3 Hari
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/activities')}
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#FFE600] hover:text-[#FF85C0] hover:underline cursor-pointer"
            >
              <span>Lihat 8 Aktivitas &amp; Syarat</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ACTIVITIES_CATALOG.slice(0, 4).map((act, idx) => {
              const badgeBg =
                idx === 0
                  ? 'text-[#FFE600]'
                  : idx === 1
                  ? 'text-[#56CCF2]'
                  : idx === 2
                  ? 'text-[#FF85C0]'
                  : 'text-[#A3E635]';
              return (
                <div
                  key={act.id}
                  className="rounded-2xl bg-white/10 border-2 border-white/25 p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className={`text-xs font-extrabold ${badgeBg}`}>{act.zone}</p>
                    <h3 className="font-display font-bold text-lg text-white mt-1">{act.title}</h3>
                    <p className="text-sm text-white/85 mt-2 leading-relaxed line-clamp-3">
                      {act.description}
                    </p>
                  </div>
                  <div className="text-xs font-mono font-bold text-[#FFE600] pt-3 border-t border-white/15">
                    {act.scheduleSummary}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Preview Jadwal 3 Hari */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#279AF1] mb-1">
              {settings.event_dates} · {settings.operational_hours}
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1E2A78]">
              Program Acara Tiga Hari
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/schedule')}
            className="inline-flex items-center gap-2 text-sm font-extrabold text-[#6B4CE6] hover:text-[#FF5CA8] hover:underline cursor-pointer"
          >
            <span>Buka Jadwal Lengkap</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {dayPreviews.map((day, idx) => {
            const topBar =
              idx === 0
                ? 'bg-[#6B4CE6] text-white'
                : idx === 1
                ? 'bg-[#279AF1] text-[#111111]'
                : 'bg-[#F7D046] text-[#111111]';
            return (
              <div
                key={day.dayNumber}
                className="rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className={`px-6 py-3.5 border-b-2 border-[#111111] ${topBar}`}>
                    <div className="text-xs font-mono font-extrabold">{day.dateLabel}</div>
                    <h3 className="font-display font-extrabold text-lg mt-0.5">{day.title}</h3>
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-[#111111]/80 leading-relaxed">{day.summary}</p>
                    <div className="mt-4 divide-y divide-[#111111]/10">
                      {day.highlights.length === 0 ? (
                        <p className="text-xs text-[#111111]/60 py-2">
                          Belum ada agenda jadwal untuk hari ini.
                        </p>
                      ) : (
                        day.highlights.map((item) => (
                          <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                            <div className="text-xs font-mono font-bold text-[#6B4CE6] tabular-nums">
                              {item.start_time}–{item.end_time} WIB · {item.location}
                            </div>
                            <div className="font-bold text-sm text-[#111111] mt-0.5">{item.title}</div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => navigate('/schedule')}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#FFE600] hover:bg-[#F7D046] border-2 border-[#111111] text-[#111111] text-sm font-extrabold transition-colors cursor-pointer"
                  >
                    Lihat Jadwal Hari ke-{day.dayNumber}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sponsor Section */}
      <section className="bg-gradient-to-r from-[#56CCF2]/20 via-[#FDE68A]/35 to-[#FF85C0]/20 border-t-4 border-[#111111] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#6B4CE6] mb-1">
              Dukungan &amp; Kemitraan Resmi
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1E2A78]">
              Informasi Sponsor &amp; Mitra Resmi
            </h2>
            <p className="text-sm text-[#111111]/85 mt-2">{plan.sponsorship_overview}</p>
          </div>

          {sponsors.length === 0 ? (
            <div className="rounded-2xl bg-white border-2 border-[#111111] p-8 text-center">
              <p className="text-sm font-bold text-[#1E2A78]">
                Belum ada data sponsor yang ditampilkan.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {sponsors.map((sp) => (
                <div
                  key={sp.id}
                  className="rounded-2xl bg-white border-2 border-[#111111] shadow-[4px_4px_0_#111111] p-5 flex flex-col justify-between gap-3"
                >
                  <div>
                    <span className="inline-block text-xs font-extrabold px-2 py-0.5 rounded bg-[#FF85C0]/35 border border-[#111111] text-[#111111]">
                      {sp.tier}
                    </span>
                    <h3 className="font-display font-extrabold text-base text-[#1E2A78] mt-2">{sp.name}</h3>
                    <p className="text-xs text-[#111111]/80 mt-2 leading-relaxed">{sp.description}</p>
                  </div>
                  <span className="inline-flex w-fit items-center text-[11px] font-extrabold px-2.5 py-0.5 rounded-md bg-[#A3E635] border border-[#111111] text-[#111111]">
                    {sp.is_sample ? 'Status: Slot Terbuka' : 'Status: Full Slot'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
