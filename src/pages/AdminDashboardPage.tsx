import {
  Award,
  BarChart3,
  Calendar,
  CheckCircle2,
  Database,
  Download,
  Eye,
  Image as ImageIcon,
  Lock,
  LogOut,
  Mic2,
  Newspaper,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Stamp,
  Store,
  Trash2,
  Upload,
  Users,
  Utensils,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdminPlanningCmsEditor } from '../components/AdminPlanningCmsEditor';
import { SafeImage } from '../components/SafeImage';
import {
  FestivalButton,
  INPUT_BASE_CLS,
  ModalDialog,
  StatusBanner,
  SurfaceCard,
} from '../components/ui/DesignSystem';
import { formatRupiah, useFestival } from '../context/FestivalContext';
import { FESTIVAL_IMAGES, FESTIVAL_ZONES } from '../data/sampleData';
import { dataService, previewAdminAuth } from '../lib/dataService';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type {
  EventSettings,
  FestivalZone,
  FoodCategory,
  ParticipantCategory,
  PassportStamp,
  Registration,
  RegistrationStatus,
  SponsorTier,
  TicketCategory,
} from '../types/festival';

type AdminTab =
  | 'overview'
  | 'registrations'
  | 'tenants'
  | 'products'
  | 'schedules'
  | 'performers'
  | 'content'
  | 'votes'
  | 'sponsors'
  | 'settings';

interface ConfirmDeleteState {
  title: string;
  message: string;
  onConfirm: () => Promise<void>;
}

const IMAGE_PRESET_OPTIONS = [
  { label: 'Poster MaMiMuRia Fest 2027', url: FESTIVAL_IMAGES.hero },
  { label: 'Nasi Bakar Kemangi', url: FESTIVAL_IMAGES.nasiBakar },
  { label: 'Ayam Penyet Sambal Ijo', url: FESTIVAL_IMAGES.ayamPenyet },
  { label: 'Mie Tek-Tek Pedas', url: FESTIVAL_IMAGES.miePedas },
  { label: 'Sate Ayam Nusantara', url: FESTIVAL_IMAGES.sateAyam },
  { label: 'Es Cendol Nangka', url: FESTIVAL_IMAGES.esCendol },
  { label: 'Es Kopi Susu Gula Aren', url: FESTIVAL_IMAGES.esKopiSusu },
  { label: 'Jus Mangga Segar', url: FESTIVAL_IMAGES.jusMangga },
  { label: 'Dimsum & Siomay', url: FESTIVAL_IMAGES.dimsumSiomay },
  { label: 'Dimsum Kukus', url: FESTIVAL_IMAGES.dimsumKukus },
  { label: 'Takoyaki Gurita', url: FESTIVAL_IMAGES.takoyaki },
  { label: 'Kue Cubit Lumer', url: FESTIVAL_IMAGES.kueCubit },
];

