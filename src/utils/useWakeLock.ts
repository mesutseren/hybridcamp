import { useEffect, useRef, useState } from 'react';

interface WakeLockSentinelLike {
  released: boolean;
  release: () => Promise<void>;
  addEventListener?: (type: 'release', listener: () => void) => void;
  removeEventListener?: (type: 'release', listener: () => void) => void;
}

interface WakeLockApiLike {
  request: (type: 'screen') => Promise<WakeLockSentinelLike>;
}

function getWakeLockApi(): WakeLockApiLike | null {
  if (typeof navigator === 'undefined') return null;
  const candidate = (navigator as unknown as { wakeLock?: WakeLockApiLike }).wakeLock;
  if (candidate && typeof candidate.request === 'function') {
    return candidate;
  }
  return null;
}

export function useWakeLock(shouldKeepAwake: boolean): {
  supported: boolean;
  active: boolean;
} {
  const supported = getWakeLockApi() !== null;
  const [locked, setLocked] = useState(false);
  const sentinelRef = useRef<WakeLockSentinelLike | null>(null);

  useEffect(() => {
    const wakeLockApi = getWakeLockApi();
    if (!wakeLockApi || !shouldKeepAwake) {
      return;
    }

    let cancelled = false;

    const handleRelease = () => {
      if (!cancelled) {
        setLocked(false);
      }
    };

    const releaseCurrent = async () => {
      const current = sentinelRef.current;
      sentinelRef.current = null;
      if (current) {
        current.removeEventListener?.('release', handleRelease);
        try {
          if (!current.released) {
            await current.release();
          }
        } catch {
          // Sessizce pas geç
        }
      }
    };

    const requestLock = async () => {
      if (cancelled) return;
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible') {
        return;
      }
      if (sentinelRef.current && !sentinelRef.current.released) {
        return;
      }
      try {
        const sentinel = await wakeLockApi.request('screen');
        if (cancelled) {
          sentinel.release().catch(() => {});
          return;
        }
        sentinelRef.current = sentinel;
        sentinel.addEventListener?.('release', handleRelease);
        setLocked(true);
      } catch {
        if (!cancelled) {
          setLocked(false);
        }
      }
    };

    const handleVisibilityChange = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        void requestLock();
      }
    };

    void requestLock();
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }

    return () => {
      cancelled = true;
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      }
      void releaseCurrent();
    };
  }, [supported, shouldKeepAwake]);

  return {
    supported,
    active: supported && shouldKeepAwake && locked,
  };
}
