import { NarrativeScene } from '../game/types';
import { SCENES_PART_1 } from './scenes_part1';
import { SCENES_PART_2 } from './scenes_part2';

export const ALL_SCENES: NarrativeScene[] = [...SCENES_PART_1, ...SCENES_PART_2];

export const SCENE_MAP: Record<string, NarrativeScene> = Object.fromEntries(
  ALL_SCENES.map((s) => [s.id, s])
);

export function getSceneById(sceneId: string): NarrativeScene | undefined {
  return SCENE_MAP[sceneId];
}

export function getScenesByChapter(chapterId: number): NarrativeScene[] {
  return ALL_SCENES.filter((s) => s.chapterId === chapterId).sort(
    (a, b) => a.timelineOrder - b.timelineOrder
  );
}
