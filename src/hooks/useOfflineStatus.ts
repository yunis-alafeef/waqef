import { useEffect, useState } from 'react';
import { registerSW } from 'virtual:pwa-register';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

export function useOfflineReadiness() {
  const isStandaloneFile =
    (typeof __IS_STANDALONE_HTML__ !== 'undefined' && __IS_STANDALONE_HTML__) ||
    (typeof window !== 'undefined' && window.location.protocol === 'file:');

  const [isOfflineReady, setIsOfflineReady] = useState<boolean>(isStandaloneFile);
  const [isCaching, setIsCaching] = useState<boolean>(!isStandaloneFile);
  const [cachedCount, setCachedCount] = useState<number>(0);

  useEffect(() => {
    if (isStandaloneFile) {
      setIsOfflineReady(true);
      setIsCaching(false);
      return;
    }

    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      setIsCaching(false);
      return;
    }

    let mounted = true;

    const inspectCaches = async () => {
      try {
        if (!('caches' in window)) return;
        const keys = await caches.keys();
        let total = 0;
        for (const key of keys) {
          const cache = await caches.open(key);
          const entries = await cache.keys();
          total += entries.length;
        }
        if (mounted) {
          setCachedCount(total);
          if (total > 0) {
            setIsOfflineReady(true);
            setIsCaching(false);
          }
        }
      } catch {
        // Ignore Cache API inspection errors
      }
    };

    const updateSW = registerSW({
      immediate: true,
      onOfflineReady() {
        if (!mounted) return;
        setIsOfflineReady(true);
        setIsCaching(false);
        void inspectCaches();
      },
      onNeedRefresh() {
        void updateSW(true);
      },
      onRegisteredSW(_swUrl, registration) {
        if (!mounted) return;
        if (registration?.active) {
          void inspectCaches();
        }
      },
      onRegisterError() {
        if (!mounted) return;
        setIsCaching(false);
      },
    });

    navigator.serviceWorker.ready
      .then(() => {
        if (!mounted) return;
        setIsOfflineReady(true);
        setIsCaching(false);
        void inspectCaches();
      })
      .catch(() => {
        if (mounted) setIsCaching(false);
      });

    return () => {
      mounted = false;
    };
  }, [isStandaloneFile]);

  return {
    isOfflineReady,
    isCaching,
    cachedCount,
    isStandaloneFile,
  };
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true ||
      window.location.protocol === 'file:';
    setIsInstalled(isStandalone);

    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIOSDevice);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: !!deferredPrompt,
    isInstalled,
    isIOS,
    install,
  };
}
