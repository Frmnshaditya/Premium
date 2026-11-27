import React from 'react';

/**
 * Golden Minang Suntiang Crown used for the 00:00 opening zoom-out reveal.
 */
export const SuntiangCrownSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 260 180"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="suntiangGold" x1="0" y1="0" x2="260" y2="180" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF2B8" />
        <stop offset="45%" stopColor="#E5B85C" />
        <stop offset="100%" stopColor="#9C6A1D" />
      </linearGradient>
    </defs>
    {/* Radiating Suntiang tiered spires */}
    <path
      d="M130 12L146 66L182 24L168 78L216 48L186 96L238 82L194 118L246 122L192 140H68L14 122L66 118L22 82L74 96L44 48L92 78L78 24L114 66L130 12Z"
      fill="url(#suntiangGold)"
      stroke="#7A4F10"
      strokeWidth="1.4"
    />
    {/* Filigree diamond lattice */}
    <path
      d="M78 136L104 92L130 136L156 92L182 136M92 136L130 74L168 136"
      stroke="#FFF6D1"
      strokeWidth="1.5"
      strokeOpacity="0.85"
    />
    <rect x="64" y="138" width="132" height="16" rx="6" fill="url(#suntiangGold)" stroke="#7A4F10" strokeWidth="1.2" />
  </svg>
);

/**
 * Golden Minang Rumah Gadang Crest icon shown above We Are Getting Married, Save The Date, and Love Story.
 */
export const RumahGadangCrest: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 56"
    fill="none"
    aria-hidden="true"
    className={`w-24 h-11 mx-auto ${className}`}
  >
    <defs>
      <linearGradient id="goldGonjong" x1="0" y1="0" x2="120" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E6CE9A" />
        <stop offset="50%" stopColor="#B89352" />
        <stop offset="100%" stopColor="#8C6B32" />
      </linearGradient>
    </defs>
    <path
      d="M10 10C18 22 27 25 35 16C41 25 49 26 60 6C71 26 79 25 85 16C93 25 102 22 110 10C104 26 98 32 94 34H26C22 32 16 26 10 10Z"
      fill="url(#goldGonjong)"
      stroke="#5C4118"
      strokeWidth="0.9"
    />
    <path
      d="M50 34L60 19L70 34H50Z"
      fill="#7A5A2B"
      stroke="#E6CE9A"
      strokeWidth="0.8"
    />
    <rect x="28" y="34" width="64" height="12" fill="url(#goldGonjong)" stroke="#5C4118" strokeWidth="0.8" />
    <path d="M34 46V53M46 46V53M60 46V53M74 46V53M86 46V53" stroke="#9D7F53" strokeWidth="2.2" strokeLinecap="round" />
    <rect x="35" y="37" width="6" height="6" fill="#4A1A20" />
    <rect x="57" y="37" width="6" height="9" fill="#4A1A20" />
    <rect x="79" y="37" width="6" height="6" fill="#4A1A20" />
  </svg>
);

/**
 * Golden Fan Palm / Rose Wreath Accent behind Groom & Bride oval portraits (00:22 - 00:26).
 */
export const PortraitFloralHaloSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none ${className}`}
  >
    <defs>
      <linearGradient id="haloGold" x1="0" y1="0" x2="240" y2="240" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E9D39D" />
        <stop offset="100%" stopColor="#9C7A42" />
      </linearGradient>
    </defs>
    {/* Left golden fan leaf */}
    <path
      d="M36 165C14 148 10 118 22 92C28 112 36 128 50 144L36 165Z"
      fill="url(#haloGold)"
      fillOpacity="0.85"
    />
    <path
      d="M44 176C22 170 12 152 16 132C28 144 38 156 52 166L44 176Z"
      fill="#7A1E26"
      fillOpacity="0.85"
    />
    {/* Right golden fan leaf */}
    <path
      d="M204 75C226 92 230 122 218 148C212 128 204 112 190 96L204 75Z"
      fill="url(#haloGold)"
      fillOpacity="0.85"
    />
    {/* Bottom right burgundy rose cluster */}
    <circle cx="194" cy="176" r="14" fill="#6D1922" />
    <circle cx="194" cy="176" r="8" fill="#8C2632" />
    <circle cx="176" cy="188" r="10" fill="#521219" />
    <circle cx="208" cy="158" r="8" fill="#DFC1BA" />
  </svg>
);

/**
 * Ornate Antique Gold Carved Arch Frame matching 00:12 - 00:17 cover frame.
 */
export const CarvedGoldArchSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 320 420"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={`pointer-events-none ${className}`}
  >
    <defs>
      <linearGradient id="archGold" x1="0" y1="0" x2="320" y2="420" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E6CE9A" />
        <stop offset="35%" stopColor="#B89352" />
        <stop offset="70%" stopColor="#DFC287" />
        <stop offset="100%" stopColor="#8B682E" />
      </linearGradient>
    </defs>
    <path
      d="M16 404V140C16 68 78 16 160 16C242 16 304 68 304 140V404H16Z"
      stroke="url(#archGold)"
      strokeWidth="6"
    />
    <path
      d="M26 394V142C26 76 84 26 160 26C236 26 294 76 294 142V394H26Z"
      stroke="url(#archGold)"
      strokeWidth="2"
      strokeDasharray="6 3"
    />
    <path
      d="M135 20C145 8 154 6 160 4C166 6 175 8 185 20C176 24 168 20 160 15C152 20 144 24 135 20Z"
      fill="url(#archGold)"
    />
    <path
      d="M18 110C30 92 48 80 65 72M302 110C290 92 272 80 255 72"
      stroke="url(#archGold)"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M18 350C34 366 44 382 50 398M302 350C286 366 276 382 270 398"
      stroke="url(#archGold)"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Traditional Yellow Pleated Minang Umbrella (Payung Kuning) for 3D foreground layer.
 */
export const PayungKuningSvg: React.FC<{ className?: string; flip?: boolean }> = ({
  className = '',
  flip = false,
}) => (
  <svg
    viewBox="0 0 110 180"
    fill="none"
    aria-hidden="true"
    className={`${flip ? '-scale-x-100' : ''} ${className}`}
  >
    <defs>
      <linearGradient id="payungGold" x1="0" y1="20" x2="110" y2="75" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F5DC8E" />
        <stop offset="55%" stopColor="#DFB44D" />
        <stop offset="100%" stopColor="#B88728" />
      </linearGradient>
    </defs>
    <line x1="55" y1="16" x2="55" y2="178" stroke="#8C6830" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="55" cy="14" r="3.5" fill="#F5DC8E" />
    <path
      d="M8 62C22 30 38 20 55 20C72 20 88 30 102 62C88 68 72 68 55 62C38 68 22 68 8 62Z"
      fill="url(#payungGold)"
      stroke="#8C6830"
      strokeWidth="1.2"
    />
    <path d="M55 20L24 64M55 20L40 65M55 20V63M55 20L70 65M55 20L86 64" stroke="#A07524" strokeWidth="0.9" />
    <path
      d="M8 62V72M16 65V75M24 66V76M32 66V76M40 65V75M48 64V74M55 62V72M62 64V74M70 65V75M78 66V76M86 66V76M94 65V75M102 62V72"
      stroke="#E8C76A"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Minang Songket Horizontal Divider Bar
 */
export const SongketDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`w-full ${className}`} aria-hidden="true">
    <div className="h-1 bg-[#C4A97E]" />
    <div className="h-3.5 songket-strip-h" />
    <div className="h-1 bg-[#C4A97E]" />
  </div>
);
