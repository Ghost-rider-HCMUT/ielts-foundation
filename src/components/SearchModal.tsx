import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, GraduationCap, Languages, Search, X } from 'lucide-react';
import type { LessonTab, UnitData } from '../types/curriculum';

interface Props {
  open: boolean;
  units: UnitData[];
  onClose: () => void;
  onNavigate: (unitId: string, tab: LessonTab) => void;
}

interface SearchHit {
  id: string;
  kind: 'unit' | 'vocab' | 'grammar' | 'reading';
  title: string;
  subtitle: string;
  unitId: string;
  tab: LessonTab;
}

export function SearchModal({ open, units, onClose, onNavigate }: Props) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  // Trap Tab focus inside modal & close on Escape
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'input, button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const hits = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return units.map((u) => ({
        id: u.id,
        kind: 'unit',
        title: `Unit ${String(u.number).padStart(2, '0')}: ${u.title}`,
        subtitle: `${u.titleVi} · Sách ${u.bookPages}`,
        unitId: u.id,
        tab: 'overview',
      }));
    }

    const res: SearchHit[] = [];
    for (const u of units) {
      if (
        u.title.toLowerCase().includes(q) ||
        u.titleVi.toLowerCase().includes(q) ||
        `unit ${u.number}`.includes(q)
      ) {
        res.push({
          id: `u-${u.id}`,
          kind: 'unit',
          title: `Unit ${String(u.number).padStart(2, '0')}: ${u.title}`,
          subtitle: u.titleVi,
          unitId: u.id,
          tab: 'overview',
        });
      }
      for (const gp of u.grammar.points) {
        if (
          gp.title.toLowerCase().includes(q) ||
          gp.titleVi.toLowerCase().includes(q) ||
          gp.summaryVi.toLowerCase().includes(q)
        ) {
          res.push({
            id: `g-${gp.id}`,
            kind: 'grammar',
            title: gp.title,
            subtitle: `Unit ${u.number} Ngữ pháp · ${gp.titleVi}`,
            unitId: u.id,
            tab: 'grammar',
          });
        }
      }
      for (const p of u.reading.passages) {
        if (p.title.toLowerCase().includes(q)) {
          res.push({
            id: `r-${p.id}`,
            kind: 'reading',
            title: p.title,
            subtitle: `Unit ${u.number} Reading`,
            unitId: u.id,
            tab: 'reading',
          });
        }
      }
      for (const v of u.leadIn.vocab) {
        if (
          v.word.toLowerCase().includes(q) ||
          v.meaningVi.toLowerCase().includes(q) ||
          v.meaningEn.toLowerCase().includes(q)
        ) {
          res.push({
            id: `v-${v.id}`,
            kind: 'vocab',
            title: `${v.word} (${v.partOfSpeech}) — ${v.meaningVi}`,
            subtitle: `Unit ${u.number} Từ vựng · ${v.category}`,
            unitId: u.id,
            tab: 'vocab',
          });
        }
      }
    }
    return res.slice(0, 25);
  }, [query, units]);

  if (!open) return null;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-start justify-center bg-stone-950/50 px-4 pt-16 backdrop-blur-[2px] sm:pt-20"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Tìm kiếm bài học"
        className="animate-modal-pop w-full max-w-xl overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#181b21]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-stone-100 px-4 py-3.5 dark:border-white/[0.07]">
          <Search className="h-4 w-4 text-stone-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm Unit, từ vựng, chủ điểm ngữ pháp, bài đọc..."
            className="flex-1 bg-transparent text-sm text-stone-900 outline-none placeholder:text-stone-400 dark:text-white"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-stone-400 hover:bg-stone-100 dark:hover:bg-white/[0.06]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {units.length === 0 ? (
            <p className="py-10 text-center text-sm text-stone-400">
              Đang tải dữ liệu tìm kiếm 10 Units...
            </p>
          ) : hits.length === 0 ? (
            <p className="py-10 text-center text-sm text-stone-400">
              Không tìm thấy kết quả nào cho “{query}”.
            </p>
          ) : (
            hits.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => {
                  onNavigate(h.unitId, h.tab);
                  onClose();
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-stone-100/80 dark:hover:bg-white/[0.06]"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-stone-600 dark:bg-white/[0.06] dark:text-stone-300">
                  {h.kind === 'vocab' ? (
                    <Languages className="h-4 w-4" />
                  ) : h.kind === 'grammar' ? (
                    <GraduationCap className="h-4 w-4" />
                  ) : (
                    <BookOpen className="h-4 w-4" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-stone-900 dark:text-white">
                    {h.title}
                  </p>
                  <p className="truncate text-xs text-stone-500 dark:text-stone-400">
                    {h.subtitle}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
