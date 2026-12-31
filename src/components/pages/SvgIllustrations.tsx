import React from 'react';
import { CoverIllustrationId } from '../../types';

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

export const AnakNgajiIllustrationSvg: React.FC<{ className?: string }> = ({
  className = 'w-full h-auto',
}) => (
  <svg viewBox="0 0 320 155" fill="none" className={className} aria-hidden="true">
    {/* Soft circular backdrop */}
    <circle cx="160" cy="82" r="66" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2" strokeDasharray="5 4" className="bw-fill-white bw-stroke-black" />
    {/* Sparkle stars */}
    <polygon points="74 40 77 47 84 48 79 53 80 60 74 56 68 60 69 53 64 48 71 47" fill="#FBBF24" stroke="#0F766E" strokeWidth="1.6" className="bw-fill-white bw-stroke-black" />
    <polygon points="248 42 251 49 258 50 253 55 254 62 248 58 242 62 243 55 238 50 245 49" fill="#FBBF24" stroke="#0F766E" strokeWidth="1.6" className="bw-fill-white bw-stroke-black" />

    {/* Prayer Mat / Sajadah */}
    <rect x="64" y="122" width="192" height="22" rx="10" fill="#14B8A6" stroke="#0F766E" strokeWidth="2.4" className="bw-fill-white bw-stroke-black" />
    <line x1="84" y1="133" x2="236" y2="133" stroke="#CCFBF1" strokeWidth="2" strokeDasharray="6 4" className="bw-stroke-black" />

    {/* Kid Left (Boy wearing Peci) */}
    <circle cx="116" cy="64" r="19" fill="#FDE68A" stroke="#0F766E" strokeWidth="2.4" className="bw-fill-white bw-stroke-black" />
    {/* Peci */}
    <path d="M100 54C102 42 130 42 132 54H100Z" fill="#0F766E" stroke="#0F766E" strokeWidth="2.2" className="bw-fill-white bw-stroke-black" />
    {/* Face */}
    <circle cx="110" cy="64" r="2" fill="#0F766E" className="bw-stroke-black" />
    <circle cx="122" cy="64" r="2" fill="#0F766E" className="bw-stroke-black" />
    <path d="M111 72C114 76 118 76 121 72" stroke="#0F766E" strokeWidth="2" strokeLinecap="round" className="bw-stroke-black" />
    {/* Body */}
    <path d="M92 122C92 92 140 92 140 122H92Z" fill="#0D9488" stroke="#0F766E" strokeWidth="2.4" className="bw-fill-white bw-stroke-black" />
    <line x1="116" y1="95" x2="116" y2="114" stroke="#FEF3C7" strokeWidth="2" className="bw-stroke-black" />

    {/* Kid Right (Girl wearing Hijab) */}
    <path d="M181 74C181 45 227 45 227 74V112H181V74Z" fill="#F59E0B" stroke="#0F766E" strokeWidth="2.4" className="bw-fill-white bw-stroke-black" />
    <circle cx="204" cy="66" r="16" fill="#FDE68A" stroke="#0F766E" strokeWidth="2.2" className="bw-fill-white bw-stroke-black" />
    <circle cx="199" cy="66" r="1.9" fill="#0F766E" className="bw-stroke-black" />
    <circle cx="209" cy="66" r="1.9" fill="#0F766E" className="bw-stroke-black" />
    <path d="M200 73C202.5 76.5 205.5 76.5 208 73" stroke="#0F766E" strokeWidth="1.9" strokeLinecap="round" className="bw-stroke-black" />
    <path d="M180 122C180 94 228 94 228 122H180Z" fill="#FBBF24" stroke="#0F766E" strokeWidth="2.4" className="bw-fill-white bw-stroke-black" />

    {/* Wooden Rehal (Book Stand) + Open Al-Qur'an in center */}
    <path d="M140 124L160 106L180 124" stroke="#92400E" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" className="bw-stroke-black" />
    <path d="M132 95L160 106L188 95L183 83L160 93L137 83L132 95Z" fill="#FFFBEB" stroke="#0F766E" strokeWidth="2.2" strokeLinejoin="round" className="bw-fill-white bw-stroke-black" />
    <line x1="160" y1="93" x2="160" y2="106" stroke="#0F766E" strokeWidth="2" className="bw-stroke-black" />
  </svg>
);

