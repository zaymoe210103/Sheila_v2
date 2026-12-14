import React from 'react';
import type { Product } from '../types';

interface GarmentArtworkProps {
  garmentStyle: Product['garmentStyle'];
  colorHex: string;
  secondaryHex?: string;
  angle?: 'front' | 'detail' | 'styled';
  productName: string;
  className?: string;
}

function adjustHex(hex: string, amount: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '#888888';
  const num = parseInt(clean, 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amount));
  const b = Math.min(255, Math.max(0, (num & 0x0000ff) + amount));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function isLightColor(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return r * 0.299 + g * 0.587 + b * 0.114 > 195;
}

export const StudioFashionArtwork: React.FC<GarmentArtworkProps> = ({
  garmentStyle,
  colorHex,
  secondaryHex,
  angle = 'front',
  productName,
  className = '',
}) => {
  const shade = adjustHex(colorHex, -26);
  const deepShade = adjustHex(colorHex, -46);
  const highlight = adjustHex(colorHex, 18);
  const strokeTone = isLightColor(colorHex) ? '#C8C2B8' : deepShade;
  const accent = secondaryHex || shade;

  const bgByAngle =
    angle === 'front'
      ? 'from-[#F9F8F6] via-[#F5F2ED] to-[#EEEAE2]'
      : angle === 'detail'
        ? 'from-[#F5F1EC] via-[#F9F7F4] to-[#EAE4DA]'
        : 'from-[#F2EDE6] via-[#F7F5F1] to-[#E9E3D9]';

  const renderGarmentShape = () => {
    // Angle 2 ('detail'): Zoomed tailoring/fabric/hardware macro crop
    if (angle === 'detail') {
      return (
        <g>
          {/* Draped diagonal textile folds */}
          <path d="M 30 350 Q 140 240 270 150 L 300 400 L 0 400 Z" fill={shade} opacity="0.28" />
          <path d="M 55 80 C 120 110 190 120 245 75 L 260 330 C 190 345 110 340 45 315 Z" fill={colorHex} stroke={strokeTone} strokeWidth="1.5" />
          <path d="M 110 95 C 125 180 118 250 128 328" fill="none" stroke={shade} strokeWidth="2.5" opacity="0.7" />
          <path d="M 178 92 C 165 175 174 255 166 332" fill="none" stroke={highlight} strokeWidth="2" opacity="0.85" />
          {/* Fine stitch & hardware detail */}
          <line x1="150" y1="88" x2="150" y2="332" stroke={strokeTone} strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
          {['linen-shirt', 'classic-shirt', 'oversized-shirt', 'shirt-dress'].includes(garmentStyle) && (
            <g>
              <circle cx="150" cy="145" r="7" fill="#FAF8F5" stroke={strokeTone} strokeWidth="1.2" />
              <circle cx="150" cy="205" r="7" fill="#FAF8F5" stroke={strokeTone} strokeWidth="1.2" />
              <circle cx="150" cy="265" r="7" fill="#FAF8F5" stroke={strokeTone} strokeWidth="1.2" />
            </g>
          )}
          {['tote-bag', 'shoulder-bag', 'crossbody-bag', 'leather-belt'].includes(garmentStyle) && (
            <g>
              <rect x="122" y="175" width="56" height="36" rx="6" fill="none" stroke="#C9A86A" strokeWidth="3.5" />
              <circle cx="150" cy="193" r="6" fill="#C9A86A" />
            </g>
          )}
          {['gold-earrings', 'silk-scarf'].includes(garmentStyle) && (
            <g>
              <ellipse cx="150" cy="200" rx="46" ry="58" fill="none" stroke={accent} strokeWidth="6" />
              <ellipse cx="150" cy="200" rx="34" ry="44" fill="none" stroke={highlight} strokeWidth="1.5" />
            </g>
          )}
        </g>
      );
    }

    // Angle 3 ('styled'): Editorial studio composition with architectural pedestal / shadow
    const transformStyled = angle === 'styled' ? 'translate(14, -8) scale(0.92)' : '';

    return (
      <g transform={transformStyled}>
        {angle === 'styled' && (
          <g>
            <rect x="38" y="318" width="224" height="52" rx="2" fill="#E6DFD5" opacity="0.7" />
            <line x1="38" y1="318" x2="262" y2="318" stroke="#D3C9BA" strokeWidth="1" />
            <circle cx="232" cy="76" r="34" fill={accent} opacity="0.18" />
          </g>
        )}

        {/* Shirts & Blouses */}
        {['linen-shirt', 'classic-shirt', 'oversized-shirt', 'draped-blouse', 'silk-blouse'].includes(garmentStyle) && (
          <g>
            {/* Collar / Neckline */}
            <path d="M 118 68 L 150 96 L 182 68 L 166 56 L 150 74 L 134 56 Z" fill={shade} stroke={strokeTone} strokeWidth="1.2" />
            {/* Main torso & sleeves */}
            <path
              d={
                garmentStyle === 'oversized-shirt'
                  ? 'M 118 68 L 52 96 L 34 218 L 70 226 L 84 148 L 80 318 C 120 330 180 330 220 318 L 216 148 L 230 226 L 266 218 L 248 96 L 182 68 L 150 94 Z'
                  : 'M 122 68 L 64 90 L 44 212 L 74 218 L 90 142 L 88 312 C 125 322 175 322 212 312 L 210 142 L 226 218 L 256 212 L 236 90 L 178 68 L 150 94 Z'
              }
              fill={colorHex}
              stroke={strokeTone}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Placket or drape lines */}
            {garmentStyle === 'draped-blouse' || garmentStyle === 'silk-blouse' ? (
              <g>
                <path d="M 124 72 Q 145 140 132 230" fill="none" stroke={shade} strokeWidth="2" opacity="0.7" />
                <path d="M 176 72 Q 152 145 162 245" fill="none" stroke={shade} strokeWidth="2" opacity="0.6" />
                {garmentStyle === 'silk-blouse' && (
                  <path d="M 142 90 L 122 148 M 158 90 L 175 152" stroke={accent} strokeWidth="5" strokeLinecap="round" />
                )}
              </g>
            ) : (
              <g>
                <line x1="150" y1="94" x2="150" y2="316" stroke={strokeTone} strokeWidth="1.2" />
                {[122, 158, 194, 230, 266].map((y) => (
                  <circle key={y} cx="150" cy={y} r="3.2" fill="#FAF8F5" stroke={strokeTone} strokeWidth="0.9" />
                ))}
                <path d="M 102 145 L 130 145 L 130 176 Q 116 184 102 176 Z" fill={highlight} stroke={strokeTone} strokeWidth="1" opacity="0.7" />
              </g>
            )}
          </g>
        )}

        {/* T-Shirts */}
        {['cotton-tee', 'printed-tee'].includes(garmentStyle) && (
          <g>
            <path
              d="M 116 74 Q 150 102 184 74 L 244 96 L 262 162 L 222 174 L 208 134 L 208 312 L 92 312 L 92 134 L 78 174 L 38 162 L 56 96 Z"
              fill={colorHex}
              stroke={strokeTone}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M 116 74 Q 150 102 184 74" fill="none" stroke={shade} strokeWidth="5" />
            {garmentStyle === 'printed-tee' && (
              <g opacity="0.65">
                <path d="M 150 142 C 138 165 142 190 150 212 C 158 190 162 165 150 142 Z" fill="none" stroke={accent} strokeWidth="1.8" />
                <path d="M 135 170 Q 150 182 165 166" fill="none" stroke={accent} strokeWidth="1.5" />
                <line x1="150" y1="142" x2="150" y2="232" stroke={accent} strokeWidth="1.4" />
              </g>
            )}
          </g>
        )}

        {/* Dresses */}
        {['wrap-dress', 'slip-dress', 'shirt-dress'].includes(garmentStyle) && (
          <g>
            {garmentStyle === 'slip-dress' ? (
              <g>
                <line x1="114" y1="62" x2="112" y2="108" stroke={strokeTone} strokeWidth="2.5" />
                <line x1="186" y1="62" x2="188" y2="108" stroke={strokeTone} strokeWidth="2.5" />
                <path
                  d="M 112 108 Q 150 128 188 108 L 202 176 L 234 342 C 180 356 120 356 66 342 L 98 176 Z"
                  fill={colorHex}
                  stroke={strokeTone}
                  strokeWidth="1.5"
                />
                <path d="M 122 185 Q 140 260 126 344" fill="none" stroke={highlight} strokeWidth="2" opacity="0.7" />
              </g>
            ) : (
              <g>
                <path
                  d="M 122 64 L 82 82 L 66 164 L 94 170 L 106 126 L 108 184 L 68 340 C 122 356 178 356 232 340 L 192 184 L 194 126 L 206 170 L 234 164 L 218 82 L 178 64 L 150 102 Z"
                  fill={colorHex}
                  stroke={strokeTone}
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                {/* Waist belt / wrap fold */}
                <path d="M 106 184 Q 150 194 194 184" fill="none" stroke={deepShade} strokeWidth="7" strokeLinecap="round" />
                <path d="M 164 188 L 182 238 M 156 190 L 146 244" stroke={shade} strokeWidth="4" strokeLinecap="round" />
                <path d="M 150 102 L 136 184" fill="none" stroke={strokeTone} strokeWidth="1.2" opacity="0.7" />
              </g>
            )}
          </g>
        )}

        {/* Pants */}
        {['straight-pants', 'wide-pants'].includes(garmentStyle) && (
          <g>
            <path
              d={
                garmentStyle === 'wide-pants'
                  ? 'M 98 68 L 202 68 L 232 346 L 160 346 L 150 162 L 140 346 L 68 346 Z'
                  : 'M 102 68 L 198 68 L 210 346 L 162 346 L 150 156 L 138 346 L 90 346 Z'
              }
              fill={colorHex}
              stroke={strokeTone}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <line x1="98" y1="86" x2="202" y2="86" stroke={strokeTone} strokeWidth="1.2" />
            <line x1="122" y1="92" x2="114" y2="338" stroke={shade} strokeWidth="1.4" opacity="0.7" />
            <line x1="178" y1="92" x2="186" y2="338" stroke={shade} strokeWidth="1.4" opacity="0.7" />
          </g>
        )}

        {/* Skirts */}
        {['pleated-skirt', 'a-line-skirt'].includes(garmentStyle) && (
          <g>
            <path
              d="M 102 74 L 198 74 L 238 338 C 180 352 120 352 62 338 Z"
              fill={colorHex}
              stroke={strokeTone}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <rect x="100" y="72" width="100" height="16" rx="2" fill={shade} stroke={strokeTone} strokeWidth="1.2" />
            {garmentStyle === 'pleated-skirt' ? (
              [-3, -2, -1, 0, 1, 2, 3].map((idx) => (
                <line
                  key={idx}
                  x1={150 + idx * 12}
                  y1={88}
                  x2={150 + idx * 22}
                  y2={342}
                  stroke={shade}
                  strokeWidth="1.3"
                  opacity="0.75"
                />
              ))
            ) : (
              <g>
                <line x1="150" y1="88" x2="150" y2="346" stroke={strokeTone} strokeWidth="1.2" />
                {[115, 155, 195, 235, 275].map((y) => (
                  <circle key={y} cx="150" cy={y} r="3" fill="#EDE7DC" stroke={strokeTone} strokeWidth="0.9" />
                ))}
              </g>
            )}
          </g>
        )}

        {/* Handbags */}
        {['tote-bag', 'shoulder-bag', 'crossbody-bag'].includes(garmentStyle) && (
          <g>
            {garmentStyle === 'tote-bag' && (
              <g>
                <path d="M 106 138 C 106 74 194 74 194 138" fill="none" stroke={accent} strokeWidth="8" strokeLinecap="round" />
                <path d="M 68 136 L 232 136 L 218 320 L 82 320 Z" fill={colorHex} stroke={strokeTone} strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M 96 136 L 96 320 M 204 136 L 204 320" stroke={accent} strokeWidth="5" opacity="0.85" />
                <rect x="134" y="168" width="32" height="14" rx="2" fill="#C9A86A" opacity="0.9" />
              </g>
            )}
            {garmentStyle === 'shoulder-bag' && (
              <g>
                <path d="M 76 168 C 76 74 224 74 224 168" fill="none" stroke={shade} strokeWidth="9" strokeLinecap="round" />
                <path d="M 64 168 L 236 168 L 226 286 C 224 304 208 312 150 312 C 92 312 76 304 74 286 Z" fill={colorHex} stroke={strokeTone} strokeWidth="1.8" />
                <path d="M 66 172 Q 150 232 234 172" fill={highlight} opacity="0.3" stroke={strokeTone} strokeWidth="1.2" />
                <rect x="140" y="210" width="20" height="22" rx="4" fill="#C9A86A" />
              </g>
            )}
            {garmentStyle === 'crossbody-bag' && (
              <g>
                <path d="M 90 156 L 138 66 L 162 66 L 210 156" fill="none" stroke={shade} strokeWidth="4" />
                <rect x="76" y="154" width="148" height="136" rx="14" fill={colorHex} stroke={strokeTone} strokeWidth="1.8" />
                <path d="M 76 184 Q 150 240 224 184" fill="none" stroke={strokeTone} strokeWidth="1.4" />
                <circle cx="150" cy="212" r="7" fill="#C9A86A" />
              </g>
            )}
          </g>
        )}

        {/* Shoes */}
        {['leather-flats', 'kitten-heels', 'weekend-sneakers', 'strappy-sandals'].includes(garmentStyle) && (
          <g>
            <ellipse cx="150" cy="306" rx="95" ry="12" fill="#DDD6CA" opacity="0.65" />
            {garmentStyle === 'weekend-sneakers' ? (
              <g>
                <path d="M 52 246 L 110 176 L 154 198 L 244 246 C 254 252 254 274 242 278 L 54 278 C 44 278 44 256 52 246 Z" fill={colorHex} stroke={strokeTone} strokeWidth="1.6" />
                <rect x="46" y="274" width="206" height="18" rx="6" fill="#F5F3EE" stroke="#CBC5BB" strokeWidth="1.2" />
                <line x1="138" y1="206" x2="178" y2="230" stroke={accent} strokeWidth="3" />
                <line x1="128" y1="216" x2="168" y2="240" stroke={accent} strokeWidth="3" />
              </g>
            ) : garmentStyle === 'kitten-heels' ? (
              <g>
                <path d="M 60 220 C 78 242 128 248 238 258 C 252 262 248 278 228 278 L 130 278 C 94 260 72 252 58 240 Z" fill={colorHex} stroke={strokeTone} strokeWidth="1.5" />
                <path d="M 64 242 L 60 296 L 74 296 L 82 246 Z" fill={deepShade} />
                <path d="M 58 224 C 46 196 76 174 108 186" fill="none" stroke={colorHex} strokeWidth="5" strokeLinecap="round" />
              </g>
            ) : (
              <g>
                <path d="M 56 230 C 90 250 132 256 240 256 C 254 260 250 280 230 280 L 66 280 C 52 280 48 248 56 230 Z" fill={colorHex} stroke={strokeTone} strokeWidth="1.6" />
                <rect x="58" y="280" width="182" height="8" rx="3" fill="#4A3D36" />
                {garmentStyle === 'strappy-sandals' && (
                  <path d="M 96 244 L 110 210 M 140 252 L 154 218 M 184 254 L 198 226" stroke={accent} strokeWidth="5" strokeLinecap="round" />
                )}
              </g>
            )}
          </g>
        )}

        {/* Accessories */}
        {['silk-scarf', 'gold-earrings', 'leather-belt'].includes(garmentStyle) && (
          <g>
            {garmentStyle === 'silk-scarf' && (
              <g>
                <path d="M 66 104 L 234 104 L 204 282 L 150 326 L 96 282 Z" fill={colorHex} stroke={strokeTone} strokeWidth="1.5" />
                <path d="M 84 122 L 216 122 L 192 268 L 150 302 L 108 268 Z" fill="none" stroke={accent} strokeWidth="3.5" opacity="0.8" />
                <circle cx="150" cy="196" r="28" fill="none" stroke={accent} strokeWidth="2" opacity="0.6" />
              </g>
            )}
            {garmentStyle === 'gold-earrings' && (
              <g>
                <ellipse cx="116" cy="200" rx="28" ry="44" fill="none" stroke={colorHex} strokeWidth="9" />
                <ellipse cx="116" cy="200" rx="28" ry="44" fill="none" stroke={highlight} strokeWidth="2" />
                <ellipse cx="186" cy="200" rx="28" ry="44" fill="none" stroke={colorHex} strokeWidth="9" />
                <ellipse cx="186" cy="200" rx="28" ry="44" fill="none" stroke={highlight} strokeWidth="2" />
              </g>
            )}
            {garmentStyle === 'leather-belt' && (
              <g>
                <ellipse cx="150" cy="204" rx="76" ry="44" fill="none" stroke={colorHex} strokeWidth="18" />
                <ellipse cx="150" cy="204" rx="76" ry="44" fill="none" stroke={strokeTone} strokeWidth="1.5" />
                <rect x="132" y="234" width="36" height="24" rx="4" fill="none" stroke={accent} strokeWidth="5" />
              </g>
            )}
          </g>
        )}
      </g>
    );
  };

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${bgByAngle} flex items-center justify-center select-none ${className}`}
      role="img"
      aria-label={productName}
    >
      {/* Subtle architectural studio grid shadow */}
      <svg viewBox="0 0 300 400" className="w-full h-full object-contain" aria-hidden="true">
        <defs>
          <radialGradient id={`spot-${garmentStyle}-${angle}`} cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#E6E0D6" stopOpacity="0.2" />
          </radialGradient>
        </defs>
        <rect width="300" height="400" fill={`url(#spot-${garmentStyle}-${angle})`} />
        {renderGarmentShape()}
      </svg>
    </div>
  );
};

