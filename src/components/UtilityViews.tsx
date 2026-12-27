import React, { useState } from 'react';
import { Trash2, Save, Download, RotateCcw, Home } from 'lucide-react';
import {
  EndingDefinition,
  GameScreen,
  GameSettings,
  PlayerProgress,
  SaveSlot,
} from '../game/types';
import { CHARACTERS } from '../data/characters';
import { ArchiveShell } from './ArchiveViews';
import { BrassCorners, BrassRule } from './BrassOrnament';
import { CharacterAvatar } from './PortraitStage';
import { SceneBackdrop } from './SceneBackdrop';

export function SavesView({
  autoSave,
  manualSlots,
  onSaveToSlot,
  onLoadSlot,
  onDeleteSlot,
  onNavigate,
  onResumeScene,
  hasActiveSession,
}: {
  autoSave: SaveSlot | null;
  manualSlots: (SaveSlot | null)[];
  onSaveToSlot: (idx: number) => void;
  onLoadSlot: (slot: SaveSlot) => void;
  onDeleteSlot: (idx: number) => void;
  onNavigate: (screen: GameScreen) => void;
  onResumeScene: () => void;
  hasActiveSession: boolean;
}) {
  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return iso;
    }
  };

  return (
    <ArchiveShell
      activeScreen="saves"
      title="Save & Load"
      subtitle="Stored locally in this browser · No account required"
      onNavigate={onNavigate}
      onResumeScene={onResumeScene}
      hasActiveSession={hasActiveSession}
    >
      <div className="space-y-4">
        {/* Auto save */}
        <div className="sheet-frame flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
          <div>
            <div className="text-[11px] tracking-wider text-[#c8a96e] uppercase">Auto Save</div>
            {autoSave ? (
              <>
                <h3 className="mt-1 font-display text-2xl text-[#f2e8d5]">
                  {autoSave.chapterTitle}
                </h3>
                <p className="text-xs text-[#cabba2]">
                  {autoSave.sceneTitle} · {CHARACTERS[autoSave.perspectiveId].name} ·{' '}
                  {formatDate(autoSave.savedAt)}
                </p>
              </>
            ) : (
              <p className="mt-1 text-sm text-[#92826c]">No automatic save recorded yet.</p>
            )}
          </div>
          {autoSave && (
            <button
              type="button"
              onClick={() => onLoadSlot(autoSave)}
              className="flex min-h-10 items-center justify-center gap-2 border border-[#c8a96e] px-5 text-xs tracking-wider text-[#f2e8d5] uppercase transition-colors hover:bg-[#c8a96e] hover:text-[#140f0b]"
            >
              <Download className="h-3.5 w-3.5" />
              Load
            </button>
          )}
        </div>

        {/* 3 Manual slots */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[0, 1, 2].map((idx) => {
            const slot = manualSlots[idx];
            return (
              <div key={idx} className="sheet-frame flex flex-col justify-between p-5">
                <BrassCorners className="opacity-40" />
                <div>
                  <span className="font-mono-tabular text-[11px] tracking-wider text-[#92826c] uppercase">
                    Slot 0{idx + 1}
                  </span>
                  {slot ? (
                    <>
                      <h3 className="mt-2 font-display text-xl text-[#f2e8d5]">
                        {slot.chapterTitle}
                      </h3>
                      <p className="mt-1 text-xs text-[#cabba2]">{slot.sceneTitle}</p>
                      <p className="mt-1 text-[11px] text-[#92826c]">
                        {formatDate(slot.savedAt)} · {slot.progress.unlockedMemoryIds.length} memories
                      </p>
                    </>
                  ) : (
                    <p className="mt-3 text-sm text-[#92826c]">Empty save slot</p>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#c8a96e]/15 pt-4">
                  <button
                    type="button"
                    onClick={() => onSaveToSlot(idx)}
                    className="flex min-h-9 flex-1 items-center justify-center gap-1.5 border border-[#c8a96e]/50 px-3 text-[11px] tracking-wider text-[#f2e8d5] uppercase hover:bg-[#c8a96e] hover:text-[#140f0b]"
                  >
                    <Save className="h-3.5 w-3.5" />
                    {slot ? 'Overwrite' : 'Save'}
                  </button>
                  {slot && (
                    <>
                      <button
                        type="button"
                        onClick={() => onLoadSlot(slot)}
                        className="flex min-h-9 items-center justify-center border border-[#c8a96e]/35 px-3 text-[11px] tracking-wider text-[#cabba2] uppercase hover:border-[#c8a96e] hover:text-[#f2e8d5]"
                      >
                        Load
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteSlot(idx)}
                        aria-label={`Delete slot ${idx + 1}`}
                        className="flex min-h-9 min-w-9 items-center justify-center border border-[#8c3f39]/55 text-[#d48b84] hover:bg-[#8c3f39]/25"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ArchiveShell>
  );
}

export function SettingsView({
  settings,
  onChangeSettings,
  onClearAllSaves,
  onNavigate,
  onResumeScene,
  hasActiveSession,
}: {
  settings: GameSettings;
  onChangeSettings: (next: GameSettings) => void;
  onClearAllSaves: () => void;
  onNavigate: (screen: GameScreen) => void;
  onResumeScene: () => void;
  hasActiveSession: boolean;
}) {
  const [confirmClear, setConfirmClear] = useState(false);

  return (
    <ArchiveShell
      activeScreen="settings"
      title="Settings"
      subtitle="Audio, reading pace, accessibility, and local data"
      onNavigate={onNavigate}
      onResumeScene={onResumeScene}
      hasActiveSession={hasActiveSession}
    >
      <div className="max-w-2xl space-y-6">
        <div className="sheet-frame space-y-5 p-6">
          <h2 className="font-display text-2xl text-[#f2e8d5]">Audio &amp; Atmosphere</h2>

          <div className="flex items-center justify-between border-b border-[#c8a96e]/12 pb-4">
            <div>
              <p className="text-sm text-[#f2e8d5]">Ambient Sound &amp; Subtle Cues</p>
              <p className="text-xs text-[#92826c]">Synthesized locally using Web Audio API</p>
            </div>
            <button
              type="button"
              onClick={() =>
                onChangeSettings({ ...settings, audioEnabled: !settings.audioEnabled })
              }
              className={`min-h-10 border px-4 text-xs tracking-wider uppercase ${
                settings.audioEnabled
                  ? 'border-[#c8a96e] bg-[#c8a96e] text-[#140f0b]'
                  : 'border-[#c8a96e]/30 text-[#cabba2]'
              }`}
            >
              {settings.audioEnabled ? 'On' : 'Off'}
            </button>
          </div>

          <label className="block">
            <div className="mb-1.5 flex justify-between text-xs">
              <span className="text-[#cabba2]">Ambient Volume</span>
              <span className="font-mono-tabular text-[#c8a96e]">
                {Math.round(settings.ambientVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.ambientVolume}
              onChange={(e) =>
                onChangeSettings({ ...settings, ambientVolume: Number(e.target.value) })
              }
              className="w-full accent-[#c8a96e]"
            />
          </label>

          <label className="block">
            <div className="mb-1.5 flex justify-between text-xs">
              <span className="text-[#cabba2]">Interaction Sound Volume</span>
              <span className="font-mono-tabular text-[#c8a96e]">
                {Math.round(settings.sfxVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.sfxVolume}
              onChange={(e) =>
                onChangeSettings({ ...settings, sfxVolume: Number(e.target.value) })
              }
              className="w-full accent-[#c8a96e]"
            />
          </label>
        </div>

        <div className="sheet-frame space-y-5 p-6">
          <h2 className="font-display text-2xl text-[#f2e8d5]">Reading &amp; Motion</h2>

          <div className="flex flex-col justify-between gap-3 border-b border-[#c8a96e]/12 pb-4 sm:flex-row sm:items-center">
            <span className="text-sm text-[#f2e8d5]">Dialogue Pace</span>
            <div className="flex gap-1.5">
              {(['measured', 'normal', 'instant'] as const).map((speed) => (
                <button
                  key={speed}
                  type="button"
                  onClick={() => onChangeSettings({ ...settings, textSpeed: speed })}
                  className={`min-h-9 border px-3 text-xs tracking-wider uppercase ${
                    settings.textSpeed === speed
                      ? 'border-[#c8a96e] bg-[#c8a96e]/20 text-[#f2e8d5]'
                      : 'border-[#c8a96e]/22 text-[#cabba2]'
                  }`}
                >
                  {speed}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 border-b border-[#c8a96e]/12 pb-4 sm:flex-row sm:items-center">
            <span className="text-sm text-[#f2e8d5]">Dialogue Text Size</span>
            <div className="flex gap-1.5">
              {(['standard', 'large'] as const).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => onChangeSettings({ ...settings, fontSize: size })}
                  className={`min-h-9 border px-3 text-xs tracking-wider uppercase ${
                    settings.fontSize === size
                      ? 'border-[#c8a96e] bg-[#c8a96e]/20 text-[#f2e8d5]'
                      : 'border-[#c8a96e]/22 text-[#cabba2]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#f2e8d5]">Reduced Motion</p>
              <p className="text-xs text-[#92826c]">Disable drifting particles and slow fades</p>
            </div>
            <button
              type="button"
              onClick={() =>
                onChangeSettings({ ...settings, reducedMotion: !settings.reducedMotion })
              }
              className={`min-h-10 border px-4 text-xs tracking-wider uppercase ${
                settings.reducedMotion
                  ? 'border-[#c8a96e] bg-[#c8a96e] text-[#140f0b]'
                  : 'border-[#c8a96e]/30 text-[#cabba2]'
              }`}
            >
              {settings.reducedMotion ? 'On' : 'Off'}
            </button>
          </div>
        </div>

        <div className="sheet-frame p-6">
          <h2 className="font-display text-2xl text-[#f2e8d5]">Reset Local Data</h2>
          <p className="mt-1 text-xs text-[#92826c]">
            Clears auto-save and all three manual save slots stored in this browser.
          </p>
          <div className="mt-4">
            {!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="min-h-10 border border-[#8c3f39]/60 px-4 text-xs tracking-wider text-[#e2a49e] uppercase hover:bg-[#8c3f39]/25"
              >
                Clear All Saves
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClearAllSaves();
                    setConfirmClear(false);
                  }}
                  className="min-h-10 border border-[#8c3f39] bg-[#8c3f39] px-4 text-xs tracking-wider text-[#f2e8d5] uppercase"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="min-h-10 border border-[#c8a96e]/30 px-4 text-xs tracking-wider text-[#cabba2] uppercase"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </ArchiveShell>
  );
}

export function EndingView({
  ending,
  progress,
  reducedMotion,
  onRestart,
  onNavigate,
}: {
  ending: EndingDefinition;
  progress: PlayerProgress;
  reducedMotion: boolean;
  onRestart: () => void;
  onNavigate: (screen: GameScreen) => void;
}) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#110d0a] px-4 py-12 sm:px-8">
      <SceneBackdrop backdrop="ensemble_horizon" reducedMotion={reducedMotion} />

      <div className="animate-scene-reveal relative z-10 mx-auto max-w-3xl">
        <div className="sheet-frame p-6 sm:p-10">
          <BrassCorners />
          <p className="font-mono-tabular text-center text-xs tracking-[0.22em] text-[#c8a96e] uppercase">
            {ending.subtitle}
          </p>
          <h1 className="mt-3 text-center font-display text-4xl font-medium text-[#f2e8d5] sm:text-5xl">
            {ending.title}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-center font-display text-lg italic text-[#cabba2]">
            “{ending.epigraph}”
          </p>

          <BrassRule className="my-7" />

          <div className="space-y-4 text-sm leading-relaxed text-[#f2e8d5]/90 sm:text-base">
            {ending.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <p className="mt-6 text-center font-display text-xl italic text-[#d9bd86]">
            {ending.closingLine}
          </p>

          <BrassRule className="my-7" />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ending.ensembleNotes.map((entry) => (
              <div
                key={entry.characterId}
                className="flex items-start gap-3 border border-[#c8a96e]/16 bg-[#140f0c]/70 p-3"
              >
                <CharacterAvatar characterId={entry.characterId} className="h-10 w-10" />
                <div>
                  <p className="font-display text-base font-medium text-[#f2e8d5]">
                    {CHARACTERS[entry.characterId].name}
                  </p>
                  <p className="text-xs leading-snug text-[#cabba2]/85">{entry.note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-6 text-xs text-[#92826c]">
            <span>Scenes visited: <strong className="font-mono-tabular text-[#f2e8d5]">{progress.visitedSceneIds.length}</strong></span>
            <span>Memories recorded: <strong className="font-mono-tabular text-[#f2e8d5]">{progress.unlockedMemoryIds.length}</strong></span>
            <span>Viewpoint shifts: <strong className="font-mono-tabular text-[#f2e8d5]">{progress.perspectiveShifts}</strong></span>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onRestart}
              className="flex min-h-11 items-center justify-center gap-2 border border-[#c8a96e] bg-[#c8a96e] px-6 text-xs font-semibold tracking-wider text-[#140f0b] uppercase hover:bg-[#d8bc84]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Play Again
            </button>
            <button
              type="button"
              onClick={() => onNavigate('memories')}
              className="flex min-h-11 items-center justify-center gap-2 border border-[#c8a96e]/45 px-5 text-xs tracking-wider text-[#f2e8d5] uppercase hover:border-[#c8a96e]"
            >
              Memory Archive
            </button>
            <button
              type="button"
              onClick={() => onNavigate('credits')}
              className="flex min-h-11 items-center justify-center gap-2 border border-[#c8a96e]/30 px-5 text-xs tracking-wider text-[#cabba2] uppercase hover:text-[#f2e8d5]"
            >
              Credits
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CreditsView({
  onNavigate,
}: {
  onNavigate: (screen: GameScreen) => void;
}) {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#110d0a] px-6 py-12 text-center">
      <SceneBackdrop backdrop="beyonder_threshold" reducedMotion={false} />
      <div className="sheet-frame relative z-10 w-full max-w-xl p-8 sm:p-10">
        <BrassCorners />
        <p className="font-mono-tabular text-xs tracking-[0.22em] text-[#c8a96e] uppercase">
          Credits
        </p>
        <h1 className="mt-2 font-display text-4xl font-medium text-[#f2e8d5]">
          The Unseen Foresight
        </h1>
        <p className="mt-2 text-sm italic text-[#cabba2]">
          One event. Multiple perspectives. Different memories. Unseen consequences.
        </p>

        <BrassRule className="my-6" />

        <div className="space-y-4 text-sm text-[#cabba2]">
          <div>
            <p className="text-[11px] tracking-wider text-[#92826c] uppercase">Ensemble Cast</p>
            <p className="mt-1 text-[#f2e8d5]">
              Sweik · Silvy · Alky · Adi · Avi · Soum · Beyonders
            </p>
          </div>
          <div>
            <p className="text-[11px] tracking-wider text-[#92826c] uppercase">Character Artwork</p>
            <p className="mt-1 text-[#f2e8d5]">
              Preserved verbatim from the four supplied expression sheets
            </p>
          </div>
          <div>
            <p className="text-[11px] tracking-wider text-[#92826c] uppercase">Narrative Scope</p>
            <p className="mt-1 text-[#cabba2]">
              Seven chapters · Verbatim record preservation in Chapters 03 and 06 ·
              Exclusive Sweik dialogues with the Beyonders
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('title')}
          className="mt-8 inline-flex min-h-11 items-center justify-center gap-2 border border-[#c8a96e] px-6 text-xs tracking-wider text-[#f2e8d5] uppercase transition-colors hover:bg-[#c8a96e] hover:text-[#140f0b]"
        >
          <Home className="h-3.5 w-3.5" />
          Return to Title
        </button>
      </div>
    </div>
  );
}