export const LenteraBulanIllustrationSvg: React.FC<{ className?: string }> = ({
  className = 'w-full h-auto',
}) => (
  <svg viewBox="0 0 320 155" fill="none" className={className} aria-hidden="true">
    {/* Decorative Arch */}
    <path d="M40 144V74C40 24 280 24 280 74V144" stroke="#0F766E" strokeWidth="2.2" strokeDasharray="6 4" className="bw-stroke-black" />
    {/* Soft clouds */}
    <path d="M46 132C46 122 62 118 70 124C76 113 98 115 100 127C110 127 112 140 102 142H52C44 142 43 135 46 132Z" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2" className="bw-fill-white bw-stroke-black" />
    <path d="M214 132C214 122 230 118 238 124C244 113 266 115 268 127C278 127 280 140 270 142H220C212 142 211 135 214 132Z" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2" className="bw-fill-white bw-stroke-black" />

    {/* Center Golden Crescent */}
    <path
      d="M174 96C150 96 130 76 130 52C130 39 136 27 145 19C121 22 103 42 103 67C103 94 125 116 152 116C173 116 191 102 198 83C191 91 183 96 174 96Z"
      fill="#FBBF24"
      stroke="#0F766E"
      strokeWidth="2.6"
      className="bw-fill-white bw-stroke-black"
    />

    {/* Hanging Lantern 1 (Left) */}
    <line x1="82" y1="8" x2="82" y2="38" stroke="#0F766E" strokeWidth="2.2" className="bw-stroke-black" />
    <path d="M70 46C70 38 94 38 94 46H70Z" fill="#0F766E" stroke="#0F766E" strokeWidth="2" className="bw-fill-white bw-stroke-black" />
    <path d="M66 46H98L102 82L82 96L62 82L66 46Z" fill="#FEF08A" stroke="#0F766E" strokeWidth="2.2" className="bw-fill-white bw-stroke-black" />
    <line x1="82" y1="46" x2="82" y2="96" stroke="#0F766E" strokeWidth="1.6" className="bw-stroke-black" />

    {/* Hanging Lantern 2 (Right) */}
    <line x1="238" y1="8" x2="238" y2="34" stroke="#0F766E" strokeWidth="2.2" className="bw-stroke-black" />
    <path d="M224 42C224 34 252 34 252 42H224Z" fill="#0F766E" stroke="#0F766E" strokeWidth="2" className="bw-fill-white bw-stroke-black" />
    <path d="M220 42H256L261 84L238 100L215 84L220 42Z" fill="#FDE047" stroke="#0F766E" strokeWidth="2.2" className="bw-fill-white bw-stroke-black" />
    <line x1="238" y1="42" x2="238" y2="100" stroke="#0F766E" strokeWidth="1.6" className="bw-stroke-black" />

    {/* Twinkling Stars */}
    <polygon points="184 30 187 38 196 39 189 45 191 54 184 49 177 54 179 45 172 39 181 38" fill="#F59E0B" stroke="#0F766E" strokeWidth="1.8" className="bw-fill-white bw-stroke-black" />
    <polygon points="160 124 162 129 168 130 164 134 165 139 160 136 155 139 156 134 152 130 158 129" fill="#14B8A6" stroke="#0F766E" strokeWidth="1.5" className="bw-fill-white bw-stroke-black" />
  </svg>
);

