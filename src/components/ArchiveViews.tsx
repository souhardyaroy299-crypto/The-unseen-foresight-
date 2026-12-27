import React, { useState } from 'react';
import {
  ArrowLeft,
  Play,
  RotateCcw,
  Lock,
  Image as ImageIcon,
  Check,
} from 'lucide-react';
import {
  CharacterId,
  ExpressionKey,
  GameScreen,
  PlayerProgress,
  PortraitVariant,
} from '../game/types';
import { CHAPTERS } from '../data/chapters';
import { CHARACTER_ORDER, CHARACTERS } from '../data/characters';
import { ALL_SCENES } from '../data/scenes';
import { MEMORIES } from '../data/memories';
import {
  ASSET_MANIFEST,
  EXPRESSION_LABELS,
  getExpressionUrl,
  getFullBodyUrl,
} from '../data/assets';
import { getProgressPercent } from '../game/engine';
import { ArchivalEmblem, BrassCorners, BrassRule } from './BrassOrnament';
import { CharacterAvatar } from './PortraitStage';

const ARCHIVE_TABS: { screen: GameScreen; label: string }[] = [
  { screen: 'chapters', label: 'Chapters' },
  { screen: 'characters', label: 'Characters' },
  { screen: 'relationships', label: 'Relationships' },
  { screen: 'timeline', label: 'Timeline' },
  { screen: 'memories', label: 'Memories' },
  { screen: 'replay', label: 'Replay' },
  { screen: 'saves', label: 'Saves' },
  { screen: 'settings', label: 'Settings' },
];

