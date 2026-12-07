import { ArrowRight, CheckCircle2, Compass, MapPin, Ticket } from 'lucide-react';
import { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { FestivalButton, PageHeader } from '../components/ui/DesignSystem';
import { useFestival } from '../context/FestivalContext';
import { ACTIVITIES_CATALOG } from '../data/sampleData';
import type { FestivalZone } from '../types/festival';

export function ActivitiesPage() {
  const { navigate } = useFestival();
  const [zoneFilter, setZoneFilter] = useState<'Semua' | FestivalZone>('Semua');

  const filtered = ACTIVITIES_CATALOG.filter(
    (a) => zoneFilter === 'Semua' || a.zone === zoneFilter
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <PageHeader
        eyebrow="Kegiatan & Tantangan Seru"
        title="Kegiatan Festival MaMiMuRia 2027"
        description="Mulai dari adu ketahanan pedas, tebak rasa mata tertutup, demo masak ekonomis, hingga panggung musik komunitas untuk seluruh keluarga di Urban Forest Cipete."
        action={
          <FestivalButton variant="navy" onClick={() => navigate('/passport')}>
            <Compass className="w-4 h-4" />
            <span>Mainkan Food Passport (5 Zona)</span>
          </FestivalButton>
        }
      />

      {/* Zone Filter */}
      <div className="flex flex-wrap items-center gap-2">
        {(['Semua', 'Fun & Challenge Zone', 'Entertainment Stage', 'Foodie Market'] as const).map(
          (z) => (
            <button
              key={z}
              type="button"
              onClick={() => setZoneFilter(z)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold border-2 transition-colors cursor-pointer ${
                zoneFilter === z
                  ? 'bg-[#6B4CE6] text-white border-[#111111] shadow-[2px_2px_0_#111111]'
                  : 'bg-white text-[#111111] border-[#111111]/25 hover:bg-[#FDE68A]'
              }`}
            >
              {z}
            </button>
          )
        )}
      </div>

      {/* Activity Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filtered.map((act) => (
          <article
            key={act.id}
            className="rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] overflow-hidden flex flex-col justify-between"
          >
            {act.imageUrl && (
              <div className="aspect-[16/9] bg-[#FDE68A] border-b-2 border-[#111111] overflow-hidden">
                <SafeImage
                  src={act.imageUrl}
                  alt={act.title}
                  fallbackLabel={act.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-[#6B4CE6]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {act.zone}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{act.scheduleSummary}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#1E2A78]">{act.quota}</span>
                </div>

                <h2 className="font-display font-extrabold text-2xl text-[#1E2A78]">{act.title}</h2>
                <p className="text-sm text-[#111111]/85 leading-relaxed">{act.description}</p>

                <div className="pt-2">
                  <h3 className="text-xs font-extrabold text-[#1E2A78] mb-2">Ketentuan Peserta</h3>
                  <ul className="space-y-1.5 text-xs text-[#111111]/85">
                    {act.rules.map((rule) => (
                      <li key={rule} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#84CC16] shrink-0 mt-0.5" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[#111111]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-[#111111]/75 leading-relaxed">{act.registrationInfo}</p>
                <button
                  type="button"
                  onClick={() =>
                    navigate(act.id === 'act-4' ? '/food-beverage' : '/registration')
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFE600] hover:bg-[#FF85C0] text-[#111111] border-2 border-[#111111] text-xs font-extrabold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  {act.id === 'act-4' ? (
                    <>
                      <span>Buka Voting</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  ) : (
                    <>
                      <Ticket className="w-3.5 h-3.5" />
                      <span>Daftar Aktivitas</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
