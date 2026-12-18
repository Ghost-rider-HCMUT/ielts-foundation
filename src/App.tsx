import { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Home,
  Languages,
  Loader2,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { UNIT_SUMMARIES } from './data/unitSummaries';
import { getCachedUnit, loadAllUnits, loadUnit } from './data/unitLoader';
import type { LessonTab, UnitData } from './types/curriculum';
import { useProgress } from './hooks/useProgress';
import { useSpeech } from './hooks/useSpeech';
import { TranslationProvider, useTranslation } from './context/TranslationContext';
import { BrandLogo } from './components/BrandLogo';
import { Dashboard } from './components/Dashboard';
import { UnitStudio } from './components/UnitStudio';
import { VocabBankView } from './components/VocabBankView';
import { GrammarHubView } from './components/GrammarHubView';
import { SearchModal } from './components/SearchModal';
import { TRACKABLE_TABS } from './utils/themeColors';

type AppRoute =
  | { view: 'dashboard' }
  | { view: 'vocab-bank' }
  | { view: 'grammar-hub' }
  | { view: 'unit'; unitId: string; tab: LessonTab };

const VALID_TABS: LessonTab[] = [
  'overview',
  'vocab',
  'grammar',
  'reading',
  'listening',
  'speaking',
  'writing',
  'review',
];

function parseHash(): AppRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { view: 'dashboard' };
  if (raw === 'vocab') return { view: 'vocab-bank' };
  if (raw === 'grammar') return { view: 'grammar-hub' };
  const [unitId, maybeTab] = raw.split('/');
  const exists = UNIT_SUMMARIES.some((u) => u.id === unitId);
  if (exists) {
    const tab = VALID_TABS.includes(maybeTab as LessonTab) ? (maybeTab as LessonTab) : 'overview';
    return { view: 'unit', unitId, tab };
  }
  return { view: 'dashboard' };
}

function routeToHash(route: AppRoute): string {
  if (route.view === 'dashboard') return '#/';
  if (route.view === 'vocab-bank') return '#/vocab';
  if (route.view === 'grammar-hub') return '#/grammar';
  return `#/${route.unitId}/${route.tab}`;
}

export default function App() {
  const [sessionNonce, setSessionNonce] = useState(0);
  return (
    <TranslationProvider resetSignal={sessionNonce}>
      <AppShell
        sessionNonce={sessionNonce}
        onBumpSession={() => setSessionNonce((n) => n + 1)}
      />
    </TranslationProvider>
  );
}

