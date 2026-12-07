import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { type AppRoute, useFestival } from '../context/FestivalContext';

export function Footer() {
  const { bundle, navigate } = useFestival();
  const { settings } = bundle;

  const linkCls =
    'text-sm text-white/85 hover:text-[#FFE600] transition-colors text-left cursor-pointer';

  const navGroup1: Array<{ label: string; to: AppRoute }> = [
    { label: 'Beranda', to: '/' },
    { label: 'Tentang & Perencanaan (13 Bagian)', to: '/about' },
    { label: 'Kuliner & Food Finder', to: '/food-beverage' },
    { label: 'Aktivitas & Tantangan', to: '/activities' },
  ];

  const navGroup2: Array<{ label: string; to: AppRoute }> = [
    { label: 'Jadwal 3 Hari', to: '/schedule' },
    { label: 'MaMiMuRia Food Passport', to: '/passport' },
    { label: 'Galeri & Berita', to: '/gallery-news' },
    { label: 'Registrasi Pengunjung', to: '/registration' },
  ];

  return (
    <footer className="bg-gradient-to-br from-[#1E2A78] to-[#2B3990] text-white border-t-4 border-[#111111] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h2 className="font-display font-extrabold text-2xl text-[#FFE600]">
              {settings.event_name}
            </h2>
            <p className="text-[#A3E635] font-bold text-sm mt-1">
              {settings.tagline}
            </p>
            <p className="text-sm text-white/85 mt-4 leading-relaxed text-justify">
              {settings.planning_content.event_summary}
            </p>
          </div>

          <div>
            <h3 className="font-display font-bold text-base text-[#FFE600] mb-4">Jelajah Halaman</h3>
            <div className="flex flex-col gap-2.5">
              {navGroup1.map((item) => (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => navigate(item.to)}
                  className={linkCls}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-base text-[#FFE600] mb-4">Program &amp; Tiket</h3>
            <div className="flex flex-col gap-2.5">
              {navGroup2.map((item) => (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => navigate(item.to)}
                  className={linkCls}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-base text-[#FFE600] mb-4">Lokasi &amp; Kontak</h3>
            <div className="flex flex-col gap-3 text-sm text-white/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FFE600] shrink-0 mt-0.5" />
                <span>
                  {settings.venue} · {settings.event_dates} ({settings.operational_hours})
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#56CCF2] shrink-0" />
                <span>{settings.contact_email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#A3E635] shrink-0" />
                <span>{settings.contact_phone}</span>
              </div>
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="mt-2 inline-flex items-center gap-2 text-xs font-bold text-[#FFE600] hover:text-[#FF85C0] hover:underline w-fit cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Portal Admin &amp; CMS Acara</span>
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-12 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/75">
          <p>
            © 2027 {settings.event_name}. Seluruh data tenant dan performer awal yang bertanda [Contoh] merupakan data sampel perencanaan; kemitraan sponsor berstatus Full Slot.
          </p>
          <p className="font-bold text-[#FFE600]">{settings.venue}</p>
        </div>
      </div>
    </footer>
  );
}
