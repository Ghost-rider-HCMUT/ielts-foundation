import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Languages,
  Layers,
  LayoutGrid,
  Search,
  Volume2,
} from 'lucide-react';
import type { UnitData, UserProgress, VocabMastery } from '../types/curriculum';
import { useTranslation } from '../context/TranslationContext';
import { FlashcardDeck } from './FlashcardDeck';
import { ViSlot } from './ViSlot';

interface Props {
  units: UnitData[];
  progress: UserProgress;
  onSetVocabMastery: (id: string, status: VocabMastery) => void;
  onSpeak: (text: string) => void;
}

export function VocabBankView({ units, progress, onSetVocabMastery, onSpeak }: Props) {
  const { showVi } = useTranslation();
  const [query, setQuery] = useState('');
  const [unitFilter, setUnitFilter] = useState<string>('ALL');
  const [masteryFilter, setMasteryFilter] = useState<'ALL' | VocabMastery>('ALL');
  const [mode, setMode] = useState<'flashcard' | 'list'>('flashcard');
  const [peekedIds, setPeekedIds] = useState<Record<string, boolean>>({});

  const allItems = useMemo(
    () =>
      units.flatMap((u) =>
        u.leadIn.vocab.map((v) => ({
          ...v,
          unitId: u.id,
          unitNumber: u.number,
          unitTitle: u.title,
        })),
      ),
    [units],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      if (unitFilter !== 'ALL' && item.unitId !== unitFilter) return false;
      const st = progress.vocabMastery[item.id] || 'new';
      if (masteryFilter !== 'ALL' && st !== masteryFilter) return false;
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.meaningVi.toLowerCase().includes(q) ||
        item.meaningEn.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [allItems, query, unitFilter, masteryFilter, progress.vocabMastery]);

  const masteredTotal = allItems.filter((i) => progress.vocabMastery[i.id] === 'mastered').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.12em] text-teal-700 uppercase dark:text-teal-400">
            Vocabulary Reference
          </p>
          <h1 className="font-editorial mt-1 text-2xl font-semibold text-stone-900 sm:text-3xl dark:text-white">
            Kho Từ vựng Toàn Khóa ({allItems.length} từ)
          </h1>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            Đã đánh dấu thuộc{' '}
            <strong className="font-semibold text-teal-700 dark:text-teal-400">
              {masteredTotal}
            </strong>
            /{allItems.length} từ · Lọc theo Unit hoặc chuyển sang chế độ Flashcard 3D.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-stone-200/90 bg-white p-1 dark:border-white/[0.08] dark:bg-[#181b21]">
          <button
            type="button"
            onClick={() => setMode('flashcard')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
              mode === 'flashcard'
                ? 'bg-[#1e3a5f] text-white dark:bg-teal-600'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Flashcard ({filtered.length})
          </button>
          <button
            type="button"
            onClick={() => setMode('list')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
              mode === 'list'
                ? 'bg-[#1e3a5f] text-white dark:bg-teal-600'
                : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Tra cứu
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="grid gap-3 rounded-2xl border border-stone-200/90 bg-white p-3.5 sm:grid-cols-3 dark:border-white/[0.08] dark:bg-[#181b21]">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm từ tiếng Anh hoặc nghĩa Việt..."
            className="w-full rounded-xl border border-stone-200 bg-[#faf8f5] py-2 pr-3 pl-9 text-sm outline-none focus:border-[#1e3a5f] focus:bg-white dark:border-white/[0.08] dark:bg-[#111317] dark:text-white dark:focus:border-teal-500"
          />
        </div>

        <select
          value={unitFilter}
          onChange={(e) => setUnitFilter(e.target.value)}
          className="rounded-xl border border-stone-200 bg-[#faf8f5] px-3 py-2 text-sm outline-none focus:border-[#1e3a5f] dark:border-white/[0.08] dark:bg-[#111317] dark:text-white"
        >
          <option value="ALL">Tất cả 10 Units</option>
          {units.map((u) => (
            <option key={u.id} value={u.id}>
              Unit {String(u.number).padStart(2, '0')}: {u.title}
            </option>
          ))}
        </select>

        <select
          value={masteryFilter}
          onChange={(e) => setMasteryFilter(e.target.value as 'ALL' | VocabMastery)}
          className="rounded-xl border border-stone-200 bg-[#faf8f5] px-3 py-2 text-sm outline-none focus:border-[#1e3a5f] dark:border-white/[0.08] dark:bg-[#111317] dark:text-white"
        >
          <option value="ALL">Mọi trạng thái</option>
          <option value="new">Từ mới</option>
          <option value="learning">Đang ôn</option>
          <option value="mastered">Đã thuộc</option>
        </select>
      </div>

      {mode === 'flashcard' ? (
        <FlashcardDeck
          items={filtered}
          masteryMap={progress.vocabMastery}
          onSetMastery={onSetVocabMastery}
          onSpeak={onSpeak}
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {filtered.map((item) => {
            const st = progress.vocabMastery[item.id] || 'new';
            return (
              <div
                key={item.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                  st === 'mastered'
                    ? 'border-teal-200 bg-teal-50/30 dark:border-teal-500/30 dark:bg-teal-950/15'
                    : 'border-stone-200/90 bg-white dark:border-white/[0.08] dark:bg-[#181b21]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-[11px] text-stone-400 dark:text-stone-500">
                        Unit {String(item.unitNumber).padStart(2, '0')} · {item.category}
                      </p>
                      <div className="mt-1 flex flex-wrap items-baseline gap-2">
                        <h3 className="text-[16px] font-semibold text-stone-900 dark:text-white">
                          {item.word}
                        </h3>
                        <span className="text-xs text-stone-400 italic">{item.partOfSpeech}</span>
                      </div>
                      <p className="mt-0.5 font-mono text-xs text-stone-400">{item.phonetic}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {!showVi && (
                        <button
                          type="button"
                          onClick={() =>
                            setPeekedIds((p) => ({ ...p, [item.id]: !p[item.id] }))
                          }
                          title={peekedIds[item.id] ? 'Ẩn dịch tiếng Việt' : 'Xem dịch tiếng Việt'}
                          className={`rounded-lg p-1.5 transition ${
                            peekedIds[item.id]
                              ? 'bg-teal-50 text-teal-700 dark:bg-teal-500/20 dark:text-teal-300'
                              : 'text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-white/[0.06]'
                          }`}
                        >
                          <Languages className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onSpeak(item.word)}
                        title="Nghe phát âm"
                        className="rounded-lg p-1.5 text-stone-400 transition hover:bg-stone-100 hover:text-[#1e3a5f] dark:hover:bg-white/[0.06] dark:hover:text-teal-400"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-2.5 text-sm font-medium text-stone-700 dark:text-stone-200">
                    {item.meaningEn}
                  </p>
                  <ViSlot
                    show={showVi || Boolean(peekedIds[item.id])}
                    className="mt-1 text-[14px] font-semibold text-[#1e3a5f] dark:text-teal-300"
                  >
                    {item.meaningVi}
                  </ViSlot>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
                    {item.example}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-end gap-1.5 border-t border-stone-100 pt-3 dark:border-white/[0.06]">
                  <button
                    type="button"
                    onClick={() => onSetVocabMastery(item.id, 'learning')}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                      st === 'learning'
                        ? 'bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300'
                        : 'text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    <Clock className="h-3 w-3" />
                    Cần ôn
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSetVocabMastery(item.id, st === 'mastered' ? 'new' : 'mastered')
                    }
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                      st === 'mastered'
                        ? 'bg-teal-700 text-white dark:bg-teal-600'
                        : 'text-stone-400 hover:bg-teal-50 hover:text-teal-800 dark:hover:bg-teal-500/15 dark:hover:text-teal-300'
                    }`}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    Đã thuộc
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
