export function StreetFoodStickers({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Stylized Skewer / Satay */}
      <g transform="translate(8 8) rotate(-8)">
        <rect x="4" y="18" width="38" height="12" rx="6" fill="#FFE600" stroke="#111111" strokeWidth="2.5" />
        <circle cx="14" cy="24" r="5" fill="#FF5CA8" stroke="#111111" strokeWidth="1.8" />
        <circle cx="26" cy="24" r="5" fill="#A3E635" stroke="#111111" strokeWidth="1.8" />
        <line x1="42" y1="24" x2="54" y2="24" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Stylized Beverage Cup */}
      <g transform="translate(74 6)">
        <path d="M10 18H36L32 48H14L10 18Z" fill="#56CCF2" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M8 18H38" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
        <path d="M26 18L31 6" stroke="#FF5CA8" strokeWidth="3" strokeLinecap="round" />
        <circle cx="23" cy="33" r="4" fill="#FFE600" stroke="#111111" strokeWidth="1.5" />
      </g>
      {/* Stylized Star / Spice Sticker */}
      <g transform="translate(130 12) rotate(12)">
        <path
          d="M14 10C22 10 30 18 28 32C26 42 16 44 12 36C9 29 10 16 14 10Z"
          fill="#FF5CA8"
          stroke="#111111"
          strokeWidth="2.5"
        />
        <path d="M16 10C16 5 20 3 23 4" stroke="#A3E635" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function ZoneIconSticker({ index }: { index: number }) {
  const styles = [
    { bg: '#6B4CE6', text: '#FFFFFF' },
    { bg: '#279AF1', text: '#FFFFFF' },
    { bg: '#F7D046', text: '#111111' },
    { bg: '#FF5CA8', text: '#111111' },
    { bg: '#1E2A78', text: '#FFE600' },
  ];
  const theme = styles[index % styles.length];
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center justify-center w-9 h-9 rounded-xl border-2 border-[#111111] shadow-[2px_2px_0_#111111] font-display font-extrabold text-sm shrink-0"
      style={{
        backgroundColor: theme.bg,
        color: theme.text,
      }}
    >
      0{index + 1}
    </span>
  );
}
