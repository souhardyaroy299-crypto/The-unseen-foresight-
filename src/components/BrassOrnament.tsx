import React from 'react';
import { CharacterId } from '../game/types';

export function BrassCorners({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <svg className="absolute top-0 left-0 h-5 w-5 text-[#c8a96e]/70" viewBox="0 0 24 24" fill="none">
        <path d="M1 16V4a3 3 0 0 1 3-3h12" stroke="currentColor" strokeWidth="1.2" />
        <path d="M5 9V5h4" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
      </svg>
      <svg className="absolute top-0 right-0 h-5 w-5 text-[#c8a96e]/70" viewBox="0 0 24 24" fill="none">
        <path d="M23 16V4a3 3 0 0 0-3-3H8" stroke="currentColor" strokeWidth="1.2" />
        <path d="M19 9V5h-4" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
      </svg>
      <svg className="absolute bottom-0 left-0 h-5 w-5 text-[#c8a96e]/70" viewBox="0 0 24 24" fill="none">
        <path d="M1 8v12a3 3 0 0 0 3 3h12" stroke="currentColor" strokeWidth="1.2" />
        <path d="M5 15v4h4" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
      </svg>
      <svg className="absolute bottom-0 right-0 h-5 w-5 text-[#c8a96e]/70" viewBox="0 0 24 24" fill="none">
        <path d="M23 8v12a3 3 0 0 1-3 3H8" stroke="currentColor" strokeWidth="1.2" />
        <path d="M19 15v4h-4" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
      </svg>
    </div>
  );
}

export function BrassRule({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#c8a96e]/45" />
      <svg className="h-2.5 w-2.5 text-[#c8a96e]/80" viewBox="0 0 12 12" fill="none">
        <path d="M6 1L11 6L6 11L1 6Z" stroke="currentColor" strokeWidth="1" />
        <circle cx="6" cy="6" r="1.3" fill="currentColor" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#c8a96e]/45" />
    </div>
  );
}

/**
 * Restrained editorial monogram silhouettes for cast members without uploaded reference sheets
 * (Alky, Soum, Beyonders), preserving visual cohesion without inventing unapproved AI faces.
 */
export function ArchivalEmblem({
  characterId,
  size = 'md',
  active = true,
}: {
  characterId: CharacterId;
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
}) {
  const dims =
    size === 'sm'
      ? 'h-12 w-12'
      : size === 'lg'
      ? 'h-48 w-36 sm:h-56 sm:w-44'
      : 'h-32 w-28 sm:h-40 sm:w-32';

  const config: Record<
    string,
    { letter: string; caption: string; stroke: string; glow: string }
  > = {
    alky: {
      letter: 'AL',
      caption: 'The Instigator',
      stroke: '#b8685d',
      glow: 'radial-gradient(circle at 50% 38%, rgba(159,82,73,0.22), rgba(17,13,10,0.95) 75%)',
    },
    soum: {
      letter: 'SO',
      caption: 'The Audience',
      stroke: '#c2ae8b',
      glow: 'radial-gradient(circle at 50% 38%, rgba(155,139,111,0.22), rgba(17,13,10,0.95) 75%)',
    },
    beyonder: {
      letter: 'BY',
      caption: 'Beyonders',
      stroke: '#c8a96e',
      glow: 'radial-gradient(circle at 50% 38%, rgba(200,169,110,0.28), rgba(10,8,6,0.98) 76%)',
    },
  };

  const c = config[characterId] ?? {
    letter: characterId.slice(0, 2).toUpperCase(),
    caption: '',
    stroke: '#c8a96e',
    glow: 'radial-gradient(circle at 50% 40%, rgba(200,169,110,0.16), rgba(17,13,10,0.96) 76%)',
  };

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden border transition-all duration-300 ${dims} ${
        active
          ? 'border-[#c8a96e]/55 opacity-100 shadow-[0_12px_36px_rgba(0,0,0,0.55)]'
          : 'border-[#c8a96e]/20 opacity-75'
      }`}
      style={{ background: c.glow }}
      aria-label={`${characterId} archival emblem`}
    >
      <svg
        viewBox="0 0 120 140"
        className="absolute inset-0 h-full w-full opacity-30"
        fill="none"
        aria-hidden="true"
      >
        {characterId === 'beyonder' ? (
          <>
            <circle cx="60" cy="64" r="38" stroke={c.stroke} strokeWidth="0.9" strokeDasharray="3 4" />
            <circle cx="60" cy="64" r="26" stroke={c.stroke} strokeWidth="0.8" />
            <path d="M60 18v92M16 64h88" stroke={c.stroke} strokeWidth="0.6" opacity="0.6" />
            <path d="M38 112Q60 88 82 112" stroke={c.stroke} strokeWidth="1" />
          </>
        ) : (
          <>
            <circle cx="60" cy="48" r="19" stroke={c.stroke} strokeWidth="1" />
            <path d="M26 128c0-26 15-42 34-42s34 16 34 42" stroke={c.stroke} strokeWidth="1" />
            <circle cx="60" cy="64" r="46" stroke={c.stroke} strokeWidth="0.5" opacity="0.5" />
          </>
        )}
      </svg>
      <span
        className={`relative font-display font-medium tracking-[0.16em] text-[#f2e8d5] ${
          size === 'sm' ? 'text-base' : size === 'lg' ? 'text-4xl' : 'text-3xl'
        }`}
      >
        {c.letter}
      </span>
      {size !== 'sm' && c.caption && (
        <span className="relative mt-2 text-[10px] tracking-[0.18em] text-[#cabba2]/80 uppercase">
          {c.caption}
        </span>
      )}
    </div>
  );
}
