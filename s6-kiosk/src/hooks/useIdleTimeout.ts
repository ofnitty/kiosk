import { useEffect, useRef, useCallback } from 'react';
import { useKioskStore } from '@/store/kioskStore';

const DEFAULT_IDLE_TIMEOUT_MS = 2 * 60 * 1000; // 2 minutos

export function useIdleTimeout(timeoutMs: number = DEFAULT_IDLE_TIMEOUT_MS) {
  const { resetToIdle, isProcessing } = useKioskStore();
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    if (!isProcessing) {
      timerRef.current = setTimeout(() => {
        resetToIdle();
      }, timeoutMs);
    }
  }, [resetToIdle, isProcessing, timeoutMs]);

  useEffect(() => {
    resetTimer();

    const events = [
      'touchstart',
      'mousedown',
      'keydown',
      'scroll',
      'click',
      'mousemove',
    ];

    const handleUserActivity = () => {
      resetTimer();
    };

    events.forEach((event) => {
      window.addEventListener(event, handleUserActivity, { passive: true });
    });

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      events.forEach((event) => {
        window.removeEventListener(event, handleUserActivity);
      });
    };
  }, [resetTimer]);

  return { resetTimer };
}
