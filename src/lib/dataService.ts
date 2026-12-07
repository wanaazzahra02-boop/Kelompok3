import {
  INITIAL_EVENT_SETTINGS,
  INITIAL_GALLERY,
  INITIAL_NEWS,
  INITIAL_PERFORMERS,
  INITIAL_PLANNING_CONTENT,
  INITIAL_PRODUCTS,
  INITIAL_SCHEDULES,
  INITIAL_SPONSORS,
  INITIAL_TENANTS,
  INITIAL_VOTES,
} from '../data/sampleData';
import type {
  EventSettings,
  FestivalZone,
  GalleryItem,
  NewsItem,
  PassportLookupResult,
  PassportStamp,
  Performer,
  Product,
  Registration,
  RegistrationStatus,
  ScheduleItem,
  Sponsor,
  Tenant,
  VoteRecord,
  VoteSummary,
} from '../types/festival';
import { isSupabaseConfigured, supabase } from './supabase';

function mergeEventSettings(raw: Partial<EventSettings> | null | undefined): EventSettings {
  if (!raw) return INITIAL_EVENT_SETTINGS;
  return {
    ...INITIAL_EVENT_SETTINGS,
    ...raw,
    planning_content: {
      ...INITIAL_PLANNING_CONTENT,
      ...(raw.planning_content || {}),
    },
  };
}

const STORAGE_KEYS = {
  settings: 'mmf27_event_settings_v4',
  tenants: 'mmf27_tenants_v3',
  products: 'mmf27_products_v3',
  performers: 'mmf27_performers_v3',
  schedules: 'mmf27_schedules_v3',
  registrations: 'mmf27_registrations_v3',
  gallery: 'mmf27_gallery_v3',
  news: 'mmf27_news_v3',
  sponsors: 'mmf27_sponsors_v4',
  votes: 'mmf27_votes_v3',
  voterToken: 'mmf27_voter_token',
  previewAdminHash: 'mmf27_preview_admin_cred',
};

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function makeId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function getOrCreateVoterToken(): string {
  try {
    let token = window.localStorage.getItem(STORAGE_KEYS.voterToken);
    if (!token) {
      token = makeId('visitor');
      window.localStorage.setItem(STORAGE_KEYS.voterToken, token);
    }
    return token;
  } catch {
    return 'visitor-session';
  }
}

export async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export const previewAdminAuth = {
  hasClaimedAdmin(): boolean {
    try {
      return Boolean(window.localStorage.getItem(STORAGE_KEYS.previewAdminHash));
    } catch {
      return false;
    }
  },
  async claimAdmin(email: string, password: string): Promise<{ ok: boolean; error?: string }> {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail.includes('@') || password.length < 8) {
      return { ok: false, error: 'Gunakan email valid dan kata sandi minimal 8 karakter.' };
    }
    const passwordHash = await sha256Hex(`${cleanEmail}::${password}`);
    writeLocal(STORAGE_KEYS.previewAdminHash, { email: cleanEmail, passwordHash });
    return { ok: true };
  },
  async verifyAdmin(email: string, password: string): Promise<{ ok: boolean; error?: string }> {
    const stored = readLocal<{ email: string; passwordHash: string } | null>(
      STORAGE_KEYS.previewAdminHash,
      null
    );
    if (!stored) {
      return { ok: false, error: 'Akun admin lokal belum dibuat. Silakan buat akun admin terlebih dahulu.' };
    }
    const cleanEmail = email.trim().toLowerCase();
    const attemptHash = await sha256Hex(`${cleanEmail}::${password}`);
    if (cleanEmail !== stored.email || attemptHash !== stored.passwordHash) {
      return { ok: false, error: 'Email atau kata sandi admin tidak cocok.' };
    }
    return { ok: true };
  },
};

export interface FestivalBundle {
  settings: EventSettings;
  tenants: Tenant[];
  products: Product[];
  performers: Performer[];
  schedules: ScheduleItem[];
  gallery: GalleryItem[];
  news: NewsItem[];
  sponsors: Sponsor[];
  voteSummary: VoteSummary[];
}

