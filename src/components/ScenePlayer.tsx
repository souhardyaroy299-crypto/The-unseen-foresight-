import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronRight,
  Home,
  Save,
  ScrollText,
  Volume2,
  VolumeX,
  X,
  FastForward,
} from 'lucide-react';
import {
  DialogueLine,
  GameScreen,
  GameSettings,
  NarrativeChoice,
  NarrativeScene,
  PlayerProgress,
} from '../game/types';
import { CHAPTERS } from '../data/chapters';
import { CHARACTERS } from '../data/characters';
import { EXPRESSION_LABELS } from '../data/assets';
import { isChoiceAvailable } from '../game/engine';
import { SceneBackdrop } from './SceneBackdrop';
import { CharacterAvatar, PortraitStage } from './PortraitStage';
import { BrassCorners, BrassRule } from './BrassOrnament';

export function ScenePlayer({
  scene,
  lineIndex,
  progress,
  settings,
  memoryNotice,
  onAdvanceLine,
  onChoose,
  onToggleAudio,
  onNavigate,
  onQuickSave,
}: {
  scene: NarrativeScene;
  lineIndex: number;
  progress: PlayerProgress;
  settings: GameSettings;
  memoryNotice: string | null;
  onAdvanceLine: () => void;
  onChoose: (choice: NarrativeChoice) => void;
  onToggleAudio: () => void;
  onNavigate: (screen: GameScreen) => void;
  onQuickSave: () => void;
}) {
  const line: DialogueLine = scene.lines[Math.min(lineIndex, scene.lines.length - 1)];
  const chapter = CHAPTERS.find((c) => c.id === scene.chapterId) ?? CHAPTERS[0];
  const perspectiveChar = CHARACTERS[scene.perspectiveId];
  const speakerChar = line.speaker === 'narrator' ? null : CHARACTERS[line.speaker];

  const [typedLen, setTypedLen] = useState(0);
  const [showLog, setShowLog] = useState(false);
  const [autoMode, setAutoMode] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [perspectiveBanner, setPerspectiveBanner] = useState(true);
  const lastSceneRef = useRef(scene.id);

  // Brief viewpoint shift card whenever entering a new scene
  useEffect(() => {
    if (lastSceneRef.current !== scene.id) {
      lastSceneRef.current = scene.id;
      setPerspectiveBanner(true);
    }
    const timer = window.setTimeout(() => setPerspectiveBanner(false), 2600);
    return () => window.clearTimeout(timer);
  }, [scene.id]);

  // Typewriter progression
  useEffect(() => {
    if (settings.textSpeed === 'instant' || settings.reducedMotion) {
      setTypedLen(line.text.length);
      return;
    }
    setTypedLen(0);
    const stepMs = settings.textSpeed === 'measured' ? 32 : 16;
    const id = window.setInterval(() => {
      setTypedLen((prev) => {
        if (prev >= line.text.length) {
          window.clearInterval(id);
          return line.text.length;
        }
        return prev + 1;
      });
    }, stepMs);
    return () => window.clearInterval(id);
  }, [line.id, line.text, settings.textSpeed, settings.reducedMotion]);

  const isTyping = typedLen < line.text.length;
  const isLastLine = lineIndex >= scene.lines.length - 1;
  const availableChoices = useMemo(
    () => (scene.choices ?? []).filter((c) => isChoiceAvailable(c, progress)),
    [scene.choices, progress]
  );
  const showingChoices = !isTyping && isLastLine && availableChoices.length > 0;

  // Auto-advance timer when enabled and not waiting on choices
  useEffect(() => {
    if (!autoMode || isTyping || showingChoices || showLog) return;
    const delay = Math.max(1800, (line.pauseMs ?? 600) + line.text.length * 24);
    const timer = window.setTimeout(() => onAdvanceLine(), delay);
    return () => window.clearTimeout(timer);
  }, [autoMode, isTyping, showingChoices, showLog, line, onAdvanceLine]);

  const handleBoxInteract = () => {
    if (showLog) return;
    if (isTyping) {
      setTypedLen(line.text.length);
      return;
    }
    if (!showingChoices) {
      onAdvanceLine();
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (showLog) {
        if (e.key === 'Escape') setShowLog(false);
        return;
      }
      if (e.key === 'Escape') {
        onNavigate('title');
        return;
      }
      if (e.key === ' ' || e.key === 'Enter') {
        if ((e.target as HTMLElement)?.tagName === 'BUTTON') return;
        e.preventDefault();
        handleBoxInteract();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Resolve stage actors — fall back gracefully to speaker if line omits actors
  const activeActors = useMemo(() => {
    if (line.actors && line.actors.length > 0) return line.actors;
    if (line.speaker !== 'narrator') {
      return [
        {
          characterId: line.speaker,
          expression: line.expression ?? 'neutral',
          variant: line.variant ?? scene.defaultVariant ?? 'a',
          position: 'center' as const,
          emphasis: 'active' as const,
        },
      ];
    }
    return [];
  }, [line, scene.defaultVariant]);

  const handleQuickSave = () => {
    onQuickSave();
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 1800);
  };

  const speakerDisplay =
    line.speakerLabel ??
    (speakerChar
      ? speakerChar.name
      : 'Narration');

  const proseSizeClass =
    settings.fontSize === 'large'
      ? 'text-lg leading-relaxed sm:text-xl sm:leading-8'
      : 'text-base leading-relaxed sm:text-lg sm:leading-7';

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#110d0a]">
      <SceneBackdrop backdrop={scene.backdrop} reducedMotion={settings.reducedMotion} />

      {/* Minimal top bar (single line, mobile-safe) */}
      <header className="relative z-20 flex items-center justify-between gap-2 border-b border-[#c8a96e]/18 bg-[#110d0a]/75 px-4 py-2.5 sm:px-6">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] tracking-[0.14em] text-[#cabba2]/80 uppercase">
            <span className="truncate font-mono-tabular text-[#c8a96e]">{chapter.numberLabel}</span>
            {scene.yearLabel !== chapter.numberLabel && (
              <>
                <span aria-hidden="true">·</span>
                <span className="truncate">{scene.yearLabel}</span>
              </>
            )}
          </div>
          <h1 className="truncate font-display text-lg font-medium text-[#f2e8d5] sm:text-xl">
            {scene.title}
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={() => setAutoMode((v) => !v)}
            aria-label={autoMode ? 'Disable auto advance' : 'Enable auto advance'}
            className={`flex min-h-10 items-center gap-1 border px-2.5 text-[11px] tracking-wider uppercase transition-colors ${
              autoMode
                ? 'border-[#c8a96e] bg-[#c8a96e]/20 text-[#f2e8d5]'
                : 'border-[#c8a96e]/22 text-[#cabba2] hover:border-[#c8a96e]/60 hover:text-[#f2e8d5]'
            }`}
          >
            <FastForward className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Auto</span>
          </button>
          <button
            type="button"
            onClick={() => setShowLog(true)}
            aria-label="Open scene transcript log"
            className="flex min-h-10 min-w-10 items-center justify-center border border-[#c8a96e]/22 text-[#cabba2] transition-colors hover:border-[#c8a96e]/60 hover:text-[#f2e8d5]"
          >
            <ScrollText className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleQuickSave}
            aria-label="Quick save progress"
            className="flex min-h-10 min-w-10 items-center justify-center border border-[#c8a96e]/22 text-[#cabba2] transition-colors hover:border-[#c8a96e]/60 hover:text-[#f2e8d5]"
          >
            <Save className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('chapters')}
            aria-label="Open chapter select"
            className="flex min-h-10 min-w-10 items-center justify-center border border-[#c8a96e]/22 text-[#cabba2] transition-colors hover:border-[#c8a96e]/60 hover:text-[#f2e8d5]"
          >
            <BookOpen className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onToggleAudio}
            aria-label={settings.audioEnabled ? 'Mute sound' : 'Enable sound'}
            className="flex min-h-10 min-w-10 items-center justify-center border border-[#c8a96e]/22 text-[#cabba2] transition-colors hover:border-[#c8a96e]/60 hover:text-[#f2e8d5]"
          >
            {settings.audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('title')}
            aria-label="Return to title screen"
            className="flex min-h-10 min-w-10 items-center justify-center border border-[#c8a96e]/22 text-[#cabba2] transition-colors hover:border-[#c8a96e]/60 hover:text-[#f2e8d5]"
          >
            <Home className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Quiet viewpoint indicator + transient memory/save notifications */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 px-4 pt-3 text-xs text-[#cabba2]/85 sm:px-6">
        <div
          className={`transition-opacity duration-500 ${
            perspectiveBanner ? 'opacity-100' : 'opacity-75'
          }`}
        >
          <span className="text-[#c8a96e]">Viewpoint:</span>{' '}
          <span className="font-medium text-[#f2e8d5]">{perspectiveChar.name}</span>
          <span className="mx-2 text-[#c8a96e]/50">·</span>
          <span>{scene.locationLabel}</span>
          {scene.isBeyonderInterlude && (
            <>
              <span className="mx-2 text-[#c8a96e]/50">·</span>
              <span className="text-[#c8a96e]">Exclusive to Sweik</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-3">
          {savedToast && (
            <span className="text-xs text-[#c8a96e]">Progress saved</span>
          )}
          {memoryNotice && (
            <span className="text-xs text-[#f2e8d5]">Memory recorded: {memoryNotice}</span>
          )}
          <span className="font-mono-tabular text-[11px] text-[#92826c]">
            {lineIndex + 1} / {scene.lines.length}
          </span>
        </div>
      </div>

      {/* Central Portrait Stage */}
      <div
        className="relative z-10 flex flex-1 cursor-pointer flex-col items-center justify-end pt-6 pb-4"
        onClick={handleBoxInteract}
      >
        <PortraitStage
          actors={activeActors}
          defaultVariant={scene.defaultVariant ?? 'a'}
        />
      </div>

      {/* Dialogue & Branching Choice Panel */}
      <section className="relative z-20 mx-auto w-full max-w-4xl px-3 pb-4 sm:px-6 sm:pb-6">
        {/* Choices above dialogue when active */}
        {showingChoices && (
          <div
            className="animate-scene-reveal mb-3 flex flex-col gap-2"
            role="group"
            aria-label="Narrative choices"
          >
            {availableChoices.map((choice) => (
              <button
                key={choice.id}
                type="button"
                onClick={() => onChoose(choice)}
                className="sheet-frame group flex min-h-14 w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-all duration-200 hover:border-[#c8a96e] hover:bg-[#241b15]"
              >
                <div>
                  <p className="font-display text-lg font-medium text-[#f2e8d5] transition-colors group-hover:text-[#e9c98d] sm:text-xl">
                    {choice.label}
                  </p>
                  {choice.subtext && (
                    <p className="mt-0.5 text-xs text-[#cabba2]/80">{choice.subtext}</p>
                  )}
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-[#c8a96e] transition-transform group-hover:translate-x-0.5" />
              </button>
            ))}
          </div>
        )}

        {/* Dialogue box */}
        <div
          className="sheet-frame relative cursor-pointer px-4 py-4 sm:px-7 sm:py-5"
          onClick={handleBoxInteract}
          role="region"
          aria-live="polite"
          aria-label="Dialogue"
        >
          <BrassCorners />
          <div className="flex items-start gap-4">
            {speakerChar && (
              <CharacterAvatar
                characterId={speakerChar.id}
                expression={line.expression ?? 'neutral'}
                variant={line.variant ?? scene.defaultVariant ?? 'a'}
                className="mt-0.5 hidden h-16 w-16 sm:block"
              />
            )}

            <div className="min-w-0 flex-1">
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2.5">
                  <span
                    className={`font-display text-lg font-semibold tracking-wide sm:text-xl ${
                      line.speaker === 'beyonder'
                        ? 'text-[#d9bd86]'
                        : line.speaker === 'narrator'
                        ? 'text-[#cabba2]'
                        : 'text-[#f2e8d5]'
                    }`}
                  >
                    {speakerDisplay}
                  </span>
                  {speakerChar && line.expression && (
                    <span className="text-[11px] text-[#92826c]">
                      {EXPRESSION_LABELS[line.expression]}
                    </span>
                  )}
                </div>

                {line.isPreservedQuote && (
                  <span className="text-[11px] tracking-[0.12em] text-[#c8a96e]/90 uppercase">
                    Established Record
                  </span>
                )}
              </div>

              <p
                className={`${proseSizeClass} ${
                  line.isWhisper || line.speaker === 'narrator'
                    ? 'italic text-[#dcd0bc]'
                    : 'text-[#f2e8d5]'
                }`}
              >
                {line.text.slice(0, typedLen)}
                {isTyping && (
                  <span className="ml-0.5 inline-block h-4 w-px bg-[#c8a96e] align-middle" />
                )}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-[#c8a96e]/15 pt-2.5 text-xs text-[#92826c]">
                <span className="truncate pr-2">{scene.perspectiveNote}</span>
                {!showingChoices && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleBoxInteract();
                    }}
                    className="flex min-h-9 shrink-0 items-center gap-1 border border-[#c8a96e]/35 px-3 py-1.5 text-[11px] tracking-[0.14em] text-[#f2e8d5] uppercase transition-colors hover:border-[#c8a96e] hover:bg-[#c8a96e]/15"
                  >
                    <span>
                      {isTyping
                        ? 'Reveal'
                        : isLastLine
                        ? scene.triggersEnding
                          ? 'View Ending'
                          : 'Next Scene'
                        : 'Continue'}
                    </span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transcript Log Drawer */}
      {showLog && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/70"
          role="dialog"
          aria-modal="true"
          aria-label="Scene transcript"
          onClick={() => setShowLog(false)}
        >
          <div
            className="flex h-full w-full max-w-lg flex-col border-l border-[#c8a96e]/35 bg-[#140f0c]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#c8a96e]/20 px-6 py-4">
              <div>
                <h2 className="font-display text-2xl text-[#f2e8d5]">Scene Record</h2>
                <p className="text-xs text-[#92826c]">{scene.title} · {scene.yearLabel}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowLog(false)}
                aria-label="Close transcript"
                className="flex min-h-10 min-w-10 items-center justify-center border border-[#c8a96e]/25 text-[#cabba2] hover:border-[#c8a96e] hover:text-[#f2e8d5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              {scene.lines.slice(0, lineIndex + 1).map((entry) => (
                <div key={entry.id} className="border-b border-[#c8a96e]/12 pb-4 last:border-b-0">
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-display text-base font-medium text-[#c8a96e]">
                      {entry.speakerLabel ??
                        (entry.speaker === 'narrator'
                          ? 'Narration'
                          : CHARACTERS[entry.speaker].name)}
                    </span>
                    {entry.isPreservedQuote && (
                      <span className="text-[10px] tracking-wider text-[#92826c] uppercase">
                        Preserved
                      </span>
                    )}
                  </div>
                  <p className={`text-sm leading-relaxed ${entry.speaker === 'narrator' ? 'italic text-[#cabba2]' : 'text-[#f2e8d5]'}`}>
                    {entry.text}
                  </p>
                </div>
              ))}
              <BrassRule className="pt-2" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
