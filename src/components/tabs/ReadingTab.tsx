import { useState } from 'react';
import { BookOpen, ChevronDown, Highlighter, Volume2 } from 'lucide-react';
import type { ExerciseDraft, UnitData, UserProgress } from '../../types/curriculum';
import { useTranslation } from '../../context/TranslationContext';
import { ExamTipBox } from '../ExamTipBox';
import { ExerciseEngine } from '../ExerciseEngine';
import { ViSlot } from '../ViSlot';

interface Props {
  unit: UnitData;
  progress: UserProgress;
  onRecordScore: (id: string, score: number, total: number) => void;
  onSaveExerciseDraft: (id: string, draft: ExerciseDraft | null) => void;
  onSpeak: (text: string) => void;
}

export function ReadingTab({
  unit,
  progress,
  onRecordScore,
  onSaveExerciseDraft,
  onSpeak,
}: Props) {
  const { showVi } = useTranslation();
  const [selectedPassageIdx, setSelectedPassageIdx] = useState(0);
  const [fontSize, setFontSize] = useState<'base' | 'lg' | 'xl'>('lg');
  const [highlightedSentences, setHighlightedSentences] = useState<Record<string, boolean>>({});
  const [passageCollapsed, setPassageCollapsed] = useState(false);
  const [revealedVocab, setRevealedVocab] = useState<Record<string, boolean>>({});

  const safeIdx = Math.min(selectedPassageIdx, Math.max(0, unit.reading.passages.length - 1));
  const passage = unit.reading.passages[safeIdx];

  if (!passage) {
    return <p className="text-sm text-stone-500">Chưa có bài đọc cho Unit này.</p>;
  }

  const textSizeClass =
    fontSize === 'base'
      ? 'text-[15px] leading-7'
      : fontSize === 'xl'
        ? 'text-[19px] leading-9'
        : 'text-[17px] leading-8';

  return (
    <div className="space-y-7">
      {/* Passage Selector */}
      {unit.reading.passages.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {unit.reading.passages.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPassageIdx(i)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-medium transition ${
                safeIdx === i
                  ? 'border-[#1e3a5f] bg-[#1e3a5f] text-white dark:border-teal-600 dark:bg-teal-600'
                  : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300 dark:border-white/10 dark:bg-[#181b21] dark:text-stone-200'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              Bài đọc {i + 1}: {p.title}
            </button>
          ))}
        </div>
      )}

      {passage.strategyTip && <ExamTipBox tip={passage.strategyTip} />}

      {/* Book-Style Editorial Reading Paper */}
      <article className="rounded-2xl border border-stone-200/90 bg-white shadow-[0_1px_3px_rgba(28,25,23,0.04)] dark:border-white/[0.08] dark:bg-[#181b21]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 px-6 py-5 sm:px-8 dark:border-white/[0.07]">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="font-editorial text-xl font-semibold text-stone-900 dark:text-white">
                {passage.title}
              </h3>
              {passage.bookRef && (
                <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
                  {passage.bookRef}
                </span>
              )}
            </div>
            {passage.subtitle && (
              <p className="mt-1 text-sm text-stone-600 dark:text-stone-300">{passage.subtitle}</p>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1 text-xs text-stone-500 sm:inline-flex dark:text-stone-400">
              <Highlighter className="h-3.5 w-3.5" />
              Đánh dấu đoạn
            </span>
            <div className="inline-flex rounded-lg border border-stone-200 bg-[#faf8f5] p-0.5 text-xs dark:border-white/10 dark:bg-[#14171c]">
              {(['base', 'lg', 'xl'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontSize(sz)}
                  className={`rounded-md px-2.5 py-1 font-medium ${
                    fontSize === sz
                      ? 'bg-stone-900 text-white dark:bg-white dark:text-stone-900'
                      : 'text-stone-600 dark:text-stone-300'
                  }`}
                >
                  {sz === 'base' ? 'A-' : sz === 'lg' ? 'A' : 'A+'}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPassageCollapsed((c) => !c)}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-[#faf8f5] px-2.5 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-100 dark:border-white/10 dark:bg-[#14171c] dark:text-stone-200"
              title={passageCollapsed ? 'Mở bài đọc' : 'Thu gọn bài đọc'}
            >
              <span>{passageCollapsed ? 'Mở bài đọc' : 'Thu gọn'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  passageCollapsed ? '-rotate-90' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {!passageCollapsed && (
          <div className="animate-fade-up space-y-6 p-5 sm:p-8">
          {passage.paragraphs.map((para, pIdx) => {
            const hKey = `${passage.id}-p-${pIdx}`;
            const isHighlighted = Boolean(highlightedSentences[hKey]);
            return (
              <div
                key={pIdx}
                className={`rounded-xl border p-5 transition ${
                  isHighlighted
                    ? 'border-amber-300 bg-amber-50/70 dark:border-amber-500/40 dark:bg-amber-950/30'
                    : 'border-stone-100 bg-[#faf8f5] dark:border-white/[0.06] dark:bg-[#14171c]'
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  {para.label ? (
                    <span className="font-mono text-xs font-semibold tracking-wider text-[#1e3a5f] uppercase dark:text-teal-300">
                      {para.label}
                    </span>
                  ) : (
                    <span className="font-mono text-xs font-medium text-stone-500 dark:text-stone-400">
                      Đoạn {pIdx + 1}
                    </span>
                  )}
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onSpeak(para.text)}
                      title="Đọc thành tiếng đoạn này"
                      className="rounded-lg p-1.5 text-stone-500 hover:bg-white hover:text-[#1e3a5f] dark:text-stone-400 dark:hover:bg-white/[0.08] dark:hover:text-teal-300"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setHighlightedSentences((prev) => ({ ...prev, [hKey]: !prev[hKey] }))
                      }
                      title="Highlight đoạn chứa bằng chứng"
                      className={`rounded-lg p-1.5 transition ${
                        isHighlighted
                          ? 'bg-amber-200 text-amber-900 dark:bg-amber-500/30 dark:text-amber-200'
                          : 'text-stone-500 hover:bg-white hover:text-amber-700 dark:text-stone-400 dark:hover:bg-white/[0.08]'
                      }`}
                    >
                      <Highlighter className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p
                  className={`reading-prose whitespace-pre-line text-stone-900 dark:text-stone-100 ${textSizeClass}`}
                >
                  {para.text}
                </p>

                {para.keyVocab && para.keyVocab.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-stone-200/80 pt-3 dark:border-white/[0.08]">
                    {para.keyVocab.map((kv, kIdx) => {
                      const vKey = `${passage.id}-${pIdx}-${kIdx}`;
                      const showMeaning = showVi || Boolean(revealedVocab[vKey]);
                      return (
                        <button
                          key={kIdx}
                          type="button"
                          onClick={() => {
                            onSpeak(kv.word);
                            setRevealedVocab((p) => ({ ...p, [vKey]: !p[vKey] }));
                          }}
                          title="Nhấn để nghe phát âm & xem nghĩa Việt"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1 text-xs transition hover:border-[#1e3a5f] dark:border-white/10 dark:bg-[#181b21] dark:hover:border-teal-400"
                        >
                          <strong className="font-semibold text-[#1e3a5f] dark:text-teal-300">
                            {kv.word}
                          </strong>
                          <ViSlot inline show={showMeaning} className="text-stone-700 dark:text-stone-200">
                            <span className="mr-1 text-stone-400">:</span>
                            {kv.meaningVi}
                          </ViSlot>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
          </div>
        )}
      </article>

      {/* Reading Exercises */}
      <div className="space-y-5">
        {passage.exercises.map((ex) => (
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