export const BedugRamadhanIllustrationSvg: React.FC<{ className?: string }> = ({
  className = 'w-full h-auto',
}) => (
  <svg viewBox="0 0 320 155" fill="none" className={className} aria-hidden="true">
    {/* Background Mosque Silhouette */}
    <path d="M114 78C114 42 206 42 206 78H114Z" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2" className="bw-fill-white bw-stroke-black" />
    <line x1="160" y1="24" x2="160" y2="51" stroke="#0F766E" strokeWidth="2" className="bw-stroke-black" />
    <circle cx="160" cy="20" r="4" fill="#FBBF24" stroke="#0F766E" strokeWidth="1.8" className="bw-fill-white bw-stroke-black" />

    {/* Hanging Ketupat Left & Right */}
    <line x1="56" y1="10" x2="56" y2="34" stroke="#0F766E" strokeWidth="2" className="bw-stroke-black" />
    <polygon points="56 34 74 52 56 70 38 52" fill="#34D399" stroke="#0F766E" strokeWidth="2.2" className="bw-fill-white bw-stroke-black" />
    <line x1="47" y1="43" x2="65" y2="61" stroke="#0F766E" strokeWidth="1.4" className="bw-stroke-black" />
    <line x1="65" y1="43" x2="47" y2="61" stroke="#0F766E" strokeWidth="1.4" className="bw-stroke-black" />

    <line x1="264" y1="10" x2="264" y2="34" stroke="#0F766E" strokeWidth="2" className="bw-stroke-black" />
    <polygon points="264 34 282 52 264 70 246 52" fill="#FBBF24" stroke="#0F766E" strokeWidth="2.2" className="bw-fill-white bw-stroke-black" />
    <line x1="255" y1="43" x2="273" y2="61" stroke="#0F766E" strokeWidth="1.4" className="bw-stroke-black" />
    <line x1="273" y1="43" x2="255" y2="61" stroke="#0F766E" strokeWidth="1.4" className="bw-stroke-black" />

    {/* Wooden Bedug Stand */}
    <path d="M98 142L122 104M222 142L198 104M106 132H214" stroke="#78350F" strokeWidth="4" strokeLinecap="round" className="bw-stroke-black" />

    {/* Bedug Drum Body */}
    <path d="M106 66C140 58 180 58 214 66V116C180 124 140 124 106 116V66Z" fill="#0F766E" stroke="#0F172A" strokeWidth="2.6" className="bw-fill-white bw-stroke-black" />
    {/* Decorative Rings */}
    <path d="M132 62V120M188 62V120" stroke="#FBBF24" strokeWidth="2.6" className="bw-stroke-black" />
    {/* Drumhead (Kulit Bedug) */}
    <ellipse cx="106" cy="91" rx="14" ry="25" fill="#FEF3C7" stroke="#0F172A" strokeWidth="2.6" className="bw-fill-white bw-stroke-black" />
    <ellipse cx="214" cy="91" rx="11" ry="25" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.4" className="bw-fill-white bw-stroke-black" />

    {/* Bedug Stick (Pemukul) */}
    <line x1="58" y1="112" x2="96" y2="94" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" className="bw-stroke-black" />
    <circle cx="98" cy="93" r="6" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" className="bw-fill-white bw-stroke-black" />
    {/* Sound waves */}
    <path d="M74 74C78 70 84 70 88 74" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" className="bw-stroke-black" />
    <path d="M68 66C76 59 88 59 96 66" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" className="bw-stroke-black" />

    {/* Ground */}
    <line x1="36" y1="144" x2="284" y2="144" stroke="#0F766E" strokeWidth="2.6" strokeLinecap="round" className="bw-stroke-black" />
  </svg>
);

