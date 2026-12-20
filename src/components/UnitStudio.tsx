import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Compass,
  GraduationCap,
  Headphones,
  Languages,
  Mic,
  PenTool,
  StickyNote,
  Trophy,
} from 'lucide-react';
import type {
  ExerciseDraft,
  LessonTab,
  ScriptLine,
  UnitData,
  UserProgress,
  VocabMastery,
} from '../types/curriculum';
import { OverviewTab } from './tabs/OverviewTab';
import { VocabTab } from './tabs/VocabTab';
import { GrammarTab } from './tabs/GrammarTab';
import { ReadingTab } from './tabs/ReadingTab';
import { ListeningTab } from './tabs/ListeningTab';
import { SpeakingTab } from './tabs/SpeakingTab';
import { WritingTab } from './tabs/WritingTab';
import { ReviewTab } from './tabs/ReviewTab';

interface Props {
  unit: UnitData;
  activeTab: LessonTab;
  progress: UserProgress;
  onSelectTab: (tab: LessonTab) => void;
  onToggleLessonComplete: (unitId: string, tab: LessonTab) => void;
  onRecordScore: (id: string, score: number, total: number) => void;
  onSaveExerciseDraft: (id: string, draft: ExerciseDraft | null) => void;
  onSetVocabMastery: (id: string, status: VocabMastery) => void;
  onToggleBookmark: (id: string) => void;
  onSaveNote: (key: string, text: string) => void;
  onSaveWritingDraft: (taskId: string, text: string) => void;
  onGoNextUnit?: () => void;
  speech: {
    supported: boolean;
    speak: (text: string, rate?: number) => void;
    playScript: (lines: ScriptLine[], startIndex?: number, rate?: number) => void;
    stop: () => void;
    isPlayingScript: boolean;
    activeLineIndex: number;
  };
}

const TABS: { id: LessonTab; label: string; short: string; icon: typeof Compass }[] = [
  { id: 'overview', label: 'Tổng quan', short: 'Tổng quan', icon: Compass },
  { id: 'vocab', label: '1. Từ vựng', short: 'Từ vựng', icon: Languages },
  { id: 'grammar', label: '2. Ngữ pháp', short: 'Ngữ pháp', icon: GraduationCap },
  { id: 'reading', label: '3. Reading', short: 'Reading', icon: BookOpen },
  { id: 'listening', label: '4. Listening', short: 'Listening', icon: Headphones },
  { id: 'speaking', label: '5. Speaking', short: 'Speaking', icon: Mic },
  { id: 'writing', label: '6. Writing', short: 'Writing', icon: PenTool },
  { id: 'review', label: '7. Tổng ôn', short: 'Tổng ôn', icon: Trophy },
];

