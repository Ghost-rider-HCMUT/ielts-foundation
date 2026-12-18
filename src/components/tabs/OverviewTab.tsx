import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Headphones,
  Languages,
  Mic,
  PenTool,
  Trophy,
} from 'lucide-react';
import type { LessonTab, UnitData, UserProgress } from '../../types/curriculum';
import { ACCENT_MAP } from '../../utils/themeColors';

interface Props {
  unit: UnitData;
  progress: UserProgress;
  onSelectTab: (tab: LessonTab) => void;
}

const MODULE_META: {
  tab: LessonTab;
  step: string;
  title: string;
  desc: string;
  icon: typeof BookOpen;
}[] = [
  {
    tab: 'vocab',
    step: 'Bài 1',
    title: 'Lead-in & Từ vựng cốt lõi',
    desc: 'Từ vựng có IPA, phát âm UK, Flashcard 3D & bài tập khởi động',
    icon: Languages,
  },
  {
    tab: 'grammar',
    step: 'Bài 2',
    title: 'Ngữ pháp trọng tâm A–Z',
    desc: 'Công thức, bảng tổng hợp, lỗi sai người Việt hay gặp & bài tập',
    icon: GraduationCap,
  },
  {
    tab: 'reading',
    step: 'Bài 3',
    title: 'Reading & Chiến thuật IELTS',
    desc: 'Bài đọc gốc, IELTS Tip Box, highlight chứng cứ & bài tập đọc hiểu',
    icon: BookOpen,
  },
  {
    tab: 'listening',
    step: 'Bài 4',
    title: 'Listening Lab & Script',
    desc: 'Trình phát hội thoại, chỉnh tốc độ, ẩn/hiện script & bài nghe',
    icon: Headphones,
  },
  {
    tab: 'speaking',
    step: 'Bài 5',
    title: 'Speaking Studio & Ghi âm',
    desc: 'Cue Card, đồng hồ đếm ngược, ghi âm tự nghe lại & bài mẫu',
    icon: Mic,
  },
  {
    tab: 'writing',
    step: 'Bài 6',
    title: 'Writing Workshop & Bài mẫu',
    desc: 'Dàn ý từng bước, khung viết đếm từ, checklist tự chấm & bài mẫu',
    icon: PenTool,
  },
  {
    tab: 'review',
    step: 'Bài 7',
    title: 'Tổng ôn & Mini Test cuối Unit',
    desc: 'Bài tập tổng hợp Grammar & Vocabulary cuối Unit chấm điểm trực tiếp',
    icon: Trophy,
  },
];

