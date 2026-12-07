import { ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { type AppRoute, useFestival } from '../context/FestivalContext';

export function Navbar() {
  const { route, navigate } = useFestival();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [programOpen, setProgramOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProgramOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProgramOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const go = (to: AppRoute) => {
    navigate(to);
    setMobileOpen(false);
    setProgramOpen(false);
  };

  const isProgramActive = route === '/activities' || route === '/schedule' || route === '/passport';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b-2 border-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => go('/')}
          className="font-display font-extrabold text-base sm:text-xl tracking-tight text-[#1E2A78] whitespace-nowrap shrink-0 cursor-pointer text-left flex items-center gap-2 min-h-[44px]"
        >
          <span className="inline-block px-2 py-0.5 rounded-lg bg-[#FFE600] border-2 border-[#111111] text-[#111111] text-xs sm:text-sm font-black shadow-[2px_2px_0_#111111]">
            2027
          </span>
          <span>
            MaMiMuRia <span className="text-[#FF5CA8]">Fest</span>
          </span>
        </button>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-6 text-sm font-bold text-[#111111]/80">
          <button
            type="button"
            onClick={() => go('/')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              route === '/'
                ? 'border-[#6B4CE6] text-[#6B4CE6]'
                : 'border-transparent hover:text-[#6B4CE6]'
            }`}
          >
            Beranda
          </button>
          <button
            type="button"
            onClick={() => go('/about')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              route === '/about'
                ? 'border-[#6B4CE6] text-[#6B4CE6]'
                : 'border-transparent hover:text-[#6B4CE6]'
            }`}
          >
            Tentang Kami
          </button>
          <button
            type="button"
            onClick={() => go('/food-beverage')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              route === '/food-beverage'
                ? 'border-[#6B4CE6] text-[#6B4CE6]'
                : 'border-transparent hover:text-[#6B4CE6]'
            }`}
          >
            Makanan &amp; Minuman
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setProgramOpen((v) => !v)}
              aria-expanded={programOpen}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                isProgramActive
                  ? 'border-[#6B4CE6] text-[#6B4CE6]'
                  : 'border-transparent hover:text-[#6B4CE6]'
              }`}
            >
              <span>Kegiatan &amp; Jadwal</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            {programOpen && (
              <div
                onMouseLeave={() => setProgramOpen(false)}
                className="absolute left-0 top-full mt-2 w-60 rounded-2xl bg-white border-2 border-[#111111] shadow-[4px_4px_0_#111111] p-2 flex flex-col gap-1"
              >
                <button
                  type="button"
                  onClick={() => go('/activities')}
                  className={`text-left px-3 py-2 rounded-xl text-sm font-bold text-[#111111] cursor-pointer ${
                    route === '/activities' ? 'bg-[#FDE68A]' : 'hover:bg-[#FDE68A]'
                  }`}
                >
                  Kegiatan &amp; Tantangan
                </button>
                <button
                  type="button"
                  onClick={() => go('/schedule')}
                  className={`text-left px-3 py-2 rounded-xl text-sm font-bold text-[#111111] cursor-pointer ${
                    route === '/schedule' ? 'bg-[#56CCF2]/35' : 'hover:bg-[#56CCF2]/30'
                  }`}
                >
                  Jadwal 3 Hari
                </button>
                <button
                  type="button"
                  onClick={() => go('/passport')}
                  className={`text-left px-3 py-2 rounded-xl text-sm font-bold text-[#111111] cursor-pointer ${
                    route === '/passport' ? 'bg-[#A3E635]/45' : 'hover:bg-[#A3E635]/40'
                  }`}
                >
                  MaMiMuRia Food Passport
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => go('/gallery-news')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              route === '/gallery-news'
                ? 'border-[#6B4CE6] text-[#6B4CE6]'
                : 'border-transparent hover:text-[#6B4CE6]'
            }`}
          >
            Galeri &amp; Berita
          </button>
        </nav>

        {/* Zone 3: 1 Primary CTA + mobile toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => go('/registration')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-xl bg-[#FF5CA8] hover:bg-[#e14992] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0_#111111] text-sm font-extrabold transition-all hover:translate-y-[-1px] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pendaftaran
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border-2 border-[#111111] bg-[#FFE600] text-[#111111] hover:bg-[#F7D046] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t-2 border-[#111111] bg-white px-4 py-4 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="grid grid-cols-1 gap-1.5">
            {[
              { label: 'Beranda', path: '/' as AppRoute },
              { label: 'Tentang Kami', path: '/about' as AppRoute },
              { label: 'Makanan & Minuman', path: '/food-beverage' as AppRoute },
              { label: 'Kegiatan & Tantangan', path: '/activities' as AppRoute },
              { label: 'Jadwal 3 Hari', path: '/schedule' as AppRoute },
              { label: 'MaMiMuRia Food Passport', path: '/passport' as AppRoute },
              { label: 'Galeri & Berita', path: '/gallery-news' as AppRoute },
              { label: 'Dasbor Admin', path: '/admin' as AppRoute },
            ].map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => go(item.path)}
                className={`text-left px-4 min-h-[44px] py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer border-2 ${
                  route === item.path
                    ? 'bg-[#FFE600] border-[#111111] text-[#111111]'
                    : 'border-transparent text-[#111111] hover:bg-[#FDE68A]/50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => go('/registration')}
              className={`mt-2 text-center px-4 min-h-[46px] py-3 rounded-xl text-sm font-extrabold transition-colors cursor-pointer border-2 border-[#111111] shadow-[3px_3px_0_#111111] ${
                route === '/registration'
                  ? 'bg-[#FFE600] text-[#111111]'
                  : 'bg-[#FF5CA8] hover:bg-[#e14992] text-[#111111]'
              }`}
            >
              Pendaftaran Peserta
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
