import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyChoice,
  createNewProgress,
  determineEnding,
  enterScene,
  getProgressPercent,
} from './engine';
import { ALL_SCENES, SCENE_MAP } from '../data/scenes';
import { CHAPTERS } from '../data/chapters';
import { MEMORIES } from '../data/memories';
import { CHARACTERS } from '../data/characters';
import { getExpressionUrl } from '../data/assets';

test('all seven chapters exist and point to valid opening scenes', () => {
  assert.equal(CHAPTERS.length, 7);
  for (const ch of CHAPTERS) {
    assert.ok(SCENE_MAP[ch.openingSceneId], `Missing opening scene for chapter ${ch.id}: ${ch.openingSceneId}`);
  }
});

test('all scene links and choice targets resolve to existing scenes', () => {
  for (const scene of ALL_SCENES) {
    if (scene.nextSceneId) {
      assert.ok(SCENE_MAP[scene.nextSceneId], `Broken nextSceneId in ${scene.id}: ${scene.nextSceneId}`);
    }
    for (const ch of scene.choices ?? []) {
      assert.ok(SCENE_MAP[ch.nextSceneId], `Broken choice target in ${scene.id}/${ch.id}: ${ch.nextSceneId}`);
    }
  }
});

test('no forbidden SRIJIVA references appear anywhere in narrative data', () => {
  const blob = JSON.stringify({ ALL_SCENES, CHAPTERS, MEMORIES, CHARACTERS }).toLowerCase();
  assert.equal(blob.includes('srijiva'), false, 'Forbidden term SRIJIVA detected');
});

test('KaushalLens appears strictly within Chapter 05 scenes and memories', () => {
  for (const scene of ALL_SCENES) {
    const text = JSON.stringify(scene).toLowerCase();
    if (text.includes('kaushallens')) {
      assert.equal(scene.chapterId, 5, `KaushalLens found outside Chapter 05 in scene ${scene.id}`);
    }
  }
  for (const mem of MEMORIES) {
    if (JSON.stringify(mem).toLowerCase().includes('kaushallens')) {
      assert.equal(mem.chapterId, 5, `KaushalLens memory outside Chapter 05: ${mem.id}`);
    }
  }
});

test('Beyonders converse exclusively with Sweik', () => {
  for (const scene of ALL_SCENES) {
    const hasBeyonder =
      scene.isBeyonderInterlude ||
      scene.lines.some((l) => l.speaker === 'beyonder');
    if (hasBeyonder) {
      for (const line of scene.lines) {
        assert.ok(
          line.speaker === 'beyonder' || line.speaker === 'sweik' || line.speaker === 'narrator',
          `Scene ${scene.id} violates Beyonders rule: speaker=${line.speaker}`
        );
      }
      for (const line of scene.lines) {
        for (const actor of line.actors ?? []) {
          assert.ok(
            actor.characterId === 'beyonder' || actor.characterId === 'sweik',
            `Scene ${scene.id} shows unauthorized character ${actor.characterId} with Beyonders`
          );
        }
      }
    }
  }
});

test('preserved verbatim quotes exist in Chapter 03 and Chapter 06', () => {
  const ch3Text = ALL_SCENES.filter((s) => s.chapterId === 3)
    .flatMap((s) => s.lines.map((l) => l.text))
    .join('\n');
  assert.ok(ch3Text.includes('What? What do you want from me?'));
  assert.ok(ch3Text.includes('Nothing.'));
  assert.ok(ch3Text.includes('Come in, bro. Speak up.'));
  assert.ok(ch3Text.includes('Don’t overthink.'));
  assert.ok(ch3Text.toLowerCase().includes('giggle'));

  const ch6Text = ALL_SCENES.filter((s) => s.chapterId === 6)
    .flatMap((s) => s.lines.map((l) => l.text))
    .join('\n');
  assert.ok(ch6Text.includes('bruh lets not drag this alright'));
  assert.ok(ch6Text.includes("This is precisely the reason i didn't want to start any conversation to begin with"));
  assert.ok(ch6Text.includes("Let's not disturb each other's peace."));
});

test('choices update dynamics, memories, perspective shifts, and respect boundaries', () => {
  let state = createNewProgress();
  assert.equal(state.currentSceneId, 'ch1_courtyard_soum');
  assert.equal(state.unlockedChapterIds.length, 1);

  const firstScene = SCENE_MAP[state.currentSceneId];
  const silvyChoice = firstScene.choices!.find((c) => c.id === 'c1s1_shift_silvy')!;
  state = applyChoice(state, firstScene.id, silvyChoice);

  assert.equal(state.currentSceneId, 'ch1_classroom_silvy');
  assert.ok(state.unlockedMemoryIds.includes('mem_courtyard_bench'));
  assert.ok(state.dynamics.independentGrowth > 38);
  assert.equal(state.flags.noticedSilvyIndependenceEarly, true);

  state = enterScene(state, 'ch6_reply_silvy', 3);
  const replyScene = SCENE_MAP['ch6_reply_silvy'];
  const acceptChoice = replyScene.choices!.find((c) => c.id === 'c6_accept_plainly')!;
  state = applyChoice(state, replyScene.id, acceptChoice);

  assert.equal(determineEnding(state), 'quiet_acceptance');
  assert.ok(getProgressPercent(state) > 0);
});

test('uploaded sheet character portraits resolve cleanly', () => {
  assert.equal(getExpressionUrl('sweik', 'neutral', 'a'), '/assets/characters/sweik_a_neutral.webp');
  assert.equal(getExpressionUrl('sweik', 'thinking', 'b'), '/assets/characters/sweik_b_thinking.webp');
  assert.equal(getExpressionUrl('silvy', 'determined'), '/assets/characters/silvy_determined.webp');
  assert.equal(getExpressionUrl('avi', 'smirk'), '/assets/characters/avi_smirk.webp');
  assert.equal(getExpressionUrl('adi', 'thinking'), '/assets/characters/adi_thinking.webp');
  assert.equal(getExpressionUrl('alky', 'neutral'), null);
  assert.equal(getExpressionUrl('soum', 'neutral'), null);
  assert.equal(getExpressionUrl('beyonder', 'neutral'), null);
});

test('character names use Sweik only and finalized heights match', () => {
  assert.equal(CHARACTERS.sweik.name, 'Sweik');
  assert.equal(CHARACTERS.sweik.sheetLabel, undefined);
  assert.ok(CHARACTERS.sweik.heightNote?.includes('180 cm'));
  assert.ok(CHARACTERS.sweik.heightNote?.includes("5'11\""));
  assert.ok(CHARACTERS.adi.heightNote?.includes('175 cm'));
  assert.ok(CHARACTERS.adi.heightNote?.includes("5'9\""));
  assert.ok(CHARACTERS.avi.heightNote?.includes('178 cm'));
  assert.ok(CHARACTERS.avi.heightNote?.includes("5'10\""));
  assert.ok(CHARACTERS.silvy.heightNote?.includes("5'4\""));
  const blob = JSON.stringify({ ALL_SCENES, CHAPTERS, MEMORIES, CHARACTERS }).toLowerCase();
  assert.equal(/\broy\b/.test(blob), false, 'Found leftover Roy reference in narrative data');
});
