import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Volume2,
  CheckCircle2,
  Clock,
  Sparkles,
  Shuffle,
  Languages,
} from 'lucide-react';
import type { VocabItem, VocabMastery } from '../types/curriculum';
import { useTranslation } from '../context/TranslationContext';
import { ViSlot } from './ViSlot';

interface Props {
  items: VocabItem[];
  masteryMap: Record<string, VocabMastery>;
  onSetMastery: (id: string, status: VocabMastery) => void;
  onSpeak: (text: string) => void;
}

export function FlashcardDeck({ items, masteryMap, onSetMastery, onSpeak }: Props) {
  const { showVi } = useTranslation();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffleOrder, setShuffleOrder] = useState<number[] | null>(null);
  const [peekViOnCard, setPeekViOnCard] = useState(false);

  useEffect(() => {
    setShuffleOrder(null);
    setIndex(0);
    setFlipped(false);
    setPeekViOnCard(false);
  }, [items]);

  const orderedItems = useMemo(() => {
    if (!shuffleOrder || shuffleOrder.length !== items.length) return items;
    return shuffleOrder.map((i) => items[i]).filter(Boolean);
  }, [items, shuffleOrder]);

  const safeIndex = Math.min(index, Math.max(0, orderedItems.length - 1));
  const current = orderedItems[safeIndex];

  useEffect(() => {
    setFlipped(false);
    setPeekViOnCard(false);
  }, [safeIndex, orderedItems.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.code === 'ArrowRight') {
        setIndex((i) => (i + 1) % Math.max(1, orderedItems.length));
      } else if (e.code === 'ArrowLeft') {
        setIndex((i) => (i - 1 + Math.max(1, orderedItems.length)) % Math.max(1, orderedItems.length));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [orderedItems.length]);

  const handleShuffle = () => {
    const indices = items.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    setShuffleOrder(indices);
    setIndex(0);
    setFlipped(false);
  };

  if (!current) {
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 p-10 text-center text-sm text-stone-500 dark:border-white/15 dark:text-stone-400">
        Không có từ vựng nào khớp bộ lọc hiện tại.
      </div>
    );
  }

  const status = masteryMap[current.id] || 'new';
  const masteredCount = items.filter((i) => masteryMap[i.id] === 'mastered').length;
  const showVietnameseBack = showVi || peekViOnCard;

  const goNext = () => {
    setFlipped(false);
    setIndex((i) => (i + 1) % orderedItems.length);
  };
  const goPrev = () => {
    setFlipped(false);
    setIndex((i) => (i - 1 + orderedItems.length) % orderedItems.length);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5 xl:max-w-3xl">
      {/* Top Deck Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-medium text-stone-600 dark:text-stone-300">
        <span>
          Thẻ <strong className="text-stone-900 dark:text-white">{safeIndex + 1}</strong> /{' '}
          {orderedItems.length}
        </span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-teal-700 dark:text-teal-400">
            <Sparkles className="h-4 w-4" />
            Đã thuộc: {masteredCount}/{orderedItems.length}
          </span>
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 transition hover:bg-stone-50 active:scale-95 dark:border-white/10 dark:bg-[#181b21] dark:text-stone-200"
            title="Trộn ngẫu nhiên thứ tự thẻ"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Trộn thẻ
          </button>
        </div>
      </div>

      <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-white/10">
        <div
          className="h-full rounded-full bg-[#1e3a5f] transition-all duration-300 dark:bg-teal-400"
          style={{ width: `${((safeIndex + 1) / orderedItems.length) * 100}%` }}
        />
      </div>

      {/* 3D Flip Card — Fixed geometry, 0px layout shift on translation toggle */}
      <div
        onClick={() => setFlipped((f) => !f)}
        className="perspective-1000 relative h-[370px] w-full cursor-pointer select-none sm:h-[360px]"
      >
        <div
          className={`transform-style-3d relative h-full w-full transition-transform duration-500 ${
            flipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* FRONT */}
          <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#181b21]">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-medium text-stone-500 dark:text-stone-400">
                {current.category}
              </span>
              <span
                className={`rounded-full px-3 py-0.5 text-xs font-medium ${
                  status === 'mastered'
                    ? 'bg-teal-50 text-teal-800 dark:bg-teal-500/20 dark:text-teal-300'
                    : status === 'learning'
                      ? 'bg-amber-50 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                      : 'bg-stone-100 text-stone-600 dark:bg-white/[0.08] dark:text-stone-300'
                }`}
              >
                {status === 'mastered'
                  ? 'Đã thuộc'
                  : status === 'learning'
                    ? 'Cần ôn lại'
                    : 'Từ mới'}
              </span>
            </div>

            <div className="my-auto text-center">
              <p className="font-editorial text-3xl font-semibold text-stone-900 sm:text-4xl dark:text-white">
                {current.word}
              </p>
              <div className="mt-2.5 flex items-center justify-center gap-2 text-sm text-stone-500 dark:text-stone-400">
                <span className="font-mono">{current.phonetic}</span>
                <span>·</span>
                <span className="italic">{current.partOfSpeech}</span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSpeak(current.word);
                }}
                className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-[#faf8f5] px-4 py-2 text-xs font-medium text-stone-700 transition hover:border-stone-300 hover:bg-stone-100 active:scale-95 dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-200"
              >
                <Volume2 className="h-4 w-4" />
                Nghe phát âm (UK)
              </button>
            </div>

            <p className="flex items-center justify-center gap-1.5 text-xs text-stone-400 dark:text-stone-500">
              <RotateCw className="h-3.5 w-3.5" />
              Nhấn thẻ hoặc phím Space để lật
            </p>
          </div>

          {/* BACK — Zero-shift fixed-slot layout */}
          <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col rounded-3xl border border-stone-200 bg-[#faf8f5] p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-[#1c2028]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-teal-700 uppercase dark:text-teal-400">
                {current.word} ({current.partOfSpeech})
              </span>
              <div className="flex items-center gap-1.5">
                {!showVi && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPeekViOnCard((p) => !p);
                    }}
                    className={`inline-flex min-w-[96px] items-center justify-center gap-1 rounded-full border px-3 py-1 text-xs font-medium transition ${
                      peekViOnCard
                        ? 'border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-400 dark:bg-teal-500/20 dark:text-teal-200'
                        : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-white/10 dark:bg-[#14171c] dark:text-stone-200'
                    }`}
                  >
                    <Languages className="h-3.5 w-3.5" />
                    <span>{peekViOnCard ? 'Ẩn dịch' : 'Xem dịch'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSpeak(current.example);
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50 dark:border-white/10 dark:bg-[#14171c] dark:text-stone-200"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Nghe ví dụ
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              <div>
                <p className="font-editorial text-lg font-semibold leading-snug text-stone-900 sm:text-xl dark:text-white">
                  {current.meaningEn}
                </p>
                <ViSlot
                  show={showVietnameseBack}
                  className="mt-1 text-base font-semibold text-teal-700 dark:text-teal-300"
                >
                  {current.meaningVi}
                </ViSlot>
              </div>

              <div className="rounded-xl border border-stone-200/80 bg-white p-3.5 dark:border-white/[0.08] dark:bg-[#14171c]">
                <p className="text-sm font-medium leading-relaxed text-stone-900 dark:text-stone-100">
                  “{current.example}”
                </p>
                <ViSlot
                  show={showVietnameseBack}
                  className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400"
                >
                  {current.exampleVi}
                </ViSlot>
              </div>

              {current.collocation && (
                <p className="text-xs text-stone-700 dark:text-stone-300">
                  <span className="font-semibold">Collocation:</span> {current.collocation}
                </p>
              )}
            </div>

            <p className="mt-auto pt-3 text-center text-xs text-stone-400 dark:text-stone-500">
              Chọn trạng thái bên dưới để sang thẻ tiếp theo
            </p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={goPrev}
          className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-50 active:scale-95 dark:border-white/10 dark:bg-[#181b21] dark:text-stone-200"
        >
          <ChevronLeft className="h-4 w-4" />
          Trước
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onSetMastery(current.id, 'learning');
              goNext();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-sm font-medium text-amber-900 transition hover:bg-amber-100 active:scale-95 dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200"
          >
            <Clock className="h-4 w-4" />
            Ôn lại
          </button>
          <button
            type="button"
            onClick={() => {
              onSetMastery(current.id, 'mastered');
              goNext();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-teal-800 active:scale-95 dark:bg-teal-600"
          >
            <CheckCircle2 className="h-4 w-4" />
            Đã thuộc
          </button>
        </div>

        <button
          type="button"
          onClick={goNext}
          className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-50 active:scale-95 dark:border-white/10 dark:bg-[#181b21] dark:text-stone-200"
        >
          Tiếp
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
