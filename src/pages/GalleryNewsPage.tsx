import { Calendar, Newspaper, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { PageHeader } from '../components/ui/DesignSystem';
import { useFestival } from '../context/FestivalContext';
import type { GalleryItem, NewsItem } from '../types/festival';

export function GalleryNewsPage() {
  const { bundle, loading } = useFestival();
  const { gallery, news } = bundle;

  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const [galleryCategory, setGalleryCategory] = useState('Semua');

  useEffect(() => {
    if (!selectedNews && !selectedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedNews(null);
        setSelectedPhoto(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [selectedNews, selectedPhoto]);

  const publishedNews = news.filter((n) => n.is_published);
  const galleryCategories = ['Semua', ...Array.from(new Set(gallery.map((g) => g.category)))];
  const filteredGallery = gallery.filter(
    (g) => galleryCategory === 'Semua' || g.category === galleryCategory
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      <PageHeader
        eyebrow="Informasi & Dokumentasi"
        title="Galeri & Berita Festival"
        description="Ikuti pengumuman resmi, informasi pendaftaran UMKM, dan pratinjau visual kegiatan MaMiMuRia Fest 2027 di Urban Forest Cipete. Konten dapat diperbarui langsung dari Dasbor Admin."
      />

      {/* Berita & Pengumuman */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <Newspaper className="w-5 h-5 text-[#6B4CE6]" />
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1E2A78]">
            Berita &amp; Pengumuman Terbaru
          </h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-52 rounded-2xl bg-[#FDE68A]/50 animate-pulse" />
            ))}
          </div>
        ) : publishedNews.length === 0 ? (
          <div className="rounded-2xl bg-[#FDE68A]/40 border-2 border-[#111111] p-8 text-center">
            <p className="text-sm font-bold text-[#1E2A78]">Belum ada berita yang diterbitkan.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {publishedNews.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-extrabold text-[#6B4CE6] mb-2">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-[#111111]/70 font-mono">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.published_at}
                    </span>
                  </div>
                  <h3 className="font-display font-extrabold text-lg text-[#1E2A78] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#111111]/80 mt-2 leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedNews(item)}
                  className="inline-flex items-center min-h-[36px] py-1 text-left text-xs font-extrabold text-[#FF5CA8] hover:text-[#6B4CE6] hover:underline cursor-pointer w-fit"
                >
                  Baca Selengkapnya →
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Galeri Foto */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1E2A78]">
            Galeri Kegiatan &amp; Kurasi Kuliner
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setGalleryCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border-2 transition-colors cursor-pointer ${
                  galleryCategory === cat
                    ? 'bg-[#1E2A78] text-[#FFE600] border-[#111111]'
                    : 'bg-white text-[#111111] border-[#111111]/25 hover:bg-[#FDE68A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredGallery.length === 0 ? (
          <div className="rounded-2xl bg-[#FDE68A]/40 border-2 border-[#111111] p-8 text-center">
            <p className="text-sm font-bold text-[#1E2A78]">
              Belum ada foto galeri pada kategori yang dipilih.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedPhoto(photo)}
                className="text-left rounded-2xl bg-white border-2 border-[#111111] shadow-[5px_5px_0_#111111] overflow-hidden group cursor-pointer"
              >
                <div className="aspect-[4/3] bg-[#FDE68A] border-b-2 border-[#111111] overflow-hidden">
                  <SafeImage
                    src={photo.image_url}
                    alt={photo.title}
                    fallbackLabel={photo.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <div className="text-xs font-extrabold text-[#6B4CE6]">
                    {photo.category} · {photo.taken_date}
                  </div>
                  <h3 className="font-display font-extrabold text-base text-[#1E2A78] mt-1">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-[#111111]/75 mt-1 line-clamp-2">{photo.caption}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Modal Baca Berita */}
      {selectedNews && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          className="fixed inset-0 z-50 bg-[#111111]/65 flex items-center justify-center p-3 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedNews(null);
          }}
        >
          <div className="w-full max-w-xl rounded-2xl bg-white border-2 border-[#111111] shadow-[6px_6px_0_#111111] p-5 sm:p-8 space-y-4 max-h-[88vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold text-[#6B4CE6]">
                  {selectedNews.category} · {selectedNews.published_at}
                </p>
                <h2 id="news-modal-title" className="font-display font-extrabold text-xl sm:text-2xl text-[#1E2A78] mt-1">
                  {selectedNews.title}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Tutup artikel"
                onClick={() => setSelectedNews(null)}
                className="p-2 rounded-xl hover:bg-[#FDE68A] text-[#111111] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm font-bold text-[#111111]/85">{selectedNews.summary}</p>
            <div className="border-t-2 border-[#111111]/15 pt-4 text-sm text-[#111111]/85 leading-relaxed whitespace-pre-line text-justify">
              {selectedNews.content}
            </div>
          </div>
        </div>
      )}

      {/* Modal Lightbox Foto */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="photo-modal-title"
          className="fixed inset-0 z-50 bg-[#111111]/80 flex items-center justify-center p-3 sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedPhoto(null);
          }}
        >
          <div className="w-full max-w-2xl rounded-2xl bg-white overflow-hidden border-2 border-[#111111] shadow-[6px_6px_0_#111111] max-h-[90vh] overflow-y-auto">
            <div className="aspect-[16/10] bg-[#FDE68A] border-b-2 border-[#111111]">
              <SafeImage
                src={selectedPhoto.image_url}
                alt={selectedPhoto.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold text-[#6B4CE6]">
                  {selectedPhoto.category} · {selectedPhoto.taken_date}
                </p>
                <h2 id="photo-modal-title" className="font-display font-extrabold text-lg text-[#1E2A78] mt-0.5">
                  {selectedPhoto.title}
                </h2>
                <p className="text-sm text-[#111111]/80 mt-1">{selectedPhoto.caption}</p>
              </div>
              <button
                type="button"
                aria-label="Tutup pratinjau foto"
                onClick={() => setSelectedPhoto(null)}
                className="p-2 rounded-xl hover:bg-[#FDE68A] text-[#111111] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
