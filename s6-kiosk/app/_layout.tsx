import { Stack } from 'expo-router';
import { useEffect, useRef } from 'react';
import { useKioskStore } from '@/store/kioskStore';
import { StatusBar } from 'expo-status-bar';

const IDLE_TIMEOUT_MS = 2 * 60 * 1000; // 2 minutos de inatividade

export default function RootLayout() {
  const { resetToIdle, isProcessing } = useKioskStore();
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);

  const resetIdleTimer = () => {
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
    }
    
    if (!isProcessing) {
      idleTimerRef.current = setTimeout(() => {
        resetToIdle();
      }, IDLE_TIMEOUT_MS);
    }
  };

  useEffect(() => {
    resetIdleTimer();
    
    const handleUserActivity = () => {
      resetIdleTimer();
    };

    window.addEventListener('touchstart', handleUserActivity);
    window.addEventListener('mousedown', handleUserActivity);
    window.addEventListener('keydown', handleUserActivity);
    window.addEventListener('scroll', handleUserActivity);

    return () => {
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }
      window.removeEventListener('touchstart', handleUserActivity);
      window.removeEventListener('mousedown', handleUserActivity);
      window.removeEventListener('keydown', handleUserActivity);
      window.removeEventListener('scroll', handleUserActivity);
    };
  }, [isProcessing]);

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#F8F9FA' },
          animation: 'slide_from_right',
          animationDuration: 250,
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="language" />
        <Stack.Screen name="order-type" />
        <Stack.Screen name="table-select" />
        <Stack.Screen name="catalog" />
        <Stack.Screen name="product-detail" />
        <Stack.Screen name="cart" />
        <Stack.Screen name="checkout" />
        <Stack.Screen name="payment" />
        <Stack.Screen name="payment-error" />
        <Stack.Screen name="confirmation" />
        <Stack.Screen name="cancelled" />
      </Stack>
    </>
  );
}
