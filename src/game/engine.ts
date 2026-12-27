import {
  CharacterId,
  EndingDefinition,
  GroupDynamics,
  NarrativeChoice,
  PlayerProgress,
} from './types';
import { CHAPTERS } from '../data/chapters';
import { SCENE_MAP } from '../data/scenes';

export function clamp(value: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

export function createInitialDynamics(): GroupDynamics {
  return {
    groupPressure: 48,
    clarityOfMemory: 32,
    mutualDistance: 35,
    hesitationWeight: 54,
    independentGrowth: 38,
  };
}

export function createInitialRelationships(): Record<CharacterId, number> {
  return {
    sweik: 50,
    silvy: 50,
    alky: 45,
    adi: 50,
    avi: 44,
    soum: 48,
    beyonder: 50,
  };
}

export function createNewProgress(): PlayerProgress {
  const now = new Date().toISOString();
  const firstScene = CHAPTERS[0].openingSceneId;
  return {
    currentSceneId: firstScene,
    currentLineIndex: 0,
    visitedSceneIds: [firstScene],
    unlockedChapterIds: [1],
    unlockedMemoryIds: [],
    flags: {},
    dynamics: createInitialDynamics(),
    relationships: createInitialRelationships(),
    insightScore: 0,
    boundaryRespect: 50,
    perspectiveShifts: 1,
    choiceHistory: [],
    reachedEndingId: null,
    startedAt: now,
    updatedAt: now,
  };
}

export function unlockMemory(progress: PlayerProgress, memoryId?: string): PlayerProgress {
  if (!memoryId || progress.unlockedMemoryIds.includes(memoryId)) {
    return progress;
  }
  return {
    ...progress,
    unlockedMemoryIds: [...progress.unlockedMemoryIds, memoryId],
    updatedAt: new Date().toISOString(),
  };
}

export function enterScene(
  progress: PlayerProgress,
  sceneId: string,
  lineIndex = 0
): PlayerProgress {
  const scene = SCENE_MAP[sceneId];
  if (!scene) return progress;

  const visited = progress.visitedSceneIds.includes(sceneId)
    ? progress.visitedSceneIds
    : [...progress.visitedSceneIds, sceneId];

  const unlockedChapters = progress.unlockedChapterIds.includes(scene.chapterId)
    ? progress.unlockedChapterIds
    : [...progress.unlockedChapterIds, scene.chapterId].sort((a, b) => a - b);

  const prevScene = SCENE_MAP[progress.currentSceneId];
  const shifted =
    prevScene && prevScene.id !== scene.id && prevScene.perspectiveId !== scene.perspectiveId
      ? 1
      : 0;

  let next: PlayerProgress = {
    ...progress,
    currentSceneId: sceneId,
    currentLineIndex: lineIndex,
    visitedSceneIds: visited,
    unlockedChapterIds: unlockedChapters,
    perspectiveShifts: progress.perspectiveShifts + shifted,
    updatedAt: new Date().toISOString(),
  };

  if (scene.unlockMemoryOnComplete && lineIndex >= Math.max(0, scene.lines.length - 1)) {
    next = unlockMemory(next, scene.unlockMemoryOnComplete);
  }

  return next;
}

export function isChoiceAvailable(
  choice: NarrativeChoice,
  progress: PlayerProgress
): boolean {
  if (!choice.condition) return true;
  if (choice.condition.flag !== undefined) {
    const val = progress.flags[choice.condition.flag];
    if (choice.condition.equals !== undefined && val !== choice.condition.equals) {
      return false;
    }
  }
  if (
    choice.condition.minInsight !== undefined &&
    progress.insightScore < choice.condition.minInsight
  ) {
    return false;
  }
  return true;
}

export function applyChoice(
  progress: PlayerProgress,
  sceneId: string,
  choice: NarrativeChoice
): PlayerProgress {
  const effect = choice.effect;

  const nextDynamics: GroupDynamics = {
    groupPressure: clamp(progress.dynamics.groupPressure + (effect.dynamics?.groupPressure ?? 0)),
    clarityOfMemory: clamp(
      progress.dynamics.clarityOfMemory + (effect.dynamics?.clarityOfMemory ?? 0)
    ),
    mutualDistance: clamp(
      progress.dynamics.mutualDistance + (effect.dynamics?.mutualDistance ?? 0)
    ),
    hesitationWeight: clamp(
      progress.dynamics.hesitationWeight + (effect.dynamics?.hesitationWeight ?? 0)
    ),
    independentGrowth: clamp(
      progress.dynamics.independentGrowth + (effect.dynamics?.independentGrowth ?? 0)
    ),
  };

  const nextRelationships: Record<CharacterId, number> = { ...progress.relationships };
  if (effect.relationships) {
    (Object.keys(effect.relationships) as CharacterId[]).forEach((cid) => {
      nextRelationships[cid] = clamp(
        (nextRelationships[cid] ?? 50) + (effect.relationships?.[cid] ?? 0)
      );
    });
  }

  const nextFlags = { ...progress.flags, ...(effect.flags ?? {}) };
  const now = new Date().toISOString();

  let updated: PlayerProgress = {
    ...progress,
    flags: nextFlags,
    dynamics: nextDynamics,
    relationships: nextRelationships,
    insightScore: Math.max(0, progress.insightScore + (effect.insightDelta ?? 0)),
    boundaryRespect: clamp(progress.boundaryRespect + (effect.boundaryRespectDelta ?? 0)),
    perspectiveShifts: progress.perspectiveShifts + (effect.perspectiveShiftDelta ?? 0),
    choiceHistory: [
      ...progress.choiceHistory,
      { sceneId, choiceId: choice.id, label: choice.label, timestamp: now },
    ],
    updatedAt: now,
  };

  if (effect.unlockMemoryIds) {
    for (const mid of effect.unlockMemoryIds) {
      updated = unlockMemory(updated, mid);
    }
  }

  // Unlock current scene's completion memory before transitioning
  const currentScene = SCENE_MAP[sceneId];
  if (currentScene?.unlockMemoryOnComplete) {
    updated = unlockMemory(updated, currentScene.unlockMemoryOnComplete);
  }

  return enterScene(updated, choice.nextSceneId, 0);
}

export function determineEnding(progress: PlayerProgress): EndingDefinition['id'] {
  const { clarityOfMemory, mutualDistance, hesitationWeight, independentGrowth } =
    progress.dynamics;

  if (
    progress.flags.respectedBoundaryPlainly === true &&
    progress.boundaryRespect >= 70 &&
    clarityOfMemory >= 45
  ) {
    return 'quiet_acceptance';
  }
  if (clarityOfMemory >= 60 && independentGrowth >= 55) {
    return 'measured_clarity';
  }
  if (progress.flags.honoredSilence === true || mutualDistance >= 55) {
    return 'unresolved_distance';
  }
  if (hesitationWeight >= 50) {
    return 'fragmented_echoes';
  }
  return 'quiet_acceptance';
}

export function getProgressPercent(progress: PlayerProgress): number {
  const totalScenes = Object.keys(SCENE_MAP).length;
  if (totalScenes === 0) return 0;
  return clamp((progress.visitedSceneIds.length / totalScenes) * 100);
}
