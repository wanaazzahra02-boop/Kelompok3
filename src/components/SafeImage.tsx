import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { isSafeHttpOrLocalUrl } from '../context/FestivalContext';
import { type ArtworkVariant, FestivalArtwork } from './FestivalArtwork';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

const ART_VARIANTS: ArtworkVariant[] = ['hero', 'food', 'drink', 'snack', 'cooking', 'spicy', 'stage'];

export function SafeImage({ src, alt, className = '', fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const trimmed = (src || '').trim();

  if (trimmed.startsWith('art://')) {
    const rawVariant = trimmed.replace('art://', '') as ArtworkVariant;
    const variant: ArtworkVariant = ART_VARIANTS.includes(rawVariant) ? rawVariant : 'food';
    return <FestivalArtwork variant={variant} label={alt} className={className} />;
  }

  const validSrc = trimmed && isSafeHttpOrLocalUrl(trimmed) ? trimmed : '';

  if (!validSrc || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#FDE68A] text-[#111111] p-4 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-xl bg-[#FF85C0] border-2 border-[#111111] flex items-center justify-center mb-2 text-[#111111]">
          <UtensilsCrossed className="w-5 h-5" />
        </div>
        <span className="text-xs font-bold tracking-tight line-clamp-2 max-w-[180px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={validSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
