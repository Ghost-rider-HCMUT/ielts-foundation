export type DevicePlatform = 'ios' | 'android' | 'desktop';

/**
 * Detects whether the user launched the app from an installed Desktop/Mobile icon
 * (PWA standalone mode or manifest start_url `?mode=app`).
 * - Installed App mode -> persists all progress, answers, notes, drafts to localStorage
 * - Normal Web mode    -> pure in-memory classroom session (resets cleanly on F5 reload)
 */
export function detectInstalledAppMode(): boolean {
  if (typeof window === 'undefined') return false;
  const standaloneMedia =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(display-mode: standalone)').matches;
  const iosStandalone = Boolean(
    (window.navigator as Navigator & { standalone?: boolean }).standalone,
  );
  const urlMode = new URLSearchParams(window.location.search).get('mode') === 'app';
  return Boolean(standaloneMedia || iosStandalone || urlMode);
}

export function detectDevicePlatform(): DevicePlatform {
  if (typeof navigator === 'undefined') return 'desktop';
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPad|iPhone|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIOS) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}
