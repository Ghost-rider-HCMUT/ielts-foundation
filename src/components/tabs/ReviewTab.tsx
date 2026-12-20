import { Trophy } from 'lucide-react';
import type { ExerciseDraft, UnitData, UserProgress } from '../../types/curriculum';
import { ExerciseEngine } from '../ExerciseEngine';

interface Props {
  unit: UnitData;
  progress: UserProgress;
  onRecordScore: (id: string, score: number, total: number) => void;
  onSaveExerciseDraft: (id: string, draft: ExerciseDraft | null) => void;
}

export function ReviewTab({ unit, progress, onRecordScore, onSaveExerciseDraft }: Props) {
  const totalQuestions = unit.reviewQuiz.exercises.reduce((acc, ex) => acc + ex.items.length, 0);
  const earnedQuestions = unit.reviewQuiz.exercises.reduce(
    (acc, ex) => acc + (progress.exerciseScores[ex.id]?.score || 0),
    0,
  );
  const pct = totalQuestions > 0 ? Math.round((earnedQuestions / totalQuestions) * 100) : 0;

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-white/[0.08] dark:bg-[#181b21]">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
            <Trophy className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-editorial text-xl font-semibold text-stone-900 dark:text-white">
              {unit.reviewQuiz.title}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
              {unit.reviewQuiz.descriptionVi}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-stone-200 bg-[#faf8f5] px-5 py-3 text-center dark:border-white/10 dark:bg-[#14171c]">
          <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
            Điểm tổng ôn Unit {unit.number}
          </p>
          <p className="font-editorial mt-0.5 text-2xl font-semibold text-[#1e3a5f] dark:text-teal-300">
            {earnedQuestions}/{totalQuestions}{' '}
            <span className="font-sans text-sm font-normal text-stone-500 dark:text-stone-400">
              ({pct}%)
            </span>
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {unit.reviewQuiz.exercises.map((ex) => (
          <ExerciseEngine
            key={ex.id}
            exerciseSet={ex}
            savedScore={progress.exerciseScores[ex.id]}
            savedDraft={progress.exerciseDrafts?.[ex.id]}
            onSaveDraft={onSaveExerciseDraft}
            onComplete={onRecordScore}
          />
        ))}
      </div>
    </div>
  );
}
