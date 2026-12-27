import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  GameScreen,
  GameSettings,
  NarrativeChoice,
  PlayerProgress,
  SaveSlot,
} from './game/types';
import {
  applyChoice,
  createNewProgress,
  determineEnding,
  enterScene,
  unlockMemory,
} from './game/engine';
import {
  clearAllSaves,
  deleteManualSlot,
  loadAutoProgress,
  loadManualSlots,
  loadSettings,
  saveAutoProgress,
  saveManualSlot,
  saveSettings,
} from './game/storage';
import { SCENE_MAP } from './data/scenes';
import { MEMORIES } from './data/memories';
import { ENDINGS } from './data/endings';
import { audioManager } from './game/audio';
import { OpeningCinematic, TitleScreen } from './components/CinematicAndTitle';
import { ScenePlayer } from './components/ScenePlayer';
import {
  ChapterSelectView,
  CharacterArchiveView,
  MemoryArchiveView,
  RelationshipsView,
  SceneReplayView,
  TimelineView,
} from './components/ArchiveViews';
import {
  CreditsView,
  EndingView,
  SavesView,
  SettingsView,
} from './components/UtilityViews';

export default function App() {
  const [settings, setSettings] = useState<GameSettings>(() => loadSettings());
  const [autoSave, setAutoSave] = useState<SaveSlot | null>(() => loadAutoProgress());
  const [manualSlots, setManualSlots] = useState<(SaveSlot | null)[]>(() => loadManualSlots());
  const [progress, setProgress] = useState<PlayerProgress>(() => {
    const existing = loadAutoProgress();
    return existing ? existing.progress : createNewProgress();
  });

  const [screen, setScreen] = useState<GameScreen>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'scene';
      }
    }
    return 'cinematic';
  });

  const [hasActiveSession, setHasActiveSession] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return true;
    }
    return Boolean(loadAutoProgress());
  });

  const [memoryNotice, setMemoryNotice] = useState<string | null>(null);
  const memoryTimerRef = useRef<number | null>(null);

  const currentScene = useMemo(
    () => SCENE_MAP[progress.currentSceneId] ?? SCENE_MAP['ch1_courtyard_soum'],
    [progress.currentSceneId]
  );

  // Sync audio settings & body dataset state
  useEffect(() => {
    audioManager.updateSettings(settings);
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    const onFirstGesture = () => {
      audioManager.unlock();
      if (screen === 'scene') audioManager.setAmbient(currentScene.ambientAudio);
    };
    window.addEventListener('pointerdown', onFirstGesture, { once: true });
    window.addEventListener('keydown', onFirstGesture, { once: true });
    return () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    };
  }, [screen, currentScene.ambientAudio]);

  useEffect(() => {
    const stateLabel =
      screen === 'scene'
        ? 'playing'
        : screen === 'ending'
        ? 'gameover'
        : screen === 'title' || screen === 'cinematic'
        ? 'title'
        : 'archive';
    document.body.dataset.state = stateLabel;

    if (screen === 'scene') {
      audioManager.setAmbient(currentScene.ambientAudio);
    } else if (screen === 'title' || screen === 'cinematic') {
      audioManager.setAmbient('silence');
    } else if (screen === 'ending') {
      audioManager.setAmbient('horizon_warm');
    }
  }, [screen, currentScene.ambientAudio]);

  const showMemoryToast = useCallback((memoryId: string) => {
    const mem = MEMORIES.find((m) => m.id === memoryId);
    if (!mem) return;
    setMemoryNotice(mem.title);
    audioManager.playSfx('memory');
    if (memoryTimerRef.current) window.clearTimeout(memoryTimerRef.current);
    memoryTimerRef.current = window.setTimeout(() => setMemoryNotice(null), 3200);
  }, []);

  const persistProgress = useCallback((next: PlayerProgress) => {
    setProgress(next);
    const saved = saveAutoProgress(next);
    setAutoSave(saved);
  }, []);

  const handleNewGame = useCallback(() => {
    audioManager.playSfx('chapter');
    const fresh = createNewProgress();
    persistProgress(fresh);
    setHasActiveSession(true);
    setScreen('scene');
  }, [persistProgress]);

  const handleContinue = useCallback(() => {
    audioManager.playSfx('advance');
    const existing = loadAutoProgress();
    if (existing) {
      setProgress(existing.progress);
      setAutoSave(existing);
    }
    setHasActiveSession(true);
    setScreen('scene');
  }, []);

  const handleStartScene = useCallback(
    (sceneId: string) => {
      audioManager.playSfx('chapter');
      const next = enterScene(progress, sceneId, 0);
      persistProgress(next);
      setHasActiveSession(true);
      setScreen('scene');
    },
    [progress, persistProgress]
  );

  const handleAdvanceLine = useCallback(() => {
    const scene = currentScene;
    const lastIdx = scene.lines.length - 1;

    if (progress.currentLineIndex < lastIdx) {
      audioManager.playSfx('advance');
      const nextIdx = progress.currentLineIndex + 1;
      let next: PlayerProgress = {
        ...progress,
        currentLineIndex: nextIdx,
        updatedAt: new Date().toISOString(),
      };
      if (nextIdx === lastIdx && scene.unlockMemoryOnComplete) {
        if (!next.unlockedMemoryIds.includes(scene.unlockMemoryOnComplete)) {
          next = unlockMemory(next, scene.unlockMemoryOnComplete);
          showMemoryToast(scene.unlockMemoryOnComplete);
        }
      }
      persistProgress(next);
      return;
    }

    // At final line of scene with no branching choices
    if (scene.triggersEnding) {
      const endingId = determineEnding(progress);
      const next: PlayerProgress = {
        ...progress,
        reachedEndingId: endingId,
        updatedAt: new Date().toISOString(),
      };
      persistProgress(next);
      audioManager.playSfx('chapter');
      setScreen('ending');
      return;
    }

    if (scene.nextSceneId) {
      audioManager.playSfx('chapter');
      let next = progress;
      if (
        scene.unlockMemoryOnComplete &&
        !next.unlockedMemoryIds.includes(scene.unlockMemoryOnComplete)
      ) {
        next = unlockMemory(next, scene.unlockMemoryOnComplete);
        showMemoryToast(scene.unlockMemoryOnComplete);
      }
      next = enterScene(next, scene.nextSceneId, 0);
      persistProgress(next);
    }
  }, [currentScene, progress, persistProgress, showMemoryToast]);

  const handleChoose = useCallback(
    (choice: NarrativeChoice) => {
      audioManager.playSfx('choice');
      const prevMemCount = progress.unlockedMemoryIds.length;
      const next = applyChoice(progress, currentScene.id, choice);
      if (next.unlockedMemoryIds.length > prevMemCount) {
        const newest = next.unlockedMemoryIds[next.unlockedMemoryIds.length - 1];
        showMemoryToast(newest);
      }
      persistProgress(next);
    },
    [progress, currentScene.id, persistProgress, showMemoryToast]
  );

  const handleToggleAudio = useCallback(() => {
    setSettings((prev) => ({ ...prev, audioEnabled: !prev.audioEnabled }));
  }, []);

  const handleSaveToSlot = useCallback(
    (idx: number) => {
      audioManager.playSfx('memory');
      const updated = saveManualSlot(idx, progress);
      setManualSlots(updated);
    },
    [progress]
  );

  const handleLoadSlot = useCallback((slot: SaveSlot) => {
    audioManager.playSfx('chapter');
    setProgress(slot.progress);
    const saved = saveAutoProgress(slot.progress);
    setAutoSave(saved);
    setHasActiveSession(true);
    setScreen('scene');
  }, []);

  const handleDeleteSlot = useCallback((idx: number) => {
    const updated = deleteManualSlot(idx);
    setManualSlots(updated);
  }, []);

  const handleClearAllSaves = useCallback(() => {
    clearAllSaves();
    setAutoSave(null);
    setManualSlots([null, null, null]);
    setProgress(createNewProgress());
    setHasActiveSession(false);
  }, []);

  const activeEnding = useMemo(() => {
    const id = progress.reachedEndingId ?? determineEnding(progress);
    return ENDINGS[id];
  }, [progress]);

  if (screen === 'cinematic') {
    return (
      <OpeningCinematic
        reducedMotion={settings.reducedMotion}
        onFinish={() => setScreen('title')}
      />
    );
  }

  if (screen === 'title') {
    return (
      <TitleScreen
        autoSave={autoSave}
        audioEnabled={settings.audioEnabled}
        reducedMotion={settings.reducedMotion}
        onToggleAudio={handleToggleAudio}
        onNewGame={handleNewGame}
        onContinue={handleContinue}
        onNavigate={setScreen}
      />
    );
  }

  if (screen === 'scene') {
    return (
      <ScenePlayer
        scene={currentScene}
        lineIndex={progress.currentLineIndex}
        progress={progress}
        settings={settings}
        memoryNotice={memoryNotice}
        onAdvanceLine={handleAdvanceLine}
        onChoose={handleChoose}
        onToggleAudio={handleToggleAudio}
        onNavigate={setScreen}
        onQuickSave={() => persistProgress(progress)}
      />
    );
  }

  if (screen === 'chapters') {
    return (
      <ChapterSelectView
        progress={progress}
        onStartScene={handleStartScene}
        onNavigate={setScreen}
        onResumeScene={() => setScreen('scene')}
        hasActiveSession={hasActiveSession}
      />
    );
  }

  if (screen === 'characters') {
    return (
      <CharacterArchiveView
        onNavigate={setScreen}
        onResumeScene={() => setScreen('scene')}
        hasActiveSession={hasActiveSession}
      />
    );
  }

  if (screen === 'relationships') {
    return (
      <RelationshipsView
        progress={progress}
        onNavigate={setScreen}
        onResumeScene={() => setScreen('scene')}
        hasActiveSession={hasActiveSession}
      />
    );
  }

  if (screen === 'timeline') {
    return (
      <TimelineView
        progress={progress}
        onStartScene={handleStartScene}
        onNavigate={setScreen}
        onResumeScene={() => setScreen('scene')}
        hasActiveSession={hasActiveSession}
      />
    );
  }

  if (screen === 'memories') {
    return (
      <MemoryArchiveView
        progress={progress}
        onStartScene={handleStartScene}
        onNavigate={setScreen}
        onResumeScene={() => setScreen('scene')}
        hasActiveSession={hasActiveSession}
      />
    );
  }

  if (screen === 'replay') {
    return (
      <SceneReplayView
        progress={progress}
        onStartScene={handleStartScene}
        onNavigate={setScreen}
        onResumeScene={() => setScreen('scene')}
        hasActiveSession={hasActiveSession}
      />
    );
  }

  if (screen === 'saves') {
    return (
      <SavesView
        autoSave={autoSave}
        manualSlots={manualSlots}
        onSaveToSlot={handleSaveToSlot}
        onLoadSlot={handleLoadSlot}
        onDeleteSlot={handleDeleteSlot}
        onNavigate={setScreen}
        onResumeScene={() => setScreen('scene')}
        hasActiveSession={hasActiveSession}
      />
    );
  }

  if (screen === 'settings') {
    return (
      <SettingsView
        settings={settings}
        onChangeSettings={setSettings}
        onClearAllSaves={handleClearAllSaves}
        onNavigate={setScreen}
        onResumeScene={() => setScreen('scene')}
        hasActiveSession={hasActiveSession}
      />
    );
  }

  if (screen === 'ending') {
    return (
      <EndingView
        ending={activeEnding}
        progress={progress}
        reducedMotion={settings.reducedMotion}
        onRestart={handleNewGame}
        onNavigate={setScreen}
      />
    );
  }

  return <CreditsView onNavigate={setScreen} />;
}
