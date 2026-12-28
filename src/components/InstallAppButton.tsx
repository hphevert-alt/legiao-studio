import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

function isStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  const mq = window.matchMedia?.('(display-mode: standalone)').matches === true;
  const iosStandalone =
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
  return mq || iosStandalone;
}

export function InstallAppButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState<boolean>(() => isStandaloneMode());
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    const media = window.matchMedia?.('(display-mode: standalone)');
    const handleDisplayChange = () => {
      if (isStandaloneMode()) {
        setInstalled(true);
        setDeferredPrompt(null);
      }
    };

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      if (!isStandaloneMode()) {
        setDeferredPrompt(event as BeforeInstallPromptEvent);
      }
    };

    const handleAppInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    media?.addEventListener?.('change', handleDisplayChange);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      media?.removeEventListener?.('change', handleDisplayChange);
    };
  }, []);

  if (installed || !deferredPrompt) {
    return null;
  }

  async function handleInstall() {
    if (!deferredPrompt || installing) return;
    setInstalling(true);
    try {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setInstalled(true);
      }
      setDeferredPrompt(null);
    } catch {
      setDeferredPrompt(null);
    } finally {
      setInstalling(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleInstall}
      disabled={installing}
      className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border border-[#FACC15]/55 bg-[#1B190C]/90 hover:bg-[#2A2611] text-[#FACC15] text-sm font-black whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:opacity-60"
    >
      <Download className="w-4 h-4 shrink-0" />
      <span>Instalar app</span>
    </button>
  );
}
