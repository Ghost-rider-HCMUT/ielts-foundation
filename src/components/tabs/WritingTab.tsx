import { useMemo, useState } from 'react';
import {
  CheckSquare,
  Eye,
  EyeOff,
  FileText,
  PenTool,
  Plus,
  Sparkles,
  Square,
} from 'lucide-react';
import type { UnitData, UserProgress } from '../../types/curriculum';
import { ExamTipBox } from '../ExamTipBox';
import { DeviceOwnershipGraphVisual } from '../UnitVisuals';

interface Props {
  unit: UnitData;
  progress: UserProgress;
  onSaveDraft: (taskId: string, text: string) => void;
}

export function WritingTab({ unit, progress, onSaveDraft }: Props) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [showModel, setShowModel] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const safeIdx = Math.min(selectedIdx, Math.max(0, unit.writing.tasks.length - 1));
  const task = unit.writing.tasks[safeIdx];

  const draft = task ? progress.writingDrafts[task.id] || '' : '';
  const wordCount = useMemo(() => {
    const trimmed = draft.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }, [draft]);

  if (!task) {
    return <p className="text-sm text-stone-500">Chưa có bài viết cho Unit này.</p>;
  }

  const inRange = wordCount >= task.minWords && wordCount <= task.maxWords + 30;
  const insertPhrase = (phrase: string) => {
    const sep = draft.length > 0 && !draft.endsWith(' ') && !draft.endsWith('\n') ? ' ' : '';
    onSaveDraft(task.id, draft + sep + phrase);
  };

  return (
    <div className="space-y-7">
      {unit.writing.tasks.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {unit.writing.tasks.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setSelectedIdx(idx);
                setShowModel(false);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-medium transition ${
                safeIdx === idx
                  ? 'border-[#1e3a5f] bg-[#1e3a5f] text-white dark:border-teal-600 dark:bg-teal-600'
                  : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300 dark:border-white/10 dark:bg-[#181b21] dark:text-stone-200'
              }`}
            >
              <PenTool className="h-4 w-4" />
              Writing {idx + 1}: {t.title}
            </button>
          ))}
        </div>
      )}

      {task.strategyTip && <ExamTipBox tip={task.strategyTip} />}

      {/* Prompt & Requirements */}
      <div className="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-white/[0.08] dark:bg-[#181b21]">
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-stone-500 dark:text-stone-400">
          <span className="rounded-md bg-stone-100 px-2.5 py-1 font-semibold text-stone-800 dark:bg-white/[0.08] dark:text-stone-200">
            {task.taskType}
          </span>
          <span>Mục tiêu: {task.minWords}–{task.maxWords} từ</span>
          {task.bookRef && <span>· {task.bookRef}</span>}
        </div>
        <h3 className="font-editorial mt-3 text-xl font-semibold text-stone-900 dark:text-white">
          {task.title}
        </h3>
        <p className="mt-0.5 text-sm font-medium text-teal-700 dark:text-teal-400">
          {task.titleVi}
        </p>

        <p className="mt-4 rounded-xl bg-[#faf8f5] p-5 text-[15px] font-medium leading-relaxed text-stone-900 dark:bg-[#14171c] dark:text-stone-100">
          {task.prompt}
        </p>

        <div className="mt-5">
          <p className="text-xs font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
            Yêu cầu bắt buộc trong bài viết
          </p>
          <ul className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
            {task.requirements.map((req, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 rounded-xl bg-[#faf8f5] px-4 py-2.5 text-sm text-stone-800 dark:bg-[#14171c] dark:text-stone-200"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1e3a5f] dark:bg-teal-400" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Interactive Line Graph for Unit 10 Task 1 */}
      {task.id === 'u10-write-1' && <DeviceOwnershipGraphVisual />}

      {/* Step-by-Step Outline */}
      <div className="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-white/[0.08] dark:bg-[#181b21]">
        <h3 className="font-editorial flex items-center gap-2 text-lg font-semibold text-stone-900 dark:text-white">
          <FileText className="h-5 w-5 text-[#1e3a5f] dark:text-teal-400" />
          Dàn ý từng bước
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {task.outline.map((st, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-stone-100 bg-[#faf8f5] p-4 dark:border-white/[0.06] dark:bg-[#14171c]"
            >
              <p className="font-mono text-xs font-semibold text-teal-700 uppercase dark:text-teal-400">
                Bước {idx + 1}: {st.step}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                {st.guidanceVi}
              </p>
              <p className="mt-2.5 rounded-lg border border-stone-200/70 bg-white px-3 py-2 font-mono text-xs text-stone-800 dark:border-white/[0.07] dark:bg-[#181b21] dark:text-teal-200">
                “{st.samplePhrase}”
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Writing Editor & Checklist */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-4 rounded-2xl border border-stone-200/90 bg-white p-6 lg:col-span-2 dark:border-white/[0.08] dark:bg-[#181b21]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-editorial text-lg font-semibold text-stone-900 dark:text-white">
              Khung luyện viết trực tiếp
            </h3>
            <span
              className={`rounded-lg px-3 py-1 font-mono text-xs font-semibold ${
                wordCount === 0
                  ? 'bg-stone-100 text-stone-600 dark:bg-white/[0.08] dark:text-stone-300'
                  : inRange
                    ? 'bg-teal-50 text-teal-800 dark:bg-teal-500/20 dark:text-teal-200'
                    : 'bg-amber-50 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200'
              }`}
            >
              {wordCount} / {task.minWords}–{task.maxWords} từ
            </span>
          </div>

          <div>
            <p className="mb-2 text-xs font-medium text-stone-500 dark:text-stone-400">
              Nhấn để chèn nhanh cụm từ hay vào bài:
            </p>
            <div className="flex flex-wrap gap-2">
              {task.usefulExpressions.map((exp, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => insertPhrase(exp.en)}
                  title={exp.vi}
                  className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-[#faf8f5] px-3 py-1.5 text-xs font-medium text-stone-800 transition hover:border-[#1e3a5f] hover:bg-white dark:border-white/10 dark:bg-[#14171c] dark:text-stone-200 dark:hover:border-teal-400"
                >
                  <Plus className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                  {exp.en}
                </button>
              ))}
            </div>
          </div>

          <textarea
            rows={10}
            value={draft}
            onChange={(e) => onSaveDraft(task.id, e.target.value)}
            placeholder="Viết bài của bạn tại đây... Mọi nội dung chỉ lưu trong phiên hiện tại và sẽ làm mới khi tải lại trang."
            className="w-full rounded-xl border border-stone-200 bg-[#faf8f5] p-4 text-[15px] leading-relaxed text-stone-900 outline-none focus:border-[#1e3a5f] focus:bg-white focus:ring-2 focus:ring-[#1e3a5f]/15 dark:border-white/10 dark:bg-[#14171c] dark:text-stone-100 dark:focus:border-teal-400"
          />
        </div>

        {/* Checklist */}
        <div className="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-white/[0.08] dark:bg-[#181b21]">
          <h4 className="font-editorial text-base font-semibold text-stone-900 dark:text-white">
            Checklist tự chấm bài
          </h4>
          <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
            Soát lại bài trước khi đối chiếu bài mẫu:
          </p>
          <div className="mt-4 space-y-2.5">
            {task.selfCheckChecklist.map((item, idx) => {
              const key = `${task.id}-${idx}`;
              const checked = Boolean(checkedItems[key]);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCheckedItems((p) => ({ ...p, [key]: !p[key] }))}
                  className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left text-sm transition ${
                    checked
                      ? 'border-teal-200 bg-teal-50/70 text-teal-950 dark:border-teal-500/30 dark:bg-teal-950/30 dark:text-teal-200'
                      : 'border-stone-100 bg-[#faf8f5] text-stone-800 hover:border-stone-300 dark:border-white/[0.06] dark:bg-[#14171c] dark:text-stone-200'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-stone-400" />
                  )}
                  <span className="leading-snug">{item}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Model Answer */}
      <div className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white dark:border-white/[0.08] dark:bg-[#181b21]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 bg-[#faf8f5] px-6 py-5 dark:border-white/[0.07] dark:bg-[#14171c]">
          <div>
            <h3 className="font-editorial text-lg font-semibold text-stone-900 dark:text-white">
              Bài viết mẫu &amp; Phân tích ({task.modelAnswer.wordCount} từ)
            </h3>
            <p className="mt-0.5 text-sm text-stone-600 dark:text-stone-300">
              Đối chiếu cách dùng từ nối, thì động từ và bố cục câu.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowModel((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-800 hover:bg-stone-50 dark:border-white/10 dark:bg-[#181b21] dark:text-stone-200"
          >
            {showModel ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {showModel ? 'Ẩn bài mẫu' : 'Xem bài mẫu'}
          </button>
        </div>

        {showModel && (
          <div className="space-y-5 p-6">
            <div className="font-editorial whitespace-pre-line rounded-xl bg-[#faf8f5] p-6 text-[17px] leading-8 text-stone-900 dark:bg-[#14171c] dark:text-stone-100">
              {task.modelAnswer.text}
            </div>
            <div className="space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                <Sparkles className="h-4 w-4" />
                Phân tích điểm mạnh
              </p>
              <ul className="space-y-2">
                {task.modelAnswer.annotationsVi.map((note, idx) => (
                  <li key={idx} className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    • {note}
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
