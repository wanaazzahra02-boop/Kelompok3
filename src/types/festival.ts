export type FestivalZone =
  | 'Foodie Market'
  | 'Drink Station'
  | 'Snack Attack Zone'
  | 'Fun & Challenge Zone'
  | 'Entertainment Stage';

export type FoodCategory = 'Makanan' | 'Minuman' | 'Snack';

export type TicketCategory =
  | 'Reguler Gratis'
  | 'VIP Culinary Pass'
  | 'Family Pack'
  | 'Foodie Challenger';

export type RegistrationStatus = 'Confirmed' | 'Checked-In' | 'Cancelled';

export type SponsorTier =
  | 'Main Sponsor'
  | 'Official Partner'
  | 'UMKM Supporter'
  | 'Media Partner';

export interface ZonePlanItem {
  id: string;
  name: FestivalZone;
  code: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface AudienceSegment {
  segment: string;
  ageRange: string;
  description: string;
}

export interface StakeholderItem {
  role: string;
  involvement: string;
  isSample: boolean;
}

export interface TenantCategoryPlan {
  category: string;
  quota: string;
  priceRange: string;
  notes: string;
}

export interface TicketTierPlan {
  category: TicketCategory;
  priceLabel: string;
  quotaLabel: string;
  benefits: string;
}

export interface DayProgramSummary {
  dayNumber: 1 | 2 | 3;
  title: string;
  dateLabel: string;
  summary: string;
  keyPrograms: string[];
}

export interface FacilityItem {
  name: string;
  location: string;
  description: string;
}

export interface SuccessIndicator {
  metric: string;
  target: string;
  measurementMethod: string;
}

export interface PromotionTactic {
  phase: string;
  channel: string;
  tactic: string;
}

export interface EventPlanningContent {
  event_type: string;
  event_summary: string;
  background_text: string;
  goals: string[];
  benefits: string[];
  audiences: AudienceSegment[];
  stakeholders: StakeholderItem[];
  festival_concept: string;
  zones: ZonePlanItem[];
  tenant_policy_summary: string;
  affordable_price_cap: number;
  tenant_categories: TenantCategoryPlan[];
  registration_guide: string;
  ticket_tiers: TicketTierPlan[];
  three_day_themes: DayProgramSummary[];
  event_details_notes: string;
  entertainment_overview: string;
  sponsorship_overview: string;
  facilities: FacilityItem[];
  operational_sop: string[];
  success_indicators: SuccessIndicator[];
  promotion_channels: PromotionTactic[];
}

export interface EventSettings {
  id: string;
  event_name: string;
  tagline: string;
  event_dates: string;
  venue: string;
  operational_hours: string;
  target_visitors: number;
  target_tenants: number;
  min_umkm_tenants: number;
  organizer_name: string;
  organizer_description: string;
  contact_email: string;
  contact_phone: string;
  planning_content: EventPlanningContent;
  updated_at: string;
}

export interface Tenant {
  id: string;
  name: string;
  zone: FestivalZone;
  booth_code: string;
  category: FoodCategory;
  is_umkm: boolean;
  owner_name: string;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  tenant_id: string;
  name: string;
  category: FoodCategory;
  price: number;
  image_url: string;
  description: string;
  is_available: boolean;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface Performer {
  id: string;
  name: string;
  role: string;
  genre: string;
  stage: string;
  bio: string;
  photo_url: string;
  instagram_handle: string;
  created_at: string;
  updated_at: string;
}

export interface ScheduleItem {
  id: string;
  day_number: 1 | 2 | 3;
  day_title: string;
  event_date: string;
  start_time: string;
  end_time: string;
  title: string;
  location: string;
  description: string;
  performer_id: string | null;
  created_at: string;
  updated_at: string;
}

export type ParticipantCategory =
  | 'Umum'
  | 'Pelajar / Mahasiswa'
  | 'Keluarga'
  | 'Komunitas'
  | 'Pelaku UMKM'
  | 'Media / Kreator';

export interface Registration {
  id: string;
  registration_code: string;
  full_name: string;
  email: string;
  phone: string;
  institution: string;
  city: string;
  participant_category: ParticipantCategory;
  age_group: string;
  visit_day: string;
  ticket_category: TicketCategory;
  agreed_terms: boolean;
  notes: string;
  status: RegistrationStatus;
  created_at: string;
  updated_at: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image_url: string;
  taken_date: string;
  created_at: string;
  updated_at: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  published_at: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Sponsor {
  id: string;
  name: string;
  tier: SponsorTier;
  website: string;
  description: string;
  is_sample: boolean;
  created_at: string;
  updated_at: string;
}

export interface VoteRecord {
  id: string;
  product_id: string;
  voter_identifier: string;
  voter_name: string;
  created_at: string;
  updated_at: string;
}

export interface VoteSummary {
  product_id: string;
  total_votes: number;
}

export interface PassportStamp {
  id: string;
  registration_id?: string;
  zone: FestivalZone;
  checked_in_by_email: string;
  notes: string;
  created_at: string;
}

export interface PassportLookupResult {
  ok: boolean;
  notConfigured?: boolean;
  error?: string;
  participant?: {
    registration_code: string;
    full_name: string;
    ticket_category: TicketCategory;
    status: RegistrationStatus;
    visit_day: string;
  };
  stamps: PassportStamp[];
}

export interface ActivitySpec {
  id: string;
  title: string;
  zone: FestivalZone;
  scheduleSummary: string;
  description: string;
  rules: string[];
  registrationInfo: string;
  imageUrl?: string;
  quota: string;
}