export const dataService = {
  async loadPublicBundle(): Promise<FestivalBundle> {
    if (isSupabaseConfigured && supabase) {
      const [
        settingsRes,
        tenantsRes,
        productsRes,
        performersRes,
        schedulesRes,
        galleryRes,
        newsRes,
        sponsorsRes,
        votesRes,
      ] = await Promise.all([
        supabase.from('event_settings').select('*').limit(1).maybeSingle(),
        supabase.from('tenants').select('*').order('created_at', { ascending: true }),
        supabase.from('products').select('*').order('created_at', { ascending: true }),
        supabase.from('performers').select('*').order('created_at', { ascending: true }),
        supabase.from('schedules').select('*').order('day_number', { ascending: true }).order('start_time', { ascending: true }),
        supabase.from('gallery').select('*').order('created_at', { ascending: false }),
        supabase.from('news').select('*').order('published_at', { ascending: false }),
        supabase.from('sponsors').select('*').order('created_at', { ascending: true }),
        supabase.rpc('get_vote_summary'),
      ]);

      return {
        settings: mergeEventSettings(settingsRes.data as Partial<EventSettings> | null),
        tenants: (tenantsRes.data as Tenant[] | null) || [],
        products: (productsRes.data as Product[] | null) || [],
        performers: (performersRes.data as Performer[] | null) || [],
        schedules: (schedulesRes.data as ScheduleItem[] | null) || [],
        gallery: (galleryRes.data as GalleryItem[] | null) || [],
        news: (newsRes.data as NewsItem[] | null) || [],
        sponsors: (sponsorsRes.data as Sponsor[] | null) || [],
        voteSummary: ((votesRes.data as Array<{ product_id: string; total_votes: number }> | null) || []).map((v) => ({
          product_id: v.product_id,
          total_votes: Number(v.total_votes),
        })),
      };
    }

    const votes = readLocal<VoteRecord[]>(STORAGE_KEYS.votes, INITIAL_VOTES);
    const countsMap = new Map<string, number>();
    for (const v of votes) {
      countsMap.set(v.product_id, (countsMap.get(v.product_id) || 0) + 1);
    }

    return {
      settings: mergeEventSettings(readLocal<Partial<EventSettings>>(STORAGE_KEYS.settings, INITIAL_EVENT_SETTINGS)),
      tenants: readLocal<Tenant[]>(STORAGE_KEYS.tenants, INITIAL_TENANTS),
      products: readLocal<Product[]>(STORAGE_KEYS.products, INITIAL_PRODUCTS),
      performers: readLocal<Performer[]>(STORAGE_KEYS.performers, INITIAL_PERFORMERS),
      schedules: readLocal<ScheduleItem[]>(STORAGE_KEYS.schedules, INITIAL_SCHEDULES),
      gallery: readLocal<GalleryItem[]>(STORAGE_KEYS.gallery, INITIAL_GALLERY),
      news: readLocal<NewsItem[]>(STORAGE_KEYS.news, INITIAL_NEWS),
      sponsors: readLocal<Sponsor[]>(STORAGE_KEYS.sponsors, INITIAL_SPONSORS),
      voteSummary: Array.from(countsMap.entries()).map(([product_id, total_votes]) => ({
        product_id,
        total_votes,
      })),
    };
  },

  async createRegistration(
    input: Omit<Registration, 'id' | 'registration_code' | 'status' | 'created_at' | 'updated_at'>
  ): Promise<{ ok: boolean; notConfigured?: boolean; registration?: Registration; error?: string }> {
    const cleanName = input.full_name.trim();
    const cleanEmail = input.email.trim().toLowerCase();
    const cleanPhone = input.phone.trim().replace(/[\s-]/g, '');
    const cleanInstitution = input.institution.trim();
    const cleanCity = input.city.trim();
    const cleanVisitDay = input.visit_day.trim();
    const cleanNotes = input.notes.trim();

    if (cleanName.length < 3) {
      return { ok: false, error: 'Nama lengkap wajib diisi minimal 3 karakter.' };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: 'Format alamat surel tidak valid.' };
    }
    if (!/^(\+62|62|0)[2-9][0-9]{7,12}$/.test(cleanPhone)) {
      return {
        ok: false,
        error: 'Nomor telepon tidak valid. Gunakan format nomor Indonesia (contoh: 081234567890 atau +6281234567890).',
      };
    }
    if (cleanInstitution.length < 2) {
      return { ok: false, error: 'Nama lembaga/instansi/komunitas wajib diisi minimal 2 karakter.' };
    }
    if (cleanCity.length < 2) {
      return { ok: false, error: 'Kota asal wajib diisi minimal 2 karakter.' };
    }
    if (!cleanVisitDay) {
      return { ok: false, error: 'Tanggal kehadiran wajib dipilih.' };
    }
    if (!input.agreed_terms) {
      return { ok: false, error: 'Anda wajib menyetujui perjanjian dan tata tertib festival.' };
    }

    if (!isSupabaseConfigured || !supabase) {
      return {
        ok: false,
        notConfigured: true,
        error:
          'Koneksi basis data Supabase belum dikonfigurasi (VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY belum tersedia). Data pendaftaran tidak disimpan secara simulasi.',
      };
    }

    const now = new Date().toISOString();
    const registration_code = `MMF27-${Math.floor(10000 + Math.random() * 90000)}`;
    const record: Registration = {
      id: makeId('reg'),
      registration_code,
      full_name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      institution: cleanInstitution,
      city: cleanCity,
      participant_category: input.participant_category,
      age_group: input.age_group,
      visit_day: cleanVisitDay,
      ticket_category: input.ticket_category,
      agreed_terms: true,
      notes: cleanNotes,
      status: 'Confirmed',
      created_at: now,
      updated_at: now,
    };

    // Important: Do NOT chain .select() on public anon insert because RLS restricts SELECT on PII to admins only.
    const { error } = await supabase.from('registrations').insert([
      {
        registration_code: record.registration_code,
        full_name: record.full_name,
        email: record.email,
        phone: record.phone,
        institution: record.institution,
        city: record.city,
        participant_category: record.participant_category,
        age_group: record.age_group,
        visit_day: record.visit_day,
        ticket_category: record.ticket_category,
        agreed_terms: record.agreed_terms,
        notes: record.notes,
        status: 'Confirmed',
      },
    ]);

    if (error) {
      return {
        ok: false,
        error: `Gagal menyimpan ke Supabase: ${error.message}`,
      };
    }

    return { ok: true, registration: record };
  },

  async submitVote(
    productId: string,
    verificationType: 'email' | 'ticket',
    verificationValue: string,
    voterDisplayName?: string
  ): Promise<{ ok: boolean; error?: string }> {
    const deviceToken = getOrCreateVoterToken();
    const raw = verificationValue.trim();

    let serverIdentifier = '';
    if (verificationType === 'ticket') {
      const code = raw.toUpperCase();
      if (!/^MMF27-[A-Z0-9]{4,8}$/.test(code)) {
        return {
          ok: false,
          error: 'Format kode tiket tidak valid. Gunakan format seperti MMF27-10412.',
        };
      }
      serverIdentifier = `REG:${code}`;
    } else {
      const lowerEmail = raw.toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lowerEmail)) {
        return {
          ok: false,
          error: 'Masukkan alamat surel aktif yang valid untuk verifikasi hak suara.',
        };
      }
      serverIdentifier = lowerEmail;
    }

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.rpc('submit_food_vote', {
        p_product_id: productId,
        p_voter_identifier: serverIdentifier,
        p_voter_name: (voterDisplayName || raw).trim() || 'Pengunjung',
      });
      if (error) {
        return { ok: false, error: error.message };
      }
      const res = data as { ok: boolean; error?: string } | null;
      if (res && !res.ok) {
        return { ok: false, error: res.error || 'Identitas ini sudah pernah memberikan suara.' };
      }
      try {
        window.localStorage.setItem('mmf27_voted_product_id', productId);
      } catch {
        // ignore
      }
      return { ok: true };
    }

    const votes = readLocal<VoteRecord[]>(STORAGE_KEYS.votes, INITIAL_VOTES);
    const localKey = `${deviceToken}::${serverIdentifier}`;
    const alreadyVoted = votes.some(
      (v) =>
        v.voter_identifier === serverIdentifier ||
        v.voter_identifier === localKey ||
        v.voter_identifier.startsWith(`${deviceToken}::`)
    );
    if (alreadyVoted) {
      return {
        ok: false,
        error: 'Anda sudah menggunakan hak suara People’s Choice pada perangkat atau identitas ini.',
      };
    }

    const now = new Date().toISOString();
    const nextVote: VoteRecord = {
      id: makeId('vote'),
      product_id: productId,
      voter_identifier: serverIdentifier,
      voter_name: (voterDisplayName || raw).trim() || 'Pengunjung',
      created_at: now,
      updated_at: now,
    };
    writeLocal(STORAGE_KEYS.votes, [...votes, nextVote]);
    try {
      window.localStorage.setItem('mmf27_voted_product_id', productId);
    } catch {
      // ignore
    }
    return { ok: true };
  },

  async lookupPassportProgress(
    registrationCode: string,
    email: string
  ): Promise<PassportLookupResult> {
    const cleanCode = registrationCode.trim().toUpperCase();
    const cleanEmail = email.trim().toLowerCase();

    if (!/^MMF27-[A-Z0-9]{4,8}$/.test(cleanCode)) {
      return {
        ok: false,
        stamps: [],
        error: 'Format kode tiket tidak valid. Gunakan format seperti MMF27-10412.',
      };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return {
        ok: false,
        stamps: [],
        error: 'Masukkan alamat surel yang terdaftar pada tiket Anda.',
      };
    }

    if (!isSupabaseConfigured || !supabase) {
      return {
        ok: false,
        notConfigured: true,
        stamps: [],
        error:
          'Paspor Makanan MaMiMuRia menggunakan verifikasi check-in petugas melalui basis data Supabase. Hubungkan Supabase terlebih dahulu agar cap terverifikasi dapat ditampilkan.',
      };
    }

    const { data, error } = await supabase.rpc('get_passport_progress', {
      p_registration_code: cleanCode,
      p_email: cleanEmail,
    });

    if (error) {
      return { ok: false, stamps: [], error: error.message };
    }

    const parsed = data as {
      ok: boolean;
      error?: string;
      participant?: PassportLookupResult['participant'];
      stamps?: PassportStamp[];
    } | null;

    if (!parsed || !parsed.ok) {
      return {
        ok: false,
        stamps: [],
        error: parsed?.error || 'Data paspor peserta tidak ditemukan.',
      };
    }

    return {
      ok: true,
      participant: parsed.participant,
      stamps: parsed.stamps || [],
    };
  },

  getLocalVotedProductId(): string | null {
    try {
      return window.localStorage.getItem('mmf27_voted_product_id');
    } catch {
      return null;
    }
  },

  // --- ADMIN OPERATIONS ---
  async verifyAdminRole(userId: string): Promise<boolean> {
    if (!isSupabaseConfigured || !supabase) return false;
    const { data, error } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', userId)
      .maybeSingle();
    if (error || !data) return false;
    return true;
  },

  async uploadMediaFile(
    file: File,
    folder: 'products' | 'performers' | 'gallery'
  ): Promise<{ ok: boolean; url?: string; error?: string }> {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return {
        ok: false,
        error: 'Format gambar harus JPG, PNG, atau WEBP.',
      };
    }
    if (file.size > 2 * 1024 * 1024) {
      return {
        ok: false,
        error: 'Ukuran gambar maksimal 2 MB.',
      };
    }

    if (!isSupabaseConfigured || !supabase) {
      return {
        ok: false,
        error:
          'Unggah berkas ke Supabase Storage memerlukan koneksi Supabase aktif. Pilih preset foto aset lokal atau masukkan URL gambar HTTPS yang valid.',
      };
    }

    const ext = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
    const filePath = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

    const { error } = await supabase.storage.from('festival-media').upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

    if (error) {
      return {
        ok: false,
        error: `Gagal mengunggah gambar: ${error.message}`,
      };
    }

    const { data } = supabase.storage.from('festival-media').getPublicUrl(filePath);
    return { ok: true, url: data.publicUrl };
  },

  async fetchPassportStampsByRegistration(registrationId: string): Promise<PassportStamp[]> {
    if (!isSupabaseConfigured || !supabase) return [];
    const { data, error } = await supabase
      .from('passport_stamps')
      .select('*')
      .eq('registration_id', registrationId)
      .order('created_at', { ascending: true });
    if (error) throw new Error(error.message);
    return (data as PassportStamp[]) || [];
  },

  async grantPassportStamp(
    registrationId: string,
    zone: FestivalZone,
    adminEmail: string,
    notes = ''
  ): Promise<void> {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Koneksi Supabase belum dikonfigurasi.');
    }
    const { data: userRes } = await supabase.auth.getUser();
    const { error } = await supabase.from('passport_stamps').insert([
      {
        registration_id: registrationId,
        zone,
        checked_in_by: userRes.user?.id || null,
        checked_in_by_email: adminEmail,
        notes: notes.trim(),
      },
    ]);
    if (error) throw new Error(error.message);
  },

  async revokePassportStamp(stampId: string): Promise<void> {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Koneksi Supabase belum dikonfigurasi.');
    }
    const { error } = await supabase.from('passport_stamps').delete().eq('id', stampId);
    if (error) throw new Error(error.message);
  },
  async fetchRegistrations(): Promise<{
    ok: boolean;
    notConfigured?: boolean;
    items: Registration[];
    error?: string;
  }> {
    if (!isSupabaseConfigured || !supabase) {
      return {
        ok: false,
        notConfigured: true,
        items: [],
        error:
          'Koneksi Supabase belum tersedia. Daftar peserta nyata hanya dimuat dari tabel public.registrations setelah VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY dikonfigurasi.',
      };
    }
    const { data, error } = await supabase
      .from('registrations')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      return { ok: false, items: [], error: error.message };
    }
    return { ok: true, items: (data as Registration[]) || [] };
  },

  async updateRegistrationStatus(id: string, status: RegistrationStatus): Promise<void> {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Koneksi Supabase belum dikonfigurasi.');
    }
    const { error } = await supabase.from('registrations').update({ status }).eq('id', id);
    if (error) throw new Error(error.message);
  },

  async deleteRegistration(id: string): Promise<void> {
    if (!isSupabaseConfigured || !supabase) {
      throw new Error('Koneksi Supabase belum dikonfigurasi.');
    }
    const { error } = await supabase.from('registrations').delete().eq('id', id);
    if (error) throw new Error(error.message);
  },

  async saveEventSettings(settings: EventSettings): Promise<EventSettings> {
    const updated = { ...settings, updated_at: new Date().toISOString() };
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase
        .from('event_settings')
        .upsert(updated)
        .select()
        .single();
      if (error) throw new Error(error.message);
      return data as EventSettings;
    }
    writeLocal(STORAGE_KEYS.settings, updated);
    return updated;
  },

  async upsertTenant(tenant: Partial<Tenant> & Pick<Tenant, 'name' | 'zone' | 'booth_code' | 'category' | 'is_umkm' | 'owner_name' | 'description'>): Promise<Tenant> {
    const now = new Date().toISOString();
    if (isSupabaseConfigured && supabase) {
      const payload = tenant.id ? { ...tenant, updated_at: now } : { ...tenant };
      const { data, error } = await supabase.from('tenants').upsert(payload).select().single();
      if (error) throw new Error(error.message);
      return data as Tenant;
    }
    const items = readLocal<Tenant[]>(STORAGE_KEYS.tenants, INITIAL_TENANTS);
    const saved: Tenant = tenant.id
      ? ({ ...items.find((i) => i.id === tenant.id), ...tenant, updated_at: now } as Tenant)
      : { ...tenant, id: makeId('t'), created_at: now, updated_at: now };
    const next = tenant.id ? items.map((i) => (i.id === tenant.id ? saved : i)) : [...items, saved];
    writeLocal(STORAGE_KEYS.tenants, next);
    return saved;
  },

  async deleteTenant(id: string): Promise<void> {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('tenants').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return;
    }
    const tenants = readLocal<Tenant[]>(STORAGE_KEYS.tenants, INITIAL_TENANTS);
    const products = readLocal<Product[]>(STORAGE_KEYS.products, INITIAL_PRODUCTS);
    writeLocal(STORAGE_KEYS.tenants, tenants.filter((t) => t.id !== id));
    writeLocal(STORAGE_KEYS.products, products.filter((p) => p.tenant_id !== id));
  },

  async upsertProduct(product: Partial<Product> & Pick<Product, 'tenant_id' | 'name' | 'category' | 'price' | 'image_url' | 'description' | 'is_available' | 'is_featured'>): Promise<Product> {
    const now = new Date().toISOString();
    if (isSupabaseConfigured && supabase) {
      const payload = product.id ? { ...product, updated_at: now } : { ...product };
      const { data, error } = await supabase.from('products').upsert(payload).select().single();
      if (error) throw new Error(error.message);
      return data as Product;
    }
    const items = readLocal<Product[]>(STORAGE_KEYS.products, INITIAL_PRODUCTS);
    const saved: Product = product.id
      ? ({ ...items.find((i) => i.id === product.id), ...product, updated_at: now } as Product)
      : { ...product, id: makeId('p'), created_at: now, updated_at: now };
    const next = product.id ? items.map((i) => (i.id === product.id ? saved : i)) : [...items, saved];
    writeLocal(STORAGE_KEYS.products, next);
    return saved;
  },

  async deleteProduct(id: string): Promise<void> {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return;
    }
    const items = readLocal<Product[]>(STORAGE_KEYS.products, INITIAL_PRODUCTS);
    writeLocal(STORAGE_KEYS.products, items.filter((i) => i.id !== id));
  },

  async upsertSchedule(schedule: Partial<ScheduleItem> & Pick<ScheduleItem, 'day_number' | 'day_title' | 'event_date' | 'start_time' | 'end_time' | 'title' | 'location' | 'description' | 'performer_id'>): Promise<ScheduleItem> {
    const now = new Date().toISOString();
    if (isSupabaseConfigured && supabase) {
      const payload = schedule.id ? { ...schedule, updated_at: now } : { ...schedule };
      const { data, error } = await supabase.from('schedules').upsert(payload).select().single();
      if (error) throw new Error(error.message);
      return data as ScheduleItem;
    }
    const items = readLocal<ScheduleItem[]>(STORAGE_KEYS.schedules, INITIAL_SCHEDULES);
    const saved: ScheduleItem = schedule.id
      ? ({ ...items.find((i) => i.id === schedule.id), ...schedule, updated_at: now } as ScheduleItem)
      : { ...schedule, id: makeId('sch'), created_at: now, updated_at: now };
    const next = schedule.id ? items.map((i) => (i.id === schedule.id ? saved : i)) : [...items, saved];
    writeLocal(STORAGE_KEYS.schedules, next);
    return saved;
  },

  async deleteSchedule(id: string): Promise<void> {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('schedules').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return;
    }
    const items = readLocal<ScheduleItem[]>(STORAGE_KEYS.schedules, INITIAL_SCHEDULES);
    writeLocal(STORAGE_KEYS.schedules, items.filter((i) => i.id !== id));
  },

  async upsertPerformer(performer: Partial<Performer> & Pick<Performer, 'name' | 'role' | 'genre' | 'stage' | 'bio' | 'photo_url' | 'instagram_handle'>): Promise<Performer> {
    const now = new Date().toISOString();
    if (isSupabaseConfigured && supabase) {
      const payload = performer.id ? { ...performer, updated_at: now } : { ...performer };
      const { data, error } = await supabase.from('performers').upsert(payload).select().single();
      if (error) throw new Error(error.message);
      return data as Performer;
    }
    const items = readLocal<Performer[]>(STORAGE_KEYS.performers, INITIAL_PERFORMERS);
    const saved: Performer = performer.id
      ? ({ ...items.find((i) => i.id === performer.id), ...performer, updated_at: now } as Performer)
      : { ...performer, id: makeId('perf'), created_at: now, updated_at: now };
    const next = performer.id ? items.map((i) => (i.id === performer.id ? saved : i)) : [...items, saved];
    writeLocal(STORAGE_KEYS.performers, next);
    return saved;
  },

  async deletePerformer(id: string): Promise<void> {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('performers').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return;
    }
    const items = readLocal<Performer[]>(STORAGE_KEYS.performers, INITIAL_PERFORMERS);
    writeLocal(STORAGE_KEYS.performers, items.filter((i) => i.id !== id));
  },

  async upsertNews(newsItem: Partial<NewsItem> & Pick<NewsItem, 'title' | 'category' | 'summary' | 'content' | 'published_at' | 'is_published'>): Promise<NewsItem> {
    const now = new Date().toISOString();
    if (isSupabaseConfigured && supabase) {
      const payload = newsItem.id ? { ...newsItem, updated_at: now } : { ...newsItem };
      const { data, error } = await supabase.from('news').upsert(payload).select().single();
      if (error) throw new Error(error.message);
      return data as NewsItem;
    }
    const items = readLocal<NewsItem[]>(STORAGE_KEYS.news, INITIAL_NEWS);
    const saved: NewsItem = newsItem.id
      ? ({ ...items.find((i) => i.id === newsItem.id), ...newsItem, updated_at: now } as NewsItem)
      : { ...newsItem, id: makeId('news'), created_at: now, updated_at: now };
    const next = newsItem.id ? items.map((i) => (i.id === newsItem.id ? saved : i)) : [saved, ...items];
    writeLocal(STORAGE_KEYS.news, next);
    return saved;
  },

  async deleteNews(id: string): Promise<void> {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('news').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return;
    }
    const items = readLocal<NewsItem[]>(STORAGE_KEYS.news, INITIAL_NEWS);
    writeLocal(STORAGE_KEYS.news, items.filter((i) => i.id !== id));
  },

  async upsertGallery(galleryItem: Partial<GalleryItem> & Pick<GalleryItem, 'title' | 'category' | 'caption' | 'image_url' | 'taken_date'>): Promise<GalleryItem> {
    const now = new Date().toISOString();
    if (isSupabaseConfigured && supabase) {
      const payload = galleryItem.id ? { ...galleryItem, updated_at: now } : { ...galleryItem };
      const { data, error } = await supabase.from('gallery').upsert(payload).select().single();
      if (error) throw new Error(error.message);
      return data as GalleryItem;
    }
    const items = readLocal<GalleryItem[]>(STORAGE_KEYS.gallery, INITIAL_GALLERY);
    const saved: GalleryItem = galleryItem.id
      ? ({ ...items.find((i) => i.id === galleryItem.id), ...galleryItem, updated_at: now } as GalleryItem)
      : { ...galleryItem, id: makeId('gal'), created_at: now, updated_at: now };
    const next = galleryItem.id ? items.map((i) => (i.id === galleryItem.id ? saved : i)) : [saved, ...items];
    writeLocal(STORAGE_KEYS.gallery, next);
    return saved;
  },

  async deleteGallery(id: string): Promise<void> {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('gallery').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return;
    }
    const items = readLocal<GalleryItem[]>(STORAGE_KEYS.gallery, INITIAL_GALLERY);
    writeLocal(STORAGE_KEYS.gallery, items.filter((i) => i.id !== id));
  },

  async upsertSponsor(sponsor: Partial<Sponsor> & Pick<Sponsor, 'name' | 'tier' | 'website' | 'description' | 'is_sample'>): Promise<Sponsor> {
    const now = new Date().toISOString();
    if (isSupabaseConfigured && supabase) {
      const payload = sponsor.id ? { ...sponsor, updated_at: now } : { ...sponsor };
      const { data, error } = await supabase.from('sponsors').upsert(payload).select().single();
      if (error) throw new Error(error.message);
      return data as Sponsor;
    }
    const items = readLocal<Sponsor[]>(STORAGE_KEYS.sponsors, INITIAL_SPONSORS);
    const saved: Sponsor = sponsor.id
      ? ({ ...items.find((i) => i.id === sponsor.id), ...sponsor, updated_at: now } as Sponsor)
      : { ...sponsor, id: makeId('sp'), created_at: now, updated_at: now };
    const next = sponsor.id ? items.map((i) => (i.id === sponsor.id ? saved : i)) : [...items, saved];
    writeLocal(STORAGE_KEYS.sponsors, next);
    return saved;
  },

  async deleteSponsor(id: string): Promise<void> {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.from('sponsors').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return;
    }
    const items = readLocal<Sponsor[]>(STORAGE_KEYS.sponsors, INITIAL_SPONSORS);
    writeLocal(STORAGE_KEYS.sponsors, items.filter((i) => i.id !== id));
  },
};
