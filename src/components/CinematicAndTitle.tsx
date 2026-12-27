import React, { useEffect, useState } from 'react';
import { Play, RotateCcw, BookOpen, Clock, Save, SlidersHorizontal, Award, Volume2, VolumeX } from 'lucide-react';
import { SceneBackdrop } from './SceneBackdrop';
import { BrassCorners, BrassRule } from './BrassOrnament';
import { getFullBodyUrl } from '../data/assets';
import { GameScreen, SaveSlot } from '../game/types';

const CINEMATIC_BEATS = [
  { line: 'One event.', sub: '2008 — 2026' },
  { line: 'Multiple perspectives.', sub: 'Sweik · Silvy · Alky · Adi · Avi · Soum' },
  { line: 'Different memories.', sub: 'What stays spoken, and what settles into silence.' },
  { line: 'Unseen consequences.', sub: 'A quiet record of ordinary moments.' },
];

export function OpeningCinematic({
  onFinish,
  reducedMotion,
}: {
  onFinish: () => void;
  reducedMotion: boolean;
}) {
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    const duration = reducedMotion ? 1600 : 2300;
    if (beat >= CINEMATIC_BEATS.length) {
      onFinish();
      return;
    }
    const timer = window.setTimeout(() => {
      setBeat((b) => b + 1);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [beat, onFinish, reducedMotion]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        onFinish();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onFinish]);

  const current = CINEMATIC_BEATS[Math.min(beat, CINEMATIC_BEATS.length - 1)];

  return (
    <div
      className="relative flex min-h-screen w-full cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#0c0907] px-6 text-center"
      onClick={() => (beat < CINEMATIC_BEATS.length - 1 ? setBeat((b) => b + 1) : onFinish())}
      role="region"
      aria-label="Opening cinematic"
    >
      <SceneBackdrop backdrop="beyonder_threshold" reducedMotion={reducedMotion} />

      <div key={beat} className="animate-scene-reveal relative z-10 max-w-2xl">
        <p className="font-mono-tabular mb-4 text-xs tracking-[0.26em] text-[#c8a96e]/80 uppercase">
          {String(beat + 1).padStart(2, '0')} / 04
        </p>
        <h1
          className="font-display text-4xl font-medium tracking-wide text-[#f2e8d5] sm:text-6xl"
          style={{ textWrap: 'balance' }}
        >
          {current.line}
        </h1>
        <BrassRule className="mx-auto my-6 max-w-xs" />
        <p className="text-sm tracking-wide text-[#cabba2] sm:text-base">{current.sub}</p>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onFinish();
        }}
        className="absolute right-6 bottom-6 z-20 min-h-10 border border-[#c8a96e]/35 bg-[#19130f]/85 px-4 py-2 text-xs tracking-[0.16em] text-[#cabba2] uppercase transition-colors hover:border-[#c8a96e] hover:text-[#f2e8d5]"
      >
        Skip Intro
      </button>
    </div>
  );
}

