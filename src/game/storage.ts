import { GameSettings, PlayerProgress, SaveSlot } from './types';
import { CHAPTERS } from '../data/chapters';
import { SCENE_MAP } from '../data/scenes';

const AUTO_SAVE_KEY = 'unseen_foresight_autosave_v1';
const MANUAL_SAVES_KEY = 'unseen_foresight_slots_v1';
const SETTINGS_KEY = 'unseen_foresight_settings_v1';

export const DEFAULT_SETTINGS: GameSettings = {
  audioEnabled: true,
  ambientVolume: 0.45,
  sfxVolume: 0.5,
  textSpeed: 'normal',
  fontSize: 'standard',
  reducedMotion: false,
};

function safeGet(key: string): string | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Ignore storage quota or private mode failures gracefully
  }
}

function safeRemove(key: string): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore
  }
}

function buildSaveSlot(
  id: string,
  label: string,
  progress: PlayerProgress,
  isAuto = false
): SaveSlot {
  const scene = SCENE_MAP[progress.currentSceneId];
  const chapter = CHAPTERS.find((c) => c.id === (scene?.chapterId ?? 1)) ?? CHAPTERS[0];
  return {
    id,
    label,
    isAuto,
    progress,
    chapterTitle: `${chapter.numberLabel} — ${chapter.title}`,
    sceneTitle: scene?.title ?? 'Opening Scene',
    perspectiveId: scene?.perspectiveId ?? 'sweik',
    savedAt: new Date().toISOString(),
  };
}

export function saveAutoProgress(progress: PlayerProgress): SaveSlot {
  const slot = buildSaveSlot('auto', 'Auto Save', progress, true);
  safeSet(AUTO_SAVE_KEY, JSON.stringify(slot));
  return slot;
}

export function loadAutoProgress(): SaveSlot | null {
  const raw = safeGet(AUTO_SAVE_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as SaveSlot;
    if (!parsed?.progress?.currentSceneId) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function loadManualSlots(): (SaveSlot | null)[] {
  const raw = safeGet(MANUAL_SAVES_KEY);
  if (!raw) return [null, null, null];
  try {
    const arr = JSON.parse(raw) as (SaveSlot | null)[];
    return [arr[0] ?? null, arr[1] ?? null, arr[2] ?? null];
  } catch {
    return [null, null, null];
  }
}

export function saveManualSlot(
  slotIndex: number,
  progress: PlayerProgress,
  customLabel?: string
): (SaveSlot | null)[] {
  const slots = loadManualSlots();
  const safeIndex = Math.max(0, Math.min(2, slotIndex));
  const label = customLabel?.trim() || `Save Slot ${safeIndex + 1}`;
  slots[safeIndex] = buildSaveSlot(`slot_${safeIndex + 1}`, label, progress, false);
  safeSet(MANUAL_SAVES_KEY, JSON.stringify(slots));
  return slots;
}

export function deleteManualSlot(slotIndex: number): (SaveSlot | null)[] {
  const slots = loadManualSlots();
  const safeIndex = Math.max(0, Math.min(2, slotIndex));
  slots[safeIndex] = null;
  safeSet(MANUAL_SAVES_KEY, JSON.stringify(slots));
  return slots;
}

export function clearAllSaves(): void {
  safeRemove(AUTO_SAVE_KEY);
  safeRemove(MANUAL_SAVES_KEY);
}

export function loadSettings(): GameSettings {
  const raw = safeGet(SETTINGS_KEY);
  if (!raw) return { ...DEFAULT_SETTINGS };
  try {
    const parsed = JSON.parse(raw) as Partial<GameSettings>;
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: GameSettings): void {
  safeSet(SETTINGS_KEY, JSON.stringify(settings));
}
