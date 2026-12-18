import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Mic,
  Play,
  RotateCcw,
  Square,
  Timer,
  Trash2,
  Volume2,
} from 'lucide-react';
import type { UnitData } from '../../types/curriculum';
import { useTranslation } from '../../context/TranslationContext';
import { useAudioRecorder } from '../../hooks/useAudioRecorder';
import { ExamTipBox } from '../ExamTipBox';
import { ViSlot } from '../ViSlot';

interface Props {
  unit: UnitData;
  onSpeak: (text: string, rate?: number) => void;
}

function formatMMSS(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function SpeakingTab({ unit, onSpeak }: Props) {
  const { showVi: globalShowVi } = useTranslation();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [showModel, setShowModel] = useState(false);
  const [localShowVi, setLocalShowVi] = useState(false);
  const showVi = globalShowVi || localShowVi;
  const [timerMode, setTimerMode] = useState<'prep' | 'speak'>('prep');
  const [timeLeft, setTimeLeft] = useState(60);
  const [running, setRunning] = useState(false);

  const recorder = useAudioRecorder();

  const safeIdx = Math.min(selectedIdx, Math.max(0, unit.speaking.tasks.length - 1));
  const task = unit.speaking.tasks[safeIdx];

  useEffect(() => {
    if (!task) return;
    setRunning(false);
    setTimerMode('prep');
    setTimeLeft(task.prepSeconds ?? 60);
    setShowModel(false);
  }, [unit.id, safeIdx, task]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  if (!task) {
    return <p className="text-sm text-stone-500">Chưa có bài nói cho Unit này.</p>;
  }

  const switchMode = (mode: 'prep' | 'speak') => {
    setRunning(false);
    setTimerMode(mode);
    setTimeLeft(mode === 'prep' ? (task.prepSeconds ?? 60) : (task.speakSeconds ?? 120));
  };

  return (
    <div className="space-y-7">
      {unit.speaking.tasks.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {unit.speaking.tasks.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-medium transition ${
                safeIdx === idx
                  ? 'border-[#1e3a5f] bg-[#1e3a5f] text-white dark:border-teal-600 dark:bg-teal-600'
                  : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300 dark:border-white/10 dark:bg-[#181b21] dark:text-stone-200'
              }`}
            >
              <Mic className="h-4 w-4" />
              Speaking {idx + 1}: {t.title}
            </button>
          ))}
        </div>
      )}

      {task.strategyTip && <ExamTipBox tip={task.strategyTip} />}

      {/* Cue Card + Practice Studio */}
      <div className="grid gap-5 lg:grid-cols-5">
        <div className="rounded-2xl border border-stone-200/90 border-t-4 border-t-[#1e3a5f] bg-white p-6 lg:col-span-3 dark:border-white/[0.08] dark:border-t-teal-400 dark:bg-[#181b21]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold tracking-wider text-[#1e3a5f] uppercase dark:text-teal-400">
              IELTS Speaking Cue Card
            </span>
            {task.bookRef && (
              <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
                {task.bookRef}
              </span>
            )}
          </div>
          <h3 className="font-editorial mt-2 text-xl font-semibold text-stone-900 dark:text-white">
            {task.title}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-teal-700 dark:text-teal-400">
            {task.titleVi}
          </p>

          <div className="mt-4 rounded-xl bg-[#faf8f5] p-5 dark:bg-[#14171c]">
            <p className="text-[15px] font-semibold text-stone-900 dark:text-white">
              {task.taskPrompt}
            </p>
            <p className="mt-3 text-xs font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
              You should say:
            </p>
            <ul className="mt-2 space-y-2">
              {task.bulletPoints.map((bp, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-800 dark:text-stone-200"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1e3a5f] dark:bg-teal-400" />
                  <span>{bp}</span>
                </li>
              ))}
            </ul>
          </div>

          {task.followUpQuestions && task.followUpQuestions.length > 0 && (
            <div className="mt-5">
              <p className="text-xs font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
                Câu hỏi mở rộng (Follow-up)
              </p>
              <ul className="mt-2.5 space-y-2">
                {task.followUpQuestions.map((q, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between gap-2 rounded-xl bg-[#faf8f5] px-4 py-2.5 text-sm text-stone-800 dark:bg-[#14171c] dark:text-stone-200"
                  >
                    <span>
                      {i + 1}. {q}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSpeak(q)}
                      className="shrink-0 text-stone-400 hover:text-[#1e3a5f] dark:hover:text-teal-300"
                      title="Nghe câu hỏi"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Timer & Voice Recorder */}
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-stone-200/90 bg-white p-6 lg:col-span-2 dark:border-white/[0.08] dark:bg-[#181b21]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
                <Timer className="h-4 w-4" />
                Đồng hồ luyện nói
              </span>
              <div className="inline-flex rounded-lg border border-stone-200 bg-[#faf8f5] p-0.5 text-xs dark:border-white/10 dark:bg-[#14171c]">
                <button
                  type="button"
                  onClick={() => switchMode('prep')}
                  className={`rounded-md px-2.5 py-1 font-medium ${
                    timerMode === 'prep'
                      ? 'bg-white text-stone-900 shadow-2xs dark:bg-white/10 dark:text-white'
                      : 'text-stone-500 dark:text-stone-400'
                  }`}
                >
                  Chuẩn bị
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('speak')}
                  className={`rounded-md px-2.5 py-1 font-medium ${
                    timerMode === 'speak'
                      ? 'bg-white text-stone-900 shadow-2xs dark:bg-white/10 dark:text-white'
                      : 'text-stone-500 dark:text-stone-400'
                  }`}
                >
                  Nói (2p)
                </button>
              </div>
            </div>

            <div className="my-5 rounded-2xl bg-[#1e3a5f] py-6 text-center font-mono text-4xl font-semibold tracking-wider text-white dark:bg-[#111317] dark:ring-1 dark:ring-white/10">
              {formatMMSS(timeLeft)}
            </div>

            <div className="flex items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e3a5f] px-4 py-2 text-sm font-medium text-white hover:bg-[#162d4b] dark:bg-teal-600 dark:hover:bg-teal-500"
              >
                {running ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {running ? 'Tạm dừng' : 'Bắt đầu'}
              </button>
              <button
                type="button"
                onClick={() => switchMode(timerMode)}
                className="inline-flex items-center gap-1 rounded-xl border border-stone-200 px-3.5 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50 dark:border-white/10 dark:text-stone-200"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Đặt lại
              </button>
            </div>
          </div>

          <div className="border-t border-stone-100 pt-5 dark:border-white/[0.07]">
            <p className="mb-2.5 text-xs font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
              Ghi âm tự nghe lại
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {!recorder.isRecording ? (
                <button
                  type="button"
                  onClick={recorder.startRecording}
                  className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700"
                >
                  <Mic className="h-4 w-4" />
                  Bắt đầu ghi âm
                </button>
              ) : (
                <button
                  type="button"
                  onClick={recorder.stopRecording}
                  className="inline-flex animate-pulse items-center gap-2 rounded-xl bg-rose-700 px-4 py-2 text-sm font-medium text-white"
                >
                  <Square className="h-4 w-4" />
                  Dừng ({formatMMSS(recorder.durationSec)})
                </button>
              )}
              {recorder.audioUrl && (
                <button
                  type="button"
                  onClick={recorder.clearRecording}
                  className="rounded-lg p-2 text-stone-400 hover:bg-stone-100 hover:text-rose-600 dark:hover:bg-white/[0.06]"
                  title="Xóa bản ghi"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
            {recorder.error && (
              <p className="mt-2 text-xs text-rose-600 dark:text-rose-400">{recorder.error}</p>
            )}
            {recorder.audioUrl && (
              <audio controls src={recorder.audioUrl} className="mt-3 h-10 w-full" />
            )}
          </div>
        </div>
      </div>

      {/* Useful Language */}
      <div className="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-white/[0.08] dark:bg-[#181b21]">
        <h3 className="font-editorial text-lg font-semibold text-stone-900 dark:text-white">
          Useful Language — Mẫu câu ăn điểm
        </h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {task.usefulLanguage.map((group, gIdx) => (
            <div
              key={gIdx}
              className="rounded-xl border border-stone-100 bg-[#faf8f5] p-4 dark:border-white/[0.06] dark:bg-[#14171c]"
            >
              <p className="mb-3 text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                {group.category}
              </p>
              <div className="space-y-2.5">
                {group.phrases.map((ph, pIdx) => (
                  <div
                    key={pIdx}
                    className="flex items-start justify-between gap-2 rounded-lg border border-stone-200/70 bg-white p-3 text-sm dark:border-white/[0.06] dark:bg-[#181b21]"
                  >
                    <div>
                      <p className="font-medium text-stone-900 dark:text-stone-100">{ph.en}</p>
                      <ViSlot show={globalShowVi} className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">
                        {ph.vi}
                      </ViSlot>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSpeak(ph.en)}
                      className="shrink-0 rounded-md p-1 text-stone-400 hover:bg-stone-100 hover:text-[#1e3a5f] dark:hover:bg-white/[0.08]"
                      title="Nghe mẫu câu"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Model Answer */}
      <div className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white dark:border-white/[0.08] dark:bg-[#181b21]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 bg-[#faf8f5] px-6 py-5 dark:border-white/[0.07] dark:bg-[#14171c]">
          <div>
            <h3 className="font-editorial text-lg font-semibold text-stone-900 dark:text-white">
              Bài nói mẫu &amp; Luyện Shadowing
            </h3>
            <p className="mt-0.5 text-sm text-stone-600 dark:text-stone-300">
              Tự nói trước 1 lượt, sau đó mở bài mẫu để nghe và nhại lại ngữ điệu.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {showModel && (
              <button
                type="button"
                onClick={() => onSpeak(task.modelAnswer.text, 0.92)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800 dark:bg-teal-600"
              >
                <Volume2 className="h-4 w-4" />
                Nghe đọc mẫu
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowModel((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-800 hover:bg-stone-50 dark:border-white/10 dark:bg-[#181b21] dark:text-stone-200"
            >
              {showModel ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              {showModel ? 'Ẩn bài mẫu' : 'Xem bài mẫu'}
            </button>
          </div>
        </div>

        {showModel && (
          <div className="space-y-5 p-6">
            <p className="font-editorial text-[17px] leading-8 text-stone-900 dark:text-stone-100">
              “{task.modelAnswer.text}”
            </p>

            <div>
              {!globalShowVi && (
                <button
                  type="button"
                  onClick={() => setLocalShowVi((v) => !v)}
                  className="text-sm font-medium text-[#1e3a5f] hover:underline dark:text-teal-400"
                >
                  {localShowVi ? 'Ẩn bản dịch tiếng Việt' : 'Hiện bản dịch tiếng Việt'}
                </button>
              )}
              <div
                className="relative mt-2.5 overflow-hidden rounded-xl bg-[#faf8f5] p-4 dark:bg-[#14171c]"
                aria-hidden={!showVi}
              >
                <p
                  className={`text-sm leading-relaxed text-stone-700 transition-all duration-200 dark:text-stone-300 ${
                    showVi ? 'blur-0 opacity-100' : 'pointer-events-none select-none blur-[5px] opacity-25'
                  }`}
                >
                  {task.modelAnswer.translationVi}
                </p>
                {!showVi && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span className="rounded-lg border border-stone-200/80 bg-white/90 px-3 py-1 text-xs font-medium text-stone-600 shadow-2xs dark:border-white/10 dark:bg-[#181b21]/90 dark:text-stone-300">
                      Bản dịch đang ẩn — bấm “Hiện bản dịch tiếng Việt” hoặc bật “Dịch”
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                Điểm mạnh của bài nói mẫu
              </p>
              <ul className="space-y-2">
                {task.modelAnswer.highlightNotesVi.map((n, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