export function TitleScreen({
  autoSave,
  audioEnabled,
  reducedMotion,
  onToggleAudio,
  onNewGame,
  onContinue,
  onNavigate,
}: {
  autoSave: SaveSlot | null;
  audioEnabled: boolean;
  reducedMotion: boolean;
  onToggleAudio: () => void;
  onNewGame: () => void;
  onContinue: () => void;
  onNavigate: (screen: GameScreen) => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (autoSave) onContinue();
        else onNewGame();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [autoSave, onContinue, onNewGame]);

  const featured = [
    { id: 'sweik' as const, label: 'Sweik', url: getFullBodyUrl('sweik', 'b') },
    { id: 'silvy' as const, label: 'Silvy', url: getFullBodyUrl('silvy') },
    { id: 'adi' as const, label: 'Adi', url: getFullBodyUrl('adi') },
    { id: 'avi' as const, label: 'Avi', url: getFullBodyUrl('avi') },
  ];

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#110d0a]">
      <SceneBackdrop backdrop="study_desk" reducedMotion={reducedMotion} />

      {/* Minimal top-right sound toggle only — clean Game Shell, no marketing navbar */}
      <div className="relative z-20 flex items-center justify-between gap-3 px-5 pt-5 sm:px-10">
        <span className="truncate font-mono-tabular text-[10px] tracking-[0.14em] text-[#cabba2]/70 uppercase sm:text-[11px] sm:tracking-[0.22em]">
          2008 — 2026 · Ensemble Narrative
        </span>
        <button
          type="button"
          onClick={onToggleAudio}
          aria-label={audioEnabled ? 'Mute sound' : 'Enable sound'}
          className="flex min-h-10 min-w-10 shrink-0 items-center justify-center border border-[#c8a96e]/30 bg-[#19130f]/80 text-[#cabba2] transition-colors hover:border-[#c8a96e] hover:text-[#f2e8d5]"
        >
          {audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>
      </div>

      {/* Main focal split composition */}
      <main className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-10 px-6 py-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Left: Title emblem + primary CTA */}
        <section className="flex flex-col items-start lg:col-span-5">
          {/* Bespoke SVG Title Emblem */}
          <svg
            viewBox="0 0 420 124"
            className="mb-3 w-full max-w-md"
            role="img"
            aria-label="The Unseen Foresight"
          >
            <g fill="none" stroke="#c8a96e">
              <line x1="0" y1="8" x2="112" y2="8" strokeWidth="1" opacity="0.65" />
              <path d="M124 8l6-5 6 5-6 5z" strokeWidth="0.9" fill="#c8a96e" fillOpacity="0.4" />
              <line x1="148" y1="8" x2="260" y2="8" strokeWidth="1" opacity="0.4" />
            </g>
            <text
              x="0"
              y="38"
              fill="#cabba2"
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontSize="20"
              letterSpacing="0.34em"
            >
              THE UNSEEN
            </text>
            <text
              x="0"
              y="98"
              fill="#f2e8d5"
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontSize="64"
              fontWeight="500"
              letterSpacing="0.06em"
            >
              FORESIGHT
            </text>
            <line x1="0" y1="114" x2="360" y2="114" stroke="#c8a96e" strokeWidth="1" opacity="0.55" />
          </svg>

          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#cabba2] sm:text-base">
            One event. Multiple perspectives. Different memories. Unseen consequences.
            Seven chapters told across shifting viewpoints—where silence carries its own weight.
          </p>

          <div className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:flex-row">
            <button
              type="button"
              data-start="true"
              onClick={onNewGame}
              className="flex min-h-12 flex-1 items-center justify-center gap-2 border border-[#c8a96e] bg-[#c8a96e] px-6 py-3 text-sm font-semibold tracking-wider text-[#140f0b] uppercase transition-colors hover:bg-[#d8bc84]"
            >
              <Play className="h-4 w-4 fill-current" />
              New Game
            </button>

            {autoSave && (
              <button
                type="button"
                onClick={onContinue}
                className="flex min-h-12 flex-1 items-center justify-center gap-2 border border-[#c8a96e]/55 bg-[#19130f]/90 px-5 py-3 text-sm font-medium tracking-wider text-[#f2e8d5] uppercase transition-colors hover:border-[#c8a96e] hover:bg-[#241b15]"
              >
                <RotateCcw className="h-4 w-4" />
                Continue
              </button>
            )}
          </div>

          {autoSave && (
            <p className="mt-3 text-xs text-[#92826c]">
              Last saved: {autoSave.chapterTitle} · {autoSave.sceneTitle}
            </p>
          )}

          {/* Clean single-line secondary game links */}
          <nav
            aria-label="Game menu"
            className="mt-8 grid w-full max-w-md grid-cols-2 gap-x-6 gap-y-2 border-t border-[#c8a96e]/20 pt-5 text-sm sm:grid-cols-3"
          >
            {[
              { screen: 'chapters' as const, label: 'Chapters', icon: BookOpen },
              { screen: 'characters' as const, label: 'Characters', icon: Award },
              { screen: 'timeline' as const, label: 'Timeline', icon: Clock },
              { screen: 'saves' as const, label: 'Save / Load', icon: Save },
              { screen: 'settings' as const, label: 'Settings', icon: SlidersHorizontal },
              { screen: 'credits' as const, label: 'Credits', icon: Award },
            ].map(({ screen, label, icon: Icon }) => (
              <button
                key={screen}
                type="button"
                onClick={() => onNavigate(screen)}
                className="flex min-h-10 items-center gap-2 text-left text-xs tracking-wider text-[#cabba2] uppercase transition-colors hover:text-[#f2e8d5]"
              >
                <Icon className="h-3.5 w-3.5 text-[#c8a96e]/75" />
                <span className="whitespace-nowrap">{label}</span>
              </button>
            ))}
          </nav>
        </section>

        {/* Right: Authentic supplied full-body portraits inside matching gilded frames */}
        <section
          className="grid grid-cols-4 gap-2 sm:gap-3 lg:col-span-7"
          aria-label="Ensemble cast portraits"
        >
          {featured.map((member, idx) => (
            <button
              key={member.id}
              type="button"
              onClick={() => onNavigate('characters')}
              className={`group relative overflow-hidden border border-[#c8a96e]/35 bg-[#16110d] transition-all duration-300 hover:border-[#c8a96e] ${
                idx % 2 === 1 ? 'mt-5 sm:mt-8' : 'mb-5 sm:mb-8'
              }`}
              style={{ aspectRatio: '1 / 2.65' }}
              aria-label={`View ${member.label} in Character Archive`}
            >
              {member.url && (
                <img
                  src={member.url}
                  alt={member.label}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f0b08] via-[#0f0b08]/65 to-transparent px-2 pt-10 pb-2 text-left">
                <span className="font-display block text-xs font-medium tracking-wide text-[#f2e8d5] sm:text-sm">
                  {member.label}
                </span>
              </div>
              <BrassCorners className="opacity-65 transition-opacity group-hover:opacity-100" />
            </button>
          ))}
        </section>
      </main>

      <footer className="relative z-10 px-6 pb-5 text-center text-[11px] tracking-[0.16em] text-[#92826c] sm:text-left lg:px-10">
        Space / Enter Advance · Esc Menu · Archive &amp; Timeline Available Anytime
      </footer>
    </div>
  );
}
