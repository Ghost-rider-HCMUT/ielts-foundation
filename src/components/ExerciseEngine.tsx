import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Sparkles,
  HelpCircle,
  Eye,
  BookOpen,
  Languages,
} from 'lucide-react';
import type { ExerciseDraft, ExerciseItem, ExerciseSet } from '../types/curriculum';
import { useTranslation } from '../context/TranslationContext';
import { isFillAnswerCorrect, isSentenceMatch, normalizeAnswer } from '../utils/answerMatch';
import { ViSlot } from './ViSlot';

interface Props {
  exerciseSet: ExerciseSet;
  savedScore?: { score: number; total: number };
  savedDraft?: ExerciseDraft;
  onSaveDraft?: (exerciseSetId: string, draft: ExerciseDraft | null) => void;
  onComplete: (exerciseSetId: string, score: number, total: number) => void;
}

function deterministicShuffle<T>(arr: T[], seedStr: string): T[] {
  const copy = [...arr];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function ExerciseEngine({
  exerciseSet,
  savedScore,
  savedDraft,
  onSaveDraft,
  onComplete,
}: Props) {
  const { showVi } = useTranslation();
  const [localVi, setLocalVi] = useState(false);
  const effectiveVi = showVi || localVi;

  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>(
    () => savedDraft?.mcq || {},
  );
  const [fillAnswers, setFillAnswers] = useState<Record<string, string>>(
    () => savedDraft?.fill || {},
  );
  const [tfngAnswers, setTfngAnswers] = useState<Record<string, string>>(
    () => savedDraft?.tfng || {},
  );
  const [matchAnswers, setMatchAnswers] = useState<Record<string, Record<number, string>>>(
    () => savedDraft?.match || {},
  );
  const [reorderAnswers, setReorderAnswers] = useState<Record<string, number[]>>(
    () => savedDraft?.reorder || {},
  );
  const [checked, setChecked] = useState<boolean>(() => Boolean(savedDraft?.checked));
  const [showHints, setShowHints] = useState<Record<string, boolean>>({});

  // Sync draft state upward (persists to device automatically in Installed App mode)
  useEffect(() => {
    if (!onSaveDraft) return;
    const hasAny =
      checked ||
      Object.keys(mcqAnswers).length > 0 ||
      Object.values(fillAnswers).some((v) => v.length > 0) ||
      Object.keys(tfngAnswers).length > 0 ||
      Object.keys(matchAnswers).length > 0 ||
      Object.keys(reorderAnswers).length > 0;
    if (!hasAny) return;
    onSaveDraft(exerciseSet.id, {
      mcq: mcqAnswers,
      fill: fillAnswers,
      tfng: tfngAnswers,
      match: matchAnswers,
      reorder: reorderAnswers,
      checked,
    });
  }, [
    exerciseSet.id,
    mcqAnswers,
    fillAnswers,
    tfngAnswers,
    matchAnswers,
    reorderAnswers,
    checked,
    onSaveDraft,
  ]);

  const shuffledMatchRights = useMemo(() => {
    const map: Record<string, string[]> = {};
    for (const item of exerciseSet.items) {
      if (item.type === 'match') {
        map[item.id] = deterministicShuffle(
          item.pairs.map((p) => p.right),
          item.id,
        );
      }
    }
    return map;
  }, [exerciseSet]);

  const isItemCorrect = (item: ExerciseItem): boolean => {
    switch (item.type) {
      case 'mcq':
        return mcqAnswers[item.id] === item.answer;
      case 'fill':
        return isFillAnswerCorrect(fillAnswers[item.id] || '', item.acceptedAnswers);
      case 'tfng':
        return tfngAnswers[item.id] === item.answer;
      case 'match': {
        const userMap = matchAnswers[item.id] || {};
        return item.pairs.every((pair, idx) => userMap[idx] === pair.right);
      }
      case 'reorder': {
        const selectedIndices = reorderAnswers[item.id] || [];
        const built = selectedIndices.map((idx) => item.words[idx]).join(' ');
        return isSentenceMatch(built, item.correctSentence);
      }
    }
  };

  const results = useMemo(() => {
    if (!checked) return null;
    let score = 0;
    const perItem: Record<string, boolean> = {};
    for (const item of exerciseSet.items) {
      const ok = isItemCorrect(item);
      perItem[item.id] = ok;
      if (ok) score += 1;
    }
    return { score, total: exerciseSet.items.length, perItem };
  }, [checked, exerciseSet, mcqAnswers, fillAnswers, tfngAnswers, matchAnswers, reorderAnswers]);

  const handleCheck = () => {
    let score = 0;
    for (const item of exerciseSet.items) {
      if (isItemCorrect(item)) score += 1;
    }
    setChecked(true);
    onComplete(exerciseSet.id, score, exerciseSet.items.length);
  };

  const handleReset = () => {
    setMcqAnswers({});
    setFillAnswers({});
    setTfngAnswers({});
    setMatchAnswers({});
    setReorderAnswers({});
    setChecked(false);
    setShowHints({});
    onSaveDraft?.(exerciseSet.id, null);
  };

  const handleRevealAll = () => {
    const nextMcq: Record<string, number> = {};
    const nextFill: Record<string, string> = {};
    const nextTfng: Record<string, string> = {};
    const nextMatch: Record<string, Record<number, string>> = {};
    const nextReorder: Record<string, number[]> = {};

    for (const item of exerciseSet.items) {
      if (item.type === 'mcq') nextMcq[item.id] = item.answer;
      if (item.type === 'fill') nextFill[item.id] = item.acceptedAnswers[0] || '';
      if (item.type === 'tfng') nextTfng[item.id] = item.answer;
      if (item.type === 'match') {
        const m: Record<number, string> = {};
        item.pairs.forEach((p, idx) => {
          m[idx] = p.right;
        });
        nextMatch[item.id] = m;
      }
      if (item.type === 'reorder') {
        const targetWords = item.correctSentence.split(/\s+/);
        const used = new Set<number>();
        const indices: number[] = [];
        for (const tw of targetWords) {
          const normTw = normalizeAnswer(tw);
          const idx = item.words.findIndex(
            (w, i) => !used.has(i) && normalizeAnswer(w) === normTw,
          );
          if (idx >= 0) {
            used.add(idx);
            indices.push(idx);
          }
        }
        nextReorder[item.id] = indices;
      }
    }

    setMcqAnswers(nextMcq);
    setFillAnswers(nextFill);
    setTfngAnswers(nextTfng);
    setMatchAnswers(nextMatch);
    setReorderAnswers(nextReorder);
    setChecked(true);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-[0_1px_2px_rgba(28,25,23,0.03)] dark:border-white/[0.08] dark:bg-[#181b21]">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-100 px-5 py-5 sm:px-6 dark:border-white/[0.07]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h4 className="font-editorial text-lg font-semibold text-stone-900 dark:text-white">
              {exerciseSet.title}
            </h4>
            {exerciseSet.bookRef && (
              <span className="inline-flex items-center gap-1 font-mono text-xs text-stone-500 dark:text-stone-400">
                <BookOpen className="h-3.5 w-3.5" />
                {exerciseSet.bookRef}
              </span>
            )}
          </div>
          <ViSlot show={effectiveVi} className="text-sm font-medium text-teal-700 dark:text-teal-400">
            {exerciseSet.titleVi}
          </ViSlot>
          <p className="pt-0.5 text-sm leading-relaxed text-stone-700 dark:text-stone-200">
            {exerciseSet.instruction}
          </p>
          {exerciseSet.instructionVi && (
            <ViSlot show={effectiveVi} className="text-sm text-stone-500 dark:text-stone-400">
              {exerciseSet.instructionVi}
            </ViSlot>
          )}
        </div>
        <div className="flex items-center gap-2">
          {!showVi && (
            <button
              type="button"
              onClick={() => setLocalVi((v) => !v)}
              className={`inline-flex min-w-[88px] items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition active:scale-95 ${
                localVi
                  ? 'border-teal-300 bg-teal-50 text-teal-800 dark:border-teal-500/40 dark:bg-teal-500/15 dark:text-teal-300'
                  : 'border-stone-200 bg-[#faf8f5] text-stone-600 hover:bg-stone-100 dark:border-white/10 dark:bg-[#14171c] dark:text-stone-300'
              }`}
              title="Bật/tắt dịch tiếng Việt cho bài tập này"
            >
              <Languages className="h-3.5 w-3.5" />
              <span>{localVi ? 'Ẩn dịch' : 'Dịch đề'}</span>
            </button>
          )}
          {savedScore && (
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800 dark:bg-teal-500/15 dark:text-teal-300">
              <Sparkles className="h-3.5 w-3.5" />
              {savedScore.score}/{savedScore.total}
            </div>
          )}
        </div>
      </div>

      {/* Optional Word Bank */}
      {exerciseSet.wordBank && exerciseSet.wordBank.length > 0 && (
        <div className="border-b border-stone-100 bg-[#faf8f5] px-6 py-4 dark:border-white/[0.07] dark:bg-[#14171c]">
          <p className="mb-2 text-xs font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
            Word Bank (Từ gợi ý)
          </p>
          <div className="flex flex-wrap gap-2">
            {exerciseSet.wordBank.map((w, i) => (
              <span
                key={`${w}-${i}`}
                className="rounded-lg border border-stone-200 bg-white px-3 py-1 text-sm font-medium text-stone-800 dark:border-white/10 dark:bg-[#181b21] dark:text-stone-200"
              >
                {w}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Exercise Items */}
      <div className="divide-y divide-stone-100 px-6 py-2 dark:divide-white/[0.06]">
        {exerciseSet.items.map((item, idx) => {
          const itemOk = results?.perItem[item.id];
          return (
            <div key={item.id} className="py-5">
              <div className="flex items-start gap-3.5">
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold ${
                    !checked
                      ? 'bg-stone-100 text-stone-700 dark:bg-white/[0.08] dark:text-stone-200'
                      : itemOk
                        ? 'bg-teal-100 text-teal-800 dark:bg-teal-500/20 dark:text-teal-300'
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-300'
                  }`}
                >
                  {idx + 1}
                </span>

                <div className="min-w-0 flex-1 space-y-3">
                  {/* MCQ */}
                  {item.type === 'mcq' && (
                    <>
                      <div>
                        <p className="text-[15px] font-medium leading-relaxed text-stone-900 dark:text-stone-100">
                          {item.prompt}
                        </p>
                        {item.promptVi && (
                          <ViSlot
                            show={effectiveVi}
                            className="mt-0.5 text-sm text-stone-500 dark:text-stone-400"
                          >
                            {item.promptVi}
                          </ViSlot>
                        )}
                      </div>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {item.options.map((opt, oIdx) => {
                          const selected = mcqAnswers[item.id] === oIdx;
                          const isAnswer = oIdx === item.answer;
                          let style =
                            'border-stone-200 bg-white text-stone-800 hover:border-stone-400 hover:bg-stone-50 dark:border-white/10 dark:bg-[#14171c] dark:text-stone-200 dark:hover:border-white/25';
                          if (!checked && selected) {
                            style =
                              'border-[#1e3a5f] bg-[#f0f4f8] text-[#1e3a5f] ring-1 ring-[#1e3a5f]/25 dark:border-teal-400 dark:bg-teal-500/15 dark:text-teal-200';
                          } else if (checked && isAnswer) {
                            style =
                              'border-teal-600 bg-teal-50 text-teal-950 dark:border-teal-500 dark:bg-teal-500/15 dark:text-teal-200';
                          } else if (checked && selected && !isAnswer) {
                            style =
                              'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-500/15 dark:text-rose-200';
                          }
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() => {
                                if (!checked) setMcqAnswers((p) => ({ ...p, [item.id]: oIdx }));
                              }}
                              className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${style}`}
                            >
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-stone-100 font-mono text-xs font-semibold text-stone-700 dark:bg-white/[0.08] dark:text-stone-200">
                                {String.fromCharCode(65 + oIdx)}
                              </span>
                              <span className="flex-1 leading-snug">{opt}</span>
                              {checked && isAnswer && (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                              )}
                              {checked && selected && !isAnswer && (
                                <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {/* FILL IN THE BLANK */}
                  {item.type === 'fill' && (
                    <>
                      <div>
                        <p className="text-[15px] font-medium leading-relaxed text-stone-900 dark:text-stone-100">
                          {item.prompt}
                        </p>
                        {item.promptVi && (
                          <ViSlot
                            show={effectiveVi}
                            className="mt-0.5 text-sm text-stone-500 dark:text-stone-400"
                          >
                            {item.promptVi}
                          </ViSlot>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <input
                          type="text"
                          value={fillAnswers[item.id] || ''}
                          disabled={checked}
                          onChange={(e) =>
                            setFillAnswers((p) => ({ ...p, [item.id]: e.target.value }))
                          }
                          placeholder="Nhập đáp án của bạn..."
                          className={`w-full max-w-md rounded-xl border px-4 py-2.5 text-sm outline-none transition ${
                            !checked
                              ? 'border-stone-300 bg-[#faf8f5] text-stone-900 focus:border-[#1e3a5f] focus:bg-white focus:ring-2 focus:ring-[#1e3a5f]/15 dark:border-white/15 dark:bg-[#121418] dark:text-white dark:focus:border-teal-400'
                              : itemOk
                                ? 'border-teal-600 bg-teal-50 text-teal-950 dark:border-teal-500 dark:bg-teal-500/15 dark:text-teal-200'
                                : 'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-500 dark:bg-rose-500/15 dark:text-rose-200'
                          }`}
                        />
                        {item.hint && !checked && (
                          <button
                            type="button"
                            onClick={() =>
                              setShowHints((p) => ({ ...p, [item.id]: !p[item.id] }))
                            }
                            className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-white/[0.06]"
                          >
                            <HelpCircle className="h-3.5 w-3.5" />
                            Gợi ý
                          </button>
                        )}
                      </div>
                      {showHints[item.id] && item.hint && !checked && (
                        <p className="text-sm text-amber-800 dark:text-amber-300">
                          Gợi ý: {item.hint}
                        </p>
                      )}
                      {checked && !itemOk && (
                        <p className="text-sm font-medium text-teal-800 dark:text-teal-300">
                          Đáp án đúng:{' '}
                          <span className="font-mono font-semibold">
                            {item.acceptedAnswers.join(' / ')}
                          </span>
                        </p>
                      )}
                    </>
                  )}

                  {/* TRUE / FALSE / NOT GIVEN */}
                  {item.type === 'tfng' && (
                    <>
                      <p className="text-[15px] font-medium leading-relaxed text-stone-900 dark:text-stone-100">
                        {item.prompt}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {item.options.map((opt) => {
                          const selected = tfngAnswers[item.id] === opt;
                          const isAnswer = opt === item.answer;
                          let style =
                            'border-stone-200 bg-white text-stone-700 hover:border-stone-400 dark:border-white/10 dark:bg-[#14171c] dark:text-stone-200';
                          if (!checked && selected) {
                            style =
                              'border-[#1e3a5f] bg-[#1e3a5f] text-white dark:border-teal-500 dark:bg-teal-600';
                          } else if (checked && isAnswer) {
                            style = 'border-teal-600 bg-teal-700 text-white';
                          } else if (checked && selected && !isAnswer) {
                            style = 'border-rose-600 bg-rose-600 text-white';
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                if (!checked) setTfngAnswers((p) => ({ ...p, [item.id]: opt }));
                              }}
                              className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${style}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {/* MATCHING PAIRS */}
                  {item.type === 'match' && (
                    <>
                      <div>
                        <p className="text-[15px] font-medium text-stone-900 dark:text-stone-100">
                          {item.prompt}
                        </p>
                        {item.promptVi && (
                          <ViSlot
                            show={effectiveVi}
                            className="mt-0.5 text-sm text-stone-500 dark:text-stone-400"
                          >
                            {item.promptVi}
                          </ViSlot>
                        )}
                      </div>
                      <div className="space-y-2.5">
                        {item.pairs.map((pair, pIdx) => {
                          const chosen = (matchAnswers[item.id] || {})[pIdx] || '';
                          const pairOk = chosen === pair.right;
                          return (
                            <div
                              key={pIdx}
                              className="grid items-center gap-3 rounded-xl border border-stone-200/80 bg-[#faf8f5] p-3 sm:grid-cols-2 dark:border-white/[0.08] dark:bg-[#14171c]"
                            >
                              <div className="text-sm font-medium text-stone-900 dark:text-stone-100">
                                {pair.left}
                              </div>
                              <div className="space-y-1">
                                <select
                                  disabled={checked}
                                  value={chosen}
                                  onChange={(e) =>
                                    setMatchAnswers((prev) => ({
                                      ...prev,
                                      [item.id]: {
                                        ...(prev[item.id] || {}),
                                        [pIdx]: e.target.value,
                                      },
                                    }))
                                  }
                                  className={`w-full rounded-lg border px-3 py-2 text-sm outline-none ${
                                    !checked
                                      ? 'border-stone-300 bg-white text-stone-900 dark:border-white/15 dark:bg-[#181b21] dark:text-stone-100'
                                      : pairOk
                                        ? 'border-teal-600 bg-teal-50 text-teal-950 dark:bg-teal-500/20 dark:text-teal-200'
                                        : 'border-rose-400 bg-rose-50 text-rose-950 dark:bg-rose-500/20 dark:text-rose-200'
                                  }`}
                                >
                                  <option value="">-- Chọn đáp án khớp --</option>
                                  {(shuffledMatchRights[item.id] || []).map((r, rIdx) => (
                                    <option key={rIdx} value={r}>
                                      {r}
                                    </option>
                                  ))}
                                </select>
                                {checked && !pairOk && (
                                  <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                                    Đúng: {pair.right}
                                  </p>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  )}

                  {/* REORDER WORDS */}
                  {item.type === 'reorder' && (
                    <>
                      <p className="text-[15px] font-medium text-stone-900 dark:text-stone-100">
                        {item.prompt}
                      </p>
                      <div
                        className={`flex min-h-[48px] flex-wrap items-center gap-2 rounded-xl border p-3 ${
                          !checked
                            ? 'border-dashed border-stone-300 bg-[#faf8f5] dark:border-white/15 dark:bg-[#14171c]'
                            : itemOk
                              ? 'border-teal-500 bg-teal-50/60 dark:bg-teal-500/10'
                              : 'border-rose-400 bg-rose-50/60 dark:bg-rose-500/10'
                        }`}
                      >
                        {(reorderAnswers[item.id] || []).length === 0 ? (
                          <span className="text-sm text-stone-400">
                            Nhấn vào các từ bên dưới theo đúng thứ tự...
                          </span>
                        ) : (
                          (reorderAnswers[item.id] || []).map((wIdx, pos) => (
                            <button
                              key={`${wIdx}-${pos}`}
                              type="button"
                              disabled={checked}
                              onClick={() =>
                                setReorderAnswers((prev) => ({
                                  ...prev,
                                  [item.id]: (prev[item.id] || []).filter((_, i) => i !== pos),
                                }))
                              }
                              className="rounded-lg bg-[#1e3a5f] px-3 py-1.5 text-sm font-medium text-white transition hover:bg-[#162d4b] dark:bg-teal-600"
                            >
                              {item.words[wIdx]}
                            </button>
                          ))
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {item.words.map((word, wIdx) => {
                          const used = (reorderAnswers[item.id] || []).includes(wIdx);
                          return (
                            <button
                              key={wIdx}
                              type="button"
                              disabled={used || checked}
                              onClick={() =>
                                setReorderAnswers((prev) => ({
                                  ...prev,
                                  [item.id]: [...(prev[item.id] || []), wIdx],
                                }))
                              }
                              className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
                                used
                                  ? 'border-stone-200 bg-stone-100 text-stone-400 opacity-40 dark:border-white/5 dark:bg-white/[0.04]'
                                  : 'border-stone-300 bg-white text-stone-800 hover:border-[#1e3a5f] dark:border-white/15 dark:bg-[#14171c] dark:text-stone-200'
                              }`}
                            >
                              {word}
                            </button>
                          );
                        })}
                      </div>
                      {checked && !itemOk && (
                        <p className="text-sm font-medium text-teal-800 dark:text-teal-300">
                          Câu đúng: <span className="font-semibold">{item.correctSentence}</span>
                        </p>
                      )}
                    </>
                  )}

                  {/* Explanation */}
                  {checked && (
                    <div
                      className={`rounded-xl px-4 py-3 text-sm leading-relaxed ${
                        itemOk
                          ? 'bg-teal-50/80 text-teal-950 dark:bg-teal-950/35 dark:text-teal-200'
                          : 'bg-stone-100 text-stone-800 dark:bg-white/[0.06] dark:text-stone-200'
                      }`}
                    >
                      <span className="font-semibold">Giải thích:</span> {item.explanationVi}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 bg-[#faf8f5] px-6 py-4 dark:border-white/[0.07] dark:bg-[#14171c]">
        <div className="flex items-center gap-2.5">
          {!checked ? (
            <>
              <button
                type="button"
                onClick={handleCheck}
                className="inline-flex items-center gap-2 rounded-xl bg-[#1e3a5f] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#162d4b] dark:bg-teal-600 dark:hover:bg-teal-500"
              >
                <CheckCircle2 className="h-4 w-4" />
                Kiểm tra đáp án
              </button>
              <button
                type="button"
                onClick={handleRevealAll}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-medium text-stone-700 transition hover:bg-stone-50 dark:border-white/10 dark:bg-[#181b21] dark:text-stone-200"
              >
                <Eye className="h-4 w-4" />
                Xem đáp án
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-stone-800 transition hover:bg-stone-50 dark:border-white/15 dark:bg-[#181b21] dark:text-stone-100"
            >
              <RotateCcw className="h-4 w-4" />
              Làm lại bài này
            </button>
          )}
        </div>

        {results && (
          <div
            className={`rounded-xl px-4 py-2 text-sm font-semibold ${
              results.score === results.total
                ? 'bg-teal-100 text-teal-900 dark:bg-teal-500/20 dark:text-teal-200'
                : results.score >= results.total * 0.6
                  ? 'bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200'
                  : 'bg-rose-100 text-rose-900 dark:bg-rose-500/20 dark:text-rose-200'
            }`}
          >
            Kết quả: {results.score}/{results.total} câu đúng (
            {Math.round((results.score / Math.max(1, results.total)) * 100)}%)
          </div>
        )}
      </div>
    </div>
  );
}
