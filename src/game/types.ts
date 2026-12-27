export type CharacterId =
  | 'sweik'
  | 'silvy'
  | 'alky'
  | 'adi'
  | 'avi'
  | 'soum'
  | 'beyonder';

export type PortraitVariant = 'a' | 'b';

export type CommonExpression =
  | 'neutral'
  | 'happy'
  | 'smirk'
  | 'angry'
  | 'sad'
  | 'confused'
  | 'surprised'
  | 'fearful'
  | 'tired'
  | 'side_profile'
  | 'looking_down'
  | 'thinking'
  | 'determined';

export type SilvyExpression =
  | 'neutral'
  | 'happy'
  | 'smirk'
  | 'angry'
  | 'sad'
  | 'confused'
  | 'surprised'
  | 'fearful'
  | 'shy'
  | 'side_profile'
  | 'looking_down'
  | 'blushing'
  | 'determined';

export type ExpressionKey = CommonExpression | SilvyExpression;

export type SceneBackdropId =
  | 'courtyard_morning'
  | 'school_corridor'
  | 'house_gate'
  | 'afterimage_room'
  | 'study_desk'
  | 'december_window'
  | 'beyonder_threshold'
  | 'ensemble_horizon';

export type AmbientAudioId =
  | 'silence'
  | 'morning_breeze'
  | 'corridor_murmur'
  | 'dusk_tension'
  | 'night_hum'
  | 'rain_window'
  | 'threshold_drone'
  | 'horizon_warm';

export type GameScreen =
  | 'cinematic'
  | 'title'
  | 'chapters'
  | 'scene'
  | 'characters'
  | 'relationships'
  | 'timeline'
  | 'memories'
  | 'replay'
  | 'settings'
  | 'saves'
  | 'ending'
  | 'credits';

export interface AssetManifestEntry {
  id: string;
  filename: string;
  path: string;
  category: 'Character Expression Sheet' | 'Cropped Portrait Series';
  intendedCharacter: string;
  intendedUsage: string;
  dimensions: string;
  aspectRatio: string;
  notes: string;
}

export interface CharacterProfile {
  id: CharacterId;
  name: string;
  sheetLabel?: string;
  aliasNote?: string;
  roleTitle: string;
  firstAppearance: string;
  chapterIds: number[];
  hasUploadedSheet: boolean;
  accentColor: string;
  palette: string[];
  expressions: ExpressionKey[];
  factualSummary: string[];
  interpretationNotes: string[];
  dialogueSamples: { chapter: string; text: string }[];
  connections: { targetId: CharacterId; nature: string; factualOnly: boolean }[];
  timelineAppearances: { year: string; label: string }[];
  heightNote?: string;
  ageNote?: string;
}

export interface StageActor {
  characterId: CharacterId;
  expression: ExpressionKey;
  variant?: PortraitVariant;
  position: 'left' | 'center' | 'right';
  emphasis?: 'active' | 'quiet' | 'receding';
}

export interface DialogueLine {
  id: string;
  speaker: CharacterId | 'narrator';
  speakerLabel?: string; // e.g., "Sweik", "Beyonder I — Archivist of Hesitation"
  text: string;
  expression?: ExpressionKey;
  variant?: PortraitVariant;
  pauseMs?: number;
  isWhisper?: boolean;
  isPreservedQuote?: boolean;
  isMemoryBeat?: boolean;
  actors?: StageActor[];
}

export interface ChoiceEffect {
  flags?: Record<string, boolean | string>;
  dynamics?: Partial<GroupDynamics>;
  relationships?: Partial<Record<CharacterId, number>>;
  unlockMemoryIds?: string[];
  insightDelta?: number;
  boundaryRespectDelta?: number;
  perspectiveShiftDelta?: number;
}

export interface NarrativeChoice {
  id: string;
  label: string;
  subtext?: string;
  nextSceneId: string;
  effect: ChoiceEffect;
  condition?: {
    flag?: string;
    equals?: boolean | string;
    minInsight?: number;
  };
}

export interface NarrativeScene {
  id: string;
  chapterId: number;
  title: string;
  yearLabel: string;
  locationLabel: string;
  perspectiveId: CharacterId;
  perspectiveNote: string;
  backdrop: SceneBackdropId;
  ambientAudio: AmbientAudioId;
  defaultVariant?: PortraitVariant;
  isBeyonderInterlude?: boolean;
  lines: DialogueLine[];
  choices?: NarrativeChoice[];
  nextSceneId?: string;
  endsChapter?: boolean;
  triggersEnding?: boolean;
  unlockMemoryOnComplete?: string;
  summary: string;
  isReplayable?: boolean;
  timelineOrder: number;
}

export interface ChapterDefinition {
  id: number;
  numberLabel: string;
  title: string;
  period: string;
  premise: string;
  openingSceneId: string;
  backdrop: SceneBackdropId;
  perspectives: CharacterId[];
  keyNote?: string;
}

export interface MemoryRecord {
  id: string;
  title: string;
  year: string;
  chapterId: number;
  perspectiveId: CharacterId;
  kind: 'established' | 'interpretation';
  excerpt: string;
  context: string;
  linkedSceneId: string;
}

export interface GroupDynamics {
  groupPressure: number;       // 0-100: how heavily social pressure drove events
  clarityOfMemory: number;     // 0-100: distinguishing fact from projection
  mutualDistance: number;      // 0-100: unforced distance & peace
  hesitationWeight: number;    // 0-100: unspoken tension carried forward
  independentGrowth: number;   // 0-100: recognition of separate lives
}

export interface EndingDefinition {
  id: 'quiet_acceptance' | 'measured_clarity' | 'fragmented_echoes' | 'unresolved_distance';
  title: string;
  subtitle: string;
  epigraph: string;
  paragraphs: string[];
  closingLine: string;
  ensembleNotes: { characterId: CharacterId; note: string }[];
}

export interface PlayerProgress {
  currentSceneId: string;
  currentLineIndex: number;
  visitedSceneIds: string[];
  unlockedChapterIds: number[];
  unlockedMemoryIds: string[];
  flags: Record<string, boolean | string>;
  dynamics: GroupDynamics;
  relationships: Record<CharacterId, number>;
  insightScore: number;
  boundaryRespect: number;
  perspectiveShifts: number;
  choiceHistory: { sceneId: string; choiceId: string; label: string; timestamp: string }[];
  reachedEndingId: EndingDefinition['id'] | null;
  startedAt: string;
  updatedAt: string;
}

export interface SaveSlot {
  id: string;
  label: string;
  isAuto?: boolean;
  progress: PlayerProgress;
  chapterTitle: string;
  sceneTitle: string;
  perspectiveId: CharacterId;
  savedAt: string;
}

export interface GameSettings {
  audioEnabled: boolean;
  ambientVolume: number;   // 0-1
  sfxVolume: number;       // 0-1
  textSpeed: 'instant' | 'normal' | 'measured';
  fontSize: 'standard' | 'large';
  reducedMotion: boolean;
}
