import type { AccentColor } from '../types/curriculum';

export interface AccentClasses {
  badge: string;
  softBg: string;
  border: string;
  text: string;
  bar: string;
  dot: string;
  button: string;
}

/**
 * Muted, cohesive academic editorial accent palette
 * Designed for calm readability without neon glare in light or dark mode.
 */
export const ACCENT_MAP: Record<AccentColor, AccentClasses> = {
  indigo: {
    badge: 'bg-[#edf2f7] text-[#1e3a5f] dark:bg-[#1e3a5f]/35 dark:text-[#93c5fd]',
    softBg: 'bg-[#f4f7fa] dark:bg-[#161c26]',
    border: 'border-[#dce5ef] dark:border-[#243044]',
    text: 'text-[#1e3a5f] dark:text-[#93c5fd]',
    bar: 'bg-[#1e3a5f] dark:bg-[#60a5fa]',
    dot: 'bg-[#1e3a5f] dark:bg-[#60a5fa]',
    button: 'bg-[#1e3a5f] hover:bg-[#162d4b] text-white dark:bg-[#2b548a] dark:hover:bg-[#3464a3]',
  },
  emerald: {
    badge: 'bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300',
    softBg: 'bg-[#f3f9f8] dark:bg-[#141f1f]',
    border: 'border-teal-200/70 dark:border-teal-900/60',
    text: 'text-teal-700 dark:text-teal-300',
    bar: 'bg-teal-700 dark:bg-teal-400',
    dot: 'bg-teal-600 dark:bg-teal-400',
    button: 'bg-teal-700 hover:bg-teal-800 text-white dark:bg-teal-600 dark:hover:bg-teal-500',
  },
  amber: {
    badge: 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
    softBg: 'bg-[#fbf8f1] dark:bg-[#1f1c16]',
    border: 'border-amber-200/70 dark:border-amber-900/60',
    text: 'text-amber-700 dark:text-amber-300',
    bar: 'bg-amber-600 dark:bg-amber-400',
    dot: 'bg-amber-600 dark:bg-amber-400',
    button: 'bg-amber-700 hover:bg-amber-800 text-white dark:bg-amber-600 dark:hover:bg-amber-500',
  },
  sky: {
    badge: 'bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300',
    softBg: 'bg-[#f4f9fc] dark:bg-[#141d24]',
    border: 'border-sky-200/70 dark:border-sky-900/60',
    text: 'text-sky-700 dark:text-sky-300',
    bar: 'bg-sky-700 dark:bg-sky-400',
    dot: 'bg-sky-600 dark:bg-sky-400',
    button: 'bg-sky-700 hover:bg-sky-800 text-white dark:bg-sky-600 dark:hover:bg-sky-500',
  },
  rose: {
    badge: 'bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
    softBg: 'bg-[#fcf5f6] dark:bg-[#211619]',
    border: 'border-rose-200/70 dark:border-rose-900/60',
    text: 'text-rose-700 dark:text-rose-300',
    bar: 'bg-rose-700 dark:bg-rose-400',
    dot: 'bg-rose-600 dark:bg-rose-400',
    button: 'bg-rose-700 hover:bg-rose-800 text-white dark:bg-rose-600 dark:hover:bg-rose-500',
  },
  violet: {
    badge: 'bg-slate-100 text-slate-800 dark:bg-slate-800/80 dark:text-slate-200',
    softBg: 'bg-[#f6f6f9] dark:bg-[#181920]',
    border: 'border-slate-200/80 dark:border-slate-800',
    text: 'text-slate-700 dark:text-slate-300',
    bar: 'bg-slate-700 dark:bg-slate-400',
    dot: 'bg-slate-600 dark:bg-slate-400',
    button: 'bg-slate-800 hover:bg-slate-900 text-white dark:bg-slate-700 dark:hover:bg-slate-600',
  },
  teal: {
    badge: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
    softBg: 'bg-[#f3f9f6] dark:bg-[#141f1a]',
    border: 'border-emerald-200/70 dark:border-emerald-900/60',
    text: 'text-emerald-700 dark:text-emerald-300',
    bar: 'bg-emerald-700 dark:bg-emerald-400',
    dot: 'bg-emerald-600 dark:bg-emerald-400',
    button: 'bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-emerald-600 dark:hover:bg-emerald-500',
  },
  orange: {
    badge: 'bg-orange-50 text-orange-800 dark:bg-orange-950/60 dark:text-orange-300',
    softBg: 'bg-[#fcf7f2] dark:bg-[#211a14]',
    border: 'border-orange-200/70 dark:border-orange-900/60',
    text: 'text-orange-700 dark:text-orange-300',
    bar: 'bg-orange-700 dark:bg-orange-400',
    dot: 'bg-orange-600 dark:bg-orange-400',
    button: 'bg-orange-700 hover:bg-orange-800 text-white dark:bg-orange-600 dark:hover:bg-orange-500',
  },
  cyan: {
    badge: 'bg-cyan-50 text-cyan-800 dark:bg-cyan-950/60 dark:text-cyan-300',
    softBg: 'bg-[#f3f9fb] dark:bg-[#131d21]',
    border: 'border-cyan-200/70 dark:border-cyan-900/60',
    text: 'text-cyan-700 dark:text-cyan-300',
    bar: 'bg-cyan-700 dark:bg-cyan-400',
    dot: 'bg-cyan-600 dark:bg-cyan-400',
    button: 'bg-cyan-700 hover:bg-cyan-800 text-white dark:bg-cyan-600 dark:hover:bg-cyan-500',
  },
  fuchsia: {
    badge: 'bg-stone-100 text-stone-800 dark:bg-stone-800/80 dark:text-stone-200',
    softBg: 'bg-[#f7f5f2] dark:bg-[#1b1917]',
    border: 'border-stone-200/80 dark:border-stone-800',
    text: 'text-stone-700 dark:text-stone-300',
    bar: 'bg-stone-700 dark:bg-stone-400',
    dot: 'bg-stone-600 dark:bg-stone-400',
    button: 'bg-stone-800 hover:bg-stone-900 text-white dark:bg-stone-700 dark:hover:bg-stone-600',
  },
};

export const TRACKABLE_TABS = [
  'vocab',
  'grammar',
  'reading',
  'listening',
  'speaking',
  'writing',
  'review',
] as const;
