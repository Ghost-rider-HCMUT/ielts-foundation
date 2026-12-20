import { useCallback, useEffect, useState } from 'react';
import { detectDevicePlatform, detectInstalledAppMode, type DevicePlatform } from '../utils/appMode';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function usePwaInstall() {
  const [isAppMode, setIsAppMode] = useState<boolean>(() => detectInstalledAppMode());
  const [platform] = useState<DevicePlatform>(() => detectDevicePlatform());
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [justInstalled, setJustInstalled] = useState(false);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const onAppInstalled = () => {
      setDeferredPrompt(null);
      setJustInstalled(true);
      setIsAppMode(true);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);

    const mediaQuery = window.matchMedia?.('(display-mode: standalone)');
    const onDisplayChange = (e: MediaQueryListEvent) => {
      if (e.matches) setIsAppMode(true);
    };
    mediaQuery?.addEventListener?.('change', onDisplayChange);

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
      mediaQuery?.removeEventListener?.('change', onDisplayChange);
    };
  }, []);

  const promptNativeInstall = useCallback(async (): Promise<'accepted' | 'dismissed' | 'unavailable'> => {
    if (!deferredPrompt) return 'unavailable';
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setDeferredPrompt(null);
      setJustInstalled(true);
    }
    return choice.outcome;
  }, [deferredPrompt]);

  return {
    isAppMode,
    platform,
    canNativeInstall: deferredPrompt !== null,
    justInstalled,
    promptNativeInstall,
  };
}
