import { Lightbulb } from 'lucide-react';
import type { ExamTip } from '../types/curriculum';
import { useTranslation } from '../context/TranslationContext';
import { ViSlot } from './ViSlot';

export function ExamTipBox({ tip }: { tip: ExamTip }) {
  const { showVi } = useTranslation();

  return (
    <div className="rounded-xl border border-amber-200/80 border-l-4 border-l-amber-500 bg-amber-50/60 p-5 dark:border-amber-500/25 dark:border-l-amber-400 dark:bg-amber-950/20">
      <div className="flex items-start gap-3">
        <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
        <div className="space-y-1.5 text-sm leading-relaxed">
          <p className="font-semibold text-stone-900 dark:text-amber-200">
            IELTS Exam Tip — {tip.title}
          </p>
          <p className="text-stone-700 dark:text-stone-200">{tip.contentEn}</p>
          <ViSlot show={showVi} className="text-stone-800 dark:text-amber-100/90">
            <span className="font-semibold">Mẹo tiếng Việt:</span> {tip.contentVi}
          </ViSlot>
        </div>
      </div>
    </div>
  );
}
