import { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Languages,
  Layers,
  LayoutGrid,
  MessageCircle,
  Volume2,
} from 'lucide-react';
import type { ExerciseDraft, UnitData, UserProgress, VocabMastery } from '../../types/curriculum';
import { useTranslation } from '../../context/TranslationContext';
import { ExerciseEngine } from '../ExerciseEngine';
import { FlashcardDeck } from '../FlashcardDeck';
import { ViSlot } from '../ViSlot';

interface Props {
  unit: UnitData;
  progress: UserProgress;
  onSetVocabMastery: (id: string, status: VocabMastery) => void;
  onToggleBookmark: (id: string) => void;
  onRecordScore: (id: string, score: number, total: number) => void;
  onSaveExerciseDraft: (id: string, draft: ExerciseDraft | null) => void;
  onSpeak: (text: string) => void;
}

export function VocabTab({
  unit,
  progress,
  onSetVocabMastery,
  onToggleBookmark,
  onRecordScore,
  onSaveExerciseDraft,
  onSpeak,
}: Props) {
  const { showVi } = useTranslation();
  const [viewMode, setViewMode] = useState<'flashcard' | 'list'>('flashcard');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [peekedIds, setPeekedIds] = useState<Record<string, boolean>>({});

  const categories = useMemo(
    () => ['ALL', ...Array.from(new Set(unit.leadIn.vocab.map((v) => v.category)))],
    [unit],
  );

  const filteredVocab = useMemo(
    () =>
      selectedCategory === 'ALL'
        ? unit.leadIn.vocab
        : unit.leadIn.vocab.filter((v) => v.category === selectedCategory),
    [unit, selectedCategory],
  );

  const masteredCount = unit.leadIn.vocab.filter(
    (v) => progress.vocabMastery[v.id] === 'mastered',
  ).length;

  return (
    <div className="space-y-7">
      {/* Warm-up Lead-in */}
      <div className="rounded-2xl border border-stone-200/90 border-l-4 border-l-[#1e3a5f] bg-white p-6 dark:border-white/[0.08] dark:border-l-teal-400 dark:bg-[#181b21]">
        <div className="flex items-start gap-3">
          <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#1e3a5f] dark:text-teal-400" />
          <div className="space-y-2">
            <span className="text-xs font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
              Lead-in Warm-up (Khởi động)
            </span>
            <p className="font-editorial text-lg font-semibold text-stone-900 dark:text-white">
              {unit.leadIn.warmUpQuestionEn}
            </p>
            <ViSlot show={showVi} className="text-sm text-stone-600 dark:text-stone-300">
              {unit.leadIn.warmUpQuestionVi}
            </ViSlot>
            {unit.leadIn.discussionPoints.length > 0 && (
              <ul className="mt-2 space-y-1 pt-1 text-sm text-stone-700 dark:text-stone-300">
                {unit.leadIn.discussionPoints.map((pt, i) => (
                  <li key={i}>• {pt}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Vocab Header & View Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-editorial text-xl font-semibold text-stone-900 dark:text-white">
            Từ vựng trọng tâm ({unit.leadIn.vocab.length} từ)
          </h2>
          <p className="mt-0.5 text-sm text-stone-600 dark:text-stone-300">
            Đã thuộc {masteredCount}/{unit.leadIn.vocab.length} từ · Bấm biểu tượng loa để nghe phát âm UK
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-stone-200 bg-white p-1 dark:border-white/10 dark:bg-[#181b21]">
          <button
            type="button"
            onClick={() => setViewMode('flashcard')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
              viewMode === 'flashcard'
                ? 'bg-[#1e3a5f] text-white dark:bg-teal-600'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-300'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Flashcard 3D
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
              viewMode === 'list'
                ? 'bg-[#1e3a5f] text-white dark:bg-teal-600'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-300'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Danh sách
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
              selectedCategory === cat
                ? 'border-stone-900 bg-stone-900 text-white dark:border-white dark:bg-white dark:text-stone-900'
                : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300 dark:border-white/10 dark:bg-[#181b21] dark:text-stone-300'
            }`}
          >
            {cat === 'ALL' ? `Tất cả (${unit.leadIn.vocab.length})` : cat}
          </button>
        ))}
      </div>

      {/* Vocab Content */}
      {viewMode === 'flashcard' ? (
        <FlashcardDeck
          items={filteredVocab}
          masteryMap={progress.vocabMastery}
          onSetMastery={onSetVocabMastery}
          onSpeak={onSpeak}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {filteredVocab.map((v) => {
            const mastery = progress.vocabMastery[v.id] || 'new';
            const bookmarked = progress.bookmarks.includes(`vocab:${v.id}`);
            return (
              <div
                key={v.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                  mastery === 'mastered'
                    ? 'border-teal-200 bg-teal-50/30 dark:border-teal-500/30 dark:bg-teal-950/15'
                    : 'border-stone-200/90 bg-white dark:border-white/[0.08] dark:bg-[#181b21]'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h3 className="text-base font-semibold text-stone-900 dark:text-white">
                          {v.word}
                        </h3>
                        <span className="text-xs text-stone-500 italic dark:text-stone-400">
                          ({v.partOfSpeech})
                        </span>
                      </div>
                      <p className="mt-0.5 font-mono text-xs text-stone-500 dark:text-stone-400">
                        {v.phonetic}
                      </p>
                    </div>

                    <div className="flex items-center gap-1">
                      {!showVi && (
                        <button
                          type="button"
                          onClick={() =>
                            setPeekedIds((p) => ({ ...p, [v.id]: !p[v.id] }))
                          }
                          title={peekedIds[v.id] ? 'Ẩn dịch tiếng Việt' : 'Xem dịch tiếng Việt'}
                          className={`rounded-lg p-1.5 transition ${
                            peekedIds[v.id]
                              ? 'bg-teal-50 text-teal-700 dark:bg-teal-500/20 dark:text-teal-300'
                              : 'text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-white/[0.08]'
                          }`}
                        >
                          <Languages className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onSpeak(v.word)}
                        title="Nghe phát âm"
                        className="rounded-lg p-1.5 text-stone-500 transition hover:bg-stone-100 hover:text-[#1e3a5f] dark:text-stone-400 dark:hover:bg-white/[0.08] dark:hover:text-teal-300"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(`vocab:${v.id}`)}
                        title="Đánh dấu từ này"
                        className={`rounded-lg p-1.5 transition ${
                          bookmarked
                            ? 'text-amber-500'
                            : 'text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-white/[0.08]'
                        }`}
                      >
                        <Bookmark className="h-4 w-4" fill={bookmarked ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-stone-700 dark:text-stone-200">
                      {v.meaningEn}
                    </p>
                    <ViSlot
                      show={showVi || Boolean(peekedIds[v.id])}
                      className="mt-1 text-[15px] font-semibold text-[#1e3a5f] dark:text-teal-300"
                    >
                      {v.meaningVi}
                    </ViSlot>
                  </div>

                  <div className="rounded-xl bg-[#faf8f5] p-3.5 text-sm dark:bg-[#13161b]">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium leading-relaxed text-stone-800 dark:text-stone-100">
                        {v.example}
                      </p>
                      <button
                        type="button"
                        onClick={() => onSpeak(v.example)}
                        className="mt-0.5 shrink-0 text-stone-400 hover:text-[#1e3a5f] dark:hover:text-teal-300"
                        title="Nghe ví dụ"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                    <ViSlot
                      show={showVi || Boolean(peekedIds[v.id])}
                      className="mt-1 text-stone-600 dark:text-stone-400"
                    >
                      {v.exampleVi}
                    </ViSlot>
                  </div>

                  {v.collocation && (
                    <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                      <span className="font-semibold text-stone-800 dark:text-stone-100">
                        Collocation:
                      </span>{' '}
                      {v.collocation}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 dark:border-white/[0.06]">
                  <span className="text-xs text-stone-500 dark:text-stone-400">{v.category}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onSetVocabMastery(v.id, 'learning')}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                        mastery === 'learning'
                          ? 'bg-amber-50 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200'
                          : 'text-stone-500 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-white/[0.06]'
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5" />
                      Ôn lại
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSetVocabMastery(v.id, mastery === 'mastered' ? 'new' : 'mastered')
                      }
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                        mastery === 'mastered'
                          ? 'bg-teal-700 text-white dark:bg-teal-600'
                          : 'text-stone-500 hover:bg-teal-50 hover:text-teal-800 dark:text-stone-400 dark:hover:bg-teal-500/15 dark:hover:text-teal-300'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Đã thuộc
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Vocab Exercises */}
      {unit.leadIn.exercises.length > 0 && (
        <div className="space-y-5 pt-4">
          <h2 className="font-editorial text-xl font-semibold text-stone-900 dark:text-white">
            Bài tập thực hành Từ vựng
          </h2>
          {unit.leadIn.exercises.map((ex) => (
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
      )}
    </div>
  );
}