export const HeroEditorialBackdrop: React.FC<{ slideIndex: number }> = ({ slideIndex }) => {
  const palettes = [
    { bg: 'from-[#E9E2D8] via-[#DFD5C7] to-[#2B2625]', garment: '#F4EFE6', accent: '#A600A5', arch: '#D2C6B5' },
    { bg: 'from-[#EBE8E4] via-[#D8D3CC] to-[#232328]', garment: '#1F1F23', accent: '#05A652', arch: '#C8C1B8' },
    { bg: 'from-[#EADEE0] via-[#D6C1C4] to-[#2B1F22]', garment: '#9D5C5C', accent: '#A600A5', arch: '#C9B1B4' },
    { bg: 'from-[#E5DFD3] via-[#D0C6B4] to-[#26221E]', garment: '#8C5230', accent: '#D4B26A', arch: '#BEB29E' },
  ];
  const p = palettes[slideIndex % palettes.length];

  return (
    <div className={`absolute inset-0 bg-gradient-to-br ${p.bg} overflow-hidden`} aria-hidden="true">
      <svg viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-95">
        <defs>
          <linearGradient id={`hero-scrim-${slideIndex}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1D1D1F" stopOpacity="0.04" />
            <stop offset="55%" stopColor="#1D1D1F" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1D1D1F" stopOpacity="0.72" />
          </linearGradient>
        </defs>
        {/* Architectural archways & sunlit gallery shadows (shifted right so lower-left remains serene for copy) */}
        <path d="M 760 720 L 760 220 C 760 95 960 95 960 220 L 960 720 Z" fill={p.arch} opacity="0.45" />
        <path d="M 1010 720 L 1010 170 C 1010 55 1270 55 1270 170 L 1270 720 Z" fill={p.arch} opacity="0.62" />
        {/* Stylized editorial silhouette sculpture on the right third */}
        <g transform="translate(870, 90)">
          <circle cx="150" cy="68" r="32" fill={p.garment} opacity="0.92" />
          <path d="M 104 128 L 196 128 L 240 560 L 60 560 Z" fill={p.garment} opacity="0.95" />
          <path d="M 110 218 Q 150 232 190 218" stroke={p.accent} strokeWidth="4" fill="none" opacity="0.85" />
          <path d="M 130 140 L 118 540 M 170 140 L 184 540" stroke="#1D1D1F" strokeWidth="1" opacity="0.18" />
        </g>
        {/* Secondary floating accessory silhouette */}
        <g transform="translate(1165, 290)" opacity="0.85">
          <path d="M 40 60 C 40 20 110 20 110 60" fill="none" stroke={p.garment} strokeWidth="6" />
          <rect x="20" y="60" width="110" height="126" rx="4" fill={p.garment} />
        </g>
        <rect width="1440" height="720" fill={`url(#hero-scrim-${slideIndex})`} />
      </svg>
    </div>
  );
};
