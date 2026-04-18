import { useCallback } from 'react';

/**
 * Simulates haptic feedback using subtle visual "blooms" 
 * since real haptics are limited in browser iframes.
 */
export function useHaptics() {
  const trigger = useCallback((intensity: 'light' | 'medium' | 'heavy' = 'light') => {
    // We could add sound or specific visual ripples here
    // For now, this is a hook to be extended when real vibration is needed
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      const duration = intensity === 'light' ? 10 : intensity === 'medium' ? 20 : 50;
      try {
        navigator.vibrate(duration);
      } catch (e) {
        // Ignore iframe restrictions
      }
    }
  }, []);

  return { trigger };
}
