import { ArrowRight, BookOpen, CheckCircle2, Languages } from 'lucide-react';
import type { LessonTab, UserProgress } from '../types/curriculum';
import { TOTAL_VOCAB_COUNT, type UnitSummary } from '../data/unitSummaries';
import { ACCENT_MAP, TRACKABLE_TABS } from '../utils/themeColors';

interface Props {
  units: UnitSummary[];
  progress: UserProgress;
  onOpenUnit: (unitId: string, tab?: LessonTab) => void;
  onOpenVocabBank: () => void;
  onOpenGrammarHub: () => void;
}

export function Dashboard({
  units,
  progress,
  onOpenUnit,
  onOpenVocabBank,
  onOpenGrammarHub,
}: Props) {
  const totalLessons = units.length * TRACKABLE_TABS.length;
  const completedLessonsCount = units.reduce(
    (sum, u) =>
      sum + TRACKABLE_TABS.filter((t) => progress.completedLessons[`${u.id}:${t}`]).length,
    0,
  );
  const masteredVocabCount = Object.values(progress.vocabMastery).filter(
    (st) => st === 'mastered',
  ).length;
  const coursePct =
    totalLessons > 0 ? Math.round((completedLessonsCount / totalLessons) * 100) : 0;

  const lastUnit =
    units.find((u) => u.id === progress.lastVisited.unitId) || units[0];

  return (
    <div className="space-y-10">
      {/* Editorial Academic Hero */}
      <section className="rounded-2xl border border-stone-200/90 bg-white p-7 shadow-[0_1px_3px_rgba(28,25,23,0.04)] sm:p-9 dark:border-white/[0.08] dark:bg-[#181b21]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="min-w-0 flex-1 space-y-3.5">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-teal-700 uppercase dark:text-teal-400">
              Cambridge Official Course · CEFR A2 → B1
            </p>
            <h1 className="font-editorial text-3xl font-semibold tracking-tight text-stone-900 sm:text-[34px] sm:leading-[1.2] dark:text-white">
              Mindset for IELTS Foundation
            </h1>
            <p className="max-w-xl text-[14.5px] leading-relaxed text-stone-600 dark:text-stone-300">
              Lộ trình học chi tiết <strong>10 Units · 70 bài học A–Z</strong> theo sát giáo trình
              gốc: Từ vựng + Flashcard 3D, Ngữ pháp trọng tâm, Reading, Listening có Script &amp; Audio,
              Speaking Studio, Writing Workshop và Mini Test chấm điểm trực tiếp.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              {lastUnit && (
                <button
                  type="button"
                  onClick={() => onOpenUnit(lastUnit.id, progress.lastVisited.tab)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#1e3a5f] px-4 py-2.5 text-[13.5px] font-medium text-white shadow-xs transition hover:bg-[#162d4b] active:scale-[0.98] dark:bg-teal-600 dark:hover:bg-teal-500"
                >
                  <span>
                    Bắt đầu Unit {String(lastUnit.number).padStart(2, '0')} — {lastUnit.title}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onOpenVocabBank}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2.5 text-[13.5px] font-medium text-stone-700 transition hover:border-stone-300 hover:bg-stone-100 active:scale-[0.98] dark:border-white/10 dark:bg-white/[0.04] dark:text-stone-200 dark:hover:bg-white/[0.08]"
              >
                <Languages className="h-4 w-4 text-stone-500 dark:text-stone-400" />
                {TOTAL_VOCAB_COUNT} Từ vựng
              </button>
              <button
                type="button"
                onClick={onOpenGrammarHub}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 py-2.5 text-[13.5px] font-medium text-stone-700 transition hover:border-stone-300 hover:bg-stone-100 active:scale-[0.98] dark:border-white/10 dark:bg-white/[0.04] dark:text-stone-200 dark:hover:bg-white/[0.08]"
              >
                <BookOpen className="h-4 w-4 text-stone-500 dark:text-stone-400" />
                Ngữ pháp A–Z
              </button>
            </div>
          </div>

          {/* Minimalist Progress Ring */}
          <div className="flex shrink-0 items-center gap-4 border-t border-stone-100 pt-5 md:flex-col md:border-t-0 md:border-l md:pt-0 md:pl-8 dark:border-white/[0.07]">
            <div className="relative flex h-24 w-24 items-center justify-center">
              <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  className="stroke-stone-200 dark:stroke-white/10"
                  strokeWidth="6"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  className="stroke-[#1e3a5f] transition-all duration-500 dark:stroke-teal-400"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 42}`}
                  strokeDashoffset={`${2 * Math.PI * 42 * (1 - coursePct / 100)}`}
                />
              </svg>
              <span className="font-editorial absolute text-xl font-semibold text-stone-900 dark:text-white">
                {coursePct}%
              </span>
            </div>
            <div className="text-left md:text-center">
              <p className="text-xs font-semibold text-stone-700 dark:text-stone-200">
                Tiến độ phiên học
              </p>
              <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                {completedLessonsCount}/{totalLessons} bài · {masteredVocabCount} từ
              </p>
            </div>
          </div>
        </div>

        {/* Sleek Unified Metrics Strip */}
        <div className="mt-7 grid grid-cols-2 gap-4 border-t border-stone-100 pt-5 sm:grid-cols-4 dark:border-white/[0.07]">
          <div>
            <p className="text-[11px] font-medium text-stone-400 uppercase">Hoàn thành</p>
            <p className="mt-0.5 text-lg font-semibold text-stone-900 dark:text-white">
              {completedLessonsCount}
              <span className="text-sm font-normal text-stone-400"> / {totalLessons} bài</span>
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-stone-400 uppercase">Từ vựng thuộc</p>
            <p className="mt-0.5 text-lg font-semibold text-stone-900 dark:text-white">
              {masteredVocabCount}
              <span className="text-sm font-normal text-stone-400"> / {TOTAL_VOCAB_COUNT} từ</span>
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-stone-400 uppercase">Bộ đề đã chấm</p>
            <p className="mt-0.5 text-lg font-semibold text-stone-900 dark:text-white">
              {Object.keys(progress.exerciseScores).length}
              <span className="text-sm font-normal text-stone-400"> bộ đề</span>
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-stone-400 uppercase">Điểm phiên</p>
            <p className="mt-0.5 text-lg font-semibold text-teal-700 dark:text-teal-400">
              {progress.xp} XP
            </p>
          </div>
        </div>
      </section>

      {/* 10-Unit Catalog */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="font-editorial text-xl font-semibold text-stone-900 dark:text-white">
            Danh mục 10 Units
          </h2>
          <span className="text-xs text-stone-500 dark:text-stone-400">
            Mỗi Unit gồm 7 bài học tương tác
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {units.map((u) => {
            const accent = ACCENT_MAP[u.accentColor];
            const doneCount = TRACKABLE_TABS.filter(
              (t) => progress.completedLessons[`${u.id}:${t}`],
            ).length;
            const pct = Math.round((doneCount / TRACKABLE_TABS.length) * 100);
            const isComplete = doneCount === TRACKABLE_TABS.length;

            return (
              <button
                key={u.id}
                type="button"
                onClick={() => onOpenUnit(u.id, 'overview')}
                className="group flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-6 text-left shadow-[0_1px_2px_rgba(28,25,23,0.03)] transition duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-[0_8px_24px_rgba(28,25,23,0.07)] active:scale-[0.99] dark:border-white/[0.08] dark:bg-[#181b21] dark:hover:border-white/20"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
                      <span className="font-mono text-xs font-medium text-stone-500 dark:text-stone-400">
                        UNIT {String(u.number).padStart(2, '0')} · {u.bookPages}
                      </span>
                    </div>
                    {isComplete ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 dark:text-teal-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Xong
                      </span>
                    ) : (
                      <span className="font-mono text-xs text-stone-400">{doneCount}/7</span>
                    )}
                  </div>

                  <h3 className="font-editorial mt-3 text-lg font-semibold text-stone-900 transition group-hover:text-[#1e3a5f] dark:text-white dark:group-hover:text-teal-300">
                    {u.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-stone-700 dark:text-stone-300">
                    {u.titleVi}
                  </p>
                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                    {u.overviewVi}
                  </p>
                </div>

                <div className="mt-5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-medium text-stone-500 dark:text-stone-400">
                    <span>
                      {u.vocabCount} từ vựng · {u.grammarCount} ngữ pháp ·{' '}
                      {u.readingCount} đọc · {u.listeningCount} nghe
                    </span>
                    <ArrowRight className="h-4 w-4 opacity-50 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-white/[0.06]">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${accent.bar}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