export function ArchiveShell({
  activeScreen,
  title,
  subtitle,
  onNavigate,
  onResumeScene,
  hasActiveSession,
  children,
}: {
  activeScreen: GameScreen;
  title: string;
  subtitle: string;
  onNavigate: (screen: GameScreen) => void;
  onResumeScene: () => void;
  hasActiveSession: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full bg-[#110d0a] text-[#f2e8d5]">
      <header className="sticky top-0 z-30 border-b border-[#c8a96e]/20 bg-[#110d0a]/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('title')}
              aria-label="Back to title screen"
              className="flex min-h-10 min-w-10 shrink-0 items-center justify-center border border-[#c8a96e]/30 text-[#cabba2] transition-colors hover:border-[#c8a96e] hover:text-[#f2e8d5]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <p className="truncate font-display text-lg font-medium tracking-wide text-[#f2e8d5] sm:text-xl">
                {title}
              </p>
              <p className="truncate text-[11px] text-[#92826c]">{subtitle}</p>
            </div>
          </div>

          {hasActiveSession && (
            <button
              type="button"
              onClick={onResumeScene}
              className="flex min-h-10 shrink-0 items-center gap-1.5 border border-[#c8a96e] bg-[#c8a96e]/15 px-3.5 text-xs font-medium tracking-wider text-[#f2e8d5] uppercase transition-colors hover:bg-[#c8a96e] hover:text-[#140f0b]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span className="hidden sm:inline">Resume Scene</span>
              <span className="sm:hidden">Resume</span>
            </button>
          )}
        </div>

        {/* Single-row scrollable navigation tabs */}
        <nav
          aria-label="Archive navigation"
          className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 pb-2 sm:px-6"
        >
          {ARCHIVE_TABS.map((tab) => {
            const active = tab.screen === activeScreen;
            return (
              <button
                key={tab.screen}
                type="button"
                onClick={() => onNavigate(tab.screen)}
                className={`min-h-9 shrink-0 border-b-2 px-3 py-1.5 text-xs tracking-wider uppercase whitespace-nowrap transition-colors ${
                  active
                    ? 'border-[#c8a96e] text-[#f2e8d5]'
                    : 'border-transparent text-[#92826c] hover:text-[#cabba2]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}

// =========================================================================
// CHAPTER SELECT
// =========================================================================
export function ChapterSelectView({
  progress,
  onStartScene,
  onNavigate,
  onResumeScene,
  hasActiveSession,
}: {
  progress: PlayerProgress;
  onStartScene: (sceneId: string) => void;
  onNavigate: (screen: GameScreen) => void;
  onResumeScene: () => void;
  hasActiveSession: boolean;
}) {
  const pct = getProgressPercent(progress);

  return (
    <ArchiveShell
      activeScreen="chapters"
      title="Chapters"
      subtitle={`Seven interconnected chapters · ${pct}% scenes visited`}
      onNavigate={onNavigate}
      onResumeScene={onResumeScene}
      hasActiveSession={hasActiveSession}
    >
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#c8a96e]/18 pb-6 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-3xl font-medium text-[#f2e8d5]">
            Choose a Chapter to Begin or Revisit
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-[#cabba2]">
            All seven chapters can be explored directly to examine how different viewpoints alter the same shared years.
          </p>
        </div>
        <div className="font-mono-tabular text-xs text-[#c8a96e]">
          {progress.visitedSceneIds.length} / {ALL_SCENES.length} scenes recorded
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {CHAPTERS.map((ch) => {
          const chScenes = ALL_SCENES.filter((s) => s.chapterId === ch.id);
          const visitedCount = chScenes.filter((s) =>
            progress.visitedSceneIds.includes(s.id)
          ).length;
          const isStarted = visitedCount > 0;

          return (
            <div
              key={ch.id}
              className="sheet-frame flex flex-col justify-between p-6 transition-colors hover:border-[#c8a96e]/65"
            >
              <BrassCorners className="opacity-45" />
              <div>
                <div className="flex items-baseline justify-between gap-2 text-xs text-[#92826c]">
                  <span className="font-mono-tabular tracking-[0.14em] text-[#c8a96e] uppercase">
                    {ch.numberLabel}
                  </span>
                  <span>{ch.period}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-medium text-[#f2e8d5]">
                  {ch.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#cabba2]">{ch.premise}</p>

                <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#92826c]">
                  <span className="text-[#c8a96e]/90">Perspectives:</span>
                  {ch.perspectives.map((pid, idx) => (
                    <React.Fragment key={pid}>
                      <span>{CHARACTERS[pid].name}</span>
                      {idx < ch.perspectives.length - 1 && <span aria-hidden="true">·</span>}
                    </React.Fragment>
                  ))}
                </div>
                {ch.keyNote && (
                  <p className="mt-2 text-[11px] italic text-[#cabba2]/80">{ch.keyNote}</p>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#c8a96e]/15 pt-4">
                <span className="font-mono-tabular text-xs text-[#92826c]">
                  {visitedCount} / {chScenes.length} scenes read
                </span>
                <button
                  type="button"
                  onClick={() => onStartScene(ch.openingSceneId)}
                  className="flex min-h-10 items-center gap-2 border border-[#c8a96e]/50 px-4 py-2 text-xs font-medium tracking-wider text-[#f2e8d5] uppercase transition-colors hover:border-[#c8a96e] hover:bg-[#c8a96e] hover:text-[#140f0b]"
                >
                  {isStarted ? <RotateCcw className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
                  {isStarted ? 'Replay' : 'Open Chapter'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </ArchiveShell>
  );
}

// =========================================================================
// CHARACTER ARCHIVE + INTERACTIVE 13-EXPRESSION VIEWER + ASSET MANIFEST
// =========================================================================
export function CharacterArchiveView({
  onNavigate,
  onResumeScene,
  hasActiveSession,
}: {
  onNavigate: (screen: GameScreen) => void;
  onResumeScene: () => void;
  hasActiveSession: boolean;
}) {
  const [selectedId, setSelectedId] = useState<CharacterId>('sweik');
  const [selectedExpr, setSelectedExpr] = useState<ExpressionKey>('neutral');
  const [sweikVariant, setSweikVariant] = useState<PortraitVariant>('a');
  const [showManifest, setShowManifest] = useState(false);

  const profile = CHARACTERS[selectedId];
  const fullBody = getFullBodyUrl(selectedId, selectedId === 'sweik' ? sweikVariant : 'a');
  const activeExprUrl = getExpressionUrl(
    selectedId,
    profile.expressions.includes(selectedExpr) ? selectedExpr : 'neutral',
    selectedId === 'sweik' ? sweikVariant : 'a'
  );

  const handleSelectCharacter = (cid: CharacterId) => {
    setSelectedId(cid);
    setSelectedExpr('neutral');
    setShowManifest(false);
  };

  return (
    <ArchiveShell
      activeScreen="characters"
      title="Character Archive"
      subtitle="Factual records separated from interpretation · Original uploaded sheets preserved"
      onNavigate={onNavigate}
      onResumeScene={onResumeScene}
      hasActiveSession={hasActiveSession}
    >
      {/* Cast selector bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#c8a96e]/18 pb-4">
        <div className="flex flex-wrap gap-2">
          {CHARACTER_ORDER.map((cid) => {
            const c = CHARACTERS[cid];
            const active = !showManifest && selectedId === cid;
            return (
              <button
                key={cid}
                type="button"
                onClick={() => handleSelectCharacter(cid)}
                className={`flex min-h-10 items-center gap-2 border px-3 py-1.5 text-xs tracking-wider uppercase transition-colors ${
                  active
                    ? 'border-[#c8a96e] bg-[#c8a96e]/18 text-[#f2e8d5]'
                    : 'border-[#c8a96e]/22 text-[#cabba2] hover:border-[#c8a96e]/55 hover:text-[#f2e8d5]'
                }`}
              >
                <span>{c.name}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowManifest((v) => !v)}
          className={`flex min-h-10 items-center gap-2 border px-3.5 py-1.5 text-xs tracking-wider uppercase transition-colors ${
            showManifest
              ? 'border-[#c8a96e] bg-[#c8a96e] text-[#140f0b]'
              : 'border-[#c8a96e]/35 text-[#cabba2] hover:border-[#c8a96e] hover:text-[#f2e8d5]'
          }`}
        >
          <ImageIcon className="h-3.5 w-3.5" />
          Asset Manifest
        </button>
      </div>

      {showManifest ? (
        <div className="space-y-6">
          <div>
            <h2 className="font-display text-3xl font-medium text-[#f2e8d5]">
              Visual Reference &amp; Asset Manifest
            </h2>
            <p className="mt-1 text-sm text-[#cabba2]">
              Every supplied expression sheet is catalogued below and preserved verbatim inside the game via border-accurate WebP portrait slices.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5">
            {ASSET_MANIFEST.map((asset) => (
              <div key={asset.id} className="sheet-frame grid grid-cols-1 gap-5 p-5 md:grid-cols-12">
                <div className="md:col-span-5">
                  <div className="overflow-hidden border border-[#c8a96e]/30 bg-[#0d0a08]">
                    <img
                      src={asset.path}
                      alt={asset.intendedCharacter}
                      referrerPolicy="no-referrer"
                      className="h-auto w-full object-contain"
                    />
                  </div>
                </div>
                <div className="flex flex-col justify-between md:col-span-7">
                  <div>
                    <div className="text-[11px] tracking-wider text-[#c8a96e] uppercase">
                      {asset.category} · {asset.dimensions} · {asset.aspectRatio}
                    </div>
                    <h3 className="mt-1 font-display text-2xl text-[#f2e8d5]">
                      {asset.intendedCharacter}
                    </h3>
                    <p className="mt-2 font-mono-tabular text-xs break-all text-[#92826c]">
                      {asset.filename}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#cabba2]">
                      {asset.intendedUsage}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#92826c]">
                      Note: {asset.notes}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Portrait + Full-Body Column */}
          <div className="space-y-4 lg:col-span-5">
            <div className="sheet-frame p-5">
              <BrassCorners />
              <div className="flex items-start justify-between gap-2 pb-4">
                <div>
                  <h2 className="font-display text-3xl font-medium text-[#f2e8d5]">
                    {profile.name}
                    {profile.sheetLabel && (
                      <span className="ml-2 text-xl font-normal text-[#c8a96e]">
                        ({profile.sheetLabel})
                      </span>
                    )}
                  </h2>
                  <p className="text-xs tracking-wider text-[#cabba2] uppercase">
                    {profile.roleTitle}
                  </p>
                </div>
                {selectedId === 'sweik' && (
                  <div className="flex border border-[#c8a96e]/35 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setSweikVariant('a')}
                      className={`px-2.5 py-1 uppercase transition-colors ${
                        sweikVariant === 'a'
                          ? 'bg-[#c8a96e] text-[#140f0b]'
                          : 'text-[#cabba2] hover:text-[#f2e8d5]'
                      }`}
                    >
                      Shirt
                    </button>
                    <button
                      type="button"
                      onClick={() => setSweikVariant('b')}
                      className={`px-2.5 py-1 uppercase transition-colors ${
                        sweikVariant === 'b'
                          ? 'bg-[#c8a96e] text-[#140f0b]'
                          : 'text-[#cabba2] hover:text-[#f2e8d5]'
                      }`}
                    >
                      Blazer
                    </button>
                  </div>
                )}
              </div>

              {profile.hasUploadedSheet && activeExprUrl ? (
                <div className="grid grid-cols-2 items-stretch gap-3">
                  <div className="flex h-64 flex-col overflow-hidden border border-[#c8a96e]/35 bg-[#120e0b]">
                    <img
                      src={activeExprUrl}
                      alt={`${profile.name} ${EXPRESSION_LABELS[selectedExpr]}`}
                      referrerPolicy="no-referrer"
                      className="min-h-0 w-full flex-1 object-cover object-top"
                    />
                    <div className="shrink-0 border-t border-[#c8a96e]/20 px-2.5 py-1.5 text-center text-xs text-[#cabba2]">
                      {EXPRESSION_LABELS[selectedExpr]}
                    </div>
                  </div>
                  {fullBody && (
                    <div className="flex h-64 items-center justify-center overflow-hidden border border-[#c8a96e]/35 bg-[#0f0b08] p-1">
                      <img
                        src={fullBody}
                        alt={`${profile.name} full body`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-6">
                  <ArchivalEmblem characterId={selectedId} size="lg" active />
                  <p className="mt-4 max-w-xs text-center text-xs text-[#92826c]">
                    No character sheet was supplied for {profile.name}. Preserved as an archival emblem rather than substituting an invented likeness.
                  </p>
                </div>
              )}

              {(profile.ageNote || profile.heightNote) && (
                <div className="mt-4 flex flex-wrap items-center gap-x-3 border-t border-[#c8a96e]/15 pt-3 text-xs text-[#92826c]">
                  {profile.ageNote && <span>{profile.ageNote}</span>}
                  {profile.heightNote && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{profile.heightNote}</span>
                    </>
                  )}
                </div>
              )}

              {/* Color swatches directly reflecting supplied sheet palette */}
              <div className="mt-3 flex items-center gap-2">
                {profile.palette.map((hex) => (
                  <span
                    key={hex}
                    className="h-4 w-4 rounded-full border border-[#c8a96e]/35"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                ))}
                <span className="ml-1 text-[11px] text-[#92826c]">Character palette</span>
              </div>
            </div>

            {/* Interactive 13-Expression Grid */}
            {profile.hasUploadedSheet && (
              <div className="sheet-frame-subtle p-4">
                <p className="mb-3 text-xs tracking-wider text-[#c8a96e] uppercase">
                  Supplied Expressions ({profile.expressions.length})
                </p>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
                  {profile.expressions.map((expr) => {
                    const url = getExpressionUrl(
                      selectedId,
                      expr,
                      selectedId === 'sweik' ? sweikVariant : 'a'
                    );
                    const active = expr === selectedExpr;
                    return (
                      <button
                        key={expr}
                        type="button"
                        onClick={() => setSelectedExpr(expr)}
                        className={`overflow-hidden border transition-colors ${
                          active
                            ? 'border-[#c8a96e] ring-1 ring-[#c8a96e]'
                            : 'border-[#c8a96e]/20 opacity-80 hover:opacity-100'
                        }`}
                        aria-label={`Inspect expression ${EXPRESSION_LABELS[expr]}`}
                      >
                        {url && (
                          <img
                            src={url}
                            alt={EXPRESSION_LABELS[expr]}
                            referrerPolicy="no-referrer"
                            className="aspect-square w-full object-cover object-top"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Factual Profile Column */}
          <div className="space-y-6 lg:col-span-7">
            <div className="border-b border-[#c8a96e]/18 pb-4">
              <div className="text-xs text-[#92826c]">
                First Appearance: <span className="text-[#f2e8d5]">{profile.firstAppearance}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                Chapters: {profile.chapterIds.map((c) => `0${c}`).join(', ')}
              </div>
              {profile.aliasNote && (
                <p className="mt-2 text-xs italic text-[#cabba2]/85">{profile.aliasNote}</p>
              )}
            </div>

            <section>
              <h3 className="font-display text-xl text-[#c8a96e]">Established Record</h3>
              <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#f2e8d5]">
                {profile.factualSummary.map((line, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#c8a96e]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="border-t border-[#c8a96e]/15 pt-5">
              <h3 className="font-display text-xl text-[#cabba2]">
                Interpretive Notes (Non-Factual)
              </h3>
              <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#cabba2]/90">
                {profile.interpretationNotes.map((line, i) => (
                  <li key={i} className="italic">
                    — {line}
                  </li>
                ))}
              </ul>
            </section>

            <section className="border-t border-[#c8a96e]/15 pt-5">
              <h3 className="font-display text-xl text-[#c8a96e]">Dialogue Samples</h3>
              <div className="mt-3 space-y-3">
                {profile.dialogueSamples.map((d, i) => (
                  <div key={i} className="border border-[#c8a96e]/18 bg-[#19130f]/60 px-4 py-3">
                    <span className="text-[11px] tracking-wider text-[#92826c] uppercase">
                      {d.chapter}
                    </span>
                    <p className="mt-1 font-display text-lg text-[#f2e8d5]">“{d.text}”</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="border-t border-[#c8a96e]/15 pt-5">
              <h3 className="font-display text-xl text-[#c8a96e]">Connections</h3>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {profile.connections.map((conn) => (
                  <button
                    key={conn.targetId}
                    type="button"
                    onClick={() => handleSelectCharacter(conn.targetId)}
                    className="flex items-start gap-3 border border-[#c8a96e]/18 bg-[#19130f]/50 p-3 text-left transition-colors hover:border-[#c8a96e]/55"
                  >
                    <CharacterAvatar characterId={conn.targetId} className="h-10 w-10" />
                    <div className="min-w-0">
                      <p className="font-display text-base font-medium text-[#f2e8d5]">
                        {CHARACTERS[conn.targetId].name}
                      </p>
                      <p className="text-xs leading-snug text-[#92826c]">{conn.nature}</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}
    </ArchiveShell>
  );
}

// =========================================================================
// RELATIONSHIPS CONSTELLATION & GROUP DYNAMICS
// =========================================================================
export function RelationshipsView({
  progress,
  onNavigate,
  onResumeScene,
  hasActiveSession,
}: {
  progress: PlayerProgress;
  onNavigate: (screen: GameScreen) => void;
  onResumeScene: () => void;
  hasActiveSession: boolean;
}) {
  const [focusId, setFocusId] = useState<CharacterId>('sweik');

  const nodes: { id: CharacterId; x: number; y: number }[] = [
    { id: 'sweik', x: 300, y: 210 },
    { id: 'silvy', x: 520, y: 120 },
    { id: 'alky', x: 185, y: 95 },
    { id: 'adi', x: 170, y: 310 },
    { id: 'avi', x: 405, y: 310 },
    { id: 'soum', x: 350, y: 80 },
    { id: 'beyonder', x: 85, y: 205 },
  ];

  const posMap = Object.fromEntries(nodes.map((n) => [n.id, n])) as unknown as Record<
    CharacterId,
    { x: number; y: number }
  >;

  const edges: { from: CharacterId; to: CharacterId; dashed?: boolean; label?: string }[] = [
    { from: 'beyonder', to: 'sweik', dashed: true, label: 'Exclusive' },
    { from: 'sweik', to: 'silvy', dashed: true, label: 'Boundary' },
    { from: 'alky', to: 'sweik' },
    { from: 'alky', to: 'avi' },
    { from: 'alky', to: 'adi' },
    { from: 'adi', to: 'sweik' },
    { from: 'avi', to: 'sweik' },
    { from: 'soum', to: 'sweik' },
    { from: 'soum', to: 'avi' },
    { from: 'alky', to: 'silvy', dashed: true },
  ];

  const focused = CHARACTERS[focusId];

  const dynamicsRows = [
    { label: 'Group Pressure', value: progress.dynamics.groupPressure, note: 'Momentum exerted during Chapters 02–03' },
    { label: 'Clarity of Memory', value: progress.dynamics.clarityOfMemory, note: 'Separating established facts from guesses' },
    { label: 'Mutual Distance', value: progress.dynamics.mutualDistance, note: 'Unforced peace and independent space' },
    { label: 'Hesitation Weight', value: progress.dynamics.hesitationWeight, note: 'Unspoken tension lingering across years' },
    { label: 'Independent Growth', value: progress.dynamics.independentGrowth, note: 'Recognizing every character’s separate life' },
  ];

  return (
    <ArchiveShell
      activeScreen="relationships"
      title="Relationships & Dynamics"
      subtitle="Ensemble map · Beyonders connect exclusively to Sweik"
      onNavigate={onNavigate}
      onResumeScene={onResumeScene}
      hasActiveSession={hasActiveSession}
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Interactive Constellation Map */}
        <div className="sheet-frame p-4 lg:col-span-7">
          <BrassCorners className="opacity-50" />
          <svg
            viewBox="0 0 610 385"
            className="h-auto w-full"
            role="img"
            aria-label="Ensemble relationship diagram"
          >
            {edges.map((e, idx) => {
              const a = posMap[e.from];
              const b = posMap[e.to];
              const highlight = e.from === focusId || e.to === focusId;
              return (
                <line
                  key={idx}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={highlight ? '#c8a96e' : '#524231'}
                  strokeWidth={highlight ? 1.8 : 1}
                  strokeDasharray={e.dashed ? '5 5' : undefined}
                  opacity={highlight ? 0.95 : 0.45}
                />
              );
            })}

            {nodes.map((n) => {
              const c = CHARACTERS[n.id];
              const active = n.id === focusId;
              return (
                <g
                  key={n.id}
                  onClick={() => setFocusId(n.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(ev) => {
                    if (ev.key === 'Enter' || ev.key === ' ') setFocusId(n.id);
                  }}
                >
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={active ? 30 : 24}
                    fill={active ? '#2b2017' : '#18120e'}
                    stroke={active ? '#c8a96e' : c.accentColor}
                    strokeWidth={active ? 2 : 1.1}
                  />
                  <text
                    x={n.x}
                    y={n.y + 4}
                    textAnchor="middle"
                    fill="#f2e8d5"
                    fontSize="12"
                    fontFamily="Cormorant Garamond, Georgia, serif"
                    fontWeight="600"
                  >
                    {c.name}
                  </text>
                  <text
                    x={n.x}
                    y={n.y + (active ? 46 : 40)}
                    textAnchor="middle"
                    fill="#92826c"
                    fontSize="9.5"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {c.id === 'beyonder' ? 'Sweik only' : c.roleTitle.split(' ')[0] === 'The' ? c.roleTitle : ''}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Focused Node Details + Live Group Dynamics */}
        <div className="space-y-6 lg:col-span-5">
          <div className="sheet-frame p-5">
            <div className="flex items-center gap-3">
              <CharacterAvatar characterId={focused.id} className="h-14 w-14" />
              <div>
                <h2 className="font-display text-2xl text-[#f2e8d5]">{focused.name}</h2>
                <p className="text-xs text-[#c8a96e] uppercase tracking-wider">
                  {focused.roleTitle}
                </p>
              </div>
            </div>
            <ul className="mt-4 space-y-2 text-xs text-[#cabba2]">
              {focused.connections.map((conn) => (
                <li key={conn.targetId} className="border-t border-[#c8a96e]/12 pt-2">
                  <span className="font-medium text-[#f2e8d5]">
                    {CHARACTERS[conn.targetId].name}:
                  </span>{' '}
                  {conn.nature}
                </li>
              ))}
            </ul>
          </div>

          <div className="sheet-frame-subtle p-5">
            <h3 className="font-display text-xl text-[#f2e8d5]">Current Narrative Dynamics</h3>
            <div className="mt-4 space-y-3.5">
              {dynamicsRows.map((row) => (
                <div key={row.label}>
                  <div className="flex justify-between text-xs">
                    <span className="text-[#f2e8d5]">{row.label}</span>
                    <span className="font-mono-tabular text-[#c8a96e]">{row.value}</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full bg-[#241b15]">
                    <div
                      className="h-full bg-[#c8a96e] transition-all duration-500"
                      style={{ width: `${row.value}%` }}
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-[#92826c]">{row.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ArchiveShell>
  );
}

// =========================================================================
// TIMELINE
// =========================================================================
export function TimelineView({
  progress,
  onStartScene,
  onNavigate,
  onResumeScene,
  hasActiveSession,
}: {
  progress: PlayerProgress;
  onStartScene: (sceneId: string) => void;
  onNavigate: (screen: GameScreen) => void;
  onResumeScene: () => void;
  hasActiveSession: boolean;
}) {
  const ordered = [...ALL_SCENES].sort((a, b) => a.timelineOrder - b.timelineOrder);

  return (
    <ArchiveShell
      activeScreen="timeline"
      title="Timeline"
      subtitle="Chronological sequence across shifting viewpoints (2008–2026)"
      onNavigate={onNavigate}
      onResumeScene={onResumeScene}
      hasActiveSession={hasActiveSession}
    >
      <div className="space-y-3">
        {ordered.map((scene) => {
          const visited = progress.visitedSceneIds.includes(scene.id);
          const pChar = CHARACTERS[scene.perspectiveId];
          return (
            <div
              key={scene.id}
              className="flex flex-col justify-between gap-4 border border-[#c8a96e]/18 bg-[#19130f]/60 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <CharacterAvatar
                  characterId={scene.perspectiveId}
                  className="h-12 w-12"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#92826c]">
                    <span className="font-mono-tabular text-[#c8a96e]">{scene.yearLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>Ch 0{scene.chapterId}</span>
                    <span aria-hidden="true">·</span>
                    <span>Viewpoint: {pChar.name}</span>
                    {visited && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#c8a96e]">
                          <Check className="h-3 w-3" /> Read
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-0.5 font-display text-xl text-[#f2e8d5]">{scene.title}</h3>
                  <p className="mt-0.5 text-xs text-[#cabba2]/85">{scene.summary}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onStartScene(scene.id)}
                className="flex min-h-10 shrink-0 items-center justify-center gap-1.5 border border-[#c8a96e]/35 px-4 text-xs tracking-wider text-[#f2e8d5] uppercase transition-colors hover:border-[#c8a96e] hover:bg-[#c8a96e] hover:text-[#140f0b]"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                {visited ? 'Revisit' : 'Enter'}
              </button>
            </div>
          );
        })}
      </div>
    </ArchiveShell>
  );
}

// =========================================================================
// MEMORY ARCHIVE
// =========================================================================
export function MemoryArchiveView({
  progress,
  onStartScene,
  onNavigate,
  onResumeScene,
  hasActiveSession,
}: {
  progress: PlayerProgress;
  onStartScene: (sceneId: string) => void;
  onNavigate: (screen: GameScreen) => void;
  onResumeScene: () => void;
  hasActiveSession: boolean;
}) {
  const [filter, setFilter] = useState<'all' | 'established' | 'interpretation'>('all');

  const items = MEMORIES.filter((m) => filter === 'all' || m.kind === filter);

  return (
    <ArchiveShell
      activeScreen="memories"
      title="Memory Archive"
      subtitle={`${progress.unlockedMemoryIds.length} / ${MEMORIES.length} fragments unlocked`}
      onNavigate={onNavigate}
      onResumeScene={onResumeScene}
      hasActiveSession={hasActiveSession}
    >
      <div className="mb-6 flex flex-wrap items-center gap-2 border-b border-[#c8a96e]/18 pb-4">
        {(['all', 'established', 'interpretation'] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`min-h-10 border px-4 text-xs tracking-wider uppercase transition-colors ${
              filter === key
                ? 'border-[#c8a96e] bg-[#c8a96e]/18 text-[#f2e8d5]'
                : 'border-[#c8a96e]/22 text-[#cabba2] hover:border-[#c8a96e]/55'
            }`}
          >
            {key === 'all' ? 'All Records' : key === 'established' ? 'Established Facts' : 'Interpretations'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {items.map((mem) => {
          const unlocked = progress.unlockedMemoryIds.includes(mem.id);
          return (
            <div
              key={mem.id}
              className={`sheet-frame flex flex-col justify-between p-5 ${
                unlocked ? '' : 'opacity-75'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-[11px] text-[#92826c]">
                  <span className="font-mono-tabular text-[#c8a96e]">{mem.year}</span>
                  <span className="uppercase tracking-wider">
                    {mem.kind === 'established' ? 'Established Fact' : 'Interpretation'}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl text-[#f2e8d5]">
                  {unlocked ? mem.title : 'Locked Fragment'}
                </h3>
                {unlocked ? (
                  <>
                    <p className="mt-2 font-display text-lg italic leading-snug text-[#e8dcc3]">
                      {mem.excerpt}
                    </p>
                    <p className="mt-2 text-xs text-[#92826c]">{mem.context}</p>
                  </>
                ) : (
                  <p className="mt-3 flex items-center gap-2 text-xs text-[#92826c]">
                    <Lock className="h-3.5 w-3.5" />
                    Encounter this perspective in Chapter 0{mem.chapterId} to record this memory.
                  </p>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#c8a96e]/15 pt-3 text-xs">
                <span className="text-[#92826c]">
                  Viewpoint: {CHARACTERS[mem.perspectiveId].name}
                </span>
                <button
                  type="button"
                  onClick={() => onStartScene(mem.linkedSceneId)}
                  className="text-xs tracking-wider text-[#c8a96e] uppercase hover:text-[#f2e8d5]"
                >
                  {unlocked ? 'Replay Scene' : 'Go to Scene'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </ArchiveShell>
  );
}

// =========================================================================
// SCENE REPLAY
// =========================================================================
export function SceneReplayView({
  progress,
  onStartScene,
  onNavigate,
  onResumeScene,
  hasActiveSession,
}: {
  progress: PlayerProgress;
  onStartScene: (sceneId: string) => void;
  onNavigate: (screen: GameScreen) => void;
  onResumeScene: () => void;
  hasActiveSession: boolean;
}) {
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>('all');
  const scenes = ALL_SCENES.filter(
    (s) => chapterFilter === 'all' || s.chapterId === chapterFilter
  );

  return (
    <ArchiveShell
      activeScreen="replay"
      title="Scene Replay"
      subtitle="Jump cleanly to any moment or alternate viewpoint"
      onNavigate={onNavigate}
      onResumeScene={onResumeScene}
      hasActiveSession={hasActiveSession}
    >
      <div className="mb-6 flex flex-wrap gap-1.5 border-b border-[#c8a96e]/18 pb-4">
        <button
          type="button"
          onClick={() => setChapterFilter('all')}
          className={`min-h-9 border px-3 text-xs tracking-wider uppercase ${
            chapterFilter === 'all'
              ? 'border-[#c8a96e] bg-[#c8a96e]/18 text-[#f2e8d5]'
              : 'border-[#c8a96e]/22 text-[#cabba2]'
          }`}
        >
          All
        </button>
        {CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => setChapterFilter(ch.id)}
            className={`min-h-9 border px-3 text-xs font-mono-tabular ${
              chapterFilter === ch.id
                ? 'border-[#c8a96e] bg-[#c8a96e]/18 text-[#f2e8d5]'
                : 'border-[#c8a96e]/22 text-[#cabba2]'
            }`}
          >
            0{ch.id}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {scenes.map((scene) => {
          const visited = progress.visitedSceneIds.includes(scene.id);
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => onStartScene(scene.id)}
              className="sheet-frame flex flex-col justify-between p-5 text-left transition-colors hover:border-[#c8a96e]"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] text-[#92826c]">
                  <span className="font-mono-tabular text-[#c8a96e]">
                    Ch 0{scene.chapterId} · {scene.yearLabel}
                  </span>
                  {visited && <span className="text-[#c8a96e]">Visited</span>}
                </div>
                <h3 className="mt-2 font-display text-xl text-[#f2e8d5]">{scene.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#cabba2]/85">{scene.summary}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#c8a96e]/15 pt-3 text-[11px] text-[#92826c]">
                <span>{CHARACTERS[scene.perspectiveId].name}</span>
                <span className="text-[#c8a96e] uppercase tracking-wider">Play →</span>
              </div>
            </button>
          );
        })}
      </div>
      <BrassRule className="mt-10" />
    </ArchiveShell>
  );
}