export function OverviewTab({ unit, progress, onSelectTab }: Props) {
  const accent = ACCENT_MAP[unit.accentColor];
  const completedCount = MODULE_META.filter(
    (m) => progress.completedLessons[`${unit.id}:${m.tab}`],
  ).length;
  const pct = Math.round((completedCount / MODULE_META.length) * 100);
  const vocabMastered = unit.leadIn.vocab.filter(
    (v) => progress.vocabMastery[v.id] === 'mastered',
  ).length;

  const firstUnfinished =
    MODULE_META.find((m) => !progress.completedLessons[`${unit.id}:${m.tab}`])?.tab || 'vocab';

  return (
    <div className="space-y-8">
      {/* Unit Header Card */}
      <div className="rounded-2xl border border-stone-200/90 bg-white p-7 shadow-[0_1px_2px_rgba(28,25,23,0.03)] sm:p-8 dark:border-white/[0.08] dark:bg-[#181b21]">
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-stone-500 dark:text-stone-400">
          <span className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono font-semibold ${accent.badge}`}>
            UNIT {String(unit.number).padStart(2, '0')}
          </span>
          <span>CEFR {unit.cefrLevel}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <BookOpen className="h-3.5 w-3.5" />
            Sách {unit.bookPages} (PDF {unit.pdfPages})
          </span>
          <span>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            ~{unit.estimatedMinutes} phút
          </span>
        </div>

        <h1 className="font-editorial mt-4 text-3xl font-semibold tracking-tight text-stone-900 dark:text-white">
          {unit.title}
        </h1>
        <p className="mt-1 text-base font-medium text-teal-700 dark:text-teal-400">
          {unit.titleVi}
        </p>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-stone-700 dark:text-stone-300">
          {unit.overviewVi}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={() => onSelectTab(firstUnfinished)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#1e3a5f] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#162d4b] dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            {completedCount === 0 ? 'Bắt đầu Bài 1' : 'Tiếp tục bài học'}
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-4 text-sm text-stone-600 dark:text-stone-300">
            <span>
              Tiến độ: <strong className="text-stone-900 dark:text-white">{completedCount}/7 bài ({pct}%)</strong>
            </span>
            <span className="text-stone-300 dark:text-stone-700">|</span>
            <span>
              Từ vựng: <strong className="text-stone-900 dark:text-white">{vocabMastered}/{unit.leadIn.vocab.length}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Learning Objectives */}
      <div className="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-white/[0.08] dark:bg-[#181b21]">
        <h2 className="font-editorial text-lg font-semibold text-stone-900 dark:text-white">
          Mục tiêu sau khi học xong Unit {unit.number}
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {unit.learningObjectives.map((obj, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
              <span>{obj}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 7-Lesson Micro-Curriculum List */}
      <div className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="font-editorial text-lg font-semibold text-stone-900 dark:text-white">
            Lộ trình 7 bài học chi tiết A–Z
          </h2>
          <span className="text-xs text-stone-500 dark:text-stone-400">
            Học lần lượt từ Bài 1 → Bài 7
          </span>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          {MODULE_META.map((mod) => {
            const Icon = mod.icon;
            const done = Boolean(progress.completedLessons[`${unit.id}:${mod.tab}`]);
            let statBadge = '';
            if (mod.tab === 'vocab') statBadge = `${unit.leadIn.vocab.length} từ · ${unit.leadIn.exercises.length} bài tập`;
            if (mod.tab === 'grammar') statBadge = `${unit.grammar.points.length} chủ điểm · ${unit.grammar.exercises.length} bài tập`;
            if (mod.tab === 'reading') statBadge = `${unit.reading.passages.length} bài đọc`;
            if (mod.tab === 'listening') statBadge = `${unit.listening.sections.length} bài nghe`;
            if (mod.tab === 'speaking') statBadge = `${unit.speaking.tasks.length} chủ đề nói`;
            if (mod.tab === 'writing') statBadge = `${unit.writing.tasks.length} bài viết`;
            if (mod.tab === 'review') statBadge = `${unit.reviewQuiz.exercises.length} bộ đề ôn tập`;

            return (
              <button
                key={mod.tab}
                type="button"
                onClick={() => onSelectTab(mod.tab)}
                className={`group flex items-start gap-4 rounded-2xl border p-5 text-left transition hover:border-stone-300 hover:shadow-sm dark:hover:border-white/20 ${
                  done
                    ? 'border-teal-200 bg-teal-50/35 dark:border-teal-500/30 dark:bg-teal-950/20'
                    : 'border-stone-200/90 bg-white dark:border-white/[0.08] dark:bg-[#181b21]'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    done
                      ? 'bg-teal-100 text-teal-800 dark:bg-teal-500/20 dark:text-teal-300'
                      : 'bg-stone-100 text-stone-700 dark:bg-white/[0.07] dark:text-stone-200'
                  }`}
                >
                  {done ? <CheckCircle2 className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-stone-500 dark:text-stone-400">
                      {mod.step}
                    </span>
                    <span className="text-xs text-stone-500 dark:text-stone-400">{statBadge}</span>
                  </div>
                  <p className="mt-1 text-[15px] font-semibold text-stone-900 group-hover:text-[#1e3a5f] dark:text-white dark:group-hover:text-teal-300">
                    {mod.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                    {mod.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
