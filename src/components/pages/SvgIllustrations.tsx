import React from 'react';

export const StarOutlineIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`bw-svg-stroke ${className}`}
    aria-hidden="true"
  >
    <polygon points="12 2.5 14.9 8.4 21.4 9.3 16.7 13.9 17.8 20.4 12 17.3 6.2 20.4 7.3 13.9 2.6 9.3 9.1 8.4 12 2.5" />
  </svg>
);

export const MoodFaceIcon: React.FC<{
  mood: 'semangat' | 'biasa' | 'lemas';
  className?: string;
}> = ({ mood, className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`bw-svg-stroke ${className}`}
    aria-hidden="true"
  >
    <circle cx="14" cy="14" r="11.5" fill="#ffffff" />
    {mood === 'semangat' && (
      <>
        <circle cx="10" cy="11" r="1.2" fill="currentColor" />
        <circle cx="18" cy="11" r="1.2" fill="currentColor" />
        <path d="M9.2 16.2C10.5 18.6 17.5 18.6 18.8 16.2" />
      </>
    )}
    {mood === 'biasa' && (
      <>
        <circle cx="10" cy="11.5" r="1.2" fill="currentColor" />
        <circle cx="18" cy="11.5" r="1.2" fill="currentColor" />
        <line x1="9.8" y1="17" x2="18.2" y2="17" />
      </>
    )}
    {mood === 'lemas' && (
      <>
        <path d="M8.5 11.5L11.5 11.5" />
        <path d="M16.5 11.5L19.5 11.5" />
        <path d="M10 18.2C11.5 16.4 16.5 16.4 18 18.2" />
      </>
    )}
  </svg>
);

export const CrescentMoonSvg: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M42.5 46.5C30.6 46.5 21 36.9 21 25C21 18.6 23.8 12.9 28.2 9C16.7 10.7 8 20.6 8 32.5C8 45.5 18.5 56 31.5 56C41.8 56 50.6 49.4 53.8 40.2C50.4 44.1 46.7 46.5 42.5 46.5Z"
      fill="#FBBF24"
      stroke="#0F766E"
      strokeWidth="2.5"
      className="bw-fill-white bw-stroke-black"
    />
    <polygon
      points="46 13 47.8 17.5 52.6 17.9 49 21 50.1 25.7 46 23.2 41.9 25.7 43 21 39.4 17.9 44.2 17.5"
      fill="#F59E0B"
      stroke="#0F766E"
      strokeWidth="1.8"
      className="bw-fill-white bw-stroke-black"
    />
  </svg>
);

export const LanternSvg: React.FC<{ className?: string }> = ({ className = 'w-10 h-16' }) => (
  <svg viewBox="0 0 60 100" fill="none" className={className} aria-hidden="true">
    <line x1="30" y1="0" x2="30" y2="16" stroke="currentColor" strokeWidth="2.5" className="bw-stroke-black" />
    <circle cx="30" cy="18" r="4" stroke="currentColor" strokeWidth="2.2" fill="#FEF3C7" className="bw-fill-white bw-stroke-black" />
    <path d="M18 28C18 22 42 22 42 28H18Z" fill="#0F766E" stroke="currentColor" strokeWidth="2.2" className="bw-fill-white bw-stroke-black" />
    <path d="M14 28H46L50 64L30 78L10 64L14 28Z" fill="#FEF08A" stroke="currentColor" strokeWidth="2.4" className="bw-fill-white bw-stroke-black" />
    <path d="M22 34H38L40 60L30 69L20 60L22 34Z" fill="#FDE047" stroke="currentColor" strokeWidth="1.6" className="bw-fill-white bw-stroke-black" />
    <line x1="30" y1="34" x2="30" y2="69" stroke="currentColor" strokeWidth="1.5" className="bw-stroke-black" />
    <line x1="30" y1="78" x2="30" y2="90" stroke="currentColor" strokeWidth="2.2" className="bw-stroke-black" />
    <circle cx="30" cy="92" r="3.2" fill="#F59E0B" stroke="currentColor" strokeWidth="1.8" className="bw-fill-white bw-stroke-black" />
  </svg>
);

