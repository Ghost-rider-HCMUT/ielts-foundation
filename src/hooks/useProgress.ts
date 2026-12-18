import { useCallback, useEffect, useState } from 'react';
import type { LessonTab, UserProgress, VocabMastery } from '../types/curriculum';

function todayISO(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function createFreshProgress(): UserProgress {
  return {
    completedLessons: {},
    exerciseScores: {},
    vocabMastery: {},
    bookmarks: [],
    notes: {},
    writingDrafts: {},
    xp: 0,
    streakDays: 1,
    lastStudyDate: todayISO(),
    lastVisited: { unitId: 'unit-01', tab: 'overview' },
    theme: 'light',
  };
}

/**
 * Pure in-memory session state:
 * Allows full interactive practice for teachers & students during a session,
 * and cleanly resets to a fresh state whenever the page is reloaded.
 */
export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(createFreshProgress);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.theme]);

  const toggleTheme = useCallback(() => {
    setProgress((p) => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' }));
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
      };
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

  const resetProgress = useCallback(() => {
    setProgress(createFreshProgress());
  }, []);

  return {
    progress,
    toggleTheme,
    setLastVisited,
    toggleLessonComplete,
    recordExerciseScore,
    setVocabMastery,
    toggleBookmark,
    saveNote,
    saveWritingDraft,
    resetProgress,
  };
}
