import { useEffect, useState } from 'react';
import { Eye, EyeOff, Headphones, Play, Square, Volume2, Gauge } from 'lucide-react';
import type { ExerciseDraft, ScriptLine, UnitData, UserProgress } from '../../types/curriculum';
import { useTranslation } from '../../context/TranslationContext';
import { ExamTipBox } from '../ExamTipBox';
import { ExerciseEngine } from '../ExerciseEngine';
import { NorthfieldsMapVisual } from '../UnitVisuals';
import { ViSlot } from '../ViSlot';

interface Props {
  unit: UnitData;
  progress: UserProgress;
  onRecordScore: (id: string, score: number, total: number) => void;
  onSaveExerciseDraft: (id: string, draft: ExerciseDraft | null) => void;
  speech: {
    supported: boolean;
    playScript: (lines: ScriptLine[], startIndex?: number, rate?: number) => void;
    stop: () => void;
    isPlayingScript: boolean;
    activeLineIndex: number;
  };
}

export function ListeningTab({
  unit,
  progress,
  onRecordScore,
  onSaveExerciseDraft,
  speech,
}: Props) {
  const { showVi } = useTranslation();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [showScript, setShowScript] = useState(false);
  const [rate, setRate] = useState(0.95);

  const safeIdx = Math.min(selectedIdx, Math.max(0, unit.listening.sections.length - 1));
  const section = unit.listening.sections[safeIdx];

  useEffect(() => {
    speech.stop();
  }, [unit.id, safeIdx]);

  if (!section) {
    return <p className="text-sm text-stone-500">Chưa có bài nghe cho Unit này.</p>;
  }

  return (
    <div className="space-y-7">
      {unit.listening.sections.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {unit.listening.sections.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                speech.stop();
                setSelectedIdx(idx);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-medium transition ${
                safeIdx === idx
                  ? 'border-[#1e3a5f] bg-[#1e3a5f] text-white dark:border-teal-600 dark:bg-teal-600'
                  : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300 dark:border-white/10 dark:bg-[#181b21] dark:text-stone-200'
              }`}
            >
              <Headphones className="h-4 w-4" />
              Bài nghe {idx + 1}: {s.title}
            </button>
          ))}
        </div>
      )}

      {section.strategyTip && <ExamTipBox tip={section.strategyTip} />}

      {/* Clean Studio Audio Deck */}
      <div className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-[0_1px_3px_rgba(28,25,23,0.04)] dark:border-white/[0.08] dark:bg-[#181b21]">
        <div className="bg-[#1e3a5f] p-6 text-white sm:p-7 dark:bg-[#152538]">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-sky-200">
            <span className="inline-flex items-center gap-1.5">
              <Headphones className="h-4 w-4" />
              Listening Lab · Audio mô phỏng từ Script chính thức
            </span>
            {section.bookRef && <span>· {section.bookRef}</span>}
          </div>

          <h3 className="font-editorial mt-2 text-xl font-semibold text-white">{section.title}</h3>
          <ViSlot show={showVi} className="mt-0.5 text-sm text-sky-100">
            {section.titleVi}
          </ViSlot>
          <ViSlot show={showVi} className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-200">
            {section.contextVi}
          </ViSlot>

          {/* Controls */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-black/20 p-4">
            <div className="flex flex-wrap items-center gap-3">
              {!speech.isPlayingScript ? (
                <button
                  type="button"
                  disabled={!speech.supported}
                  onClick={() => speech.playScript(section.script, 0, rate)}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#1e3a5f] transition hover:bg-stone-100 disabled:opacity-50"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Phát bài nghe
                </button>
              ) : (
                <button
                  type="button"
                  onClick={speech.stop}
                  className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-400"
                >
                  <Square className="h-4 w-4 fill-current" />
                  Dừng lại
                </button>
              )}

              <div className="text-sm text-slate-100">
                {speech.isPlayingScript && speech.activeLineIndex >= 0 ? (
                  <span className="inline-flex items-center gap-1.5 font-medium text-teal-200">
                    <Volume2 className="h-4 w-4 animate-pulse" />
                    Câu {speech.activeLineIndex + 1}/{section.script.length} (
                    {section.script[speech.activeLineIndex]?.speaker})
                  </span>
                ) : (
                  <span className="text-slate-200">
                    {section.script.length} lượt thoại · Nên tắt script nghe lần 1
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 rounded-lg bg-black/25 px-2 py-1 text-xs">
                <Gauge className="h-3.5 w-3.5 text-slate-300" />
                {[0.75, 0.9, 1.0, 1.15].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRate(r)}
                    className={`rounded-md px-2 py-1 font-mono text-xs font-medium transition ${
                      rate === r ? 'bg-white text-[#1e3a5f]' : 'text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    {r}x
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowScript((s) => !s)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/25"
              >
                {showScript ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                {showScript ? 'Ẩn Script' : 'Hiện Script'}
              </button>
            </div>
          </div>
        </div>

        {/* Script Panel */}
        {showScript && (
          <div className="max-h-[420px] space-y-2.5 overflow-y-auto p-6">
            <p className="mb-2 text-xs font-medium text-stone-500 dark:text-stone-400">
              Nhấn vào bất kỳ dòng thoại nào để nghe phát lại từ đúng vị trí đó.
            </p>
            {section.script.map((line, lIdx) => {
              const active = speech.isPlayingScript && speech.activeLineIndex === lIdx;
              return (
                <button
                  key={lIdx}
                  type="button"
                  onClick={() => speech.playScript(section.script, lIdx, rate)}
                  className={`flex w-full items-start gap-3.5 rounded-xl border p-3.5 text-left text-[15px] transition ${
                    active
                      ? 'border-[#1e3a5f] bg-[#f0f4f8] dark:border-teal-400 dark:bg-teal-500/15'
                      : 'border-stone-100 bg-[#faf8f5] hover:border-stone-300 dark:border-white/[0.06] dark:bg-[#14171c] dark:hover:border-white/15'
                  }`}
                >
                  <span className="w-24 shrink-0 rounded-md border border-stone-200 bg-white px-2.5 py-1 text-center text-xs font-semibold text-[#1e3a5f] dark:border-white/10 dark:bg-[#181b21] dark:text-teal-300">
                    {line.speaker}
                  </span>
                  <span className="flex-1 leading-relaxed text-stone-800 dark:text-stone-100">
                    {line.text}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Interactive Floor Plan for Unit 6 Listening Part 2 */}
      {section.id === 'u06-list-2' && <NorthfieldsMapVisual />}

      {/* Listening Exercises */}
      <div className="space-y-5">
        {section.exercises.map((ex) => (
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
