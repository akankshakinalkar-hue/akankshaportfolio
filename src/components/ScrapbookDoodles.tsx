import React from 'react';

export const RedStarDoodle: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={`select-none pointer-events-none ${className}`}
  >
    <path
      d="M32 6 L40.5 55.5 L8.5 23.5 L56.5 21.5 L15.5 52 L32.8 7.5"
      stroke="#D93829"
      strokeWidth="2.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const SmileySticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`select-none transition-transform duration-200 ease-out hover:rotate-12 hover:scale-105 ${className}`}
  >
    <svg viewBox="0 0 140 140" fill="none" className="w-full h-full drop-shadow-[0_4px_10px_rgba(62,39,35,0.12)]">
      <path
        d="M71 7 C106 6, 134 33, 134 69 C134 106, 105 134, 69 133 C33 132, 6 105, 7 69 C8 34, 36 8, 71 7 Z"
        fill="#F9D95A"
      />
      <path
        d="M71 12 C102 11, 128 36, 128 69 C128 102, 102 128, 69 127 C37 126, 12 102, 13 69 C14 37, 39 13, 71 12 Z"
        fill="#FCE068"
        fillOpacity="0.65"
      />
      <rect x="52" y="44" width="8.5" height="23" rx="4.25" fill="#1A1A1A" transform="rotate(-2 56 55)" />
      <rect x="78.5" y="44" width="8.5" height="23" rx="4.25" fill="#1A1A1A" transform="rotate(1.5 82 55)" />
      <path
        d="M35 81 C46 108, 93 108, 105 80"
        stroke="#1A1A1A"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path d="M31.5 82.5 L38.5 79" stroke="#1A1A1A" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M101.5 78.5 L108.5 82" stroke="#1A1A1A" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  </div>
);

export const MaskingTapeStrip: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span
    aria-hidden="true"
    className={`masking-tape block pointer-events-none select-none ${className}`}
  />
);

export const EditorialArrow: React.FC<{ className?: string }> = ({ className = 'w-7 h-4' }) => (
  <svg
    viewBox="0 0 36 16"
    fill="none"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <path
      d="M1 8 H34 M27 1.8 L34 8 L27 14.2"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const OutlineHeart: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 22"
    fill="none"
    aria-hidden="true"
    className={`inline-block shrink-0 ${className}`}
  >
    <path
      d="M12 19.6 C12 19.6 3.2 13.8 2.4 7.8 C1.9 4.2 4.6 1.8 7.7 2.1 C9.8 2.3 11.2 3.8 12 5.4 C12.8 3.8 14.2 2.3 16.3 2.1 C19.4 1.8 22.1 4.2 21.6 7.8 C20.8 13.8 12 19.6 12 19.6 Z"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const WaveBannerContainer: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <div className={`relative ${className}`}>
    <svg
      viewBox="0 0 1200 540"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none select-none drop-shadow-[0_10px_28px_rgba(67,110,219,0.12)]"
    >
      <defs>
        <linearGradient id="periwinkle-wash" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#94B3EC" />
          <stop offset="52%" stopColor="#86A7E7" />
          <stop offset="100%" stopColor="#7C9EE3" />
        </linearGradient>
      </defs>
      <path
        d="M 48 22
           C 175 4, 340 42, 540 32
           C 740 22, 955 0, 1148 16
           C 1184 19, 1198 48, 1196 105
           L 1192 435
           C 1190 492, 1172 522, 1134 526
           C 960 540, 745 516, 520 526
           C 305 536, 155 524, 52 518
           C 16 516, 4 484, 5 426
           L 9 112
           C 10 52, 18 26, 48 22 Z"
        fill="url(#periwinkle-wash)"
      />
    </svg>
    <div className="relative z-10">{children}</div>
  </div>
);
