import { useCallback, useEffect, useState } from 'react';
import type { ExerciseDraft, LessonTab, UserProgress, VocabMastery } from '../types/curriculum';

const STORAGE_KEY = 'mindset_ielts_foundation_app_v1';

function todayISO(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function daysBetween(a: string, b: string): number {
  const da = new Date(a + 'T00:00:00');
  const db = new Date(b + 'T00:00:00');
  return Math.round((db.getTime() - da.getTime()) / (1000 * 60 * 60 * 24));
}

function createFreshProgress(): UserProgress {
  return {
    completedLessons: {},
    exerciseScores: {},
    exerciseDrafts: {},
    vocabMastery: {},
    bookmarks: [],
    notes: {},
    writingDrafts: {},
    xp: 0,
    streakDays: 1,
    lastStudyDate: todayISO(),
    lastVisited: { unitId: 'unit-01', tab: 'overview' },
    theme: 'light',
    fontScale: 1,
    showVi: false,
  };
}

function loadSavedAppProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createFreshProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const today = todayISO();
    const last = parsed.lastStudyDate || today;
    const diff = daysBetween(last, today);
    let streak = parsed.streakDays ?? 1;
    if (diff === 1) streak += 1;
    else if (diff > 1) streak = 1;

    return {
      ...createFreshProgress(),
      ...parsed,
      streakDays: streak,
      lastStudyDate: today,
    };
  } catch {
    return createFreshProgress();
  }
}

/**
 * Dual-mode progress manager:
 * - persistLocally = true  (Installed App Icon / PWA): saves & restores full progress in localStorage.
 * - persistLocally = false (Normal Web Link): pure in-memory classroom session, resets cleanly on reload.
 */
export function useProgress(persistLocally: boolean) {
  const [progress, setProgress] = useState<UserProgress>(() =>
    persistLocally ? loadSavedAppProgress() : createFreshProgress(),
  );

  // Persist automatically ONLY when running as installed App
  useEffect(() => {
    if (!persistLocally) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress, persistLocally]);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.theme]);

  useEffect(() => {
    const scale = progress.fontScale ?? 1;
    document.documentElement.style.setProperty('--user-font-scale', String(scale));
    return () => {
      document.documentElement.style.setProperty('--user-font-scale', '1');
    };
  }, [progress.fontScale]);

  const toggleTheme = useCallback(() => {
    setProgress((p) => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

  const setFontScale = useCallback((scale: number) => {
    setProgress((p) => ({ ...p, fontScale: scale }));
  }, []);

  const setShowViPref = useCallback((showVi: boolean) => {
    setProgress((p) => ({ ...p, showVi }));
  }, []);

  const setLastVisited = useCallback((unitId: string, tab: LessonTab) => {
    setProgress((p) => {
      if (p.lastVisited.unitId === unitId && p.lastVisited.tab === tab) return p;
      return { ...p, lastVisited: { unitId, tab } };
    });
  }, []);

  const toggleLessonComplete = useCallback((unitId: string, tab: LessonTab) => {
    const key = `${unitId}:${tab}`;
    setProgress((p) => {
      const nextCompleted = !p.completedLessons[key];
      const xpDelta = nextCompleted ? 30 : -30;
      return {
        ...p,
        completedLessons: { ...p.completedLessons, [key]: nextCompleted },
        xp: Math.max(0, p.xp + xpDelta),
        lastStudyDate: todayISO(),
      };
    });
  }, []);

  const recordExerciseScore = useCallback((exerciseSetId: string, score: number, total: number) => {
    setProgress((p) => {
      const prev = p.exerciseScores[exerciseSetId];
      const prevScore = prev ? prev.score : 0;
      const improvement = Math.max(0, score - prevScore);
      const bonusXp = prev ? improvement * 10 : score * 10 + 10;
      return {
        ...p,
        exerciseScores: {
          ...p.exerciseScores,
          [exerciseSetId]: {
            score: Math.max(prevScore, score),
            total,
            updatedAt: new Date().toISOString(),
          },
        },
        xp: p.xp + bonusXp,
        lastStudyDate: todayISO(),
      };
    });
  }, []);

  const saveExerciseDraft = useCallback((exerciseSetId: string, draft: ExerciseDraft | null) => {
    setProgress((p) => {
      const nextDrafts = { ...(p.exerciseDrafts || {}) };
      if (draft === null) {
        delete nextDrafts[exerciseSetId];
      } else {
        nextDrafts[exerciseSetId] = draft;
      }
      return { ...p, exerciseDrafts: nextDrafts };
    });
  }, []);

  const setVocabMastery = useCallback((vocabId: string, status: VocabMastery) => {
    setProgress((p) => {
      const prev = p.vocabMastery[vocabId] || 'new';
      let xpDelta = 0;
      if (prev !== 'mastered' && status === 'mastered') xpDelta = 10;
      return {
        ...p,
        vocabMastery: { ...p.vocabMastery, [vocabId]: status },
        xp: p.xp + xpDelta,
        lastStudyDate: todayISO(),
      };
    });
  }, []);

  const toggleBookmark = useCallback((id: string) => {
    setProgress((p) => {
      const exists = p.bookmarks.includes(id);
      return {
        ...p,
        bookmarks: exists ? p.bookmarks.filter((b) => b !== id) : [...p.bookmarks, id],
      };
    });
  }, []);

  const saveNote = useCallback((key: string, text: string) => {
    setProgress((p) => ({
      ...p,
      notes: { ...p.notes, [key]: text },
    }));
  }, []);

  const saveWritingDraft = useCallback((taskId: string, text: string) => {
    setProgress((p) => ({
      ...p,
      writingDrafts: { ...p.writingDrafts, [taskId]: text },
    }));
  }, []);

  const exportProgress = useCallback(() => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mindset-ielts-backup-${todayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [progress]);

  const importProgress = useCallback((jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<UserProgress>;
      if (typeof parsed !== 'object' || parsed === null) return false;
      setProgress({
        ...createFreshProgress(),
        ...parsed,
        lastStudyDate: todayISO(),
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = createFreshProgress();
    setProgress(fresh);
    if (persistLocally) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore
      }
    }
  }, [persistLocally]);

  return {
    progress,
    toggleTheme,
    setFontScale,
    setShowViPref,
    setLastVisited,
    toggleLessonComplete,
    recordExerciseScore,
    saveExerciseDraft,
    setVocabMastery,
    toggleBookmark,
    saveNote,
    saveWritingDraft,
    exportProgress,
    importProgress,
    resetProgress,
  };
}
