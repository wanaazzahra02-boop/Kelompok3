import { Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { INITIAL_EVENT_SETTINGS } from '../data/sampleData';
import type { EventSettings } from '../types/festival';

interface AdminPlanningCmsEditorProps {
  settings: EventSettings;
  onSave: (updated: EventSettings) => Promise<void>;
}

type CmsSectionTab =
  | 'profil'
  | 'latar'
  | 'audiens'
  | 'zona'
  | 'tenant_tiket'
  | 'program_rincian'
  | 'fasilitas_kpi_promosi';

export function AdminPlanningCmsEditor({ settings, onSave }: AdminPlanningCmsEditorProps) {
  const [form, setForm] = useState<EventSettings>(settings);
  const [section, setSection] = useState<CmsSectionTab>('profil');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const plan = form.planning_content;

  const updatePlan = <K extends keyof typeof plan>(key: K, value: (typeof plan)[K]) => {
    setForm((prev) => ({
      ...prev,
      planning_content: {
        ...prev.planning_content,
        [key]: value,
      },
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(form);
    } finally {
      setSaving(false);
    }
  };

  const inputCls = 'w-full px-3 py-2 rounded-lg border-2 border-[#111111]/20 bg-white text-sm text-[#111111]';
  const smallInputCls = 'px-3 py-1.5 rounded-lg bg-white border border-[#111111]/25 text-xs text-[#111111]';

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-[#111111]/15 pb-4">
        <div>
          <h2 className="font-display font-extrabold text-xl text-[#1E2A78]">
            CMS Informasi &amp; Perencanaan Acara (13 Bagian)
          </h2>
          <p className="text-xs text-[#111111]/75 mt-0.5">
            Setiap perubahan di sini otomatis memperbarui halaman Beranda, Tentang, Jadwal, dan Registrasi tanpa menyentuh kode sumber.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setForm(INITIAL_EVENT_SETTINGS)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border-2 border-[#111111] text-xs font-extrabold text-[#111111] hover:bg-[#FDE68A] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Sampel</span>
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#A3E635] hover:bg-[#84CC16] border-2 border-[#111111] text-[#111111] text-xs font-extrabold cursor-pointer disabled:opacity-60"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{saving ? 'Menyimpan...' : 'Simpan Semua CMS'}</span>
          </button>
        </div>
      </div>

      {/* Sub-tabs for the 13 CMS sections */}
      <div className="flex flex-wrap gap-1.5">
        {[
          { id: 'profil' as const, label: '01. Profil & Ringkasan' },
          { id: 'latar' as const, label: '02. Latar Belakang & Tujuan' },
          { id: 'audiens' as const, label: '03. Audiens & Stakeholders' },
          { id: 'zona' as const, label: '04. Konsep & 5 Zona' },
          { id: 'tenant_tiket' as const, label: '05–06. Tenant & Tiket' },
          { id: 'program_rincian' as const, label: '07–10. Program, Hiburan & Sponsor' },
          { id: 'fasilitas_kpi_promosi' as const, label: '11–13. Fasilitas, KPI & Promosi' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSection(tab.id)}
            className={`px-3 py-2 rounded-xl text-xs font-extrabold border-2 transition-colors cursor-pointer ${
              section === tab.id
                ? 'bg-[#1E2A78] text-[#FFE600] border-[#111111]'
                : 'bg-white text-[#111111] border-[#111111]/20 hover:bg-[#FDE68A]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Section 01: Profil & Ringkasan */}
      {section === 'profil' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#111111] mb-1">Nama Acara</label>
            <input
              required
              value={form.event_name}
              onChange={(e) => setForm({ ...form, event_name: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#111111] mb-1">Tagline</label>
            <input
              required
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#111111] mb-1">Jenis Festival</label>
            <input
              required
              value={plan.event_type}
              onChange={(e) => updatePlan('event_type', e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#111111] mb-1">Tanggal Acara</label>
            <input
              required
              value={form.event_dates}
              onChange={(e) => setForm({ ...form, event_dates: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#111111] mb-1">Jam Operasional</label>
            <input
              required
              value={form.operational_hours}
              onChange={(e) => setForm({ ...form, operational_hours: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#111111] mb-1">Lokasi Venue</label>
            <input
              required
              value={form.venue}
              onChange={(e) => setForm({ ...form, venue: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#111111] mb-1">Target Pengunjung</label>
            <input
              type="number"
              min={1}
              value={form.target_visitors}
              onChange={(e) => setForm({ ...form, target_visitors: Number(e.target.value) })}
              className={inputCls}
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-bold text-[#111111] mb-1">Target Tenant</label>
              <input
                type="number"
                min={1}
                value={form.target_tenants}
                onChange={(e) => setForm({ ...form, target_tenants: Number(e.target.value) })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#111111] mb-1">Min. UMKM</label>
              <input
                type="number"
                min={0}
                value={form.min_umkm_tenants}
                onChange={(e) => setForm({ ...form, min_umkm_tenants: Number(e.target.value) })}
                className={inputCls}
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-[#111111] mb-1">Ringkasan Acara</label>
            <textarea
              rows={3}
              value={plan.event_summary}
              onChange={(e) => updatePlan('event_summary', e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#111111] mb-1">Nama Penyelenggara</label>
            <input
              value={form.organizer_name}
              onChange={(e) => setForm({ ...form, organizer_name: e.target.value })}
              className={inputCls}
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-bold text-[#111111] mb-1">Email Panitia</label>
              <input
                value={form.contact_email}
                onChange={(e) => setForm({ ...form, contact_email: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#111111] mb-1">Telepon Panitia</label>
              <input
                value={form.contact_phone}
                onChange={(e) => setForm({ ...form, contact_phone: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-[#111111] mb-1">Deskripsi Penyelenggara</label>
            <textarea
              rows={2}
              value={form.organizer_description}
              onChange={(e) => setForm({ ...form, organizer_description: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>
      )}

      {/* Section 02: Latar Belakang & Tujuan */}
      {section === 'latar' && (
        <div className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-[#111111] mb-1">Latar Belakang Acara</label>
            <textarea
              rows={4}
              value={plan.background_text}
              onChange={(e) => updatePlan('background_text', e.target.value)}
              className={inputCls}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#111111]">Tujuan Acara</span>
              <button
                type="button"
                onClick={() => updatePlan('goals', [...plan.goals, 'Tujuan baru festival'])}
                className="inline-flex items-center gap-1 text-xs font-extrabold text-[#6B4CE6] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Tambah Tujuan
              </button>
            </div>
            {plan.goals.map((g, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  value={g}
                  onChange={(e) => {
                    const next = [...plan.goals];
                    next[idx] = e.target.value;
                    updatePlan('goals', next);
                  }}
                  className={`flex-1 ${inputCls}`}
                />
                <button
                  type="button"
                  onClick={() => updatePlan('goals', plan.goals.filter((_, i) => i !== idx))}
                  className="p-2 text-[#FF5CA8] hover:text-[#111111] cursor-pointer"
                  aria-label="Hapus tujuan"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#111111]">Manfaat Acara</span>
              <button
                type="button"
                onClick={() => updatePlan('benefits', [...plan.benefits, 'Manfaat baru festival'])}
                className="inline-flex items-center gap-1 text-xs font-extrabold text-[#6B4CE6] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Tambah Manfaat
              </button>
            </div>
            {plan.benefits.map((b, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  value={b}
                  onChange={(e) => {
                    const next = [...plan.benefits];
                    next[idx] = e.target.value;
                    updatePlan('benefits', next);
                  }}
                  className={`flex-1 ${inputCls}`}
                />
                <button
                  type="button"
                  onClick={() => updatePlan('benefits', plan.benefits.filter((_, i) => i !== idx))}
                  className="p-2 text-[#FF5CA8] hover:text-[#111111] cursor-pointer"
                  aria-label="Hapus manfaat"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section 03: Target Audiens & Stakeholders */}
      {section === 'audiens' && (
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-[#1E2A78]">Segmen Target Audiens</h3>
              <button
                type="button"
                onClick={() =>
                  updatePlan('audiences', [
                    ...plan.audiences,
                    { segment: 'Segmen Baru', ageRange: '18–35 tahun', description: '' },
                  ])
                }
                className="inline-flex items-center gap-1 text-xs font-extrabold text-[#6B4CE6] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Tambah Audiens
              </button>
            </div>
            {plan.audiences.map((aud, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-xl bg-[#FDE68A]/35 p-3 border border-[#111111]/20">
                <input
                  placeholder="Segmen"
                  value={aud.segment}
                  onChange={(e) => {
                    const next = [...plan.audiences];
                    next[idx] = { ...aud, segment: e.target.value };
                    updatePlan('audiences', next);
                  }}
                  className={smallInputCls}
                />
                <input
                  placeholder="Rentang Usia"
                  value={aud.ageRange}
                  onChange={(e) => {
                    const next = [...plan.audiences];
                    next[idx] = { ...aud, ageRange: e.target.value };
                    updatePlan('audiences', next);
                  }}
                  className={smallInputCls}
                />
                <div className="flex gap-2">
                  <input
                    placeholder="Deskripsi"
                    value={aud.description}
                    onChange={(e) => {
                      const next = [...plan.audiences];
                      next[idx] = { ...aud, description: e.target.value };
                      updatePlan('audiences', next);
                    }}
                    className={`flex-1 ${smallInputCls}`}
                  />
                  <button
                    type="button"
                    onClick={() => updatePlan('audiences', plan.audiences.filter((_, i) => i !== idx))}
                    className="p-1.5 text-[#FF5CA8] hover:text-[#111111] cursor-pointer"
                    aria-label="Hapus segmen"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-[#1E2A78]">Pemangku Kepentingan (Stakeholders)</h3>
              <button
                type="button"
                onClick={() =>
                  updatePlan('stakeholders', [
                    ...plan.stakeholders,
                    { role: 'Pemangku Kepentingan Baru (Sampel)', involvement: '', isSample: true },
                  ])
                }
                className="inline-flex items-center gap-1 text-xs font-extrabold text-[#6B4CE6] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Tambah Stakeholder
              </button>
            </div>
            {plan.stakeholders.map((st, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-2 rounded-xl bg-[#56CCF2]/15 p-3 border border-[#111111]/20">
                <input
                  placeholder="Peran / Pihak"
                  value={st.role}
                  onChange={(e) => {
                    const next = [...plan.stakeholders];
                    next[idx] = { ...st, role: e.target.value };
                    updatePlan('stakeholders', next);
                  }}
                  className={smallInputCls}
                />
                <div className="flex gap-2">
                  <input
                    placeholder="Keterlibatan"
                    value={st.involvement}
                    onChange={(e) => {
                      const next = [...plan.stakeholders];
                      next[idx] = { ...st, involvement: e.target.value };
                      updatePlan('stakeholders', next);
                    }}
                    className={`flex-1 ${smallInputCls}`}
                  />
                  <button
                    type="button"
                    onClick={() => updatePlan('stakeholders', plan.stakeholders.filter((_, i) => i !== idx))}
                    className="p-1.5 text-[#FF5CA8] hover:text-[#111111] cursor-pointer"
                    aria-label="Hapus stakeholder"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section 04: Konsep Festival & 5 Zona */}
      {section === 'zona' && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#111111] mb-1">Konsep Umum Festival</label>
            <textarea
              rows={3}
              value={plan.festival_concept}
              onChange={(e) => updatePlan('festival_concept', e.target.value)}
              className={inputCls}
            />
          </div>
          <div className="space-y-3">
            {plan.zones.map((z, idx) => (
              <div key={z.id} className="rounded-xl bg-[#FDE68A]/35 p-4 border border-[#111111]/20 space-y-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    value={z.subtitle}
                    onChange={(e) => {
                      const next = [...plan.zones];
                      next[idx] = { ...z, subtitle: e.target.value };
                      updatePlan('zones', next);
                    }}
                    placeholder="Subjudul Zona"
                    className={`${smallInputCls} font-semibold`}
                  />
                  <div className="px-3 py-1.5 text-xs font-extrabold text-[#6B4CE6]">
                    {z.name} ({z.code})
                  </div>
                </div>
                <textarea
                  rows={2}
                  value={z.description}
                  onChange={(e) => {
                    const next = [...plan.zones];
                    next[idx] = { ...z, description: e.target.value };
                    updatePlan('zones', next);
                  }}
                  className={`w-full ${smallInputCls}`}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section 05-06: Kategori Penyewa & Tiket */}
      {section === 'tenant_tiket' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#111111] mb-1">Kebijakan Penyewa &amp; UMKM</label>
              <textarea
                rows={2}
                value={plan.tenant_policy_summary}
                onChange={(e) => updatePlan('tenant_policy_summary', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border-2 border-[#111111]/20 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#111111] mb-1">Batas Harga Hemat (Rp)</label>
              <input
                type="number"
                step={1000}
                value={plan.affordable_price_cap}
                onChange={(e) => updatePlan('affordable_price_cap', Number(e.target.value))}
                className="w-full px-3 py-2 rounded-lg border-2 border-[#111111]/20 text-sm font-mono"
              />
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-extrabold text-[#1E2A78]">Kategori Penyewa</h3>
            {plan.tenant_categories.map((tc, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-4 gap-2 rounded-xl bg-[#A3E635]/20 p-3 border border-[#111111]/20">
                <input
                  value={tc.category}
                  onChange={(e) => {
                    const next = [...plan.tenant_categories];
                    next[idx] = { ...tc, category: e.target.value };
                    updatePlan('tenant_categories', next);
                  }}
                  className={`${smallInputCls} font-semibold`}
                />
                <input
                  value={tc.quota}
                  onChange={(e) => {
                    const next = [...plan.tenant_categories];
                    next[idx] = { ...tc, quota: e.target.value };
                    updatePlan('tenant_categories', next);
                  }}
                  className={smallInputCls}
                />
                <input
                  value={tc.priceRange}
                  onChange={(e) => {
                    const next = [...plan.tenant_categories];
                    next[idx] = { ...tc, priceRange: e.target.value };
                    updatePlan('tenant_categories', next);
                  }}
                  className={`${smallInputCls} font-mono`}
                />
                <input
                  value={tc.notes}
                  onChange={(e) => {
                    const next = [...plan.tenant_categories];
                    next[idx] = { ...tc, notes: e.target.value };
                    updatePlan('tenant_categories', next);
                  }}
                  className={smallInputCls}
                />
              </div>
            ))}
          </div>

          <div className="space-y-3 pt-2 border-t-2 border-[#111111]/10">
            <div>
              <label className="block text-xs font-bold text-[#111111] mb-1">Panduan Pendaftaran Pengunjung</label>
              <textarea
                rows={2}
                value={plan.registration_guide}
                onChange={(e) => updatePlan('registration_guide', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border-2 border-[#111111]/20 text-xs"
              />
            </div>
            {plan.ticket_tiers.map((tier, idx) => (
              <div key={tier.category} className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-xl bg-[#56CCF2]/15 p-3 border border-[#111111]/20">
                <div className="text-xs font-extrabold text-[#1E2A78] flex items-center">{tier.category}</div>
                <input
                  value={tier.priceLabel}
                  onChange={(e) => {
                    const next = [...plan.ticket_tiers];
                    next[idx] = { ...tier, priceLabel: e.target.value };
                    updatePlan('ticket_tiers', next);
                  }}
                  placeholder="Label Harga"
                  className={smallInputCls}
                />
                <input
                  value={tier.quotaLabel}
                  onChange={(e) => {
                    const next = [...plan.ticket_tiers];
                    next[idx] = { ...tier, quotaLabel: e.target.value };
                    updatePlan('ticket_tiers', next);
                  }}
                  placeholder="Kuota"
                  className={smallInputCls}
                />
                <input
                  value={tier.benefits}
                  onChange={(e) => {
                    const next = [...plan.ticket_tiers];
                    next[idx] = { ...tier, benefits: e.target.value };
                    updatePlan('ticket_tiers', next);
                  }}
                  placeholder="Manfaat Tiket"
                  className={`sm:col-span-3 ${smallInputCls}`}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section 07-10: Program 3 Hari, Rincian, Hiburan & Sponsor */}
      {section === 'program_rincian' && (
        <div className="space-y-5">
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold text-[#1E2A78]">Tema Program Tiga Hari</h3>
            {plan.three_day_themes.map((day, idx) => (
              <div key={day.dayNumber} className="rounded-xl bg-[#FDE68A]/35 p-3 border border-[#111111]/20 space-y-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    value={day.title}
                    onChange={(e) => {
                      const next = [...plan.three_day_themes];
                      next[idx] = { ...day, title: e.target.value };
                      updatePlan('three_day_themes', next);
                    }}
                    className={`${smallInputCls} font-bold`}
                  />
                  <input
                    value={day.dateLabel}
                    onChange={(e) => {
                      const next = [...plan.three_day_themes];
                      next[idx] = { ...day, dateLabel: e.target.value };
                      updatePlan('three_day_themes', next);
                    }}
                    className={`${smallInputCls} font-mono`}
                  />
                </div>
                <input
                  value={day.summary}
                  onChange={(e) => {
                    const next = [...plan.three_day_themes];
                    next[idx] = { ...day, summary: e.target.value };
                    updatePlan('three_day_themes', next);
                  }}
                  className={`w-full ${smallInputCls}`}
                />
              </div>
            ))}
          </div>

          <div>
            <label className="block text-xs font-bold text-[#111111] mb-1">08. Rincian Acara &amp; Alur Operasional Pengunjung</label>
            <textarea
              rows={3}
              value={plan.event_details_notes}
              onChange={(e) => updatePlan('event_details_notes', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border-2 border-[#111111]/20 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#111111] mb-1">09. Ringkasan Informasi Pemain &amp; Hiburan</label>
            <textarea
              rows={2}
              value={plan.entertainment_overview}
              onChange={(e) => updatePlan('entertainment_overview', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border-2 border-[#111111]/20 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#111111] mb-1">10. Ringkasan Skema Sponsor &amp; Kemitraan</label>
            <textarea
              rows={2}
              value={plan.sponsorship_overview}
              onChange={(e) => updatePlan('sponsorship_overview', e.target.value)}
              className="w-full px-3 py-2 rounded-lg border-2 border-[#111111]/20 text-xs"
            />
          </div>
        </div>
      )}

      {/* Section 11-13: Fasilitas, KPI & Promosi */}
      {section === 'fasilitas_kpi_promosi' && (
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold text-[#1E2A78]">11. Fasilitas Acara</h3>
              <button
                type="button"
                onClick={() =>
                  updatePlan('facilities', [
                    ...plan.facilities,
                    { name: 'Fasilitas Baru', location: 'Area Urban Forest Cipete', description: '' },
                  ])
                }
                className="inline-flex items-center gap-1 text-xs font-extrabold text-[#6B4CE6] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Tambah Fasilitas
              </button>
            </div>
            {plan.facilities.map((f, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-xl bg-[#56CCF2]/15 p-3 border border-[#111111]/20">
                <input
                  value={f.name}
                  onChange={(e) => {
                    const next = [...plan.facilities];
                    next[idx] = { ...f, name: e.target.value };
                    updatePlan('facilities', next);
                  }}
                  className={`${smallInputCls} font-semibold`}
                />
                <input
                  value={f.location}
                  onChange={(e) => {
                    const next = [...plan.facilities];
                    next[idx] = { ...f, location: e.target.value };
                    updatePlan('facilities', next);
                  }}
                  className={smallInputCls}
                />
                <div className="flex gap-2">
                  <input
                    value={f.description}
                    onChange={(e) => {
                      const next = [...plan.facilities];
                      next[idx] = { ...f, description: e.target.value };
                      updatePlan('facilities', next);
                    }}
                    className={`flex-1 ${smallInputCls}`}
                  />
                  <button
                    type="button"
                    onClick={() => updatePlan('facilities', plan.facilities.filter((_, i) => i !== idx))}
                    className="p-1.5 text-[#FF5CA8] hover:text-[#111111] cursor-pointer"
                    aria-label="Hapus fasilitas"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold text-[#1E2A78]">12. Indikator Keberhasilan Acara (KPI)</h3>
              <button
                type="button"
                onClick={() =>
                  updatePlan('success_indicators', [
                    ...plan.success_indicators,
                    { metric: 'Indikator Baru', target: '', measurementMethod: '' },
                  ])
                }
                className="inline-flex items-center gap-1 text-xs font-extrabold text-[#6B4CE6] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Tambah KPI
              </button>
            </div>
            {plan.success_indicators.map((ind, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-xl bg-[#A3E635]/20 p-3 border border-[#111111]/20">
                <input
                  value={ind.metric}
                  onChange={(e) => {
                    const next = [...plan.success_indicators];
                    next[idx] = { ...ind, metric: e.target.value };
                    updatePlan('success_indicators', next);
                  }}
                  className={`${smallInputCls} font-semibold`}
                />
                <input
                  value={ind.target}
                  onChange={(e) => {
                    const next = [...plan.success_indicators];
                    next[idx] = { ...ind, target: e.target.value };
                    updatePlan('success_indicators', next);
                  }}
                  className={smallInputCls}
                />
                <div className="flex gap-2">
                  <input
                    value={ind.measurementMethod}
                    onChange={(e) => {
                      const next = [...plan.success_indicators];
                      next[idx] = { ...ind, measurementMethod: e.target.value };
                      updatePlan('success_indicators', next);
                    }}
                    className={`flex-1 ${smallInputCls}`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updatePlan(
                        'success_indicators',
                        plan.success_indicators.filter((_, i) => i !== idx)
                      )
                    }
                    className="p-1.5 text-[#FF5CA8] hover:text-[#111111] cursor-pointer"
                    aria-label="Hapus KPI"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold text-[#1E2A78]">13. Strategi Promosi Acara</h3>
              <button
                type="button"
                onClick={() =>
                  updatePlan('promotion_channels', [
                    ...plan.promotion_channels,
                    { phase: 'Fase Baru', channel: '', tactic: '' },
                  ])
                }
                className="inline-flex items-center gap-1 text-xs font-extrabold text-[#6B4CE6] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Tambah Taktik
              </button>
            </div>
            {plan.promotion_channels.map((pr, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-xl bg-[#FF85C0]/15 p-3 border border-[#111111]/20">
                <input
                  value={pr.phase}
                  onChange={(e) => {
                    const next = [...plan.promotion_channels];
                    next[idx] = { ...pr, phase: e.target.value };
                    updatePlan('promotion_channels', next);
                  }}
                  className={`${smallInputCls} font-semibold`}
                />
                <input
                  value={pr.channel}
                  onChange={(e) => {
                    const next = [...plan.promotion_channels];
                    next[idx] = { ...pr, channel: e.target.value };
                    updatePlan('promotion_channels', next);
                  }}
                  className={smallInputCls}
                />
                <div className="flex gap-2">
                  <input
                    value={pr.tactic}
                    onChange={(e) => {
                      const next = [...plan.promotion_channels];
                      next[idx] = { ...pr, tactic: e.target.value };
                      updatePlan('promotion_channels', next);
                    }}
                    className={`flex-1 ${smallInputCls}`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updatePlan(
                        'promotion_channels',
                        plan.promotion_channels.filter((_, i) => i !== idx)
                      )
                    }
                    className="p-1.5 text-[#FF5CA8] hover:text-[#111111] cursor-pointer"
                    aria-label="Hapus taktik"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </form>
  );
}
