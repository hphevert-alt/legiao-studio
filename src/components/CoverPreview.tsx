import { useState } from 'react';
import { COVER_ASSETS } from '../data/seed';
import type { CoverData } from '../types';

interface CoverPreviewProps {
  cover: CoverData;
  compact?: boolean;
}

export function CoverPreview({ cover, compact = false }: CoverPreviewProps) {
  const [imgError, setImgError] = useState(false);
  const asset = COVER_ASSETS[cover.bgKey] || COVER_ASSETS.tesla;
  const isVertical = cover.orientation === 'vertical';
  const signatureText = cover.signature.trim() || '◎ hevert_pereira';

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#38BDF8]/40 bg-[#070B0E] mx-auto select-none shadow-[0_24px_54px_-20px_rgba(0,0,0,0.95)] ${
        isVertical
          ? compact
            ? 'aspect-[9/16] w-full max-w-[240px]'
            : 'aspect-[9/16] w-full max-w-[310px]'
          : 'aspect-[16/9] w-full max-w-[560px]'
      }`}
      style={{ background: asset.gradient }}
    >
      {asset.src && !imgError && (
        <img
          src={asset.src}
          alt={asset.label}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      )}

      {/* Measured contrast scrim + subtle blue electrical halo behind title */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 36% at 50% 72%, rgba(56,189,248,0.28) 0%, transparent 72%), linear-gradient(180deg, rgba(0,0,0,0.58) 0%, rgba(0,0,0,0.12) 38%, rgba(0,0,0,0.55) 66%, rgba(0,0,0,0.95) 100%)',
        }}
      />

      {/* Electric BLUE rays around the letters (never yellow or green!) */}
      <svg
        viewBox={isVertical ? '0 0 320 560' : '0 0 560 315'}
        className="absolute inset-0 w-full h-full pointer-events-none electric-arc"
        aria-hidden="true"
      >
        <defs>
          <filter id="coverBlueGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="coverBlueBolt" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="50%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>
        {isVertical ? (
          <>
            <path
              d="M12 315 L56 342 L42 356 L92 380 L76 392 L120 408"
              fill="none"
              stroke="url(#coverBlueBolt)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#coverBlueGlow)"
            />
            <path
              d="M308 320 L262 346 L278 360 L226 386 L242 396 L196 416"
              fill="none"
              stroke="url(#coverBlueBolt)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#coverBlueGlow)"
            />
            <path
              d="M62 468 L108 456 L98 446 L146 436"
              fill="none"
              stroke="#7DD3FC"
              strokeWidth="1.9"
              strokeLinecap="round"
              filter="url(#coverBlueGlow)"
            />
            <path
              d="M260 472 L212 458 L224 446 L174 436"
              fill="none"
              stroke="#7DD3FC"
              strokeWidth="1.9"
              strokeLinecap="round"
              filter="url(#coverBlueGlow)"
            />
          </>
        ) : (
          <>
            <path
              d="M20 120 L92 146 L74 162 L148 184"
              fill="none"
              stroke="url(#coverBlueBolt)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#coverBlueGlow)"
            />
            <path
              d="M540 124 L468 150 L486 164 L410 186"
              fill="none"
              stroke="url(#coverBlueBolt)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#coverBlueGlow)"
            />
            <path
              d="M110 250 L185 232 L172 222 L236 212"
              fill="none"
              stroke="#7DD3FC"
              strokeWidth="1.8"
              strokeLinecap="round"
              filter="url(#coverBlueGlow)"
            />
            <path
              d="M450 250 L375 232 L388 222 L324 212"
              fill="none"
              stroke="#7DD3FC"
              strokeWidth="1.8"
              strokeLinecap="round"
              filter="url(#coverBlueGlow)"
            />
          </>
        )}
      </svg>

      {/* Theme seal badge when enabled (e.g. PARTE 2, ☢) */}
      {cover.showAccentBadge && cover.accentLabel.trim() && (
        <div className="absolute top-3.5 right-3.5 z-20 px-2.5 py-1 rounded-md bg-black/75 border border-[#38BDF8]/70 text-[#FACC15] font-black italic text-[11px] tracking-wider shadow-[0_4px_14px_rgba(0,0,0,0.85)]">
          {cover.accentLabel}
        </div>
      )}

      {/* Condensed italic 3D yellow & silver-white headline block */}
      <div
        className={`relative z-10 h-full w-full flex flex-col justify-end text-center ${
          isVertical ? 'px-4 pb-5 pt-6' : 'px-6 pb-4 pt-6'
        }`}
      >
        <div className="my-auto" />

        <div className="space-y-0.5">
          {cover.line1White.trim() && (
            <p
              className={`font-black italic uppercase leading-[0.94] tracking-tighter silver-3d-text break-words ${
                isVertical
                  ? compact
                    ? 'text-[1.48rem] tesla-stroke'
                    : 'text-[2.05rem] tesla-stroke-lg'
                  : 'text-[1.95rem] sm:text-[2.3rem] tesla-stroke-lg'
              }`}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {cover.line1White}
            </p>
          )}
          {cover.line2Yellow.trim() && (
            <p
              className={`font-black italic uppercase leading-[0.94] tracking-tighter yellow-3d-text break-words ${
                isVertical
                  ? compact
                    ? 'text-[1.55rem] tesla-stroke'
                    : 'text-[2.15rem] tesla-stroke-lg'
                  : 'text-[2.05rem] sm:text-[2.45rem] tesla-stroke-lg'
              }`}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {cover.line2Yellow}
            </p>
          )}
        </div>

        {cover.subtitle.trim() && (
          <p
            className={`mt-2.5 font-bold text-[#F1F5F9] leading-snug ${
              isVertical ? (compact ? 'text-[11px]' : 'text-sm') : 'text-sm sm:text-base'
            }`}
            style={{ textShadow: '0 2px 10px rgba(0,0,0,0.98)' }}
          >
            {cover.subtitle}
          </p>
        )}

        <div className="mt-3 pt-2 border-t border-white/15">
          <p
            className={`font-mono font-bold tracking-wide text-[#E0F2FE] ${
              isVertical ? (compact ? 'text-[11px]' : 'text-xs') : 'text-xs'
            }`}
            style={{ textShadow: '0 2px 8px rgba(0,0,0,0.98)' }}
          >
            {signatureText}
          </p>
        </div>
      </div>

      {/* Subtle electric blue edge bar */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1"
        style={{ background: 'linear-gradient(90deg, #0284C7, #38BDF8, #0284C7)' }}
      />
    </div>
  );
}
