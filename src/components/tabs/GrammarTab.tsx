import { useState } from 'react';
import { AlertTriangle, CheckCircle2, ChevronDown, GraduationCap, Lightbulb, Volume2 } from 'lucide-react';
import type { ExerciseDraft, UnitData, UserProgress } from '../../types/curriculum';
import { useTranslation } from '../../context/TranslationContext';
import { ExerciseEngine } from '../ExerciseEngine';
import { ViSlot } from '../ViSlot';

interface Props {
  unit: UnitData;
  progress: UserProgress;
  onRecordScore: (id: string, score: number, total: number) => void;
  onSaveExerciseDraft: (id: string, draft: ExerciseDraft | null) => void;
  onSpeak: (text: string) => void;
}

export function GrammarTab({
  unit,
  progress,
  onRecordScore,
  onSaveExerciseDraft,
  onSpeak,
}: Props) {
  const { showVi } = useTranslation();
  const [collapsedMap, setCollapsedMap] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-8">
      <div className="space-y-6">
        {unit.grammar.points.map((gp, idx) => {
          const isCollapsed = Boolean(collapsedMap[gp.id]);
          return (
          <section
            key={gp.id}
            className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-[0_1px_2px_rgba(28,25,23,0.03)] dark:border-white/[0.08] dark:bg-[#181b21]"
          >
            {/* Collapsible Header */}
            <button
              type="button"
              onClick={() => setCollapsedMap((p) => ({ ...p, [gp.id]: !p[gp.id] }))}
              className="flex w-full items-start justify-between gap-3 border-b border-stone-100 px-5 py-5 text-left transition hover:bg-[#faf8f5]/70 sm:px-6 dark:border-white/[0.07] dark:hover:bg-white/[0.02]"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1e3a5f] font-mono text-xs font-semibold text-white dark:bg-teal-600">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="font-editorial text-lg font-semibold text-stone-900 sm:text-xl dark:text-white">
                      {gp.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-teal-700 dark:text-teal-400">
                      {gp.titleVi}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-stone-700 dark:text-stone-300">
                  {gp.summaryVi}
                </p>
              </div>
              <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-stone-400">
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isCollapsed ? '-rotate-90' : ''
                  }`}
                />
              </span>
            </button>

            {!isCollapsed && (
            <div className="animate-fade-up space-y-6 p-5 sm:p-6">
              {/* Formulas */}
              {gp.formula && gp.formula.length > 0 && (
                <div className="rounded-xl border border-stone-200/80 bg-[#faf8f5] p-5 dark:border-white/[0.08] dark:bg-[#14171c]">
                  <p className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-stone-600 uppercase dark:text-stone-300">
                    <GraduationCap className="h-4 w-4 text-[#1e3a5f] dark:text-teal-400" />
                    Công thức cốt lõi
                  </p>
                  <div className="space-y-2">
                    {gp.formula.map((f, fIdx) => (
                      <div
                        key={fIdx}
                        className="rounded-lg border border-stone-200/70 bg-white px-4 py-2.5 font-mono text-sm font-medium text-stone-900 dark:border-white/[0.08] dark:bg-[#181b21] dark:text-teal-200"
                      >
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Usage Rules */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
                  Cách dùng &amp; Ví dụ minh họa
                </h4>
                <div className="grid gap-3.5 sm:grid-cols-2">
                  {gp.usage.map((u, uIdx) => (
                    <div
                      key={uIdx}
                      className="rounded-xl border border-stone-200/80 bg-[#faf8f5] p-4 dark:border-white/[0.07] dark:bg-[#14171c]"
                    >
                      <p className="text-sm font-semibold text-stone-900 dark:text-white">
                        {u.ruleVi}
                      </p>
                      <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">{u.rule}</p>
                      <div className="mt-3 flex items-start justify-between gap-2 rounded-lg border border-stone-200/70 bg-white p-3 dark:border-white/[0.07] dark:bg-[#181b21]">
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-[#1e3a5f] dark:text-teal-300">
                            {u.example}
                          </p>
                          <ViSlot show={showVi} className="text-xs text-stone-600 dark:text-stone-300">
                            → {u.exampleVi}
                          </ViSlot>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSpeak(u.example)}
                          className="shrink-0 rounded-md p-1 text-stone-400 hover:bg-stone-100 hover:text-[#1e3a5f] dark:hover:bg-white/[0.08] dark:hover:text-teal-300"
                          title="Nghe ví dụ"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Grammar Table */}
              {gp.table && (
                <div className="overflow-x-auto rounded-xl border border-stone-200 dark:border-white/10">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="bg-stone-100/90 text-stone-800 dark:bg-white/[0.06] dark:text-stone-100">
                        {gp.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="px-4 py-3 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100 dark:divide-white/[0.06]">
                      {gp.table.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="bg-white hover:bg-[#faf8f5] dark:bg-[#181b21] dark:hover:bg-white/[0.03]"
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 ${
                                cIdx === 0
                                  ? 'font-semibold text-stone-900 dark:text-white'
                                  : 'text-stone-700 dark:text-stone-200'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Common Mistakes */}
              {gp.commonMistakes && gp.commonMistakes.length > 0 && (
                <div className="rounded-xl border border-rose-200/80 border-l-4 border-l-rose-500 bg-rose-50/40 p-5 dark:border-rose-500/25 dark:border-l-rose-400 dark:bg-rose-950/20">
                  <p className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-rose-800 uppercase dark:text-rose-300">
                    <AlertTriangle className="h-4 w-4" />
                    Lỗi sai hay gặp của người học Việt Nam
                  </p>
                  <div className="space-y-3">
                    {gp.commonMistakes.map((m, mIdx) => (
                      <div
                        key={mIdx}
                        className="rounded-lg border border-rose-100 bg-white p-3.5 text-sm dark:border-white/[0.07] dark:bg-[#181b21]"
                      >
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                          <span className="font-medium text-rose-700 line-through dark:text-rose-400">
                            ✗ {m.wrong}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-semibold text-teal-800 dark:text-teal-300">
                            <CheckCircle2 className="h-4 w-4" />
                            {m.right}
                          </span>
                        </div>
                        <p className="mt-1.5 leading-relaxed text-stone-700 dark:text-stone-300">
                          {m.whyVi}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Pro Tip */}
              {gp.proTipVi && (
                <div className="flex items-start gap-3 rounded-xl border border-amber-200/80 bg-amber-50/60 p-4 text-sm leading-relaxed text-stone-800 dark:border-amber-500/25 dark:bg-amber-950/20 dark:text-amber-100">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <p>
                    <strong className="font-semibold">Mẹo ghi nhớ nhanh:</strong> {gp.proTipVi}
                  </p>
                </div>
              )}
            </div>
            )}
          </section>
          );
        })}
      </div>

      {/* Grammar Exercises */}
      {unit.grammar.exercises.length > 0 && (
        <div className="space-y-5 pt-2">
          <h2 className="font-editorial text-xl font-semibold text-stone-900 dark:text-white">
            Bài tập thực hành Ngữ pháp
          </h2>
          {unit.grammar.exercises.map((ex) => (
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