function AppShell({
  sessionNonce,
  onBumpSession,
}: {
  sessionNonce: number;
  onBumpSession: () => void;
}) {
  const { showVi, toggleShowVi } = useTranslation();
  const {
    progress,
    toggleTheme,
    setLastVisited,
    toggleLessonComplete,
    recordExerciseScore,
    setVocabMastery,
    toggleBookmark,
    saveNote,
    saveWritingDraft,
    resetProgress,
  } = useProgress();

  const speech = useSpeech();

  const [route, setRoute] = useState<AppRoute>(parseHash);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [loadedUnit, setLoadedUnit] = useState<UnitData | null>(() =>
    route.view === 'unit' ? getCachedUnit(route.unitId) || null : null,
  );
  const [allUnitsData, setAllUnitsData] = useState<UnitData[] | null>(null);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [fontScale, setFontScale] = useState<number>(1);

  // Sync user reading text scale (A- / A / A+) to CSS variable; resets on reload
  useEffect(() => {
    document.documentElement.style.setProperty('--user-font-scale', String(fontScale));
    return () => {
      document.documentElement.style.setProperty('--user-font-scale', '1');
    };
  }, [fontScale]);

  // Dynamically load active unit chunk when navigating to a unit
  useEffect(() => {
    if (route.view !== 'unit') return;
    const cached = getCachedUnit(route.unitId);
    if (cached) {
      setLoadedUnit(cached);
      setIsLoadingData(false);
      return;
    }
    let cancelled = false;
    setIsLoadingData(true);
    loadUnit(route.unitId).then((data) => {
      if (!cancelled) {
        setLoadedUnit(data);
        setIsLoadingData(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [route]);

  // Dynamically load all unit chunks on demand for Vocab Bank, Grammar Hub, or Search
  useEffect(() => {
    const needsAll =
      route.view === 'vocab-bank' || route.view === 'grammar-hub' || searchOpen;
    if (!needsAll || allUnitsData) return;
    let cancelled = false;
    setIsLoadingData(true);
    loadAllUnits().then((list) => {
      if (!cancelled) {
        setAllUnitsData(list);
        setIsLoadingData(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [route.view, searchOpen, allUnitsData]);

  const navigate = useCallback(
    (next: AppRoute) => {
      speech.stop();
      setRoute(next);
      setMobileDrawerOpen(false);
      const nextHash = routeToHash(next);
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
      if (next.view === 'unit') {
        setLastVisited(next.unitId, next.tab);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [speech, setLastVisited],
  );

  useEffect(() => {
    const onHashChange = () => {
      speech.stop();
      setRoute(parseHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [speech]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((o) => !o);
      } else if (e.key === 'Escape') {
        setMobileDrawerOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Prevent background page scroll while mobile drawer is open
  useEffect(() => {
    if (mobileDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileDrawerOpen]);

  const handleResetSession = () => {
    speech.stop();
    resetProgress();
    setFontScale(1);
    onBumpSession();
  };

  const activeSummary =
    route.view === 'unit'
      ? UNIT_SUMMARIES.find((u) => u.id === route.unitId) || UNIT_SUMMARIES[0]
      : null;

  const activeUnitIdx = activeSummary
    ? UNIT_SUMMARIES.findIndex((u) => u.id === activeSummary.id)
    : -1;
  const viewKey =
    route.view === 'unit' ? `${sessionNonce}-${route.unitId}` : `${sessionNonce}-${route.view}`;

  const sidebarContent = (
    <>
      {/* Primary Navigation */}
      <nav className="space-y-0.5">
        {[
          { id: 'dashboard' as const, label: 'Tổng quan khóa học', icon: Home },
          { id: 'vocab-bank' as const, label: 'Kho Từ vựng', icon: Languages },
          { id: 'grammar-hub' as const, label: 'Sổ tay Ngữ pháp', icon: BookOpen },
        ].map((item) => {
          const Icon = item.icon;
          const active = route.view === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate({ view: item.id })}
              className={`relative flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13.5px] transition active:scale-[0.98] ${
                active
                  ? 'bg-white font-semibold text-stone-900 shadow-[0_1px_2px_rgba(28,25,23,0.06)] ring-1 ring-stone-200/80 dark:bg-white/[0.09] dark:text-white dark:ring-white/10'
                  : 'font-medium text-stone-700 hover:bg-stone-200/50 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-white/[0.05] dark:hover:text-white'
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  active ? 'text-[#1e3a5f] dark:text-teal-400' : 'text-stone-400 dark:text-stone-500'
                }`}
              />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* 10 Units Directory */}
      <div className="mt-6">
        <p className="px-3 text-[11px] font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
          Giáo trình 10 Units
        </p>
        <div className="mt-2 space-y-0.5">
          {UNIT_SUMMARIES.map((u) => {
            const isActive = route.view === 'unit' && route.unitId === u.id;
            const doneCount = TRACKABLE_TABS.filter(
              (t) => progress.completedLessons[`${u.id}:${t}`],
            ).length;
            const isComplete = doneCount === TRACKABLE_TABS.length;
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => navigate({ view: 'unit', unitId: u.id, tab: 'overview' })}
                className={`group flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left transition active:scale-[0.99] ${
                  isActive
                    ? 'bg-white text-stone-900 shadow-[0_1px_2px_rgba(28,25,23,0.06)] ring-1 ring-stone-200/80 dark:bg-white/[0.09] dark:text-white dark:ring-white/10'
                    : 'text-stone-700 hover:bg-stone-200/50 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-white/[0.05] dark:hover:text-white'
                }`}
              >
                <span
                  className={`w-5 shrink-0 font-mono text-[11px] font-semibold ${
                    isComplete
                      ? 'text-teal-600 dark:text-teal-400'
                      : isActive
                        ? 'text-[#1e3a5f] dark:text-teal-400'
                        : 'text-stone-400 dark:text-stone-500'
                  }`}
                >
                  {isComplete ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    String(u.number).padStart(2, '0')
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className={`truncate text-[13.5px] ${
                      isActive
                        ? 'font-semibold text-stone-900 dark:text-white'
                        : 'font-medium text-stone-800 dark:text-stone-200'
                    }`}
                  >
                    {u.title}
                  </p>
                  <p className="truncate text-xs text-stone-500 dark:text-stone-400">
                    {u.titleVi}
                  </p>
                </div>
                {doneCount > 0 && !isComplete && (
                  <span className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
                    {doneCount}/7
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Subtle Session Note */}
      <div className="mt-6 border-t border-stone-200/80 pt-4 text-xs leading-relaxed text-stone-600 dark:border-white/[0.08] dark:text-stone-300">
        <p className="font-semibold text-stone-800 dark:text-stone-100">Chế độ tương tác lớp học</p>
        <p className="mt-1">
          Làm bài &amp; ghi chú trực tiếp. Tải lại trang (F5) để làm mới toàn bộ bài làm.
        </p>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-900 transition-colors duration-200 dark:bg-[#111317] dark:text-[#edece8]">
      {/* Refined Sticky Header */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-2 border-b border-stone-200/80 bg-[#faf8f5]/90 px-3 backdrop-blur-md sm:px-5 lg:px-6 dark:border-white/[0.07] dark:bg-[#111317]/90">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-stone-600 transition hover:bg-stone-200/70 active:scale-95 lg:hidden dark:text-stone-300 dark:hover:bg-white/[0.08]"
            aria-label="Mở menu bài học"
            title="Mở menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Desktop Sidebar Collapse Toggle */}
          <button
            type="button"
            onClick={() => setDesktopSidebarOpen((o) => !o)}
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg text-stone-500 transition hover:bg-stone-200/70 hover:text-stone-900 active:scale-95 lg:flex dark:text-stone-400 dark:hover:bg-white/[0.08] dark:hover:text-white"
            aria-label={desktopSidebarOpen ? 'Thu gọn thanh bên' : 'Mở thanh bên'}
            title={desktopSidebarOpen ? 'Thu gọn thanh bên (Chế độ tập trung)' : 'Mở thanh bên'}
          >
            {desktopSidebarOpen ? (
              <PanelLeftClose className="h-[18px] w-[18px]" />
            ) : (
              <PanelLeftOpen className="h-[18px] w-[18px]" />
            )}
          </button>

          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => navigate({ view: 'dashboard' })}
            className="group flex shrink-0 items-center gap-2.5 text-left transition active:scale-[0.98]"
          >
            <BrandLogo className="h-8 w-8 shrink-0 shadow-xs transition duration-200 group-hover:scale-105" />
            <div className="leading-none">
              <p className="font-editorial text-[15px] font-semibold tracking-tight text-stone-900 dark:text-white">
                Mindset IELTS
              </p>
              <p className="mt-0.5 text-[10px] font-semibold tracking-widest text-teal-700 uppercase dark:text-teal-400">
                Foundation
              </p>
            </div>
          </button>

          {activeSummary && (
            <div className="hidden min-w-0 items-center gap-2 border-l border-stone-200 pl-3 text-xs md:flex dark:border-white/10">
              <span className="shrink-0 font-mono text-[11px] font-semibold text-stone-500 dark:text-stone-400">
                UNIT {String(activeSummary.number).padStart(2, '0')}
              </span>
              <span className="text-stone-300 dark:text-stone-700">/</span>
              <span className="max-w-[220px] truncate font-medium text-stone-800 dark:text-stone-200">
                {activeSummary.title}
              </span>
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Quick Global Text Size Adjuster (A- / A / A+) for classroom projectors & reading comfort */}
          <div
            className="hidden h-9 items-center rounded-lg border border-stone-200/90 bg-white p-0.5 text-xs md:inline-flex dark:border-white/[0.08] dark:bg-[#181b21]"
            title="Chỉnh cỡ chữ toàn trang"
          >
            {[
              { scale: 0.92, label: 'A-' },
              { scale: 1, label: 'A' },
              { scale: 1.1, label: 'A+' },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setFontScale(opt.scale)}
                className={`h-full rounded-md px-2 font-semibold transition ${
                  fontScale === opt.scale
                    ? 'bg-[#1e3a5f] text-white dark:bg-teal-600'
                    : 'text-stone-600 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Global Translation Toggle (Default: OFF / English-first) */}
          <button
            type="button"
            onClick={toggleShowVi}
            title={
              showVi
                ? 'Đang hiện dịch tiếng Việt — nhấn để tắt (học tiếng Anh thuần)'
                : 'Đang tắt dịch tiếng Việt — nhấn để bật dịch hỗ trợ'
            }
            className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition active:scale-95 sm:min-w-[96px] ${
              showVi
                ? 'border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-400 dark:bg-teal-500/20 dark:text-teal-200'
                : 'border-stone-200/90 bg-white text-stone-600 hover:border-stone-300 hover:text-stone-900 dark:border-white/[0.08] dark:bg-[#181b21] dark:text-stone-300'
            }`}
          >
            <Languages className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
            <span className="hidden xs:inline sm:inline">
              {showVi ? 'Dịch: Bật' : 'Dịch: Tắt'}
            </span>
          </button>

          {/* Search Trigger */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-stone-200/90 bg-white px-2.5 text-xs text-stone-600 transition hover:border-stone-300 hover:text-stone-900 active:scale-95 sm:px-3 dark:border-white/[0.08] dark:bg-[#181b21] dark:text-stone-300 dark:hover:border-white/20"
            aria-label="Tìm kiếm"
          >
            <Search className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
            <span className="hidden sm:inline">Tìm bài học...</span>
            <kbd className="hidden rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[10px] text-stone-500 md:inline dark:border-white/10 dark:bg-white/[0.05] dark:text-stone-400">
              ⌘K
            </kbd>
          </button>

          {/* Session XP */}
          <div
            title="Điểm phiên học hiện tại — tự làm mới khi tải lại trang"
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-stone-200/80 bg-white px-2.5 text-xs font-semibold text-stone-700 sm:inline-flex dark:border-white/[0.08] dark:bg-[#181b21] dark:text-stone-200"
          >
            <Sparkles className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
            <span>{progress.xp} XP</span>
          </div>

          {/* Instant Reset Session */}
          <button
            type="button"
            onClick={handleResetSession}
            title="Làm mới toàn bộ đáp án & ghi chú trong phiên này"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-stone-200/90 bg-white px-2.5 text-xs font-medium text-stone-600 transition hover:border-stone-300 hover:bg-stone-50 hover:text-stone-900 active:scale-95 dark:border-white/[0.08] dark:bg-[#181b21] dark:text-stone-300 dark:hover:bg-white/[0.06]"
          >
            <RotateCcw className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
            <span className="hidden md:inline">Làm mới</span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200/90 bg-white text-stone-600 transition hover:bg-stone-50 hover:text-stone-900 active:scale-95 dark:border-white/15 dark:bg-[#181b21] dark:text-amber-300 dark:hover:bg-white/[0.08]"
            title={progress.theme === 'dark' ? 'Chuyển nền sáng' : 'Chuyển nền tối'}
            aria-label="Đổi chế độ sáng tối"
          >
            {progress.theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile / Tablet Slide-over Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          mobileDrawerOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!mobileDrawerOpen}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMobileDrawerOpen(false)}
          className={`absolute inset-0 bg-stone-950/50 backdrop-blur-[2px] transition-opacity duration-300 ${
            mobileDrawerOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />
        {/* Drawer Sheet */}
        <aside
          className={`absolute top-0 bottom-0 left-0 flex w-[280px] max-w-[85vw] flex-col border-r border-stone-200/90 bg-[#f6f4ef] shadow-2xl transition-transform duration-300 ease-out dark:border-white/[0.08] dark:bg-[#14171c] ${
            mobileDrawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-stone-200/80 px-4 dark:border-white/[0.08]">
            <div className="flex items-center gap-2.5">
              <BrandLogo className="h-7 w-7" />
              <span className="font-editorial text-sm font-semibold text-stone-900 dark:text-white">
                Mindset IELTS
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-stone-500 transition hover:bg-stone-200/70 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-white/[0.08] dark:hover:text-white"
              aria-label="Đóng menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-3 py-4">{sidebarContent}</div>
        </aside>
      </div>

      <div className="mx-auto flex max-w-[1760px]">
        {/* Desktop Collapsible Sidebar */}
        <aside
          className={`sticky top-14 hidden h-[calc(100vh-3.5rem)] shrink-0 overflow-hidden border-r border-stone-200/80 bg-[#f6f4ef] transition-all duration-300 ease-out lg:block dark:border-white/[0.07] dark:bg-[#14171c] ${
            desktopSidebarOpen ? 'w-64 opacity-100 xl:w-72' : 'w-0 border-r-0 opacity-0'
          }`}
        >
          <div className="h-full w-64 overflow-y-auto px-3 py-5 xl:w-72 xl:px-4">{sidebarContent}</div>
        </aside>

        {/* Main Content Canvas — scales generously on large monitors */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-7 sm:py-8 lg:px-10 xl:px-12 2xl:px-14">
          <div
            key={viewKey}
            className={`animate-fade-up mx-auto transition-all duration-300 ${
              desktopSidebarOpen
                ? 'max-w-4xl xl:max-w-5xl 2xl:max-w-6xl'
                : 'max-w-5xl xl:max-w-6xl 2xl:max-w-7xl'
            }`}
          >
            {route.view === 'dashboard' && (
              <Dashboard
                units={UNIT_SUMMARIES}
                progress={progress}
                onOpenUnit={(unitId, tab = 'overview') =>
                  navigate({ view: 'unit', unitId, tab })
                }
                onOpenVocabBank={() => navigate({ view: 'vocab-bank' })}
                onOpenGrammarHub={() => navigate({ view: 'grammar-hub' })}
              />
            )}

            {route.view === 'vocab-bank' &&
              (allUnitsData ? (
                <VocabBankView
                  units={allUnitsData}
                  progress={progress}
                  onSetVocabMastery={setVocabMastery}
                  onSpeak={speech.speak}
                />
              ) : (
                <div className="flex items-center justify-center gap-2.5 py-24 text-sm text-stone-500 dark:text-stone-400">
                  <Loader2 className="h-5 w-5 animate-spin text-[#1e3a5f] dark:text-teal-400" />
                  <span>Đang tải kho 249 từ vựng...</span>
                </div>
              ))}

            {route.view === 'grammar-hub' &&
              (allUnitsData ? (
                <GrammarHubView
                  units={allUnitsData}
                  onOpenUnit={(unitId, tab) => navigate({ view: 'unit', unitId, tab })}
                />
              ) : (
                <div className="flex items-center justify-center gap-2.5 py-24 text-sm text-stone-500 dark:text-stone-400">
                  <Loader2 className="h-5 w-5 animate-spin text-[#1e3a5f] dark:text-teal-400" />
                  <span>Đang tải sổ tay ngữ pháp...</span>
                </div>
              ))}

            {route.view === 'unit' &&
              (loadedUnit && loadedUnit.id === route.unitId && !isLoadingData ? (
                <UnitStudio
                  unit={loadedUnit}
                  activeTab={route.tab}
                  progress={progress}
                  onSelectTab={(tab) => navigate({ view: 'unit', unitId: loadedUnit.id, tab })}
                  onToggleLessonComplete={toggleLessonComplete}
                  onRecordScore={recordExerciseScore}
                  onSetVocabMastery={setVocabMastery}
                  onToggleBookmark={toggleBookmark}
                  onSaveNote={saveNote}
                  onSaveWritingDraft={saveWritingDraft}
                  onGoNextUnit={
                    activeUnitIdx >= 0 && activeUnitIdx < UNIT_SUMMARIES.length - 1
                      ? () =>
                          navigate({
                            view: 'unit',
                            unitId: UNIT_SUMMARIES[activeUnitIdx + 1].id,
                            tab: 'overview',
                          })
                      : undefined
                  }
                  speech={speech}
                />
              ) : (
                <div className="flex items-center justify-center gap-2.5 py-24 text-sm text-stone-500 dark:text-stone-400">
                  <Loader2 className="h-5 w-5 animate-spin text-[#1e3a5f] dark:text-teal-400" />
                  <span>Đang tải nội dung bài học...</span>
                </div>
              ))}
          </div>
        </main>
      </div>

      {/* Global Search Modal */}
      <SearchModal
        open={searchOpen}
        units={allUnitsData || []}
        onClose={() => setSearchOpen(false)}
        onNavigate={(unitId, tab) => navigate({ view: 'unit', unitId, tab })}
      />
    </div>
  );
}
