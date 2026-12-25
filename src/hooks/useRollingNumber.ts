import { useEffect, useRef, useState } from 'react';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Smoothly animates a numeric value with requestAnimationFrame using an ease-out
 * cubic curve, producing a tactile rolling odometer feel. Automatically snaps
 * immediately when `prefers-reduced-motion: reduce` is active.
 */
export function useRollingNumber(target: number, durationMs = 340): number {
  const [displayValue, setDisplayValue] = useState<number>(target);
  const currentRef = useRef<number>(target);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    if (!Number.isFinite(target) || prefersReducedMotion()) {
      currentRef.current = Number.isFinite(target) ? target : 0;
      return;
    }

    if (Math.abs(target - currentRef.current) < 1e-10) {
      return;
    }

    const startValue = currentRef.current;
    const delta = target - startValue;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Ease-out cubic for a gentle settling deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = startValue + delta * eased;

      currentRef.current = next;
      setDisplayValue(next);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        currentRef.current = target;
        setDisplayValue(target);
        frameRef.current = null;
      }
    };

    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
    }
    frameRef.current = requestAnimationFrame(step);

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [target, durationMs]);

  if (!Number.isFinite(target)) return 0;
  if (prefersReducedMotion()) return target;
  return displayValue;
}
