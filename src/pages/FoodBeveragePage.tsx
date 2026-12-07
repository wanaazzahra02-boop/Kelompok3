import { Heart, Mail, Search, Store, Ticket, Trophy, UtensilsCrossed } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import {
  FestivalButton,
  FormField,
  INPUT_BASE_CLS,
  ModalDialog,
  StatusBanner,
  SurfaceCard,
} from '../components/ui/DesignSystem';
import { formatRupiah, useFestival } from '../context/FestivalContext';
import { dataService } from '../lib/dataService';
import { isSupabaseConfigured } from '../lib/supabase';
import type { FestivalZone, FoodCategory } from '../types/festival';

type PriceRangeFilter = 'all' | 'under15' | 'under20' | '20to35' | 'over35';

export function FoodBeveragePage() {
  const { bundle, loading, votedProductId, markVotedProduct, refreshBundle } = useFestival();
  const { products, tenants, voteSummary } = bundle;

  const [viewMode, setViewMode] = useState<'menu' | 'tenants'>('menu');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'Semua' | FoodCategory>('Semua');
  const [zone, setZone] = useState<'Semua' | FestivalZone>('Semua');
  const [priceRange, setPriceRange] = useState<PriceRangeFilter>('all');

  // Verified Vote Modal state
  const [voteModalProductId, setVoteModalProductId] = useState<string | null>(null);
  const [verificationType, setVerificationType] = useState<'email' | 'ticket'>('email');
  const [verificationValue, setVerificationValue] = useState('');
  const [voterDisplayName, setVoterDisplayName] = useState('');
  const [voteModalError, setVoteModalError] = useState<string | null>(null);
  const [voteSubmitting, setVoteSubmitting] = useState(false);
  const [voteFeedback, setVoteFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const tenantMap = useMemo(() => new Map(tenants.map((t) => [t.id, t])), [tenants]);
  const productMap = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
  const voteCountMap = useMemo(
    () => new Map(voteSummary.map((v) => [v.product_id, v.total_votes])),
    [voteSummary]
  );

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (!p.is_available) return false;
      const tenant = tenantMap.get(p.tenant_id);
      if (category !== 'Semua' && p.category !== category) return false;
      if (zone !== 'Semua' && tenant?.zone !== zone) return false;
      if (priceRange === 'under15' && p.price >= 15000) return false;
      if (priceRange === 'under20' && p.price >= 20000) return false;
      if (priceRange === '20to35' && (p.price < 20000 || p.price > 35000)) return false;
      if (priceRange === 'over35' && p.price <= 35000) return false;
      if (q) {
        const hay = `${p.name} ${p.description} ${tenant?.name || ''} ${tenant?.zone || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, tenantMap, search, category, zone, priceRange]);

  const filteredTenants = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tenants.filter((t) => {
      if (category !== 'Semua' && t.category !== category) return false;
      if (zone !== 'Semua' && t.zone !== zone) return false;
      if (q) {
        const hay = `${t.name} ${t.description} ${t.booth_code} ${t.zone}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [tenants, search, category, zone]);

  const topVotedLeaderboard = useMemo(() => {
    return [...products]
      .map((p) => ({
        product: p,
        tenant: tenantMap.get(p.tenant_id),
        votes: voteCountMap.get(p.id) || 0,
      }))
      .sort((a, b) => b.votes - a.votes)
      .slice(0, 3);
  }, [products, tenantMap, voteCountMap]);

  const openVoteModal = (productId: string) => {
    setVoteFeedback(null);
    setVoteModalError(null);
    setVerificationValue('');
    setVoterDisplayName('');
    setVoteModalProductId(productId);
  };

  const handleConfirmVote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!voteModalProductId) return;
    setVoteModalError(null);

    const raw = verificationValue.trim();
    if (verificationType === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.toLowerCase())) {
        setVoteModalError('Masukkan alamat surel aktif yang valid (contoh: nama@email.com).');
        return;
      }
    } else {
      if (!/^MMF27-[A-Z0-9]{4,8}$/.test(raw.toUpperCase())) {
        setVoteModalError(
          'Masukkan kode tiket terdaftar yang valid dengan format MMF27-XXXXX.'
        );
        return;
      }
    }

    setVoteSubmitting(true);
    try {
      const res = await dataService.submitVote(
        voteModalProductId,
        verificationType,
        raw,
        voterDisplayName
      );

      if (!res.ok) {
        setVoteModalError(res.error || 'Gagal mengirim suara.');
        return;
      }

      markVotedProduct(voteModalProductId);
      setVoteModalProductId(null);
      setVerificationValue('');
      setVoterDisplayName('');
      setVoteFeedback({
        type: 'success',
        message:
          'Terima kasih! Suara People’s Favorite Food Anda telah tercatat secara terverifikasi (1 suara per identitas/perangkat).',
      });
      await refreshBundle();
    } catch (err) {
      setVoteModalError(err instanceof Error ? err.message : 'Terjadi kesalahan saat voting.');
    } finally {
      setVoteSubmitting(false);
    }
  };

  const resetFilters = () => {
    setSearch('');
    setCategory('Semua');
    setZone('Semua');
    setPriceRange('all');
  };

  const activeVoteProduct = voteModalProductId ? productMap.get(voteModalProductId) : null;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      {/* Header & People's Choice Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#6B4CE6]">
            MaMiMuRia Food Finder &amp; People’s Favorite Food
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#1E2A78] tracking-tight">
            Makanan, Minuman &amp; Direktori Tenant
          </h1>
          <p className="text-base text-[#111111]/85 max-w-2xl text-justify">
            {bundle.settings.planning_content.tenant_policy_summary} Seluruh tenant &amp; produk
            awal bertanda [Contoh].
          </p>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#F7D046] to-[#FDE68A] border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 className="font-display font-extrabold text-base text-[#111111] flex items-center gap-2">
              <Trophy className="w-4 h-4 text-[#1E2A78] shrink-0" />
              <span>Klasemen Sementara Makanan Favorit</span>
            </h2>
            <span className="text-xs font-extrabold text-[#1E2A78]">1 suara terverifikasi</span>
          </div>
          {topVotedLeaderboard.length === 0 ? (
            <div className="rounded-xl bg-white border-2 border-[#111111] p-4 text-xs font-bold text-[#1E2A78] text-center">
              Belum ada produk nominasi yang tersedia.
            </div>
          ) : (
            <div className="space-y-2.5">
              {topVotedLeaderboard.map((item, idx) => (
                <div
                  key={item.product.id}
                  className="flex items-center justify-between gap-3 text-sm bg-white rounded-xl px-3.5 py-2.5 border-2 border-[#111111]"
                >
                  <div className="min-w-0 flex items-center gap-2">
                    <span className="font-mono font-extrabold text-[#6B4CE6] shrink-0">#{idx + 1}</span>
                    <span className="font-bold text-[#111111] truncate">{item.product.name}</span>
                  </div>
                  <span className="font-mono font-extrabold text-xs text-[#1E2A78] bg-[#A3E635] px-2 py-0.5 rounded border border-[#111111] tabular-nums shrink-0">
                    {item.votes} suara
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Feedback Banner */}
      {voteFeedback && (
        <StatusBanner type={voteFeedback.type}>{voteFeedback.message}</StatusBanner>
      )}

      {/* Search & Filter Controls */}
      <section className="rounded-2xl bg-white border-2 border-[#111111] shadow-[4px_4px_0_#111111] p-5 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#1E2A78] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama makanan, minuman, snack, atau nama tenant..."
              aria-label="Cari makanan atau tenant"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#56CCF2]/10 border-2 border-[#111111]/25 text-sm text-[#111111] placeholder:text-[#111111]/50"
            />
          </div>

          {/* Toggle Menu vs Direktori Tenant */}
          <div className="grid grid-cols-2 sm:flex items-center gap-1 p-1 rounded-xl bg-[#FDE68A]/50 border-2 border-[#111111] w-full sm:w-fit shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('menu')}
              className={`inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-2 rounded-lg text-[11px] sm:text-xs font-extrabold whitespace-nowrap cursor-pointer ${
                viewMode === 'menu'
                  ? 'bg-[#1E2A78] text-[#FFE600]'
                  : 'text-[#111111] hover:bg-white/70'
              }`}
            >
              <UtensilsCrossed className="w-3.5 h-3.5 shrink-0" />
              <span>Menu ({filteredProducts.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('tenants')}
              className={`inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-2 rounded-lg text-[11px] sm:text-xs font-extrabold whitespace-nowrap cursor-pointer ${
                viewMode === 'tenants'
                  ? 'bg-[#1E2A78] text-[#FFE600]'
                  : 'text-[#111111] hover:bg-white/70'
              }`}
            >
              <Store className="w-3.5 h-3.5 shrink-0" />
              <span>Tenant ({filteredTenants.length})</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter kategori">
            {(['Semua', 'Makanan', 'Minuman', 'Snack'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border-2 transition-colors whitespace-nowrap cursor-pointer ${
                  category === cat
                    ? 'bg-[#6B4CE6] text-white border-[#111111]'
                    : 'bg-white text-[#111111] border-[#111111]/20 hover:bg-[#FDE68A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <span className="hidden sm:inline text-[#111111]/25">|</span>

          {/* Highlight Filter < Rp20.000 */}
          {viewMode === 'menu' && (
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto" role="group" aria-label="Filter harga">
              <button
                type="button"
                onClick={() => setPriceRange(priceRange === 'under20' ? 'all' : 'under20')}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border-2 border-[#111111] transition-colors whitespace-nowrap cursor-pointer ${
                  priceRange === 'under20'
                    ? 'bg-[#A3E635] text-[#111111] shadow-[2px_2px_0_#111111]'
                    : 'bg-[#FDE68A] text-[#111111] hover:bg-[#A3E635]/70'
                }`}
              >
                Di bawah Rp20.000
              </button>
              <select
                aria-label="Rentang harga lainnya"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value as PriceRangeFilter)}
                className="w-full sm:w-auto px-3 py-2 rounded-xl text-xs font-bold bg-white border-2 border-[#111111]/25 text-[#111111]"
              >
                <option value="all">Semua Harga</option>
                <option value="under15">Di bawah Rp15.000</option>
                <option value="under20">Di bawah Rp20.000</option>
                <option value="20to35">Rp20.000 – Rp35.000</option>
                <option value="over35">Di atas Rp35.000</option>
              </select>
            </div>
          )}

          <select
            aria-label="Filter zona"
            value={zone}
            onChange={(e) => setZone(e.target.value as 'Semua' | FestivalZone)}
            className="w-full sm:w-auto px-3 py-2 rounded-xl text-xs font-bold bg-white border-2 border-[#111111]/25 text-[#111111]"
          >
            <option value="Semua">Semua Zona</option>
            <option value="Foodie Market">Foodie Market</option>
            <option value="Drink Station">Drink Station</option>
            <option value="Snack Attack Zone">Snack Attack Zone</option>
          </select>

          {(search || category !== 'Semua' || zone !== 'Semua' || priceRange !== 'all') && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-extrabold text-[#FF5CA8] hover:underline ml-auto cursor-pointer"
            >
              Reset Filter
            </button>
          )}
        </div>
      </section>

      {/* Content Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="h-80 rounded-2xl bg-[#FDE68A]/50 animate-pulse border-2 border-[#111111]/20"
            />
          ))}
        </div>
      ) : viewMode === 'menu' ? (
        products.length === 0 ? (
          <SurfaceCard tone="canary" shadow="none" className="text-center py-12 space-y-2">
            <p className="font-display font-extrabold text-xl text-[#1E2A78]">
              Belum ada produk makanan atau minuman yang terdaftar
            </p>
            <p className="text-sm text-[#111111]/75">
              Tambahkan menu baru melalui Dasbor Admin pada tab Manajemen Produk agar tampil di Food
              Finder.
            </p>
          </SurfaceCard>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-2xl bg-[#FDE68A]/40 border-2 border-[#111111] p-12 text-center space-y-3">
            <p className="font-display font-extrabold text-xl text-[#1E2A78]">
              Tidak ada menu yang cocok dengan pencarian Anda
            </p>
            <p className="text-sm text-[#111111]/75">
              Coba ubah kata kunci atau nonaktifkan beberapa filter kategori dan harga.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-xl bg-[#FF5CA8] border-2 border-[#111111] text-[#111111] text-sm font-extrabold cursor-pointer"
            >
              Tampilkan Semua Menu
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const tenant = tenantMap.get(product.tenant_id);
              const votes = voteCountMap.get(product.id) || 0;
              const isVotedThis = votedProductId === product.id;

              return (
                <article
                  key={product.id}
                  className="rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] overflow-hidden flex flex-col justify-between"
                >
                  <div className="aspect-[4/3] bg-[#FDE68A] border-b-2 border-[#111111] overflow-hidden">
                    <SafeImage
                      src={product.image_url}
                      alt={product.name}
                      fallbackLabel={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="text-xs font-bold text-[#6B4CE6]">
                        <span>{product.category}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{tenant?.zone || 'Kuliner'}</span>
                        <span aria-hidden="true"> · </span>
                        <span>Booth {tenant?.booth_code || '-'}</span>
                      </div>

                      <h2 className="font-display font-extrabold text-lg text-[#1E2A78] mt-1 leading-snug">
                        {product.name}
                      </h2>
                      <p className="text-xs font-bold text-[#279AF1] mt-0.5">
                        {tenant?.name || 'Tenant UMKM'}
                      </p>
                      <p className="text-sm text-[#111111]/80 mt-2 line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#111111]/15 flex items-center justify-between gap-3">
                      <div>
                        <div className="inline-block font-mono font-extrabold text-base text-[#111111] bg-[#A3E635] px-2.5 py-0.5 rounded-lg border border-[#111111] tabular-nums">
                          {formatRupiah(product.price)}
                        </div>
                        {product.price < 20000 && (
                          <div className="text-[11px] font-extrabold text-[#6B4CE6] mt-1">
                            Menu Hemat &lt; Rp20rb
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        disabled={Boolean(votedProductId)}
                        onClick={() => openVoteModal(product.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border-2 border-[#111111] transition-colors whitespace-nowrap ${
                          isVotedThis
                            ? 'bg-[#1E2A78] text-[#FFE600]'
                            : votedProductId
                            ? 'bg-gray-100 text-[#111111]/40 border-[#111111]/20 cursor-not-allowed'
                            : 'bg-[#FF85C0] hover:bg-[#FF5CA8] text-[#111111] cursor-pointer'
                        }`}
                      >
                        <Heart className="w-3.5 h-3.5" />
                        <span>{isVotedThis ? `Dipilih (${votes})` : `Vote (${votes})`}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )
      ) : tenants.length === 0 ? (
        <SurfaceCard tone="canary" shadow="none" className="text-center py-12">
          <p className="font-display font-bold text-lg text-[#1E2A78]">
            Belum ada tenant yang terdaftar saat ini.
          </p>
        </SurfaceCard>
      ) : filteredTenants.length === 0 ? (
        <div className="rounded-2xl bg-[#FDE68A]/40 border-2 border-[#111111] p-12 text-center space-y-3">
          <p className="font-display font-bold text-lg text-[#1E2A78]">
            Belum ada tenant yang sesuai dengan filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 rounded-xl bg-[#FFE600] border-2 border-[#111111] text-xs font-extrabold cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTenants.map((tenant) => {
            const tenantProducts = products.filter((p) => p.tenant_id === tenant.id);
            return (
              <article
                key={tenant.id}
                className="rounded-2xl bg-white border-2 border-[#111111] shadow-[4px_4px_0_#111111] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="text-xs font-extrabold text-[#6B4CE6]">
                    <span>{tenant.zone}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono">Booth {tenant.booth_code}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{tenant.is_umkm ? 'UMKM Lokal' : 'Tenant Mitra'}</span>
                  </div>
                  <h2 className="font-display font-extrabold text-xl text-[#1E2A78] mt-1">
                    {tenant.name}
                  </h2>
                  <p className="text-xs font-medium text-[#111111]/70 mt-0.5">
                    Pengelola: {tenant.owner_name}
                  </p>
                  <p className="text-sm text-[#111111]/85 mt-3 leading-relaxed">
                    {tenant.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#111111]/15 space-y-1.5">
                  <div className="text-xs font-extrabold text-[#1E2A78]">
                    Menu Tersedia ({tenantProducts.length})
                  </div>
                  {tenantProducts.length === 0 ? (
                    <p className="text-xs text-[#111111]/60">Belum ada menu tercatat.</p>
                  ) : (
                    tenantProducts.slice(0, 3).map((tp) => (
                      <div key={tp.id} className="flex items-center justify-between text-xs">
                        <span className="text-[#111111] truncate pr-2">{tp.name}</span>
                        <span className="font-mono font-extrabold text-[#6B4CE6] tabular-nums shrink-0">
                          {formatRupiah(tp.price)}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Vote Verification Modal (Duplicate Vote Prevention via Email or Registered Ticket) */}
      <ModalDialog
        open={Boolean(voteModalProductId)}
        onClose={() => setVoteModalProductId(null)}
        eyebrow="Verifikasi Suara People’s Favorite Food"
        title={activeVoteProduct ? `Vote: ${activeVoteProduct.name}` : 'Konfirmasi Voting'}
      >
        <p className="text-sm text-[#111111]/80 leading-relaxed">
          Untuk mencegah voting ganda, verifikasi identitas Anda menggunakan{' '}
          <strong>alamat surel aktif</strong> atau <strong>kode tiket terdaftar</strong>. Setiap
          identitas dan perangkat hanya berhak memberikan 1 suara sah.
        </p>

        {voteModalError && <StatusBanner type="error">{voteModalError}</StatusBanner>}

        <form onSubmit={handleConfirmVote} noValidate className="space-y-4">
          <div className="grid grid-cols-2 gap-2" role="group" aria-label="Metode verifikasi suara">
            <button
              type="button"
              onClick={() => {
                setVerificationType('email');
                setVoteModalError(null);
              }}
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border-2 text-xs font-extrabold cursor-pointer ${
                verificationType === 'email'
                  ? 'bg-[#1E2A78] text-[#FFE600] border-[#111111]'
                  : 'bg-white text-[#111111] border-[#111111]/25 hover:bg-[#FDE68A]/50'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email Aktif</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setVerificationType('ticket');
                setVoteModalError(null);
              }}
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border-2 text-xs font-extrabold cursor-pointer ${
                verificationType === 'ticket'
                  ? 'bg-[#1E2A78] text-[#FFE600] border-[#111111]'
                  : 'bg-white text-[#111111] border-[#111111]/25 hover:bg-[#FDE68A]/50'
              }`}
            >
              <Ticket className="w-3.5 h-3.5" />
              <span>Kode Tiket MMF27</span>
            </button>
          </div>

          <FormField
            htmlFor="vote-verification-input"
            label={verificationType === 'email' ? 'Alamat Surel Aktif' : 'Kode Tiket Terdaftar'}
            required
            hint={
              verificationType === 'ticket' && isSupabaseConfigured
                ? 'Kode tiket akan diverifikasi terhadap data pendaftar aktif di Supabase.'
                : undefined
            }
          >
            <input
              id="vote-verification-input"
              type={verificationType === 'email' ? 'email' : 'text'}
              required
              value={verificationValue}
              onChange={(e) => setVerificationValue(e.target.value)}
              placeholder={
                verificationType === 'email' ? 'contoh: sari.putri@email.com' : 'contoh: MMF27-10412'
              }
              className={`${INPUT_BASE_CLS} ${verificationType === 'ticket' ? 'font-mono uppercase' : ''}`}
            />
          </FormField>

          <FormField htmlFor="vote-display-name" label="Nama Tampilan Pengunjung (Opsional)">
            <input
              id="vote-display-name"
              type="text"
              value={voterDisplayName}
              onChange={(e) => setVoterDisplayName(e.target.value)}
              placeholder="Contoh: Sari Putri"
              className={INPUT_BASE_CLS}
            />
          </FormField>

          <div className="flex items-center justify-end gap-2 pt-2">
            <FestivalButton
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setVoteModalProductId(null)}
            >
              Batal
            </FestivalButton>
            <FestivalButton type="submit" variant="primary" size="sm" disabled={voteSubmitting}>
              {voteSubmitting ? 'Memverifikasi...' : 'Kirim Suara Sah'}
            </FestivalButton>
          </div>
        </form>
      </ModalDialog>
    </main>
  );
}