export function UnitStudio({
  unit,
  activeTab,
  progress,
  onSelectTab,
  onToggleLessonComplete,
  onRecordScore,
  onSaveExerciseDraft,
  onSetVocabMastery,
  onToggleBookmark,
  onSaveNote,
  onSaveWritingDraft,
  onGoNextUnit,
  speech,
}: Props) {
  const [showNotes, setShowNotes] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const lessonKey = `${unit.id}:${activeTab}`;
  const isCompleted = Boolean(progress.completedLessons[lessonKey]);
  const isBookmarked = progress.bookmarks.includes(lessonKey);
  const noteText = progress.notes[lessonKey] || '';

  const currentIdx = TABS.findIndex((t) => t.id === activeTab);
  const currentTabMeta = TABS[currentIdx] || TABS[0];
  const CurrentIcon = currentTabMeta.icon;
  const prevTab = currentIdx > 0 ? TABS[currentIdx - 1] : null;
  const nextTab = currentIdx < TABS.length - 1 ? TABS[currentIdx + 1] : null;

  return (
    <div className="space-y-6 sm:space-y-7">
      {/* Responsive Sticky Lesson Bar */}
      <div className="sticky top-14 z-20 -mx-4 border-b border-stone-200/90 bg-[#faf8f5]/95 px-4 backdrop-blur-md sm:-mx-7 sm:px-7 lg:-mx-10 lg:px-10 xl:-mx-12 xl:px-12 2xl:-mx-14 2xl:px-14 dark:border-white/[0.08] dark:bg-[#111317]/95">
        <div className="flex items-center justify-between gap-2">
          {/* Mobile Compact Dropdown Trigger (< sm) */}
          <div className="relative py-2 sm:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-900 shadow-2xs transition active:scale-95 dark:border-white/10 dark:bg-[#181b21] dark:text-white"
            >
              <CurrentIcon className="h-3.5 w-3.5 text-[#1e3a5f] dark:text-teal-400" />
              <span>{currentTabMeta.label}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-stone-400 transition-transform duration-200 ${
                  mobileMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {/* Tablet / Desktop Clean Underline Tabs (>= sm) */}
          <div className="no-scrollbar hidden items-center gap-0.5 overflow-x-auto sm:flex">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              const done =
                t.id !== 'overview' && Boolean(progress.completedLessons[`${unit.id}:${t.id}`]);
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectTab(t.id)}
                  className={`relative inline-flex shrink-0 items-center gap-1 border-b-2 px-2.5 py-3 text-xs transition ${
                    active
                      ? 'border-[#1e3a5f] font-semibold text-[#1e3a5f] dark:border-teal-400 dark:text-teal-300'
                      : done
                        ? 'border-transparent font-medium text-teal-700 hover:text-teal-800 dark:text-teal-400'
                        : 'border-transparent font-medium text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                  }`}
                >
                  {done && !active ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <Icon className="h-3.5 w-3.5" />
                  )}
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Actions: Notes & Bookmark */}
          <div className="flex shrink-0 items-center gap-1.5 py-2">
            <button
              type="button"
              onClick={() => setShowNotes((s) => !s)}
              className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition active:scale-95 ${
                showNotes || noteText.trim().length > 0
                  ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200'
                  : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50 dark:border-white/10 dark:bg-[#181b21] dark:text-stone-300'
              }`}
              title="Ghi chú nhanh"
            >
              <StickyNote className="h-3.5 w-3.5" />
              <span>Ghi chú</span>
            </button>
            {activeTab !== 'overview' && (
              <button
                type="button"
                onClick={() => onToggleBookmark(lessonKey)}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition active:scale-95 ${
                  isBookmarked
                    ? 'border-amber-300 bg-amber-50 text-amber-600 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-300'
                    : 'border-stone-200 bg-white text-stone-500 hover:bg-stone-50 dark:border-white/10 dark:bg-[#181b21] dark:text-stone-400'
                }`}
                title="Đánh dấu bài này"
              >
                <Bookmark className="h-3.5 w-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
              </button>
            )}
          </div>
        </div>

        {/* Mobile Expandable Lesson Menu Sheet (< sm) */}
        {mobileMenuOpen && (
          <div className="animate-fade-up mb-3 grid grid-cols-2 gap-1.5 rounded-xl border border-stone-200 bg-white p-2 shadow-sm sm:hidden dark:border-white/10 dark:bg-[#181b21]">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              const done =
                t.id !== 'overview' && Boolean(progress.completedLessons[`${unit.id}:${t.id}`]);
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    onSelectTab(t.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium transition ${
                    active
                      ? 'bg-[#1e3a5f] text-white dark:bg-teal-600'
                      : done
                        ? 'bg-teal-50 text-teal-800 dark:bg-teal-500/15 dark:text-teal-300'
                        : 'text-stone-700 hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-white/[0.06]'
                  }`}
                >
                  {done && !active ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span className="truncate">{t.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Inline Notes Panel */}
        {showNotes && (
          <div className="animate-fade-up mb-3 rounded-xl border border-amber-200/90 bg-amber-50/70 p-3.5 dark:border-amber-500/30 dark:bg-amber-950/25">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-amber-950 dark:text-amber-200">
                Ghi chú phiên học — Unit {unit.number} ({currentTabMeta.short})
              </span>
              <span className="text-xs text-amber-800/80 dark:text-amber-300/80">
                Tự lưu khi mở từ Icon App · F5 xóa trên Web
              </span>
            </div>
            <textarea
              rows={3}
              value={noteText}
              onChange={(e) => onSaveNote(lessonKey, e.target.value)}
              placeholder="Ghi lại từ mới, ví dụ của cô giáo hoặc lưu ý làm bài..."
              className="w-full rounded-lg border border-amber-200 bg-white p-2.5 text-sm text-stone-800 outline-none focus:border-amber-400 dark:border-white/10 dark:bg-[#14171c] dark:text-stone-100"
            />
          </div>
        )}
      </div>

      {/* Animated Active Lesson Body */}
      <div key={`${unit.id}-${activeTab}`} className="animate-fade-up">
        {activeTab === 'overview' && (
          <OverviewTab unit={unit} progress={progress} onSelectTab={onSelectTab} />
        )}
        {activeTab === 'vocab' && (
          <VocabTab
            unit={unit}
            progress={progress}
            onSetVocabMastery={onSetVocabMastery}
            onToggleBookmark={onToggleBookmark}
            onRecordScore={onRecordScore}
            onSaveExerciseDraft={onSaveExerciseDraft}
            onSpeak={speech.speak}
          />
        )}
        {activeTab === 'grammar' && (
          <GrammarTab
            unit={unit}
            progress={progress}
            onRecordScore={onRecordScore}
            onSaveExerciseDraft={onSaveExerciseDraft}
            onSpeak={speech.speak}
          />
        )}
        {activeTab === 'reading' && (
          <ReadingTab
            unit={unit}
            progress={progress}
            onRecordScore={onRecordScore}
            onSaveExerciseDraft={onSaveExerciseDraft}
            onSpeak={speech.speak}
          />
        )}
        {activeTab === 'listening' && (
          <ListeningTab
            unit={unit}
            progress={progress}
            onRecordScore={onRecordScore}
            onSaveExerciseDraft={onSaveExerciseDraft}
            speech={speech}
          />
        )}
        {activeTab === 'speaking' && <SpeakingTab unit={unit} onSpeak={speech.speak} />}
        {activeTab === 'writing' && (
          <WritingTab unit={unit} progress={progress} onSaveDraft={onSaveWritingDraft} />
        )}
        {activeTab === 'review' && (
          <ReviewTab
            unit={unit}
            progress={progress}
            onRecordScore={onRecordScore}
            onSaveExerciseDraft={onSaveExerciseDraft}
          />
        )}
      </div>

      {/* Responsive Bottom Lesson Footer */}
      {activeTab !== 'overview' && (
        <div className="flex flex-col gap-3 rounded-2xl border border-stone-200/90 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/[0.08] dark:bg-[#181b21]">
          <div className="flex items-center justify-between gap-2 sm:contents">
            <div>
              {prevTab && (
                <button
                  type="button"
                  onClick={() => onSelectTab(prevTab.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 px-3.5 py-2 text-xs font-medium text-stone-700 transition hover:bg-stone-50 active:scale-95 sm:text-sm dark:border-white/10 dark:text-stone-200 dark:hover:bg-white/[0.06]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{prevTab.short}</span>
                </button>
              )}
            </div>

            <div className="sm:order-3">
              {nextTab ? (
                <button
                  type="button"
                  onClick={() => onSelectTab(nextTab.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e3a5f] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-[#162d4b] active:scale-95 sm:px-4 sm:text-sm dark:bg-stone-200 dark:text-stone-900 dark:hover:bg-white"
                >
                  <span>Tiếp: {nextTab.short}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : onGoNextUnit ? (
                <button
                  type="button"
                  onClick={onGoNextUnit}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1e3a5f] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-[#162d4b] active:scale-95 sm:px-4 sm:text-sm dark:bg-stone-200 dark:text-stone-900 dark:hover:bg-white"
                >
                  <span>Unit {unit.number + 1}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : null}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToggleLessonComplete(unit.id, activeTab)}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition active:scale-[0.98] sm:order-2 sm:w-auto ${
              isCompleted
                ? 'bg-teal-50 text-teal-800 ring-1 ring-teal-200 hover:bg-teal-100 dark:bg-teal-500/20 dark:text-teal-200 dark:ring-teal-500/40'
                : 'bg-teal-700 text-white hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {isCompleted ? 'Đã hoàn thành bài này' : 'Đánh dấu hoàn thành (+30 XP)'}
          </button>
        </div>
      )}
    </div>
  );
}