export const MosqueIllustrationSvg: React.FC<{ className?: string }> = ({ className = 'w-full h-auto' }) => (
  <svg viewBox="0 0 320 155" fill="none" className={className} aria-hidden="true">
    {/* Soft sky hills */}
    <path d="M10 145C60 120 120 125 160 135C210 122 270 120 310 145H10Z" fill="#CCFBF1" className="bw-fill-white" />
    {/* Left Minaret */}
    <rect x="46" y="60" width="22" height="82" rx="2" fill="#FEF3C7" stroke="#0F766E" strokeWidth="2.4" className="bw-fill-white bw-stroke-black" />
    <path d="M43 60H71L66 48H48L43 60Z" fill="#0F766E" stroke="#0F766E" strokeWidth="2" className="bw-fill-white bw-stroke-black" />
    <path d="M51 48C51 37 63 37 63 48H51Z" fill="#F59E0B" stroke="#0F766E" strokeWidth="2" className="bw-fill-white bw-stroke-black" />
    <line x1="57" y1="30" x2="57" y2="39" stroke="#0F766E" strokeWidth="2" className="bw-stroke-black" />
    <rect x="53" y="76" width="8" height="16" rx="4" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.8" className="bw-stroke-black" />

    {/* Right Minaret */}
    <rect x="252" y="60" width="22" height="82" rx="2" fill="#FEF3C7" stroke="#0F766E" strokeWidth="2.4" className="bw-fill-white bw-stroke-black" />
    <path d="M249 60H277L272 48H254L249 60Z" fill="#0F766E" stroke="#0F766E" strokeWidth="2" className="bw-fill-white bw-stroke-black" />
    <path d="M257 48C257 37 269 37 269 48H257Z" fill="#F59E0B" stroke="#0F766E" strokeWidth="2" className="bw-fill-white bw-stroke-black" />
    <line x1="263" y1="30" x2="263" y2="39" stroke="#0F766E" strokeWidth="2" className="bw-stroke-black" />
    <rect x="259" y="76" width="8" height="16" rx="4" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.8" className="bw-stroke-black" />

    {/* Side Domes */}
    <path d="M84 90C84 68 122 68 122 90H84Z" fill="#14B8A6" stroke="#0F766E" strokeWidth="2.4" className="bw-fill-white bw-stroke-black" />
    <path d="M198 90C198 68 236 68 236 90H198Z" fill="#14B8A6" stroke="#0F766E" strokeWidth="2.4" className="bw-fill-white bw-stroke-black" />

    {/* Main Central Dome */}
    <path d="M115 90C115 44 205 44 205 90H115Z" fill="#0D9488" stroke="#0F766E" strokeWidth="2.8" className="bw-fill-white bw-stroke-black" />
    <line x1="160" y1="28" x2="160" y2="54" stroke="#0F766E" strokeWidth="2.5" className="bw-stroke-black" />
    <circle cx="160" cy="24" r="5" fill="#FBBF24" stroke="#0F766E" strokeWidth="2" className="bw-fill-white bw-stroke-black" />

    {/* Main Mosque Building */}
    <rect x="76" y="90" width="168" height="52" rx="3" fill="#FFFBEB" stroke="#0F766E" strokeWidth="2.6" className="bw-fill-white bw-stroke-black" />
    {/* Arched Main Door */}
    <path d="M142 142V114C142 103 178 103 178 114V142H142Z" fill="#F59E0B" stroke="#0F766E" strokeWidth="2.4" className="bw-fill-white bw-stroke-black" />
    <line x1="160" y1="106" x2="160" y2="142" stroke="#0F766E" strokeWidth="1.8" className="bw-stroke-black" />
    {/* Side Windows */}
    <path d="M96 130V114C96 107 114 107 114 114V130H96Z" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2" className="bw-fill-white bw-stroke-black" />
    <path d="M206 130V114C206 107 224 107 224 114V130H206Z" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2" className="bw-fill-white bw-stroke-black" />
    {/* Ground Line */}
    <line x1="20" y1="143" x2="300" y2="143" stroke="#0F766E" strokeWidth="2.8" strokeLinecap="round" className="bw-stroke-black" />
  </svg>
);

