import { Calendar, Clock, MapPin, Mic2, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { PageHeader } from '../components/ui/DesignSystem';
import { useFestival } from '../context/FestivalContext';
import { FESTIVAL_IMAGES } from '../data/sampleData';

export function SchedulePage() {
  const { bundle, loading } = useFestival();
  const { schedules, performers, settings } = bundle;
  const plan = settings.planning_content;

  const [activeDay, setActiveDay] = useState<1 | 2 | 3>(1);
  const [locationFilter, setLocationFilter] = useState<string>('Semua');
  const [search, setSearch] = useState('');

  const performerMap = useMemo(() => new Map(performers.map((p) => [p.id, p])), [performers]);

  const dayTabs = plan.three_day_themes.map((t) => ({
    day: t.dayNumber,
    label: t.title,
    dateText: t.dateLabel,
    summary: t.summary,
  }));

  const uniqueLocations = useMemo(() => {
    const locs = Array.from(new Set(schedules.map((s) => s.location)));
    return ['Semua', ...locs];
  }, [schedules]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return schedules
      .filter((item) => item.day_number === activeDay)
      .filter((item) => locationFilter === 'Semua' || item.location === locationFilter)
      .filter((item) => {
        if (!q) return true;
        const perf = item.performer_id ? performerMap.get(item.performer_id) : undefined;
        return `${item.title} ${item.description} ${item.location} ${perf?.name || ''}`
          .toLowerCase()
          .includes(q);
      })
      .sort((a, b) => a.start_time.localeCompare(b.start_time));
  }, [schedules, activeDay, locationFilter, search, performerMap]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <PageHeader
        eyebrow={`Jadwal Resmi · Jam Operasional ${settings.operational_hours}`}
        title="Jadwal & Rundown Tiga Hari"
        description={plan.event_details_notes}
      />

      {/* Day Tabs using Exact Proposed Day Titles */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3" role="tablist" aria-label="Pilih hari acara">
        {dayTabs.map((tab) => {
          const active = activeDay === tab.day;
          return (
            <button
              key={tab.day}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveDay(tab.day)}
              className={`text-left rounded-2xl p-4 border-2 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#1E2A78] text-white border-[#111111] shadow-[4px_4px_0_#111111]'
                  : 'bg-white text-[#111111] border-[#111111]/25 hover:bg-[#FDE68A]'
              }`}
            >
              <div className={`font-mono text-xs font-extrabold ${active ? 'text-[#FFE600]' : 'text-[#6B4CE6]'}`}>
                {tab.dateText}
              </div>
              <div className="font-display font-extrabold text-lg mt-1">{tab.label}</div>
              <p className={`text-xs mt-1 ${active ? 'text-white/85' : 'text-[#111111]/75'}`}>
                {tab.summary}
              </p>
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#1E2A78] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari agenda atau nama performer..."
            aria-label="Cari jadwal"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border-2 border-[#111111]/25 text-sm text-[#111111]"
          />
        </div>
        <select
          aria-label="Filter lokasi zona"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl bg-white border-2 border-[#111111]/25 text-sm font-bold text-[#111111]"
        >
          {uniqueLocations.map((loc) => (
            <option key={loc} value={loc}>
              {loc === 'Semua' ? 'Semua Lokasi / Zona' : loc}
            </option>
          ))}
        </select>
      </div>

      {/* Schedule List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-32 rounded-2xl bg-[#FDE68A]/50 animate-pulse" />
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-2xl bg-[#FDE68A]/40 border-2 border-[#111111] p-10 text-center">
          <p className="font-display font-bold text-lg text-[#1E2A78]">
            Belum ada agenda untuk filter yang dipilih.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredItems.map((item) => {
            const performer = item.performer_id ? performerMap.get(item.performer_id) : undefined;
            return (
              <article
                key={item.id}
                className="rounded-2xl bg-white border-2 border-[#111111] shadow-[4px_4px_0_#111111] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
              >
                <div className="md:w-48 shrink-0">
                  <div className="inline-flex items-center gap-1.5 font-mono font-extrabold text-sm text-[#111111] bg-[#A3E635] px-2.5 py-1 rounded-lg border border-[#111111] tabular-nums">
                    <Clock className="w-4 h-4" />
                    <span>
                      {item.start_time}–{item.end_time} WIB
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#111111]/70 mt-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.event_date}</span>
                  </div>
                </div>

                <div className="flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-[#6B4CE6]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.location}
                    </span>
                    {performer && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#1E2A78]">
                          <Mic2 className="w-3.5 h-3.5 text-[#FF5CA8]" />
                          {performer.name}
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display font-extrabold text-xl text-[#1E2A78]">{item.title}</h2>
                  <p className="text-sm text-[#111111]/80 leading-relaxed">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Performer Directory */}
      <section className="pt-6 border-t-2 border-[#111111]/15 space-y-4">
        <div>
          <h2 className="font-display font-extrabold text-2xl text-[#1E2A78]">
            Informasi Pemain &amp; Hiburan (Data Contoh)
          </h2>
          <p className="text-sm text-[#111111]/75 mt-1">{plan.entertainment_overview}</p>
        </div>
        {performers.length === 0 ? (
          <div className="rounded-2xl bg-[#FDE68A]/40 border-2 border-[#111111] p-8 text-center">
            <p className="font-display font-bold text-base text-[#1E2A78]">
              Belum ada data performer yang terdaftar saat ini.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {performers.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl bg-[#FF85C0]/15 border-2 border-[#111111] overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#FDE68A]/40 border-b-2 border-[#111111] overflow-hidden">
                  <SafeImage
                    src={p.photo_url || FESTIVAL_IMAGES.hero}
                    alt={p.name}
                    fallbackLabel={p.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-2 flex-1">
                  <p className="text-xs font-extrabold text-[#6B4CE6]">{p.stage}</p>
                  <h3 className="font-display font-bold text-lg text-[#1E2A78]">{p.name}</h3>
                  <p className="text-xs font-bold text-[#111111]/75">
                    {p.role} · {p.genre}
                  </p>
                  <p className="text-xs text-[#111111]/80 leading-relaxed">{p.bio}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