export const SajianBerbukaIllustrationSvg: React.FC<{ className?: string }> = ({
  className = 'w-full h-auto',
}) => (
  <svg viewBox="0 0 320 155" fill="none" className={className} aria-hidden="true">
    {/* Warm Crescent Sun/Moon Glow */}
    <circle cx="160" cy="52" r="32" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 4" className="bw-fill-white bw-stroke-black" />
    <path d="M168 62C156 62 146 52 146 40C146 34 148 28 152 24C141 26 132 36 132 48C132 61 143 72 156 72C166 72 175 66 178 57C175 60 171 62 168 62Z" fill="#FBBF24" stroke="#0F766E" strokeWidth="2.2" className="bw-fill-white bw-stroke-black" />

    {/* Moroccan Tea Pot (Teko) */}
    <path d="M84 126C76 106 82 86 102 82C122 86 128 106 120 126H84Z" fill="#14B8A6" stroke="#0F766E" strokeWidth="2.4" className="bw-fill-white bw-stroke-black" />
    <path d="M90 82C90 72 114 72 114 82H90Z" fill="#FBBF24" stroke="#0F766E" strokeWidth="2.2" className="bw-fill-white bw-stroke-black" />
    <circle cx="102" cy="69" r="3.5" fill="#F59E0B" stroke="#0F766E" strokeWidth="1.8" className="bw-fill-white bw-stroke-black" />
    {/* Spout & Handle */}
    <path d="M122 96C134 92 138 82 144 76" stroke="#0F766E" strokeWidth="2.6" strokeLinecap="round" className="bw-stroke-black" />
    <path d="M82 92C68 92 68 114 82 116" stroke="#0F766E" strokeWidth="2.6" strokeLinecap="round" className="bw-stroke-black" />

    {/* Bowl of Dates (Kurma) */}
    <path d="M148 116H216C212 132 198 138 182 138C166 138 152 132 148 116Z" fill="#F59E0B" stroke="#0F766E" strokeWidth="2.4" className="bw-fill-white bw-stroke-black" />
    {/* Sweet Dates */}
    <ellipse cx="166" cy="112" rx="9" ry="5.5" transform="rotate(-15 166 112)" fill="#92400E" stroke="#0F172A" strokeWidth="1.8" className="bw-fill-white bw-stroke-black" />
    <ellipse cx="182" cy="109" rx="9" ry="5.5" fill="#78350F" stroke="#0F172A" strokeWidth="1.8" className="bw-fill-white bw-stroke-black" />
    <ellipse cx="198" cy="112" rx="9" ry="5.5" transform="rotate(15 198 112)" fill="#92400E" stroke="#0F172A" strokeWidth="1.8" className="bw-fill-white bw-stroke-black" />
    <ellipse cx="174" cy="101" rx="8" ry="5" transform="rotate(10 174 101)" fill="#78350F" stroke="#0F172A" strokeWidth="1.8" className="bw-fill-white bw-stroke-black" />
    <ellipse cx="190" cy="101" rx="8" ry="5" transform="rotate(-10 190 101)" fill="#92400E" stroke="#0F172A" strokeWidth="1.8" className="bw-fill-white bw-stroke-black" />

    {/* Glass of Water / Sweet Drink */}
    <path d="M234 94H260L256 136H238L234 94Z" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2.4" strokeLinejoin="round" className="bw-fill-white bw-stroke-black" />
    <path d="M236 108H258L256 134H238L236 108Z" fill="#38BDF8" fillOpacity="0.45" className="bw-fill-white" />
    <line x1="250" y1="78" x2="246" y2="112" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" className="bw-stroke-black" />

    {/* Tray Table Line */}
    <rect x="44" y="138" width="232" height="8" rx="4" fill="#0F766E" stroke="#0F172A" strokeWidth="2" className="bw-fill-white bw-stroke-black" />
  </svg>
);

