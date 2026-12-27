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

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#26332A] bg-[#070B08] mx-auto select-none ${
        isVertical
          ? compact
            ? 'aspect-[9/16] w-full max-w-[230px]'
            : 'aspect-[9/16] w-full max-w-[300px]'
          : 'aspect-[16/9] w-full max-w-[540px]'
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

      {/* Measured contrast scrim so yellow/white text stays crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.14) 36%, rgba(0,0,0,0.52) 66%, rgba(0,0,0,0.92) 100%)',
        }}
      />

      {/* Giant Tesla-style headline block */}
      <div
        className={`relative z-10 h-full w-full flex flex-col justify-end text-center ${
          isVertical ? 'px-4 pb-5 pt-6' : 'px-6 pb-4 pt-6'
        }`}
      >
        <div className="my-auto" />

        <div className="space-y-0.5">
          {cover.line1White.trim() && (
            <p
              className={`font-black uppercase leading-[0.98] tracking-tight text-white break-words ${
                isVertical
                  ? compact
                    ? 'text-[1.45rem] tesla-stroke'
                    : 'text-[1.95rem] tesla-stroke-lg'
                  : 'text-[1.9rem] sm:text-[2.2rem] tesla-stroke-lg'
              }`}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {cover.line1White}
            </p>
          )}
          {cover.line2Yellow.trim() && (
            <p
              className={`font-black uppercase leading-[0.98] tracking-tight text-[#FACC15] break-words ${
                isVertical
                  ? compact
                    ? 'text-[1.5rem] tesla-stroke'
                    : 'text-[2.05rem] tesla-stroke-lg'
                  : 'text-[2rem] sm:text-[2.35rem] tesla-stroke-lg'
              }`}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {cover.line2Yellow}
            </p>
          )}
        </div>

        {cover.subtitle.trim() && (
          <p
            className={`mt-2 font-bold text-[#F3F6F1] leading-snug ${
              isVertical ? (compact ? 'text-[11px]' : 'text-sm') : 'text-sm sm:text-base'
            }`}
            style={{ textShadow: '0 2px 8px rgba(0,0,0,0.95)' }}
          >
            {cover.subtitle}
          </p>
        )}

        <div className={`mt-3 pt-2 border-t border-white/15 ${isVertical ? 'pb-0.5' : 'pb-0'}`}>
          <p
            className={`font-mono font-bold tracking-wide text-[#FACC15] ${
              isVertical ? (compact ? 'text-[11px]' : 'text-xs') : 'text-xs'
            }`}
            style={{ textShadow: '0 2px 6px rgba(0,0,0,0.95)' }}
          >
            {cover.signature.trim() || 'hevert_pereira'}
          </p>
        </div>
      </div>

      {/* Subtle emerald lower edge */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#16A34A]" />
    </div>
  );
}
