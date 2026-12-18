import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import type { LessonTab, UnitData } from '../types/curriculum';
import { ACCENT_MAP } from '../utils/themeColors';

interface Props {
  units: UnitData[];
  onOpenUnit: (unitId: string, tab: LessonTab) => void;
}

export function GrammarHubView({ units, onOpenUnit }: Props) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const filteredUnits = units
    .map((u) => ({
      unit: u,
      points: u.grammar.points.filter(
        (gp) =>
          !q ||
          gp.title.toLowerCase().includes(q) ||
          gp.titleVi.toLowerCase().includes(q) ||
          gp.summaryVi.toLowerCase().includes(q),
      ),
    }))
    .filter((entry) => entry.points.length > 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.12em] text-teal-700 uppercase dark:text-teal-400">
            Grammar Handbook
          </p>
          <h1 className="font-editorial mt-1 text-2xl font-semibold text-stone-900 sm:text-3xl dark:text-white">
            Sổ tay Ngữ pháp A–Z
          </h1>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            Toàn bộ 30 chủ điểm ngữ pháp trọng tâm từ Unit 01 đến Unit 10.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm chủ điểm ngữ pháp..."
            className="w-full rounded-xl border border-stone-200 bg-white py-2 pr-3 pl-9 text-sm outline-none focus:border-[#1e3a5f] dark:border-white/[0.08] dark:bg-[#181b21] dark:text-white"
          />
        </div>
      </div>

      <div className="space-y-5">
        {filteredUnits.map(({ unit, points }) => {
          const accent = ACCENT_MAP[unit.accentColor];
          return (
            <div
              key={unit.id}
              className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-[0_1px_2px_rgba(28,25,23,0.03)] dark:border-white/[0.08] dark:bg-[#181b21]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3.5 dark:border-white/[0.07]">
                <div className="flex items-center gap-2.5">
                  <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
                  <span className="font-mono text-xs font-medium text-stone-400">
                    UNIT {String(unit.number).padStart(2, '0')}
                  </span>
                  <h2 className="font-editorial text-base font-semibold text-stone-900 dark:text-white">
                    {unit.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenUnit(unit.id, 'grammar')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1e3a5f] hover:underline dark:text-teal-400"
                >
                  Học &amp; luyện tập
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {points.map((gp) => (
                  <div
                    key={gp.id}
                    className="rounded-xl border border-stone-100 bg-[#faf8f5] p-4 dark:border-white/[0.06] dark:bg-[#13161b]"
                  >
                    <h3 className="text-sm font-semibold text-stone-900 dark:text-white">
                      {gp.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-teal-700 dark:text-teal-400">
                      {gp.titleVi}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                      {gp.summaryVi}
                    </p>
                    {gp.formula && gp.formula.length > 0 && (
                      <div className="mt-3 space-y-1.5">
                        {gp.formula.slice(0, 3).map((f, i) => (
                          <div
                            key={i}
                            className="rounded-lg border border-stone-200/70 bg-white px-2.5 py-1.5 font-mono text-[11px] text-stone-800 dark:border-white/[0.06] dark:bg-[#181b21] dark:text-stone-200"
                          >
                            {f}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