export function AdminDashboardPage() {
  const { bundle, refreshBundle } = useFestival();
  const [authenticatedEmail, setAuthenticatedEmail] = useState<string | null>(null);
  const [authChecking, setAuthChecking] = useState(true);

  // Login / First-run setup states
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [hasClaimedLocalAdmin, setHasClaimedLocalAdmin] = useState(() =>
    previewAdminAuth.hasClaimedAdmin()
  );

  // Dashboard state
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [regLoading, setRegLoading] = useState(false);
  const [regError, setRegError] = useState<string | null>(null);
  const [regNotConfigured, setRegNotConfigured] = useState(false);
  const [regSearch, setRegSearch] = useState('');
  const [regTicketFilter, setRegTicketFilter] = useState<'Semua' | TicketCategory>('Semua');
  const [regParticipantFilter, setRegParticipantFilter] = useState<'Semua' | ParticipantCategory>(
    'Semua'
  );
  const [regStatusFilter, setRegStatusFilter] = useState<'Semua' | RegistrationStatus>('Semua');
  const [selectedReg, setSelectedReg] = useState<Registration | null>(null);

  // Admin Food Passport Stamps state inside Registration Detail modal
  const [regStamps, setRegStamps] = useState<PassportStamp[]>([]);
  const [stampsLoading, setStampsLoading] = useState(false);
  const [stampNote, setStampNote] = useState('');
  const [stampActionBusy, setStampActionBusy] = useState(false);

  // Global feedback, action error, loading & confirm dialog
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [uploadingField, setUploadingField] = useState<'product' | 'performer' | 'gallery' | null>(
    null
  );
  const [confirmDelete, setConfirmDelete] = useState<ConfirmDeleteState | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  // Forms state
  const [settingsForm, setSettingsForm] = useState<EventSettings>(bundle.settings);
  const [tenantForm, setTenantForm] = useState({
    id: '',
    name: '',
    zone: 'Foodie Market' as FestivalZone,
    booth_code: '',
    category: 'Makanan' as FoodCategory,
    is_umkm: true,
    owner_name: '',
    description: '',
  });
  const [productForm, setProductForm] = useState({
    id: '',
    tenant_id: bundle.tenants[0]?.id || '',
    name: '',
    category: 'Makanan' as FoodCategory,
    price: 15000,
    image_url: FESTIVAL_IMAGES.nasiBakar,
    description: '',
    is_available: true,
    is_featured: false,
  });
  const [scheduleForm, setScheduleForm] = useState({
    id: '',
    day_number: 1 as 1 | 2 | 3,
    day_title: 'Hari 1: Selamat datang di MaMiMuRia',
    event_date: '2027-07-16',
    start_time: '10:00',
    end_time: '11:30',
    title: '',
    location: 'Entertainment Stage',
    description: '',
    performer_id: '',
  });
  const [performerForm, setPerformerForm] = useState({
    id: '',
    name: '',
    role: '',
    genre: '',
    stage: 'Entertainment Stage',
    bio: '',
    photo_url: FESTIVAL_IMAGES.hero,
    instagram_handle: '',
    assignedScheduleId: '',
  });
  const [newsForm, setNewsForm] = useState({
    id: '',
    title: '',
    category: 'Pengumuman',
    summary: '',
    content: '',
    published_at: '2026-12-07',
    is_published: true,
  });
  const [galleryForm, setGalleryForm] = useState({
    id: '',
    title: '',
    category: 'Kuliner',
    caption: '',
    image_url: FESTIVAL_IMAGES.hero,
    taken_date: '2027',
  });
  const [sponsorForm, setSponsorForm] = useState({
    id: '',
    name: '',
    tier: 'Official Partner' as SponsorTier,
    website: '',
    description: '',
    is_sample: false,
  });

  useEffect(() => {
    setSettingsForm(bundle.settings);
  }, [bundle.settings]);

  useEffect(() => {
    if (!productForm.tenant_id && bundle.tenants[0]?.id) {
      setProductForm((prev) => ({ ...prev, tenant_id: bundle.tenants[0].id }));
    }
  }, [bundle.tenants, productForm.tenant_id]);

  // Verify Supabase session + admin_users RBAC membership
  useEffect(() => {
    const checkAuth = async () => {
      if (isSupabaseConfigured && supabase) {
        try {
          const { data } = await supabase.auth.getSession();
          const user = data.session?.user;
          if (user?.email) {
            const isAdmin = await dataService.verifyAdminRole(user.id);
            if (isAdmin) {
              setAuthenticatedEmail(user.email);
            } else {
              await supabase.auth.signOut();
              setAuthenticatedEmail(null);
              setAuthError(
                'Sesi ditolak: Akun ini tidak terdaftar pada tabel administrator (public.admin_users).'
              );
            }
          }
        } catch {
          setAuthenticatedEmail(null);
        }
      }
      setAuthChecking(false);
    };
    void checkAuth();
  }, []);

  const loadRegistrations = useCallback(async () => {
    setRegLoading(true);
    setRegError(null);
    setRegNotConfigured(false);
    try {
      const res = await dataService.fetchRegistrations();
      if (!res.ok) {
        setRegistrations([]);
        setRegNotConfigured(Boolean(res.notConfigured));
        setRegError(res.error || 'Gagal memuat daftar peserta.');
      } else {
        setRegistrations(res.items);
      }
    } catch (err) {
      setRegError(err instanceof Error ? err.message : 'Gagal memuat daftar peserta.');
    } finally {
      setRegLoading(false);
    }
  }, []);

  const loadStampsForRegistration = useCallback(async (regId: string) => {
    setStampsLoading(true);
    try {
      const rows = await dataService.fetchPassportStampsByRegistration(regId);
      setRegStamps(rows);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Gagal memuat cap Paspor Makanan.');
    } finally {
      setStampsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selectedReg && isSupabaseConfigured) {
      void loadStampsForRegistration(selectedReg.id);
    } else {
      setRegStamps([]);
    }
  }, [selectedReg, loadStampsForRegistration]);

  const filteredRegistrations = useMemo(() => {
    const q = regSearch.trim().toLowerCase();
    return registrations.filter((r) => {
      if (regTicketFilter !== 'Semua' && r.ticket_category !== regTicketFilter) return false;
      if (regParticipantFilter !== 'Semua' && r.participant_category !== regParticipantFilter)
        return false;
      if (regStatusFilter !== 'Semua' && r.status !== regStatusFilter) return false;
      if (q) {
        const hay =
          `${r.registration_code} ${r.full_name} ${r.email} ${r.phone} ${r.institution} ${r.city} ${r.participant_category} ${r.ticket_category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [registrations, regSearch, regTicketFilter, regParticipantFilter, regStatusFilter]);

  useEffect(() => {
    if (authenticatedEmail) {
      void loadRegistrations();
    }
  }, [authenticatedEmail, loadRegistrations]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);

    try {
      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: emailInput.trim(),
          password: passwordInput,
        });
        if (error || !data.user?.email) {
          setAuthError(error?.message || 'Login Supabase gagal.');
        } else {
          const isAdmin = await dataService.verifyAdminRole(data.user.id);
          if (!isAdmin) {
            await supabase.auth.signOut();
            setAuthError(
              'Akses ditolak: Akun Anda berhasil login tetapi belum memiliki peran admin di tabel public.admin_users.'
            );
          } else {
            setAuthenticatedEmail(data.user.email);
          }
        }
      } else if (!hasClaimedLocalAdmin) {
        const res = await previewAdminAuth.claimAdmin(emailInput, passwordInput);
        if (!res.ok) {
          setAuthError(res.error || 'Gagal membuat akun admin pratinjau.');
        } else {
          setHasClaimedLocalAdmin(true);
          setAuthenticatedEmail(emailInput.trim().toLowerCase());
        }
      } else {
        const res = await previewAdminAuth.verifyAdmin(emailInput, passwordInput);
        if (!res.ok) {
          setAuthError(res.error || 'Email atau kata sandi tidak valid.');
        } else {
          setAuthenticatedEmail(emailInput.trim().toLowerCase());
        }
      }
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setAuthenticatedEmail(null);
    setPasswordInput('');
  };

  const notify = (msg: string) => {
    setActionError(null);
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg(null), 4500);
  };

  const runAction = async (key: string, fn: () => Promise<void>) => {
    setActionError(null);
    setBusyKey(key);
    try {
      await fn();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Operasi gagal diproses.');
    } finally {
      setBusyKey(null);
    }
  };

  const handleFileUpload = async (
    file: File | undefined,
    folder: 'products' | 'performers' | 'gallery',
    onSuccessUrl: (url: string) => void
  ) => {
    if (!file) return;
    setActionError(null);
    const fieldKey = folder === 'products' ? 'product' : folder === 'performers' ? 'performer' : 'gallery';
    setUploadingField(fieldKey);
    try {
      const res = await dataService.uploadMediaFile(file, folder);
      if (!res.ok || !res.url) {
        setActionError(res.error || 'Gagal mengunggah gambar.');
        return;
      }
      onSuccessUrl(res.url);
      notify('Gambar berhasil diunggah ke Supabase Storage.');
    } finally {
      setUploadingField(null);
    }
  };

  const exportRegistrationsCsv = () => {
    const source = filteredRegistrations.length > 0 ? filteredRegistrations : registrations;
    if (source.length === 0) {
      notify('Belum ada data peserta untuk diekspor.');
      return;
    }
    const header = [
      'Kode Tiket',
      'Nama Lengkap',
      'Alamat Surel',
      'Nomor Telepon',
      'Lembaga',
      'Kota Asal',
      'Kategori Peserta',
      'Kategori Tiket',
      'Tanggal Kehadiran',
      'Persetujuan',
      'Status',
      'Catatan',
      'Waktu Daftar',
    ];
    const rows = source.map((r) => [
      r.registration_code,
      r.full_name,
      r.email,
      r.phone,
      r.institution,
      r.city,
      r.participant_category,
      r.ticket_category,
      r.visit_day,
      r.agreed_terms ? 'Disetujui' : 'Belum',
      r.status,
      r.notes,
      r.created_at,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mamimuria-peserta-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify(`Berhasil mengekspor ${source.length} data peserta ke CSV.`);
  };

  if (authChecking) {
    return (
      <main className="max-w-md mx-auto px-4 py-20 text-center">
        <p className="text-sm font-bold text-[#1E2A78]">Memeriksa sesi dan hak akses admin...</p>
      </main>
    );
  }

  if (!authenticatedEmail) {
    return (
      <main className="max-w-md mx-auto px-4 sm:px-6 py-16">
        <div className="rounded-3xl bg-white border-2 border-[#111111] shadow-[6px_6px_0_#111111] p-7 sm:p-8 space-y-5">
          <div className="w-11 h-11 rounded-2xl bg-[#1E2A78] text-[#FFE600] border-2 border-[#111111] flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>

          <div>
            <p className="text-xs font-extrabold text-[#6B4CE6]">
              {isSupabaseConfigured
                ? 'Supabase Admin Auth & RBAC'
                : 'Mode Pratinjau Lokal (Tanpa Kunci Hardcode)'}
            </p>
            <h1 className="font-display font-extrabold text-2xl text-[#1E2A78] mt-1">
              {!isSupabaseConfigured && !hasClaimedLocalAdmin
                ? 'Aktivasi Akun Admin Pertama'
                : 'Masuk Dasbor Admin'}
            </h1>
            <p className="text-xs text-[#111111]/80 mt-1.5 leading-relaxed">
              {isSupabaseConfigured
                ? 'Masuk menggunakan email & kata sandi administrator yang terdaftar pada Supabase Auth dan tabel public.admin_users.'
                : !hasClaimedLocalAdmin
                ? 'Buat kredensial admin lokal Anda untuk menguji 8 modul Dasbor Admin di mode pratinjau sebelum menghubungkan Supabase.'
                : 'Masukkan email dan kata sandi admin lokal yang telah Anda daftarkan.'}
            </p>
          </div>

          {authError && (
            <div
              role="alert"
              className="rounded-xl bg-[#FF85C0]/25 border-2 border-[#111111] p-3 text-xs font-bold text-[#111111]"
            >
              {authError}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-bold text-[#111111] mb-1">
                Email Admin
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="admin@mamimuriafest.id"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#56CCF2]/10 border-2 border-[#111111]/25 text-sm text-[#111111]"
              />
            </div>

            <div>
              <label htmlFor="admin-pass" className="block text-xs font-bold text-[#111111] mb-1">
                Kata Sandi (min. 8 karakter)
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                minLength={8}
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#56CCF2]/10 border-2 border-[#111111]/25 text-sm text-[#111111]"
              />
            </div>

            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full py-3 rounded-xl bg-[#FF5CA8] hover:bg-[#e14992] border-2 border-[#111111] shadow-[3px_3px_0_#111111] text-[#111111] text-sm font-extrabold cursor-pointer disabled:opacity-60"
            >
              {authSubmitting
                ? 'Memverifikasi...'
                : !isSupabaseConfigured && !hasClaimedLocalAdmin
                ? 'Buat & Masuk Dasbor'
                : 'Masuk Dasbor Admin'}
            </button>
          </form>
        </div>
      </main>
    );
  }

  const umkmCount = bundle.tenants.filter((t) => t.is_umkm).length;
  const under20kCount = bundle.products.filter((p) => p.price < 20000).length;
  const totalVotes = bundle.voteSummary.reduce((acc, v) => acc + v.total_votes, 0);
  const tenantMap = new Map(bundle.tenants.map((t) => [t.id, t]));
  const performerMap = new Map(bundle.performers.map((p) => [p.id, p]));

  const sortedVotes = [...bundle.products]
    .map((p) => ({
      product: p,
      tenant: tenantMap.get(p.tenant_id),
      votes: bundle.voteSummary.find((v) => v.product_id === p.id)?.total_votes || 0,
    }))
    .sort((a, b) => b.votes - a.votes);
  const topVoteCount = sortedVotes[0]?.votes || 1;

  const navItems: Array<{ id: AdminTab; label: string; icon: typeof BarChart3 }> = [
    { id: 'overview', label: '1. Gambaran Umum', icon: BarChart3 },
    { id: 'registrations', label: '2. Pendaftaran', icon: Users },
    { id: 'tenants', label: '3. Penyewa (Tenant)', icon: Store },
    { id: 'products', label: '4. Produk Kuliner', icon: Utensils },
    { id: 'schedules', label: '5. Jadwal Acara', icon: Calendar },
    { id: 'performers', label: '6. Pemain (Performer)', icon: Mic2 },
    { id: 'content', label: '7. Galeri & Berita', icon: Newspaper },
    { id: 'votes', label: '8. Pemungutan Suara', icon: Award },
    { id: 'sponsors', label: '9. Sponsor & Mitra', icon: Award },
    { id: 'settings', label: '10. CMS Acara (13 Bagian)', icon: Settings },
  ];

  const fieldCls =
    'px-3 py-2 rounded-lg bg-white border-2 border-[#111111]/20 text-sm text-[#111111] w-full';
  const boxCls =
    'grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-[#FDE68A]/30 p-4 border-2 border-[#111111]';

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Admin Top Header */}
      <div className="rounded-2xl bg-gradient-to-br from-[#1E2A78] to-[#2B3990] text-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold text-[#A3E635]">
            {isSupabaseConfigured
              ? 'Terhubung ke Supabase PostgreSQL & Storage (Admin Terverifikasi)'
              : 'Mode Pratinjau Lokal (localStorage)'}
          </p>
          <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#FFE600]">
            Dasbor Manajemen MaMiMuRia Fest 2027
          </h1>
          <p className="text-xs text-white/80 mt-0.5">Masuk sebagai {authenticatedEmail}</p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-xs font-extrabold w-fit cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Keluar</span>
        </button>
      </div>

      {statusMsg && (
        <div className="mb-5">
          <StatusBanner type="success">{statusMsg}</StatusBanner>
        </div>
      )}
      {actionError && (
        <div className="mb-5">
          <StatusBanner type="error" title="Operasi Gagal">
            {actionError}
          </StatusBanner>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 rounded-2xl bg-white border-2 border-[#111111] shadow-[4px_4px_0_#111111] p-3 flex lg:flex-col gap-1.5 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActionError(null);
                setActiveTab(item.id);
              }}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === item.id
                  ? 'bg-[#1E2A78] text-[#FFE600] border-2 border-[#111111]'
                  : 'text-[#111111] hover:bg-[#FDE68A]'
              }`}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </button>
          ))}
        </aside>

        {/* Main Content Viewport */}
        <section className="lg:col-span-9 rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-5 sm:p-7 space-y-6">
          {/* MODUL 1: GAMBARAN UMUM */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display font-extrabold text-2xl text-[#1E2A78]">
                  Gambaran Umum Dasbor Festival
                </h2>
                <FestivalButton
                  variant="outline"
                  size="sm"
                  onClick={async () => {
                    await Promise.all([refreshBundle(), loadRegistrations()]);
                    notify('Statistik dasbor diperbarui.');
                  }}
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Segarkan Data</span>
                </FestivalButton>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
                {[
                  {
                    label: 'Jumlah Pendaftaran',
                    value: isSupabaseConfigured ? String(registrations.length) : '—',
                    sub: isSupabaseConfigured
                      ? `Target ${bundle.settings.target_visitors.toLocaleString('id-ID')}`
                      : 'Menunggu Supabase',
                    bg: 'bg-[#56CCF2]/20',
                    tab: 'registrations' as AdminTab,
                  },
                  {
                    label: 'Jumlah Penyewa',
                    value: String(bundle.tenants.length),
                    sub: `${umkmCount} UMKM (Min. ${bundle.settings.min_umkm_tenants})`,
                    bg: 'bg-[#A3E635]/25',
                    tab: 'tenants' as AdminTab,
                  },
                  {
                    label: 'Total Produk Makanan',
                    value: String(bundle.products.length),
                    sub: `${under20kCount} menu < Rp20rb`,
                    bg: 'bg-[#FDE68A]/55',
                    tab: 'products' as AdminTab,
                  },
                  {
                    label: 'Total Kegiatan Acara',
                    value: String(bundle.schedules.length),
                    sub: `${bundle.performers.length} performer aktif`,
                    bg: 'bg-[#6B4CE6]/15',
                    tab: 'schedules' as AdminTab,
                  },
                  {
                    label: 'Statistik Suara',
                    value: String(totalVotes),
                    sub: sortedVotes[0]
                      ? `Top: ${sortedVotes[0].product.name}`
                      : 'Belum ada suara',
                    bg: 'bg-[#FF85C0]/25',
                    tab: 'votes' as AdminTab,
                  },
                ].map((stat) => (
                  <button
                    key={stat.label}
                    type="button"
                    onClick={() => setActiveTab(stat.tab)}
                    className={`text-left rounded-xl ${stat.bg} border-2 border-[#111111] p-4 hover:-translate-y-0.5 transition-transform cursor-pointer`}
                  >
                    <div className="text-xs font-extrabold text-[#111111]/75">{stat.label}</div>
                    <div className="font-mono font-extrabold text-2xl text-[#1E2A78] tabular-nums mt-1">
                      {stat.value}
                    </div>
                    <div className="text-[11px] font-medium text-[#111111]/80 mt-0.5 truncate">
                      {stat.sub}
                    </div>
                  </button>
                ))}
              </div>

              <SurfaceCard tone="sky" shadow="none" className="space-y-2">
                <h3 className="font-display font-extrabold text-base text-[#1E2A78] flex items-center gap-2">
                  <Database className="w-4 h-4 text-[#6B4CE6]" />
                  <span>Status Koneksi Basis Data Supabase</span>
                </h3>
                <p className="text-xs text-[#111111]/85 leading-relaxed">
                  {isSupabaseConfigured
                    ? 'Terhubung ke Supabase PostgreSQL & Storage dengan Row Level Security aktif. Seluruh perubahan tenant, produk, jadwal, performer, berita, galeri, serta check-in Paspor Makanan otomatis tersinkronisasi ke situs publik.'
                    : 'VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY belum dikonfigurasi. Pendaftaran peserta dan check-in Paspor Makanan tidak disimulasikan; jalankan supabase/schema.sql dan atur variabel lingkungan untuk mengaktifkan penyimpanan Supabase penuh.'}
                </p>
              </SurfaceCard>
            </div>
          )}

          {/* MODUL 2: MANAJEMEN PENDAFTARAN + PASSPORT CHECK-IN */}
          {activeTab === 'registrations' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display font-extrabold text-2xl text-[#1E2A78]">
                    Manajemen Pendaftaran ({filteredRegistrations.length}
                    {filteredRegistrations.length !== registrations.length
                      ? ` dari ${registrations.length}`
                      : ''}
                    )
                  </h2>
                  <p className="text-xs text-[#111111]/70 mt-0.5">
                    Cari, filter, lihat detail peserta, catat stamp Paspor Makanan per zona, atau
                    ekspor CSV.
                  </p>
                </div>
                <FestivalButton
                  variant="secondary"
                  size="sm"
                  onClick={exportRegistrationsCsv}
                  disabled={registrations.length === 0}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Ekspor CSV ({filteredRegistrations.length})</span>
                </FestivalButton>
              </div>

              {regNotConfigured ? (
                <div className="space-y-4">
                  <StatusBanner type="warning" title="Basis Data Pendaftaran Belum Terhubung">
                    {regError}
                  </StatusBanner>
                  <SurfaceCard tone="sky" shadow="sm" className="space-y-2 text-xs text-[#111111]">
                    <h3 className="font-display font-extrabold text-sm text-[#1E2A78]">
                      Langkah Pengaturan Supabase Pendaftaran &amp; Paspor Makanan
                    </h3>
                    <ol className="list-decimal list-inside space-y-1 leading-relaxed">
                      <li>
                        Jalankan <span className="font-mono font-bold">supabase/schema.sql</span> di
                        Supabase SQL Editor untuk membuat tabel{' '}
                        <span className="font-mono font-bold">registrations</span>,{' '}
                        <span className="font-mono font-bold">passport_stamps</span>, dan bucket{' '}
                        <span className="font-mono font-bold">festival-media</span>.
                      </li>
                      <li>
                        Tambahkan user admin di Supabase Authentication → Users, lalu daftarkan{' '}
                        <span className="font-mono font-bold">user_id</span> ke{' '}
                        <span className="font-mono font-bold">public.admin_users</span>.
                      </li>
                      <li>
                        Atur <span className="font-mono font-bold">VITE_SUPABASE_URL</span> dan{' '}
                        <span className="font-mono font-bold">VITE_SUPABASE_ANON_KEY</span> pada
                        environment aplikasi.
                      </li>
                    </ol>
                  </SurfaceCard>
                </div>
              ) : regError ? (
                <StatusBanner type="error" title="Gagal Memuat Data Peserta">
                  {regError}
                </StatusBanner>
              ) : (
                <>
                  {/* Search & Filter Toolbar */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 rounded-2xl bg-[#FDE68A]/35 border-2 border-[#111111] p-4">
                    <div className="md:col-span-5 relative">
                      <Search className="w-4 h-4 text-[#1E2A78] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="search"
                        value={regSearch}
                        onChange={(e) => setRegSearch(e.target.value)}
                        placeholder="Cari nama, kode tiket, email, telepon, lembaga, kota..."
                        aria-label="Cari peserta terdaftar"
                        className={`${INPUT_BASE_CLS} pl-10 bg-white`}
                      />
                    </div>
                    <select
                      aria-label="Filter kategori peserta"
                      value={regParticipantFilter}
                      onChange={(e) =>
                        setRegParticipantFilter(e.target.value as 'Semua' | ParticipantCategory)
                      }
                      className={`${INPUT_BASE_CLS} md:col-span-3 bg-white`}
                    >
                      <option value="Semua">Semua Kategori Peserta</option>
                      <option value="Umum">Umum</option>
                      <option value="Pelajar / Mahasiswa">Pelajar / Mahasiswa</option>
                      <option value="Keluarga">Keluarga</option>
                      <option value="Komunitas">Komunitas</option>
                      <option value="Pelaku UMKM">Pelaku UMKM</option>
                      <option value="Media / Kreator">Media / Kreator</option>
                    </select>
                    <select
                      aria-label="Filter kategori tiket"
                      value={regTicketFilter}
                      onChange={(e) =>
                        setRegTicketFilter(e.target.value as 'Semua' | TicketCategory)
                      }
                      className={`${INPUT_BASE_CLS} md:col-span-2 bg-white`}
                    >
                      <option value="Semua">Semua Tiket</option>
                      <option value="Reguler Gratis">Reguler Gratis</option>
                      <option value="VIP Culinary Pass">VIP Culinary Pass</option>
                      <option value="Family Pack">Family Pack</option>
                      <option value="Foodie Challenger">Foodie Challenger</option>
                    </select>
                    <select
                      aria-label="Filter status pendaftaran"
                      value={regStatusFilter}
                      onChange={(e) =>
                        setRegStatusFilter(e.target.value as 'Semua' | RegistrationStatus)
                      }
                      className={`${INPUT_BASE_CLS} md:col-span-2 bg-white`}
                    >
                      <option value="Semua">Semua Status</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Checked-In">Checked-In</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>

                  {regLoading ? (
                    <p className="text-sm font-bold text-[#1E2A78]">
                      Memuat data peserta dari Supabase...
                    </p>
                  ) : filteredRegistrations.length === 0 ? (
                    <SurfaceCard tone="canary" shadow="none" className="text-center py-8">
                      <p className="font-display font-bold text-base text-[#1E2A78]">
                        {registrations.length === 0
                          ? 'Belum ada peserta yang mendaftar di Supabase.'
                          : 'Tidak ada peserta yang sesuai dengan kata kunci pencarian atau filter.'}
                      </p>
                    </SurfaceCard>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b-2 border-[#111111] text-[#1E2A78]">
                            <th className="py-2.5 pr-3">Kode</th>
                            <th className="py-2.5 pr-3">Peserta &amp; Lembaga</th>
                            <th className="py-2.5 pr-3">Kontak &amp; Kota</th>
                            <th className="py-2.5 pr-3">Tiket &amp; Kehadiran</th>
                            <th className="py-2.5 pr-3">Status</th>
                            <th className="py-2.5 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#111111]/15">
                          {filteredRegistrations.map((reg) => (
                            <tr key={reg.id} className="hover:bg-[#FDE68A]/20">
                              <td className="py-3 pr-3 font-mono font-extrabold text-[#6B4CE6] whitespace-nowrap tabular-nums">
                                {reg.registration_code}
                              </td>
                              <td className="py-3 pr-3">
                                <div className="font-bold text-[#1E2A78]">{reg.full_name}</div>
                                <div className="text-[#111111]/75">
                                  {reg.institution} ·{' '}
                                  <span className="font-semibold">{reg.participant_category}</span>
                                </div>
                              </td>
                              <td className="py-3 pr-3">
                                <div className="font-medium text-[#111111]">{reg.email}</div>
                                <div className="text-[#111111]/70 font-mono">
                                  {reg.phone} · {reg.city}
                                </div>
                              </td>
                              <td className="py-3 pr-3">
                                <div className="font-bold text-[#111111]">{reg.ticket_category}</div>
                                <div className="text-[#111111]/70 max-w-[200px] truncate">
                                  {reg.visit_day}
                                </div>
                              </td>
                              <td className="py-3 pr-3">
                                <select
                                  aria-label={`Ubah status ${reg.full_name}`}
                                  value={reg.status}
                                  onChange={async (e) => {
                                    await runAction(`reg-status-${reg.id}`, async () => {
                                      await dataService.updateRegistrationStatus(
                                        reg.id,
                                        e.target.value as RegistrationStatus
                                      );
                                      await loadRegistrations();
                                      notify('Status pendaftaran diperbarui.');
                                    });
                                  }}
                                  className="px-2 py-1 rounded-lg bg-[#FDE68A]/60 border border-[#111111]/40 text-xs font-bold"
                                >
                                  <option value="Confirmed">Confirmed</option>
                                  <option value="Checked-In">Checked-In</option>
                                  <option value="Cancelled">Cancelled</option>
                                </select>
                              </td>
                              <td className="py-3 text-right whitespace-nowrap">
                                <button
                                  type="button"
                                  aria-label={`Lihat detail ${reg.full_name}`}
                                  onClick={() => setSelectedReg(reg)}
                                  className="p-1.5 rounded-lg text-[#1E2A78] hover:bg-[#56CCF2]/30 mr-1 cursor-pointer"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Hapus ${reg.full_name}`}
                                  onClick={() =>
                                    setConfirmDelete({
                                      title: 'Hapus Data Pendaftar?',
                                      message: `Data peserta "${reg.full_name}" (${reg.registration_code}) beserta cap Paspor Makanan miliknya akan dihapus permanen.`,
                                      onConfirm: async () => {
                                        await dataService.deleteRegistration(reg.id);
                                        await loadRegistrations();
                                        notify('Data pendaftar dihapus.');
                                      },
                                    })
                                  }
                                  className="p-1.5 rounded-lg text-[#FF5CA8] hover:bg-[#FF85C0]/20 cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* MODUL 3: MANAJEMEN PENYEWA (TENANT) */}
          {activeTab === 'tenants' && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display font-extrabold text-2xl text-[#1E2A78]">
                  Manajemen Penyewa / Tenant ({bundle.tenants.length})
                </h2>
                <p className="text-xs text-[#111111]/70 mt-0.5">
                  Tambahkan penyewa baru, ubah informasi, kelola kategori &amp; zona booth, atau
                  hapus catatan penyewa.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (tenantForm.name.trim().length < 2 || tenantForm.booth_code.trim().length < 2) {
                    setActionError('Nama tenant dan kode booth wajib diisi minimal 2 karakter.');
                    return;
                  }
                  void runAction('save-tenant', async () => {
                    await dataService.upsertTenant({
                      id: tenantForm.id || undefined,
                      name: tenantForm.name.trim(),
                      zone: tenantForm.zone,
                      booth_code: tenantForm.booth_code.trim().toUpperCase(),
                      category: tenantForm.category,
                      is_umkm: tenantForm.is_umkm,
                      owner_name: tenantForm.owner_name.trim(),
                      description: tenantForm.description.trim(),
                    });
                    setTenantForm({
                      id: '',
                      name: '',
                      zone: 'Foodie Market',
                      booth_code: '',
                      category: 'Makanan',
                      is_umkm: true,
                      owner_name: '',
                      description: '',
                    });
                    await refreshBundle();
                    notify('Data penyewa (tenant) berhasil disimpan.');
                  });
                }}
                className={boxCls}
              >
                <input
                  required
                  placeholder="Nama Tenant (mis. Warung Nusantara)"
                  value={tenantForm.name}
                  onChange={(e) => setTenantForm({ ...tenantForm, name: e.target.value })}
                  className={fieldCls}
                />
                <input
                  required
                  placeholder="Kode Booth (mis. FM-12)"
                  value={tenantForm.booth_code}
                  onChange={(e) => setTenantForm({ ...tenantForm, booth_code: e.target.value })}
                  className={fieldCls}
                />
                <select
                  aria-label="Zona tenant"
                  value={tenantForm.zone}
                  onChange={(e) =>
                    setTenantForm({ ...tenantForm, zone: e.target.value as FestivalZone })
                  }
                  className={fieldCls}
                >
                  <option value="Foodie Market">Foodie Market</option>
                  <option value="Drink Station">Drink Station</option>
                  <option value="Snack Attack Zone">Snack Attack Zone</option>
                </select>
                <select
                  aria-label="Kategori penyewa"
                  value={tenantForm.category}
                  onChange={(e) =>
                    setTenantForm({ ...tenantForm, category: e.target.value as FoodCategory })
                  }
                  className={fieldCls}
                >
                  <option value="Makanan">Kategori: Makanan</option>
                  <option value="Minuman">Kategori: Minuman</option>
                  <option value="Snack">Kategori: Snack</option>
                </select>
                <input
                  required
                  placeholder="Nama Pemilik / PIC"
                  value={tenantForm.owner_name}
                  onChange={(e) => setTenantForm({ ...tenantForm, owner_name: e.target.value })}
                  className={fieldCls}
                />
                <label className="flex items-center gap-2 text-xs font-bold text-[#111111] px-2">
                  <input
                    type="checkbox"
                    checked={tenantForm.is_umkm}
                    onChange={(e) => setTenantForm({ ...tenantForm, is_umkm: e.target.checked })}
                    className="accent-[#6B4CE6]"
                  />
                  <span>Termasuk Kategori UMKM Lokal</span>
                </label>
                <input
                  required
                  placeholder="Deskripsi singkat penyewa"
                  value={tenantForm.description}
                  onChange={(e) => setTenantForm({ ...tenantForm, description: e.target.value })}
                  className={`sm:col-span-2 ${fieldCls}`}
                />
                <div className="sm:col-span-2 flex flex-wrap gap-2">
                  <button
                    type="submit"
                    disabled={busyKey === 'save-tenant'}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#A3E635] border-2 border-[#111111] text-[#111111] text-xs font-extrabold cursor-pointer disabled:opacity-60"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>
                      {busyKey === 'save-tenant'
                        ? 'Menyimpan...'
                        : tenantForm.id
                        ? 'Perbarui Tenant'
                        : 'Simpan Tenant'}
                    </span>
                  </button>
                  {tenantForm.id && (
                    <button
                      type="button"
                      onClick={() =>
                        setTenantForm({
                          id: '',
                          name: '',
                          zone: 'Foodie Market',
                          booth_code: '',
                          category: 'Makanan',
                          is_umkm: true,
                          owner_name: '',
                          description: '',
                        })
                      }
                      className="px-4 py-2 rounded-lg border-2 border-[#111111] text-xs font-bold cursor-pointer bg-white"
                    >
                      Batal Edit
                    </button>
                  )}
                </div>
              </form>

              {bundle.tenants.length === 0 ? (
                <SurfaceCard tone="canary" shadow="none" className="text-center py-6 text-xs font-bold text-[#1E2A78]">
                  Belum ada data penyewa. Tambahkan tenant pertama menggunakan formulir di atas.
                </SurfaceCard>
              ) : (
                <div className="divide-y divide-[#111111]/15 border-2 border-[#111111] rounded-xl overflow-hidden">
                  {bundle.tenants.map((t) => (
                    <div
                      key={t.id}
                      className="p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs hover:bg-[#FDE68A]/15"
                    >
                      <div>
                        <span className="font-bold text-[#1E2A78] text-sm">{t.name}</span>
                        <div className="text-[#111111]/75 mt-0.5">
                          <span className="font-mono font-bold text-[#6B4CE6]">{t.booth_code}</span> ·{' '}
                          {t.zone} · Kategori {t.category} ·{' '}
                          <span className="font-bold">{t.is_umkm ? 'UMKM Lokal' : 'Non-UMKM'}</span>{' '}
                          · PIC: {t.owner_name}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setTenantForm({ ...t })}
                          className="font-extrabold text-[#6B4CE6] hover:underline cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmDelete({
                              title: 'Hapus Catatan Penyewa?',
                              message: `Penyewa "${t.name}" (${t.booth_code}) dan seluruh menu produk terkait akan dihapus.`,
                              onConfirm: async () => {
                                await dataService.deleteTenant(t.id);
                                await refreshBundle();
                                notify('Penyewa dihapus.');
                              },
                            })
                          }
                          className="font-extrabold text-[#FF5CA8] hover:underline cursor-pointer"
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* MODUL 4: MANAJEMEN PRODUK MAKANAN & MINUMAN */}
          {activeTab === 'products' && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display font-extrabold text-2xl text-[#1E2A78]">
                  Manajemen Produk Makanan &amp; Minuman ({bundle.products.length})
                </h2>
                <p className="text-xs text-[#111111]/70 mt-0.5">
                  Tambah atau ubah nama produk, deskripsi, harga, kategori, serta unggah gambar
                  produk ke Supabase Storage.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const targetTenantId = productForm.tenant_id || bundle.tenants[0]?.id || '';
                  if (!targetTenantId) {
                    setActionError('Tambahkan minimal 1 penyewa (tenant) terlebih dahulu.');
                    return;
                  }
                  if (Number(productForm.price) <= 0) {
                    setActionError('Harga produk harus lebih besar dari Rp0.');
                    return;
                  }
                  void runAction('save-product', async () => {
                    await dataService.upsertProduct({
                      id: productForm.id || undefined,
                      tenant_id: targetTenantId,
                      name: productForm.name.trim(),
                      category: productForm.category,
                      price: Number(productForm.price),
                      image_url: productForm.image_url.trim() || FESTIVAL_IMAGES.nasiBakar,
                      description: productForm.description.trim(),
                      is_available: productForm.is_available,
                      is_featured: productForm.is_featured,
                    });
                    setProductForm({
                      id: '',
                      tenant_id: bundle.tenants[0]?.id || '',
                      name: '',
                      category: 'Makanan',
                      price: 15000,
                      image_url: FESTIVAL_IMAGES.nasiBakar,
                      description: '',
                      is_available: true,
                      is_featured: false,
                    });
                    await refreshBundle();
                    notify('Produk makanan/minuman berhasil disimpan.');
                  });
                }}
                className={boxCls}
              >
                <input
                  required
                  placeholder="Nama Produk (mis. Nasi Bakar Teri Kemangi)"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className={fieldCls}
                />
                <select
                  required
                  aria-label="Pilih tenant pemilik produk"
                  value={productForm.tenant_id}
                  onChange={(e) => setProductForm({ ...productForm, tenant_id: e.target.value })}
                  className={fieldCls}
                >
                  {bundle.tenants.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.booth_code})
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Kategori produk"
                  value={productForm.category}
                  onChange={(e) =>
                    setProductForm({ ...productForm, category: e.target.value as FoodCategory })
                  }
                  className={fieldCls}
                >
                  <option value="Makanan">Makanan</option>
                  <option value="Minuman">Minuman</option>
                  <option value="Snack">Snack</option>
                </select>
                <input
                  required
                  type="number"
                  min={1000}
                  step={500}
                  placeholder="Harga (Rp)"
                  value={productForm.price}
                  onChange={(e) =>
                    setProductForm({ ...productForm, price: Number(e.target.value) })
                  }
                  className={fieldCls}
                />

                {/* Upload Gambar Produk + Preset + Preview */}
                <div className="sm:col-span-2 rounded-xl bg-white border-2 border-[#111111]/20 p-3.5 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#1E2A78]">
                      Gambar Produk (Unggah Berkas / Preset Lokal / URL)
                    </span>
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#56CCF2]/30 hover:bg-[#56CCF2]/50 border border-[#111111] text-xs font-extrabold cursor-pointer w-fit">
                      <Upload className="w-3.5 h-3.5" />
                      <span>
                        {uploadingField === 'product'
                          ? 'Mengunggah...'
                          : 'Unggah Gambar Produk'}
                      </span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="sr-only"
                        onChange={(e) =>
                          void handleFileUpload(e.target.files?.[0], 'products', (url) =>
                            setProductForm((prev) => ({ ...prev, image_url: url }))
                          )
                        }
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                    <div className="sm:col-span-3 aspect-[4/3] rounded-lg overflow-hidden border border-[#111111] bg-[#FDE68A]/40">
                      <SafeImage
                        src={productForm.image_url}
                        alt={productForm.name || 'Pratinjau produk'}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="sm:col-span-9 space-y-2">
                      <select
                        aria-label="Pilih foto aset lokal"
                        value={
                          IMAGE_PRESET_OPTIONS.some((o) => o.url === productForm.image_url)
                            ? productForm.image_url
                            : ''
                        }
                        onChange={(e) => {
                          if (e.target.value) {
                            setProductForm({ ...productForm, image_url: e.target.value });
                          }
                        }}
                        className={fieldCls}
                      >
                        <option value="">-- Pilih Preset Foto Makanan Asli --</option>
                        {IMAGE_PRESET_OPTIONS.map((opt) => (
                          <option key={opt.url} value={opt.url}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <input
                        required
                        placeholder="URL Gambar / Path Asset"
                        value={productForm.image_url}
                        onChange={(e) =>
                          setProductForm({ ...productForm, image_url: e.target.value })
                        }
                        className={fieldCls}
                      />
                    </div>
                  </div>
                </div>

                <textarea
                  rows={2}
                  required
                  placeholder="Deskripsi rasa, porsi, dan bahan utama produk"
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className={`sm:col-span-2 ${fieldCls}`}
                />

                <div className="sm:col-span-2 flex flex-wrap gap-5 px-1 text-xs font-bold text-[#111111]">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={productForm.is_available}
                      onChange={(e) =>
                        setProductForm({ ...productForm, is_available: e.target.checked })
                      }
                      className="accent-[#6B4CE6]"
                    />
                    <span>Tersedia di Situs Publik</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={productForm.is_featured}
                      onChange={(e) =>
                        setProductForm({ ...productForm, is_featured: e.target.checked })
                      }
                      className="accent-[#6B4CE6]"
                    />
                    <span>Tampilkan di Highlight Beranda</span>
                  </label>
                </div>

                <div className="sm:col-span-2 flex flex-wrap gap-2">
                  <button
                    type="submit"
                    disabled={busyKey === 'save-product'}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#A3E635] border-2 border-[#111111] text-[#111111] text-xs font-extrabold cursor-pointer disabled:opacity-60"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>
                      {busyKey === 'save-product'
                        ? 'Menyimpan...'
                        : productForm.id
                        ? 'Perbarui Produk'
                        : 'Simpan Produk'}
                    </span>
                  </button>
                  {productForm.id && (
                    <button
                      type="button"
                      onClick={() =>
                        setProductForm({
                          id: '',
                          tenant_id: bundle.tenants[0]?.id || '',
                          name: '',
                          category: 'Makanan',
                          price: 15000,
                          image_url: FESTIVAL_IMAGES.nasiBakar,
                          description: '',
                          is_available: true,
                          is_featured: false,
                        })
                      }
                      className="px-4 py-2 rounded-lg border-2 border-[#111111] text-xs font-bold cursor-pointer bg-white"
                    >
                      Batal Edit
                    </button>
                  )}
                </div>
              </form>

              {bundle.products.length === 0 ? (
                <SurfaceCard tone="canary" shadow="none" className="text-center py-6 text-xs font-bold text-[#1E2A78]">
                  Belum ada produk kuliner tercatat.
                </SurfaceCard>
              ) : (
                <div className="divide-y divide-[#111111]/15 border-2 border-[#111111] rounded-xl overflow-hidden">
                  {bundle.products.map((p) => {
                    const t = tenantMap.get(p.tenant_id);
                    return (
                      <div
                        key={p.id}
                        className="p-3 flex flex-wrap items-center justify-between gap-3 text-xs hover:bg-[#FDE68A]/15"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-12 h-10 rounded-lg overflow-hidden border border-[#111111] shrink-0 bg-[#FDE68A]/40">
                            <SafeImage
                              src={p.image_url}
                              alt={p.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="font-bold text-[#1E2A78] truncate">
                              {p.name}{' '}
                              {!p.is_available && (
                                <span className="text-[#FF5CA8]">(Nonaktif)</span>
                              )}
                            </div>
                            <div className="text-[#111111]/75">
                              <span className="font-mono font-extrabold text-[#6B4CE6]">
                                {formatRupiah(p.price)}
                              </span>{' '}
                              · {p.category} · {t?.name || 'Tenant'}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setProductForm({ ...p })}
                            className="font-extrabold text-[#6B4CE6] hover:underline cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDelete({
                                title: 'Hapus Produk Kuliner?',
                                message: `Menu "${p.name}" akan dihapus dari Food Finder dan People's Choice.`,
                                onConfirm: async () => {
                                  await dataService.deleteProduct(p.id);
                                  await refreshBundle();
                                  notify('Produk kuliner dihapus.');
                                },
                              })
                            }
                            className="font-extrabold text-[#FF5CA8] hover:underline cursor-pointer"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* MODUL 5: MANAJEMEN JADWAL */}
          {activeTab === 'schedules' && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display font-extrabold text-2xl text-[#1E2A78]">
                  Manajemen Jadwal 3 Hari ({bundle.schedules.length})
                </h2>
                <p className="text-xs text-[#111111]/70 mt-0.5">
                  Tambahkan aktivitas, ubah tanggal acara, jam mulai dan berakhir, lokasi,
                  deskripsi, serta tetapkan performer.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (scheduleForm.start_time >= scheduleForm.end_time) {
                    setActionError('Jam selesai harus lebih akhir daripada jam mulai.');
                    return;
                  }
                  const dayTitleMap: Record<1 | 2 | 3, string> = {
                    1: 'Hari 1: Selamat datang di MaMiMuRia',
                    2: 'Hari ke-2: Cicipi, Mainkan, dan Nikmati',
                    3: 'Hari ke-3: Perayaan Kuliner yang Agung',
                  };
                  void runAction('save-schedule', async () => {
                    await dataService.upsertSchedule({
                      id: scheduleForm.id || undefined,
                      day_number: scheduleForm.day_number,
                      day_title: dayTitleMap[scheduleForm.day_number],
                      event_date: scheduleForm.event_date,
                      start_time: scheduleForm.start_time.trim(),
                      end_time: scheduleForm.end_time.trim(),
                      title: scheduleForm.title.trim(),
                      location: scheduleForm.location.trim(),
                      description: scheduleForm.description.trim(),
                      performer_id: scheduleForm.performer_id || null,
                    });
                    setScheduleForm({
                      id: '',
                      day_number: 1,
                      day_title: 'Hari 1: Selamat datang di MaMiMuRia',
                      event_date: '2027-07-16',
                      start_time: '10:00',
                      end_time: '11:30',
                      title: '',
                      location: 'Entertainment Stage',
                      description: '',
                      performer_id: '',
                    });
                    await refreshBundle();
                    notify('Agenda jadwal acara berhasil disimpan.');
                  });
                }}
                className={boxCls}
              >
                <select
                  aria-label="Hari festival"
                  value={scheduleForm.day_number}
                  onChange={(e) => {
                    const day = Number(e.target.value) as 1 | 2 | 3;
                    const date =
                      day === 1 ? '2027-07-16' : day === 2 ? '2027-07-17' : '2027-07-18';
                    setScheduleForm({ ...scheduleForm, day_number: day, event_date: date });
                  }}
                  className={fieldCls}
                >
                  <option value={1}>Hari 1: Selamat datang di MaMiMuRia (16 Juli 2027)</option>
                  <option value={2}>Hari ke-2: Cicipi, Mainkan, dan Nikmati (17 Juli 2027)</option>
                  <option value={3}>Hari ke-3: Perayaan Kuliner yang Agung (18 Juli 2027)</option>
                </select>
                <input
                  type="date"
                  required
                  aria-label="Tanggal acara"
                  value={scheduleForm.event_date}
                  onChange={(e) => setScheduleForm({ ...scheduleForm, event_date: e.target.value })}
                  className={fieldCls}
                />
                <input
                  required
                  placeholder="Waktu Mulai (HH:MM, mis. 13:00)"
                  value={scheduleForm.start_time}
                  onChange={(e) => setScheduleForm({ ...scheduleForm, start_time: e.target.value })}
                  className={fieldCls}
                />
                <input
                  required
                  placeholder="Waktu Selesai (HH:MM, mis. 14:30)"
                  value={scheduleForm.end_time}
                  onChange={(e) => setScheduleForm({ ...scheduleForm, end_time: e.target.value })}
                  className={fieldCls}
                />
                <input
                  required
                  placeholder="Nama Kegiatan"
                  value={scheduleForm.title}
                  onChange={(e) => setScheduleForm({ ...scheduleForm, title: e.target.value })}
                  className={fieldCls}
                />
                <input
                  required
                  placeholder="Lokasi / Zona Acara"
                  value={scheduleForm.location}
                  onChange={(e) => setScheduleForm({ ...scheduleForm, location: e.target.value })}
                  className={fieldCls}
                />
                <select
                  aria-label="Performer penanggung jawab"
                  value={scheduleForm.performer_id}
                  onChange={(e) =>
                    setScheduleForm({ ...scheduleForm, performer_id: e.target.value })
                  }
                  className={`sm:col-span-2 ${fieldCls}`}
                >
                  <option value="">-- Tanpa Performer Khusus --</option>
                  {bundle.performers.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.role})
                    </option>
                  ))}
                </select>
                <textarea
                  rows={2}
                  required
                  placeholder="Deskripsi kegiatan"
                  value={scheduleForm.description}
                  onChange={(e) =>
                    setScheduleForm({ ...scheduleForm, description: e.target.value })
                  }
                  className={`sm:col-span-2 ${fieldCls}`}
                />
                <div className="sm:col-span-2 flex flex-wrap gap-2">
                  <button
                    type="submit"
                    disabled={busyKey === 'save-schedule'}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#A3E635] border-2 border-[#111111] text-[#111111] text-xs font-extrabold cursor-pointer disabled:opacity-60"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>
                      {busyKey === 'save-schedule'
                        ? 'Menyimpan...'
                        : scheduleForm.id
                        ? 'Perbarui Jadwal'
                        : 'Tambah Aktivitas'}
                    </span>
                  </button>
                  {scheduleForm.id && (
                    <button
                      type="button"
                      onClick={() =>
                        setScheduleForm({
                          id: '',
                          day_number: 1,
                          day_title: 'Hari 1: Selamat datang di MaMiMuRia',
                          event_date: '2027-07-16',
                          start_time: '10:00',
                          end_time: '11:30',
                          title: '',
                          location: 'Entertainment Stage',
                          description: '',
                          performer_id: '',
                        })
                      }
                      className="px-4 py-2 rounded-lg border-2 border-[#111111] text-xs font-bold cursor-pointer bg-white"
                    >
                      Batal Edit
                    </button>
                  )}
                </div>
              </form>

              {bundle.schedules.length === 0 ? (
                <SurfaceCard tone="canary" shadow="none" className="text-center py-6 text-xs font-bold text-[#1E2A78]">
                  Belum ada aktivitas di jadwal acara.
                </SurfaceCard>
              ) : (
                <div className="divide-y divide-[#111111]/15 border-2 border-[#111111] rounded-xl overflow-hidden">
                  {bundle.schedules.map((s) => {
                    const perf = s.performer_id ? performerMap.get(s.performer_id) : undefined;
                    return (
                      <div
                        key={s.id}
                        className="p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs hover:bg-[#FDE68A]/15"
                      >
                        <div>
                          <span className="font-mono font-extrabold text-[#6B4CE6]">
                            Hari {s.day_number} ({s.event_date}) · {s.start_time}–{s.end_time}
                          </span>
                          <div className="font-bold text-[#1E2A78] text-sm mt-0.5">{s.title}</div>
                          <div className="text-[#111111]/75">
                            Lokasi: {s.location}
                            {perf ? ` · Performer: ${perf.name}` : ''}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              setScheduleForm({ ...s, performer_id: s.performer_id || '' })
                            }
                            className="font-extrabold text-[#6B4CE6] hover:underline cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDelete({
                                title: 'Hapus Aktivitas Jadwal?',
                                message: `Aktivitas "${s.title}" (${s.event_date} ${s.start_time}–${s.end_time}) akan dihapus dari jadwal.`,
                                onConfirm: async () => {
                                  await dataService.deleteSchedule(s.id);
                                  await refreshBundle();
                                  notify('Agenda jadwal dihapus.');
                                },
                              })
                            }
                            className="font-extrabold text-[#FF5CA8] hover:underline cursor-pointer"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* MODUL 6: MANAJEMEN PEMAIN (PERFORMER) */}
          {activeTab === 'performers' && (
            <div className="space-y-5">
              <div>
                <h2 className="font-display font-extrabold text-2xl text-[#1E2A78]">
                  Manajemen Pemain / Performer ({bundle.performers.length})
                </h2>
                <p className="text-xs text-[#111111]/70 mt-0.5">
                  Tambahkan pemain, ubah biografi, unggah foto performer, dan tetapkan pemain ke
                  kegiatan jadwal festival.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void runAction('save-performer', async () => {
                    const savedPerf = await dataService.upsertPerformer({
                      id: performerForm.id || undefined,
                      name: performerForm.name.trim(),
                      role: performerForm.role.trim(),
                      genre: performerForm.genre.trim(),
                      stage: performerForm.stage.trim(),
                      bio: performerForm.bio.trim(),
                      photo_url: performerForm.photo_url.trim() || FESTIVAL_IMAGES.hero,
                      instagram_handle: performerForm.instagram_handle.trim(),
                    });

                    // Assign to selected activity schedule if chosen
                    if (performerForm.assignedScheduleId) {
                      const targetSch = bundle.schedules.find(
                        (s) => s.id === performerForm.assignedScheduleId
                      );
                      if (targetSch) {
                        await dataService.upsertSchedule({
                          ...targetSch,
                          performer_id: savedPerf.id,
                        });
                      }
                    }

                    setPerformerForm({
                      id: '',
                      name: '',
                      role: '',
                      genre: '',
                      stage: 'Entertainment Stage',
                      bio: '',
                      photo_url: FESTIVAL_IMAGES.hero,
                      instagram_handle: '',
                      assignedScheduleId: '',
                    });
                    await refreshBundle();
                    notify('Data performer berhasil disimpan.');
                  });
                }}
                className={boxCls}
              >
                <input
                  required
                  placeholder="Nama Pemain / Grup Hiburan"
                  value={performerForm.name}
                  onChange={(e) => setPerformerForm({ ...performerForm, name: e.target.value })}
                  className={fieldCls}
                />
                <input
                  required
                  placeholder="Peran (mis. Chef / Band Akustik)"
                  value={performerForm.role}
                  onChange={(e) => setPerformerForm({ ...performerForm, role: e.target.value })}
                  className={fieldCls}
                />
                <input
                  required
                  placeholder="Genre / Kategori"
                  value={performerForm.genre}
                  onChange={(e) => setPerformerForm({ ...performerForm, genre: e.target.value })}
                  className={fieldCls}
                />
                <input
                  required
                  placeholder="Panggung / Zona"
                  value={performerForm.stage}
                  onChange={(e) => setPerformerForm({ ...performerForm, stage: e.target.value })}
                  className={fieldCls}
                />
                <input
                  placeholder="Akun Instagram (mis. @band.cipete)"
                  value={performerForm.instagram_handle}
                  onChange={(e) =>
                    setPerformerForm({ ...performerForm, instagram_handle: e.target.value })
                  }
                  className={fieldCls}
                />
                <select
                  aria-label="Tetapkan ke aktivitas jadwal"
                  value={performerForm.assignedScheduleId}
                  onChange={(e) =>
                    setPerformerForm({ ...performerForm, assignedScheduleId: e.target.value })
                  }
                  className={fieldCls}
                >
                  <option value="">-- Tetapkan ke Aktivitas Jadwal (Opsional) --</option>
                  {bundle.schedules.map((sch) => (
                    <option key={sch.id} value={sch.id}>
                      Hari {sch.day_number} ({sch.start_time}) · {sch.title}
                    </option>
                  ))}
                </select>

                {/* Upload Foto Performer */}
                <div className="sm:col-span-2 rounded-xl bg-white border-2 border-[#111111]/20 p-3.5 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-[#1E2A78]">
                      Foto Performer (Unggah ke Supabase Storage / URL)
                    </span>
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#56CCF2]/30 hover:bg-[#56CCF2]/50 border border-[#111111] text-xs font-extrabold cursor-pointer w-fit">
                      <Upload className="w-3.5 h-3.5" />
                      <span>
                        {uploadingField === 'performer'
                          ? 'Mengunggah...'
                          : 'Unggah Foto Performer'}
                      </span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="sr-only"
                        onChange={(e) =>
                          void handleFileUpload(e.target.files?.[0], 'performers', (url) =>
                            setPerformerForm((prev) => ({ ...prev, photo_url: url }))
                          )
                        }
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                    <div className="sm:col-span-3 aspect-[4/3] rounded-lg overflow-hidden border border-[#111111] bg-[#FDE68A]/40">
                      <SafeImage
                        src={performerForm.photo_url}
                        alt={performerForm.name || 'Pratinjau performer'}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="sm:col-span-9 space-y-2">
                      <input
                        placeholder="URL Foto / Path Asset"
                        value={performerForm.photo_url}
                        onChange={(e) =>
                          setPerformerForm({ ...performerForm, photo_url: e.target.value })
                        }
                        className={fieldCls}
                      />
                    </div>
                  </div>
                </div>

                <textarea
                  rows={2}
                  required
                  placeholder="Biografi singkat performer"
                  value={performerForm.bio}
                  onChange={(e) => setPerformerForm({ ...performerForm, bio: e.target.value })}
                  className={`sm:col-span-2 ${fieldCls}`}
                />
                <div className="sm:col-span-2 flex flex-wrap gap-2">
                  <button
                    type="submit"
                    disabled={busyKey === 'save-performer'}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#A3E635] border-2 border-[#111111] text-[#111111] text-xs font-extrabold cursor-pointer disabled:opacity-60"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>
                      {busyKey === 'save-performer'
                        ? 'Menyimpan...'
                        : performerForm.id
                        ? 'Perbarui Performer'
                        : 'Simpan Performer'}
                    </span>
                  </button>
                  {performerForm.id && (
                    <button
                      type="button"
                      onClick={() =>
                        setPerformerForm({
                          id: '',
                          name: '',
                          role: '',
                          genre: '',
                          stage: 'Entertainment Stage',
                          bio: '',
                          photo_url: FESTIVAL_IMAGES.hero,
                          instagram_handle: '',
                          assignedScheduleId: '',
                        })
                      }
                      className="px-4 py-2 rounded-lg border-2 border-[#111111] text-xs font-bold cursor-pointer bg-white"
                    >
                      Batal Edit
                    </button>
                  )}
                </div>
              </form>

              {bundle.performers.length === 0 ? (
                <SurfaceCard tone="canary" shadow="none" className="text-center py-6 text-xs font-bold text-[#1E2A78]">
                  Belum ada data performer.
                </SurfaceCard>
              ) : (
                <div className="divide-y divide-[#111111]/15 border-2 border-[#111111] rounded-xl overflow-hidden">
                  {bundle.performers.map((p) => {
                    const assignedActivities = bundle.schedules.filter(
                      (s) => s.performer_id === p.id
                    );
                    return (
                      <div
                        key={p.id}
                        className="p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs hover:bg-[#FDE68A]/15"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-12 h-10 rounded-lg overflow-hidden border border-[#111111] shrink-0 bg-[#FF85C0]/20">
                            <SafeImage
                              src={p.photo_url || FESTIVAL_IMAGES.hero}
                              alt={p.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="font-bold text-[#1E2A78] text-sm">{p.name}</div>
                            <div className="text-[#111111]/75">
                              {p.role} · {p.genre} · {p.stage}
                            </div>
                            <div className="text-[11px] font-bold text-[#6B4CE6] mt-0.5">
                              {assignedActivities.length > 0
                                ? `Aktivitas: ${assignedActivities
                                    .map((a) => `H${a.day_number} ${a.title}`)
                                    .join(', ')}`
                                : 'Belum ditetapkan ke jadwal aktivitas'}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              setPerformerForm({
                                ...p,
                                photo_url: p.photo_url || FESTIVAL_IMAGES.hero,
                                assignedScheduleId: assignedActivities[0]?.id || '',
                              })
                            }
                            className="font-extrabold text-[#6B4CE6] hover:underline cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDelete({
                                title: 'Hapus Performer?',
                                message: `Performer "${p.name}" akan dihapus. Jadwal terkait tidak ikut terhapus, hanya tautan performer-nya dilepas.`,
                                onConfirm: async () => {
                                  await dataService.deletePerformer(p.id);
                                  await refreshBundle();
                                  notify('Performer dihapus.');
                                },
                              })
                            }
                            className="font-extrabold text-[#FF5CA8] hover:underline cursor-pointer"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* MODUL 7: GALERI & MANAJEMEN BERITA */}
          {activeTab === 'content' && (
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="font-display font-extrabold text-xl text-[#1E2A78]">
                  Kelola Berita &amp; Pengumuman ({bundle.news.length})
                </h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void runAction('save-news', async () => {
                      await dataService.upsertNews({
                        id: newsForm.id || undefined,
                        title: newsForm.title.trim(),
                        category: newsForm.category.trim(),
                        summary: newsForm.summary.trim(),
                        content: newsForm.content.trim(),
                        published_at: newsForm.published_at,
                        is_published: newsForm.is_published,
                      });
                      setNewsForm({
                        id: '',
                        title: '',
                        category: 'Pengumuman',
                        summary: '',
                        content: '',
                        published_at: '2026-12-07',
                        is_published: true,
                      });
                      await refreshBundle();
                      notify('Artikel berita disimpan.');
                    });
                  }}
                  className={boxCls}
                >
                  <input
                    required
                    placeholder="Judul Berita"
                    value={newsForm.title}
                    onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                    className={`sm:col-span-2 ${fieldCls}`}
                  />
                  <input
                    required
                    placeholder="Kategori (Pengumuman/UMKM)"
                    value={newsForm.category}
                    onChange={(e) => setNewsForm({ ...newsForm, category: e.target.value })}
                    className={fieldCls}
                  />
                  <input
                    type="date"
                    required
                    value={newsForm.published_at}
                    onChange={(e) => setNewsForm({ ...newsForm, published_at: e.target.value })}
                    className={fieldCls}
                  />
                  <input
                    required
                    placeholder="Ringkasan singkat"
                    value={newsForm.summary}
                    onChange={(e) => setNewsForm({ ...newsForm, summary: e.target.value })}
                    className={`sm:col-span-2 ${fieldCls}`}
                  />
                  <textarea
                    required
                    rows={3}
                    placeholder="Isi berita lengkap"
                    value={newsForm.content}
                    onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })}
                    className={`sm:col-span-2 ${fieldCls}`}
                  />
                  <label className="sm:col-span-2 flex items-center gap-2 text-xs font-bold text-[#111111] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newsForm.is_published}
                      onChange={(e) =>
                        setNewsForm({ ...newsForm, is_published: e.target.checked })
                      }
                      className="accent-[#6B4CE6]"
                    />
                    <span>Terbitkan di Halaman Galeri &amp; Berita</span>
                  </label>
                  <div className="sm:col-span-2 flex gap-2">
                    <button
                      type="submit"
                      disabled={busyKey === 'save-news'}
                      className="px-4 py-2 rounded-lg bg-[#A3E635] border-2 border-[#111111] text-[#111111] text-xs font-extrabold cursor-pointer disabled:opacity-60"
                    >
                      {busyKey === 'save-news'
                        ? 'Menyimpan...'
                        : newsForm.id
                        ? 'Perbarui Berita'
                        : 'Terbitkan Berita'}
                    </button>
                    {newsForm.id && (
                      <button
                        type="button"
                        onClick={() =>
                          setNewsForm({
                            id: '',
                            title: '',
                            category: 'Pengumuman',
                            summary: '',
                            content: '',
                            published_at: '2026-12-07',
                            is_published: true,
                          })
                        }
                        className="px-4 py-2 rounded-lg border-2 border-[#111111] text-xs font-bold cursor-pointer bg-white"
                      >
                        Batal Edit
                      </button>
                    )}
                  </div>
                </form>

                {bundle.news.length === 0 ? (
                  <SurfaceCard tone="canary" shadow="none" className="text-center py-6 text-xs font-bold text-[#1E2A78]">
                    Belum ada berita terdaftar.
                  </SurfaceCard>
                ) : (
                  <div className="divide-y divide-[#111111]/15 border-2 border-[#111111] rounded-xl overflow-hidden">
                    {bundle.news.map((n) => (
                      <div key={n.id} className="p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                        <div className="min-w-0">
                          <span className="font-bold text-[#1E2A78]">{n.title}</span>
                          <span className="text-[#111111]/70 ml-2">
                            {n.category} · {n.published_at} ·{' '}
                            {n.is_published ? 'Terbit' : 'Draf'}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <button
                            type="button"
                            onClick={() => setNewsForm({ ...n })}
                            className="font-extrabold text-[#6B4CE6] cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDelete({
                                title: 'Hapus Artikel Berita?',
                                message: `Berita "${n.title}" akan dihapus dari situs publik.`,
                                onConfirm: async () => {
                                  await dataService.deleteNews(n.id);
                                  await refreshBundle();
                                  notify('Berita dihapus.');
                                },
                              })
                            }
                            className="font-extrabold text-[#FF5CA8] cursor-pointer"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-4 pt-6 border-t-2 border-[#111111]/15">
                <h2 className="font-display font-extrabold text-xl text-[#1E2A78] flex items-center gap-2">
                  <ImageIcon className="w-5 h-5 text-[#6B4CE6]" />
                  <span>Kelola Galeri Foto ({bundle.gallery.length})</span>
                </h2>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void runAction('save-gallery', async () => {
                      await dataService.upsertGallery({
                        id: galleryForm.id || undefined,
                        title: galleryForm.title.trim(),
                        category: galleryForm.category.trim(),
                        caption: galleryForm.caption.trim(),
                        image_url: galleryForm.image_url.trim() || FESTIVAL_IMAGES.hero,
                        taken_date: galleryForm.taken_date.trim() || '2027',
                      });
                      setGalleryForm({
                        id: '',
                        title: '',
                        category: 'Kuliner',
                        caption: '',
                        image_url: FESTIVAL_IMAGES.hero,
                        taken_date: '2027',
                      });
                      await refreshBundle();
                      notify('Foto galeri disimpan.');
                    });
                  }}
                  className={boxCls}
                >
                  <input
                    required
                    placeholder="Judul Foto"
                    value={galleryForm.title}
                    onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                    className={fieldCls}
                  />
                  <input
                    required
                    placeholder="Kategori (Kuliner / Venue / Hiburan)"
                    value={galleryForm.category}
                    onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                    className={fieldCls}
                  />

                  {/* Upload Foto Galeri */}
                  <div className="sm:col-span-2 rounded-xl bg-white border-2 border-[#111111]/20 p-3.5 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#1E2A78]">
                        Gambar Galeri (Unggah Berkas / Preset Lokal / URL)
                      </span>
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#56CCF2]/30 hover:bg-[#56CCF2]/50 border border-[#111111] text-xs font-extrabold cursor-pointer w-fit">
                        <Upload className="w-3.5 h-3.5" />
                        <span>
                          {uploadingField === 'gallery'
                            ? 'Mengunggah...'
                            : 'Unggah Gambar Galeri'}
                        </span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="sr-only"
                          onChange={(e) =>
                            void handleFileUpload(e.target.files?.[0], 'gallery', (url) =>
                              setGalleryForm((prev) => ({ ...prev, image_url: url }))
                            )
                          }
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                      <div className="sm:col-span-3 aspect-[4/3] rounded-lg overflow-hidden border border-[#111111] bg-[#FDE68A]/40">
                        <SafeImage
                          src={galleryForm.image_url}
                          alt={galleryForm.title || 'Pratinjau galeri'}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="sm:col-span-9 space-y-2">
                        <select
                          aria-label="Pilih foto galeri lokal"
                          value={
                            IMAGE_PRESET_OPTIONS.some((o) => o.url === galleryForm.image_url)
                              ? galleryForm.image_url
                              : ''
                          }
                          onChange={(e) => {
                            if (e.target.value) {
                              setGalleryForm({ ...galleryForm, image_url: e.target.value });
                            }
                          }}
                          className={fieldCls}
                        >
                          <option value="">-- Pilih Preset Foto Asli --</option>
                          {IMAGE_PRESET_OPTIONS.map((opt) => (
                            <option key={opt.url} value={opt.url}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        <input
                          required
                          placeholder="URL Gambar / Path Asset"
                          value={galleryForm.image_url}
                          onChange={(e) =>
                            setGalleryForm({ ...galleryForm, image_url: e.target.value })
                          }
                          className={fieldCls}
                        />
                      </div>
                    </div>
                  </div>

                  <input
                    placeholder="Tanggal / Tahun (mis. 2027)"
                    value={galleryForm.taken_date}
                    onChange={(e) =>
                      setGalleryForm({ ...galleryForm, taken_date: e.target.value })
                    }
                    className={fieldCls}
                  />
                  <input
                    placeholder="Keterangan foto"
                    value={galleryForm.caption}
                    onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })}
                    className={fieldCls}
                  />
                  <div className="sm:col-span-2 flex gap-2">
                    <button
                      type="submit"
                      disabled={busyKey === 'save-gallery'}
                      className="px-4 py-2 rounded-lg bg-[#A3E635] border-2 border-[#111111] text-[#111111] text-xs font-extrabold cursor-pointer disabled:opacity-60"
                    >
                      {busyKey === 'save-gallery'
                        ? 'Menyimpan...'
                        : galleryForm.id
                        ? 'Perbarui Foto'
                        : 'Tambah Foto'}
                    </button>
                    {galleryForm.id && (
                      <button
                        type="button"
                        onClick={() =>
                          setGalleryForm({
                            id: '',
                            title: '',
                            category: 'Kuliner',
                            caption: '',
                            image_url: FESTIVAL_IMAGES.hero,
                            taken_date: '2027',
                          })
                        }
                        className="px-4 py-2 rounded-lg border-2 border-[#111111] text-xs font-bold cursor-pointer bg-white"
                      >
                        Batal Edit
                      </button>
                    )}
                  </div>
                </form>

                {bundle.gallery.length === 0 ? (
                  <SurfaceCard tone="canary" shadow="none" className="text-center py-6 text-xs font-bold text-[#1E2A78]">
                    Belum ada foto di galeri.
                  </SurfaceCard>
                ) : (
                  <div className="divide-y divide-[#111111]/15 border-2 border-[#111111] rounded-xl overflow-hidden">
                    {bundle.gallery.map((g) => (
                      <div key={g.id} className="p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-12 h-10 rounded-lg overflow-hidden border border-[#111111] shrink-0 bg-[#FDE68A]/40">
                            <SafeImage
                              src={g.image_url}
                              alt={g.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <span className="font-bold text-[#1E2A78]">{g.title}</span>
                            <div className="text-[#111111]/70">
                              {g.category} · {g.taken_date}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <button
                            type="button"
                            onClick={() => setGalleryForm({ ...g })}
                            className="font-extrabold text-[#6B4CE6] cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDelete({
                                title: 'Hapus Foto Galeri?',
                                message: `Foto "${g.title}" akan dihapus dari galeri publik.`,
                                onConfirm: async () => {
                                  await dataService.deleteGallery(g.id);
                                  await refreshBundle();
                                  notify('Foto dihapus dari galeri.');
                                },
                              })
                            }
                            className="font-extrabold text-[#FF5CA8] cursor-pointer"
                          >
                            Hapus
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* MODUL 8: MANAJEMEN PEMUNGUTAN SUARA */}
          {activeTab === 'votes' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display font-extrabold text-2xl text-[#1E2A78]">
                    Manajemen Pemungutan Suara &amp; Popularitas Makanan
                  </h2>
                  <p className="text-xs text-[#111111]/75 mt-0.5">
                    Total suara masuk: <strong className="font-mono">{totalVotes}</strong> suara
                    terverifikasi.
                  </p>
                </div>
                <FestivalButton
                  variant="outline"
                  size="sm"
                  onClick={async () => {
                    await refreshBundle();
                    notify('Statistik pemungutan suara diperbarui.');
                  }}
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Segarkan Statistik</span>
                </FestivalButton>
              </div>

              {sortedVotes.length === 0 ? (
                <SurfaceCard tone="canary" shadow="none" className="text-center py-8 text-xs font-bold text-[#1E2A78]">
                  Belum ada produk nominasi untuk dihitung suaranya.
                </SurfaceCard>
              ) : (
                <div className="divide-y divide-[#111111]/15 border-2 border-[#111111] rounded-xl overflow-hidden">
                  {sortedVotes.map((row, idx) => {
                    const sharePct =
                      totalVotes > 0 ? Math.round((row.votes / totalVotes) * 100) : 0;
                    const barWidth = Math.round((row.votes / Math.max(topVoteCount, 1)) * 100);
                    return (
                      <div key={row.product.id} className="p-4 space-y-2">
                        <div className="flex items-center justify-between gap-3 text-sm">
                          <div className="min-w-0">
                            <span className="font-mono font-extrabold text-[#6B4CE6] mr-2.5">
                              #{idx + 1}
                            </span>
                            <span className="font-bold text-[#1E2A78]">{row.product.name}</span>
                            <span className="text-xs text-[#111111]/70 ml-2">
                              {row.tenant?.name || 'Tenant'} · {formatRupiah(row.product.price)}
                            </span>
                          </div>
                          <span className="font-mono font-extrabold text-xs text-[#111111] bg-[#A3E635] px-2.5 py-1 rounded border border-[#111111] tabular-nums shrink-0">
                            {row.votes} suara ({sharePct}%)
                          </span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-[#FDE68A]/45 border border-[#111111]/20 overflow-hidden">
                          <div
                            className="h-full bg-[#6B4CE6] transition-all duration-300"
                            style={{ width: `${barWidth}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* MODUL 9: SPONSOR & MITRA */}
          {activeTab === 'sponsors' && (
            <div className="space-y-5">
              <h2 className="font-display font-extrabold text-xl text-[#1E2A78]">
                Kelola Sponsor &amp; Mitra ({bundle.sponsors.length})
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void runAction('save-sponsor', async () => {
                    await dataService.upsertSponsor({
                      id: sponsorForm.id || undefined,
                      name: sponsorForm.name.trim(),
                      tier: sponsorForm.tier,
                      website: sponsorForm.website.trim(),
                      description: sponsorForm.description.trim(),
                      is_sample: sponsorForm.is_sample,
                    });
                    setSponsorForm({
                      id: '',
                      name: '',
                      tier: 'Official Partner',
                      website: '',
                      description: '',
                      is_sample: false,
                    });
                    await refreshBundle();
                    notify('Data sponsor berhasil disimpan.');
                  });
                }}
                className={boxCls}
              >
                <input
                  required
                  placeholder="Nama Sponsor / Mitra"
                  value={sponsorForm.name}
                  onChange={(e) => setSponsorForm({ ...sponsorForm, name: e.target.value })}
                  className={fieldCls}
                />
                <select
                  aria-label="Tingkatan sponsor"
                  value={sponsorForm.tier}
                  onChange={(e) =>
                    setSponsorForm({ ...sponsorForm, tier: e.target.value as SponsorTier })
                  }
                  className={fieldCls}
                >
                  <option value="Main Sponsor">Main Sponsor</option>
                  <option value="Official Partner">Official Partner</option>
                  <option value="UMKM Supporter">UMKM Supporter</option>
                  <option value="Media Partner">Media Partner</option>
                </select>
                <input
                  placeholder="Deskripsi kemitraan"
                  value={sponsorForm.description}
                  onChange={(e) => setSponsorForm({ ...sponsorForm, description: e.target.value })}
                  className={`sm:col-span-2 ${fieldCls}`}
                />
                <label className="flex items-center gap-2 text-xs font-bold text-[#111111]">
                  <input
                    type="checkbox"
                    checked={sponsorForm.is_sample}
                    onChange={(e) => setSponsorForm({ ...sponsorForm, is_sample: e.target.checked })}
                    className="accent-[#6B4CE6]"
                  />
                  <span>Tandai sebagai Slot Terbuka (Belum Full Slot)</span>
                </label>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={busyKey === 'save-sponsor'}
                    className="w-fit px-4 py-2 rounded-lg bg-[#A3E635] border-2 border-[#111111] text-[#111111] text-xs font-extrabold cursor-pointer disabled:opacity-60"
                  >
                    {busyKey === 'save-sponsor'
                      ? 'Menyimpan...'
                      : sponsorForm.id
                      ? 'Perbarui Sponsor'
                      : 'Simpan Sponsor'}
                  </button>
                  {sponsorForm.id && (
                    <button
                      type="button"
                      onClick={() =>
                        setSponsorForm({
                          id: '',
                          name: '',
                          tier: 'Official Partner',
                          website: '',
                          description: '',
                          is_sample: false,
                        })
                      }
                      className="px-4 py-2 rounded-lg border-2 border-[#111111] text-xs font-bold cursor-pointer bg-white"
                    >
                      Batal Edit
                    </button>
                  )}
                </div>
              </form>

              <div className="divide-y divide-[#111111]/15 border-2 border-[#111111] rounded-xl overflow-hidden">
                {bundle.sponsors.map((s) => (
                  <div key={s.id} className="p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="min-w-0">
                      <span className="font-bold text-[#1E2A78]">{s.name}</span>
                      <span className="text-[#6B4CE6] font-bold ml-2">{s.tier}</span>
                      <span className="ml-2 inline-block px-2 py-0.5 rounded bg-[#A3E635] border border-[#111111] font-extrabold text-[10px] text-[#111111]">
                        {s.is_sample ? 'Slot Terbuka' : 'Full Slot'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => setSponsorForm({ ...s })}
                        className="font-extrabold text-[#6B4CE6] cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmDelete({
                            title: 'Hapus Sponsor?',
                            message: `Data sponsor "${s.name}" akan dihapus.`,
                            onConfirm: async () => {
                              await dataService.deleteSponsor(s.id);
                              await refreshBundle();
                              notify('Sponsor dihapus.');
                            },
                          })
                        }
                        className="font-extrabold text-[#FF5CA8] cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MODUL 10: CMS ACARA 13 BAGIAN */}
          {activeTab === 'settings' && (
            <div className="space-y-8">
              <AdminPlanningCmsEditor
                settings={settingsForm}
                onSave={async (updated) => {
                  await runAction('save-cms', async () => {
                    const saved = await dataService.saveEventSettings(updated);
                    setSettingsForm(saved);
                    await refreshBundle();
                    notify('Seluruh informasi & perencanaan acara (13 bagian CMS) berhasil disimpan.');
                  });
                }}
              />

              <div className="rounded-xl bg-[#56CCF2]/15 border-2 border-[#111111] p-5 space-y-2 text-xs text-[#111111]">
                <h3 className="font-display font-extrabold text-sm text-[#1E2A78]">
                  Panduan Koneksi Supabase
                </h3>
                <p>
                  1. Buat proyek di Supabase dan jalankan skrip{' '}
                  <span className="font-mono font-bold">supabase/schema.sql</span> pada SQL Editor.
                </p>
                <p>
                  2. Tambahkan user admin di Authentication → Users, lalu daftarkan UUID-nya ke
                  tabel <span className="font-mono font-bold">public.admin_users</span>.
                </p>
                <p>
                  3. Isi <span className="font-mono font-bold">VITE_SUPABASE_URL</span> dan{' '}
                  <span className="font-mono font-bold">VITE_SUPABASE_ANON_KEY</span> di environment
                  variables hosting atau file <span className="font-mono font-bold">.env</span> lokal
                  (jangan pernah menaruh service role key di frontend).
                </p>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Modal Detail Peserta + Admin Food Passport Check-In Manager */}
      <ModalDialog
        open={Boolean(selectedReg)}
        onClose={() => setSelectedReg(null)}
        eyebrow="Detail Pendaftaran & Check-In Paspor Makanan"
        title={selectedReg ? `${selectedReg.full_name} (${selectedReg.registration_code})` : ''}
        maxWidth="max-w-2xl"
      >
        {selectedReg && (
          <div className="space-y-5 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-[#FDE68A]/35 border-2 border-[#111111] p-4">
              <div>
                <div className="text-xs text-[#111111]/70">Alamat Surel</div>
                <div className="font-bold text-[#1E2A78]">{selectedReg.email}</div>
              </div>
              <div>
                <div className="text-xs text-[#111111]/70">Nomor Telepon</div>
                <div className="font-mono font-bold text-[#1E2A78]">{selectedReg.phone}</div>
              </div>
              <div>
                <div className="text-xs text-[#111111]/70">Lembaga / Instansi</div>
                <div className="font-bold text-[#1E2A78]">{selectedReg.institution}</div>
              </div>
              <div>
                <div className="text-xs text-[#111111]/70">Kota Asal</div>
                <div className="font-bold text-[#1E2A78]">{selectedReg.city}</div>
              </div>
              <div>
                <div className="text-xs text-[#111111]/70">Kategori Peserta</div>
                <div className="font-bold text-[#6B4CE6]">{selectedReg.participant_category}</div>
              </div>
              <div>
                <div className="text-xs text-[#111111]/70">Kategori Tiket</div>
                <div className="font-bold text-[#1E2A78]">{selectedReg.ticket_category}</div>
              </div>
              <div className="sm:col-span-2">
                <div className="text-xs text-[#111111]/70">Tanggal Kehadiran</div>
                <div className="font-bold text-[#1E2A78]">{selectedReg.visit_day}</div>
              </div>
              <div>
                <div className="text-xs text-[#111111]/70">Status</div>
                <div className="font-bold text-[#111111]">{selectedReg.status}</div>
              </div>
              <div>
                <div className="text-xs text-[#111111]/70">Perjanjian Tata Tertib</div>
                <div className="font-bold text-[#111111]">
                  {selectedReg.agreed_terms ? 'Disetujui' : 'Belum'}
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs font-extrabold text-[#111111]/70 mb-1">Catatan Peserta</div>
              <p className="rounded-xl bg-[#56CCF2]/15 border border-[#111111]/25 p-3 text-xs text-[#111111]">
                {selectedReg.notes || 'Tidak ada catatan tambahan.'}
              </p>
            </div>

            {/* Admin Controlled Food Passport Zone Check-In */}
            <div className="rounded-xl bg-[#56CCF2]/15 border-2 border-[#111111] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display font-extrabold text-sm text-[#1E2A78] flex items-center gap-2">
                  <Stamp className="w-4 h-4 text-[#6B4CE6]" />
                  <span>Check-In Paspor Makanan (5 Zona Resmi)</span>
                </h3>
                <span className="font-mono text-xs font-extrabold text-[#1E2A78] bg-[#A3E635] px-2 py-0.5 rounded border border-[#111111]">
                  {regStamps.length} / {FESTIVAL_ZONES.length} Cap
                </span>
              </div>

              <input
                type="text"
                value={stampNote}
                onChange={(e) => setStampNote(e.target.value)}
                placeholder="Catatan petugas check-in (opsional, mis. Booth FM-01)"
                className={fieldCls}
              />

              {stampsLoading ? (
                <p className="text-xs font-bold text-[#1E2A78]">Memuat status cap zona...</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {FESTIVAL_ZONES.map((z) => {
                    const existing = regStamps.find((s) => s.zone === z.name);
                    return (
                      <div
                        key={z.id}
                        className={`rounded-lg border border-[#111111] p-2.5 flex items-center justify-between gap-2 text-xs ${
                          existing ? 'bg-[#A3E635]/35' : 'bg-white'
                        }`}
                      >
                        <div>
                          <div className="font-bold text-[#1E2A78]">{z.name}</div>
                          <div className="font-mono text-[10px] text-[#111111]/70">{z.code}</div>
                        </div>
                        {existing ? (
                          <button
                            type="button"
                            disabled={stampActionBusy}
                            onClick={async () => {
                              setStampActionBusy(true);
                              try {
                                await dataService.revokePassportStamp(existing.id);
                                await loadStampsForRegistration(selectedReg.id);
                                notify(`Cap ${z.name} dibatalkan.`);
                              } catch (err) {
                                setActionError(
                                  err instanceof Error ? err.message : 'Gagal mencabut cap.'
                                );
                              } finally {
                                setStampActionBusy(false);
                              }
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#1E2A78] text-[#FFE600] font-extrabold cursor-pointer disabled:opacity-50"
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Cabut</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={stampActionBusy}
                            onClick={async () => {
                              setStampActionBusy(true);
                              try {
                                await dataService.grantPassportStamp(
                                  selectedReg.id,
                                  z.name,
                                  authenticatedEmail || 'admin',
                                  stampNote
                                );
                                await loadStampsForRegistration(selectedReg.id);
                                notify(`Cap ${z.name} berhasil dicatat.`);
                              } catch (err) {
                                setActionError(
                                  err instanceof Error ? err.message : 'Gagal mencatat cap.'
                                );
                              } finally {
                                setStampActionBusy(false);
                              }
                            }}
                            className="px-2.5 py-1 rounded-md bg-[#FFE600] hover:bg-[#FF85C0] border border-[#111111] text-[#111111] font-extrabold cursor-pointer disabled:opacity-50"
                          >
                            Catat Cap
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="text-[11px] font-mono text-[#111111]/65">
              Terdaftar pada: {new Date(selectedReg.created_at).toLocaleString('id-ID')}
            </div>
          </div>
        )}
      </ModalDialog>

      {/* Reusable Delete Confirmation Dialog */}
      <ModalDialog
        open={Boolean(confirmDelete)}
        onClose={() => !deleteBusy && setConfirmDelete(null)}
        eyebrow="Konfirmasi Penghapusan"
        title={confirmDelete?.title || 'Konfirmasi'}
        maxWidth="max-w-md"
      >
        {confirmDelete && (
          <div className="space-y-4">
            <p className="text-sm text-[#111111]/85 leading-relaxed">{confirmDelete.message}</p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <FestivalButton
                type="button"
                variant="outline"
                size="sm"
                disabled={deleteBusy}
                onClick={() => setConfirmDelete(null)}
              >
                Batal
              </FestivalButton>
              <FestivalButton
                type="button"
                variant="primary"
                size="sm"
                disabled={deleteBusy}
                onClick={async () => {
                  setDeleteBusy(true);
                  setActionError(null);
                  try {
                    await confirmDelete.onConfirm();
                    setConfirmDelete(null);
                  } catch (err) {
                    setActionError(
                      err instanceof Error ? err.message : 'Gagal menghapus data.'
                    );
                    setConfirmDelete(null);
                  } finally {
                    setDeleteBusy(false);
                  }
                }}
              >
                {deleteBusy ? 'Menghapus...' : 'Ya, Hapus Permanen'}
              </FestivalButton>
            </div>
          </div>
        )}
      </ModalDialog>
    </main>
  );
}