export const ChildWalkerSvg: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    {/* Cute kid wearing peci */}
    <circle cx="18" cy="12" r="6.5" fill="#FDE68A" stroke="#0F766E" strokeWidth="2" className="bw-fill-white bw-stroke-black" />
    <path d="M12.5 8.5C13.5 5 22.5 5 23.5 8.5H12.5Z" fill="#0F766E" stroke="#0F766E" strokeWidth="1.8" className="bw-fill-white bw-stroke-black" />
    <circle cx="16" cy="12" r="0.9" fill="#0F766E" className="bw-stroke-black" />
    <circle cx="20" cy="12" r="0.9" fill="#0F766E" className="bw-stroke-black" />
    <path d="M16 14.8C17 16 19 16 20 14.8" stroke="#0F766E" strokeWidth="1.4" strokeLinecap="round" className="bw-stroke-black" />
    <path d="M11 28C11 22 25 22 25 28V31H11V28Z" fill="#14B8A6" stroke="#0F766E" strokeWidth="2" className="bw-fill-white bw-stroke-black" />
  </svg>
);

export const GoalMosqueMiniSvg: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <line x1="20" y1="4" x2="20" y2="10" stroke="#0F766E" strokeWidth="2" className="bw-stroke-black" />
    <circle cx="20" cy="4" r="2" fill="#F59E0B" stroke="#0F766E" strokeWidth="1.4" className="bw-fill-white bw-stroke-black" />
    <path d="M10 20C10 11 30 11 30 20H10Z" fill="#14B8A6" stroke="#0F766E" strokeWidth="2" className="bw-fill-white bw-stroke-black" />
    <rect x="8" y="20" width="24" height="14" rx="1.5" fill="#FFFBEB" stroke="#0F766E" strokeWidth="2" className="bw-fill-white bw-stroke-black" />
    <path d="M16 34V26C16 23.5 24 23.5 24 26V34H16Z" fill="#F59E0B" stroke="#0F766E" strokeWidth="1.8" className="bw-fill-white bw-stroke-black" />
  </svg>
);

/**
 * Pure black-and-white line-art illustration specifically crafted for children to color!
 */
