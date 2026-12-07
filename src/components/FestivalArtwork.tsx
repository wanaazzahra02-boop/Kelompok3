export type ArtworkVariant = 'hero' | 'food' | 'drink' | 'snack' | 'cooking' | 'spicy' | 'stage';

interface FestivalArtworkProps {
  variant: ArtworkVariant;
  className?: string;
  label?: string;
}

export function FestivalArtwork({ variant, className = '', label }: FestivalArtworkProps) {
  if (variant === 'hero') {
    return (
      <svg
        viewBox="0 0 800 500"
        role="img"
        aria-label={label || 'Ilustrasi Festival Kuliner MaMiMuRia Fest 2027 di Urban Forest Cipete'}
        className={`w-full h-full ${className}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="800" height="500" fill="#1E2A78" />
        <rect x="0" y="0" width="800" height="310" fill="#6B4CE6" opacity="0.35" />
        <circle cx="650" cy="105" r="70" fill="#FFE600" opacity="0.9" />
        <circle cx="650" cy="105" r="96" fill="#FFE600" opacity="0.2" />

        <path d="M0 70 Q200 130 400 78 T800 72" stroke="#FDE68A" strokeWidth="2.5" fill="none" opacity="0.65" />
        {[70, 150, 230, 315, 400, 485, 570, 660, 740].map((cx, i) => (
          <circle
            key={cx}
            cx={cx}
            cy={i % 2 === 0 ? 95 : 104}
            r="7"
            fill={i % 3 === 0 ? '#FFE600' : i % 3 === 1 ? '#FF5CA8' : '#A3E635'}
          />
        ))}

        <polygon points="400,145 270,225 530,225" fill="#FF5CA8" />
        <polygon points="400,120 330,170 470,170" fill="#FFE600" />
        <rect x="305" y="225" width="190" height="105" fill="#56CCF2" opacity="0.22" />

        <g transform="translate(55 215)">
          <rect x="0" y="38" width="215" height="145" rx="12" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
          <path d="M-8 42 L223 42 L208 0 L7 0 Z" fill="#6B4CE6" />
          {[0, 44, 88, 132, 176].map((x) => (
            <rect key={x} x={x} y="0" width="22" height="42" fill="#FFE600" />
          ))}
          <rect x="18" y="62" width="179" height="28" rx="6" fill="#1E2A78" />
          <text x="107" y="81" textAnchor="middle" fill="#FFE600" fontSize="14" fontWeight="800" fontFamily="sans-serif">
            FOODIE MARKET
          </text>
          <rect x="24" y="106" width="167" height="18" rx="4" fill="#A3E635" />
          <circle cx="65" cy="148" r="18" fill="#FF5CA8" />
          <circle cx="112" cy="148" r="18" fill="#279AF1" />
          <circle cx="159" cy="148" r="18" fill="#F7D046" />
        </g>

        <g transform="translate(530 225)">
          <rect x="0" y="38" width="215" height="135" rx="12" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
          <path d="M-8 42 L223 42 L208 0 L7 0 Z" fill="#279AF1" />
          {[0, 44, 88, 132, 176].map((x) => (
            <rect key={x} x={x} y="0" width="22" height="42" fill="#FF85C0" />
          ))}
          <rect x="18" y="60" width="179" height="28" rx="6" fill="#1E2A78" />
          <text x="107" y="79" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily="sans-serif">
            DRINK &amp; SNACK
          </text>
          <rect x="46" y="105" width="28" height="46" rx="5" fill="#F7D046" />
          <rect x="94" y="105" width="28" height="46" rx="5" fill="#FF5CA8" />
          <rect x="142" y="105" width="28" height="46" rx="5" fill="#A3E635" />
        </g>

        <rect x="0" y="380" width="800" height="120" fill="#111111" />
        <rect x="255" y="290" width="290" height="62" rx="14" fill="#FFE600" stroke="#111111" strokeWidth="3" />
        <text x="400" y="317" textAnchor="middle" fill="#111111" fontSize="16" fontWeight="800" fontFamily="sans-serif">
          MAMIMURIA FEST 2027
        </text>
        <text x="400" y="338" textAnchor="middle" fill="#1E2A78" fontSize="12" fontWeight="800" fontFamily="sans-serif">
          5 ZONA · URBAN FOREST CIPETE
        </text>
      </svg>
    );
  }

  if (variant === 'food') {
    return (
      <svg
        viewBox="0 0 400 300"
        role="img"
        aria-label={label || 'Ilustrasi Menu Makanan Nusantara'}
        className={`w-full h-full ${className}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="400" height="300" fill="#FDE68A" />
        <circle cx="340" cy="48" r="56" fill="#FF5CA8" opacity="0.3" />
        <circle cx="52" cy="255" r="64" fill="#279AF1" opacity="0.25" />
        <ellipse cx="200" cy="165" rx="132" ry="86" fill="#FFFFFF" stroke="#111111" strokeWidth="4" />
        <ellipse cx="200" cy="165" rx="108" ry="66" fill="#FDE68A" opacity="0.5" />
        <path d="M110 155 C135 120, 225 118, 252 150 C225 186, 138 188, 110 155 Z" fill="#1E2A78" />
        <path d="M122 153 C144 128, 214 127, 238 150 C215 176, 145 177, 122 153 Z" fill="#A3E635" />
        <ellipse cx="222" cy="184" rx="44" ry="26" fill="#F7D046" stroke="#111111" strokeWidth="3" />
        <circle cx="256" cy="142" r="22" fill="#FF5CA8" stroke="#111111" strokeWidth="3" />
      </svg>
    );
  }

  if (variant === 'drink') {
    return (
      <svg
        viewBox="0 0 400 300"
        role="img"
        aria-label={label || 'Ilustrasi Minuman Segar Festival'}
        className={`w-full h-full ${className}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="400" height="300" fill="#56CCF2" />
        <circle cx="85" cy="60" r="65" fill="#FFE600" opacity="0.6" />
        <g transform="translate(105 58)">
          <path d="M18 45 H92 L82 185 H28 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="4" strokeLinejoin="round" />
          <path d="M23 90 H87 L81 182 H29 Z" fill="#A3E635" />
          <rect x="12" y="34" width="86" height="14" rx="7" fill="#FF5CA8" stroke="#111111" strokeWidth="3" />
          <path d="M62 34 L76 0" stroke="#111111" strokeWidth="5" strokeLinecap="round" />
        </g>
        <g transform="translate(215 74)">
          <path d="M14 40 H84 L75 168 H23 Z" fill="#F7D046" stroke="#111111" strokeWidth="4" strokeLinejoin="round" />
          <rect x="8" y="28" width="82" height="13" rx="6.5" fill="#6B4CE6" stroke="#111111" strokeWidth="3" />
          <path d="M46 28 L58 -6" stroke="#111111" strokeWidth="5" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (variant === 'snack') {
    return (
      <svg
        viewBox="0 0 400 300"
        role="img"
        aria-label={label || 'Ilustrasi Camilan & Dimsum Festival'}
        className={`w-full h-full ${className}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="400" height="300" fill="#FF85C0" />
        <g transform="translate(72 72)">
          <circle cx="88" cy="88" r="76" fill="#F7D046" stroke="#111111" strokeWidth="4" />
          <circle cx="88" cy="88" r="60" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
          <circle cx="68" cy="70" r="18" fill="#A3E635" stroke="#111111" strokeWidth="3" />
          <circle cx="108" cy="70" r="18" fill="#56CCF2" stroke="#111111" strokeWidth="3" />
          <circle cx="88" cy="108" r="18" fill="#FFE600" stroke="#111111" strokeWidth="3" />
        </g>
        <g transform="translate(225 110)">
          <rect x="0" y="25" width="125" height="82" rx="16" fill="#1E2A78" stroke="#111111" strokeWidth="3" />
          <circle cx="34" cy="66" r="19" fill="#F7D046" stroke="#111111" strokeWidth="2.5" />
          <circle cx="64" cy="66" r="19" fill="#F7D046" stroke="#111111" strokeWidth="2.5" />
          <circle cx="94" cy="66" r="19" fill="#F7D046" stroke="#111111" strokeWidth="2.5" />
        </g>
      </svg>
    );
  }

  if (variant === 'cooking') {
    return (
      <svg
        viewBox="0 0 400 300"
        role="img"
        aria-label={label || 'Ilustrasi Demo Masak Live Cooking'}
        className={`w-full h-full ${className}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="400" height="300" fill="#1E2A78" />
        <rect x="24" y="24" width="352" height="252" rx="22" fill="#FDE68A" stroke="#111111" strokeWidth="4" />
        <path d="M115 170 Q200 245 285 170 Z" fill="#111111" />
        <line x1="285" y1="170" x2="335" y2="148" stroke="#FF5CA8" strokeWidth="10" strokeLinecap="round" />
        <path d="M168 232 Q185 196 200 226 Q215 192 232 232 Z" fill="#FF5CA8" />
        <path d="M182 232 Q200 205 218 232 Z" fill="#FFE600" />
      </svg>
    );
  }

  if (variant === 'spicy') {
    return (
      <svg
        viewBox="0 0 400 300"
        role="img"
        aria-label={label || 'Ilustrasi Tantangan Makanan Pedas'}
        className={`w-full h-full ${className}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="400" height="300" fill="#6B4CE6" />
        <circle cx="200" cy="150" r="112" fill="#FFE600" stroke="#111111" strokeWidth="4" />
        <path d="M118 158 Q200 240 282 158 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="4" />
        <path d="M130 155 Q165 130 200 155 Q235 130 270 155" stroke="#FF5CA8" strokeWidth="8" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label={label || 'Ilustrasi Panggung Hiburan & Komunitas'}
      className={`w-full h-full ${className}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="400" height="300" fill="#1E2A78" />
      <polygon points="80,260 200,40 320,260" fill="#279AF1" opacity="0.35" />
      <rect x="60" y="210" width="280" height="34" rx="10" fill="#FFE600" stroke="#111111" strokeWidth="3" />
      <circle cx="200" cy="128" r="32" fill="#FF5CA8" stroke="#111111" strokeWidth="4" />
      <rect x="194" y="160" width="12" height="50" fill="#FFFFFF" />
      <text x="200" y="232" textAnchor="middle" fill="#111111" fontSize="14" fontWeight="800" fontFamily="sans-serif">
        ENTERTAINMENT STAGE
      </text>
    </svg>
  );
}