export const KaligrafiRamadhanIllustrationSvg: React.FC<{ className?: string }> = ({
  className = 'w-full h-auto',
}) => (
  <svg viewBox="0 0 320 155" fill="none" className={className} aria-hidden="true">
    {/* 8-Point Islamic Star (Rub el Hizb) Ornament */}
    <rect
      x="104"
      y="21"
      width="112"
      height="112"
      rx="10"
      fill="#CCFBF1"
      stroke="#0F766E"
      strokeWidth="2.6"
      className="bw-fill-white bw-stroke-black"
    />
    <rect
      x="104"
      y="21"
      width="112"
      height="112"
      rx="10"
      transform="rotate(45 160 77)"
      fill="#FEF3C7"
      stroke="#0F766E"
      strokeWidth="2.6"
      className="bw-fill-white bw-stroke-black"
    />
    <circle
      cx="160"
      cy="77"
      r="49"
      fill="#FFFFFF"
      stroke="#0F766E"
      strokeWidth="2.2"
      className="bw-fill-white bw-stroke-black"
    />
    <circle
      cx="160"
      cy="77"
      r="43"
      fill="none"
      stroke="#F59E0B"
      strokeWidth="1.6"
      strokeDasharray="4 3"
      className="bw-stroke-black"
    />

    {/* Arabic Calligraphy Text */}
    <text
      x="160"
      y="72"
      textAnchor="middle"
      fontSize="24"
      fontWeight="700"
      fill="#0F766E"
      style={{ fontFamily: 'Amiri, serif' }}
      className="bw-text-black"
    >
      رَمَضَان كَرِيم
    </text>
    <text
      x="160"
      y="98"
      textAnchor="middle"
      fontSize="10.5"
      fontWeight="800"
      letterSpacing="1.6"
      fill="#B45309"
      className="bw-text-black"
    >
      RAMADHAN KAREEM
    </text>

    {/* Side decorative crescents */}
    <polygon points="56 68 59 75 66 76 61 81 62 88 56 84 50 88 51 81 46 76 53 75" fill="#FBBF24" stroke="#0F766E" strokeWidth="1.6" className="bw-fill-white bw-stroke-black" />
    <polygon points="264 68 267 75 274 76 269 81 270 88 264 84 258 88 259 81 254 76 261 75" fill="#FBBF24" stroke="#0F766E" strokeWidth="1.6" className="bw-fill-white bw-stroke-black" />
  </svg>
);

export const COVER_ILLUSTRATION_OPTIONS: Array<{
  id: Exclude<CoverIllustrationId, 'custom'>;
  name: string;
  desc: string;
}> = [
  { id: 'masjid-ceria', name: 'Masjid Ceria', desc: 'Kubah masjid & menara ramah anak' },
  { id: 'anak-ngaji', name: 'Anak Mengaji', desc: 'Siswa berpeci & berhijab baca Al-Qur’an' },
  { id: 'lentera-bulan', name: 'Lentera & Bulan', desc: 'Bulan sabit emas, awan & 2 lentera' },
  { id: 'bedug-ramadhan', name: 'Bedug & Ketupat', desc: 'Bedug masjid Nusantara & ketupat' },
  { id: 'sajian-berbuka', name: 'Kurma Berbuka', desc: 'Teko teh, semangkuk kurma & bulan sabit' },
  { id: 'kaligrafi-ramadhan', name: 'Kaligrafi Arab', desc: 'Bintang Islami & tulisan Ramadhan Kareem' },
];

export const CoverIllustrationRenderer: React.FC<{
  illustrationId: CoverIllustrationId;
  customImageBase64?: string;
  className?: string;
}> = ({ illustrationId, customImageBase64, className = 'w-full h-auto' }) => {
  if (illustrationId === 'custom' && customImageBase64) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <img
          src={customImageBase64}
          alt="Ilustrasi Sampul Kustom"
          className="max-w-full max-h-[58mm] object-contain rounded-xl border border-slate-200/80 bw-border-black bg-white/80 p-1 shadow-xs"
        />
      </div>
    );
  }

  switch (illustrationId) {
    case 'anak-ngaji':
      return <AnakNgajiIllustrationSvg className={className} />;
    case 'lentera-bulan':
      return <LenteraBulanIllustrationSvg className={className} />;
    case 'bedug-ramadhan':
      return <BedugRamadhanIllustrationSvg className={className} />;
    case 'sajian-berbuka':
      return <SajianBerbukaIllustrationSvg className={className} />;
    case 'kaligrafi-ramadhan':
      return <KaligrafiRamadhanIllustrationSvg className={className} />;
    case 'masjid-ceria':
    default:
      return <MosqueIllustrationSvg className={className} />;
  }
};