export const ColoringSceneSvg: React.FC<{ className?: string }> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 360 440" fill="none" className={className} aria-hidden="true">
    {/* Outer ornamental border */}
    <rect x="8" y="8" width="344" height="424" rx="14" stroke="#111827" strokeWidth="2.4" fill="#FFFFFF" />
    <rect x="16" y="16" width="328" height="408" rx="10" stroke="#111827" strokeWidth="1.2" strokeDasharray="5 4" />

    {/* Hanging Lantern Left */}
    <line x1="65" y1="16" x2="65" y2="54" stroke="#111827" strokeWidth="2.2" />
    <path d="M52 62C52 54 78 54 78 62H52Z" stroke="#111827" strokeWidth="2.2" fill="#FFFFFF" />
    <path d="M47 62H83L87 108L65 124L43 108L47 62Z" stroke="#111827" strokeWidth="2.4" fill="#FFFFFF" />
    <path d="M56 70H74L76 102L65 112L54 102L56 70Z" stroke="#111827" strokeWidth="1.6" fill="#FFFFFF" />
    <line x1="65" y1="70" x2="65" y2="112" stroke="#111827" strokeWidth="1.4" />
    <line x1="65" y1="124" x2="65" y2="138" stroke="#111827" strokeWidth="2" />
    <circle cx="65" cy="141" r="4" stroke="#111827" strokeWidth="2" fill="#FFFFFF" />

    {/* Hanging Lantern Right */}
    <line x1="295" y1="16" x2="295" y2="54" stroke="#111827" strokeWidth="2.2" />
    <path d="M282 62C282 54 308 54 308 62H282Z" stroke="#111827" strokeWidth="2.2" fill="#FFFFFF" />
    <path d="M277 62H313L317 108L295 124L273 108L277 62Z" stroke="#111827" strokeWidth="2.4" fill="#FFFFFF" />
    <path d="M286 70H304L306 102L295 112L284 102L286 70Z" stroke="#111827" strokeWidth="1.6" fill="#FFFFFF" />
    <line x1="295" y1="70" x2="295" y2="112" stroke="#111827" strokeWidth="1.4" />
    <line x1="295" y1="124" x2="295" y2="138" stroke="#111827" strokeWidth="2" />
    <circle cx="295" cy="141" r="4" stroke="#111827" strokeWidth="2" fill="#FFFFFF" />

    {/* Large Smiling Crescent Moon */}
    <path
      d="M196 105C175 105 158 88 158 67C158 55 163 44 171 37C150 40 134 58 134 80C134 104 153 123 177 123C196 123 212 111 218 94C211 101 204 105 196 105Z"
      stroke="#111827"
      strokeWidth="2.6"
      fill="#FFFFFF"
    />
    {/* Stars */}
    <polygon points="122 50 125 58 133 58 127 63 129 71 122 66 115 71 117 63 111 58 119 58" stroke="#111827" strokeWidth="2" fill="#FFFFFF" />
    <polygon points="232 48 235 56 243 56 237 61 239 69 232 64 225 69 227 61 221 56 229 56" stroke="#111827" strokeWidth="2" fill="#FFFFFF" />
    <polygon points="246 95 248 101 254 101 249 105 251 111 246 107 241 111 243 105 238 101 244 101" stroke="#111827" strokeWidth="1.8" fill="#FFFFFF" />
    <polygon points="110 105 112 111 118 111 113 115 115 121 110 117 105 121 107 115 102 111 108 111" stroke="#111827" strokeWidth="1.8" fill="#FFFFFF" />

    {/* Clouds */}
    <path d="M38 188C38 178 52 174 59 180C64 170 84 172 86 183C95 183 98 195 88 198H44C36 198 35 191 38 188Z" stroke="#111827" strokeWidth="2" fill="#FFFFFF" />
    <path d="M266 184C266 174 280 170 287 176C292 166 312 168 314 179C323 179 326 191 316 194H272C264 194 263 187 266 184Z" stroke="#111827" strokeWidth="2" fill="#FFFFFF" />

    {/* Grand Mosque Line Art */}
    {/* Left Minaret */}
    <rect x="46" y="232" width="32" height="128" stroke="#111827" strokeWidth="2.4" fill="#FFFFFF" />
    <rect x="40" y="220" width="44" height="12" rx="2" stroke="#111827" strokeWidth="2.2" fill="#FFFFFF" />
    <path d="M48 220C48 196 76 196 76 220H48Z" stroke="#111827" strokeWidth="2.4" fill="#FFFFFF" />
    <line x1="62" y1="184" x2="62" y2="202" stroke="#111827" strokeWidth="2.2" />
    <circle cx="62" cy="181" r="4" stroke="#111827" strokeWidth="2" fill="#FFFFFF" />
    <path d="M55 274V254C55 247 69 247 69 254V274H55Z" stroke="#111827" strokeWidth="2" fill="#FFFFFF" />
    <path d="M55 318V298C55 291 69 291 69 298V318H55Z" stroke="#111827" strokeWidth="2" fill="#FFFFFF" />

    {/* Right Minaret */}
    <rect x="282" y="232" width="32" height="128" stroke="#111827" strokeWidth="2.4" fill="#FFFFFF" />
    <rect x="276" y="220" width="44" height="12" rx="2" stroke="#111827" strokeWidth="2.2" fill="#FFFFFF" />
    <path d="M284 220C284 196 312 196 312 220H284Z" stroke="#111827" strokeWidth="2.4" fill="#FFFFFF" />
    <line x1="298" y1="184" x2="298" y2="202" stroke="#111827" strokeWidth="2.2" />
    <circle cx="298" cy="181" r="4" stroke="#111827" strokeWidth="2" fill="#FFFFFF" />
    <path d="M291 274V254C291 247 305 247 305 254V274H291Z" stroke="#111827" strokeWidth="2" fill="#FFFFFF" />
    <path d="M291 318V298C291 291 305 291 305 298V318H291Z" stroke="#111827" strokeWidth="2" fill="#FFFFFF" />

    {/* Small Side Domes */}
    <path d="M88 264C88 232 138 232 138 264H88Z" stroke="#111827" strokeWidth="2.4" fill="#FFFFFF" />
    <path d="M222 264C222 232 272 232 272 264H222Z" stroke="#111827" strokeWidth="2.4" fill="#FFFFFF" />

    {/* Central Big Dome */}
    <path d="M122 264C122 192 238 192 238 264H122Z" stroke="#111827" strokeWidth="2.8" fill="#FFFFFF" />
    {/* Decorative Dome Ribs */}
    <path d="M180 210V264" stroke="#111827" strokeWidth="1.6" />
    <path d="M180 210C158 224 148 242 146 264" stroke="#111827" strokeWidth="1.5" />
    <path d="M180 210C202 224 212 242 214 264" stroke="#111827" strokeWidth="1.5" />
    <line x1="180" y1="168" x2="180" y2="210" stroke="#111827" strokeWidth="2.5" />
    <circle cx="180" cy="162" r="7" stroke="#111827" strokeWidth="2.2" fill="#FFFFFF" />

    {/* Mosque Main Wall */}
    <rect x="78" y="264" width="204" height="96" stroke="#111827" strokeWidth="2.6" fill="#FFFFFF" />
    {/* Decorative Top Frieze */}
    <rect x="78" y="264" width="204" height="14" stroke="#111827" strokeWidth="2" fill="#FFFFFF" />

    {/* Arched Grand Entrance */}
    <path d="M150 360V308C150 288 210 288 210 308V360H150Z" stroke="#111827" strokeWidth="2.6" fill="#FFFFFF" />
    <path d="M159 360V313C159 299 201 299 201 313V360H159Z" stroke="#111827" strokeWidth="1.8" fill="#FFFFFF" />
    <line x1="180" y1="302" x2="180" y2="360" stroke="#111827" strokeWidth="1.8" />
    <circle cx="174" cy="336" r="2.5" stroke="#111827" strokeWidth="1.8" />
    <circle cx="186" cy="336" r="2.5" stroke="#111827" strokeWidth="1.8" />

    {/* Left & Right Arched Windows */}
    <path d="M98 340V306C98 294 128 294 128 306V340H98Z" stroke="#111827" strokeWidth="2.2" fill="#FFFFFF" />
    <line x1="113" y1="297" x2="113" y2="340" stroke="#111827" strokeWidth="1.5" />
    <line x1="98" y1="320" x2="128" y2="320" stroke="#111827" strokeWidth="1.5" />

    <path d="M232 340V306C232 294 262 294 262 306V340H232Z" stroke="#111827" strokeWidth="2.2" fill="#FFFFFF" />
    <line x1="247" y1="297" x2="247" y2="340" stroke="#111827" strokeWidth="1.5" />
    <line x1="232" y1="320" x2="262" y2="320" stroke="#111827" strokeWidth="1.5" />

    {/* Bushes & Flowers */}
    <path d="M24 360C24 344 46 344 50 356C56 348 70 350 72 360H24Z" stroke="#111827" strokeWidth="2" fill="#FFFFFF" />
    <path d="M288 360C288 348 304 346 310 355C316 344 336 346 336 360H288Z" stroke="#111827" strokeWidth="2" fill="#FFFFFF" />

    {/* Ground & Steps */}
    <rect x="28" y="360" width="304" height="10" rx="2" stroke="#111827" strokeWidth="2.2" fill="#FFFFFF" />
    <rect x="136" y="370" width="88" height="8" rx="2" stroke="#111827" strokeWidth="2" fill="#FFFFFF" />

    {/* Bottom Ribbon Banner */}
    <rect x="64" y="388" width="232" height="28" rx="8" stroke="#111827" strokeWidth="2.2" fill="#FFFFFF" />
    <text
      x="180"
      y="407"
      textAnchor="middle"
      fontSize="15"
      fontWeight="800"
      letterSpacing="2"
      fill="#FFFFFF"
      stroke="#111827"
      strokeWidth="1.1"
    >
      MARHABAN YA RAMADHAN
    </text>
  </svg>
);
