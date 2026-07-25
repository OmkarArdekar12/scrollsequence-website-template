"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const TRANSITION_LOCK_MS = 850;
export const AUTOPLAY_DURATION_MS = 4200;
const WHEEL_THRESHOLD = 12;
const SWIPE_THRESHOLD = 45;

export function useSlideNavigation(total: number) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(false);
  const lockRef = useRef(false);
  const touchStartY = useRef<number | null>(null);
  const safeTotal = Math.max(total, 1);

  const lock = useCallback(() => {
    lockRef.current = true;
    window.setTimeout(() => {
      lockRef.current = false;
    }, TRANSITION_LOCK_MS);
  }, []);

  const goTo = useCallback(
    (i: number, manual = true) => {
      if (lockRef.current) return;
      const next = ((i % safeTotal) + safeTotal) % safeTotal;
      setActiveIndex(next);
      lock();
      if (manual) setIsAutoplay(false);
    },
    [safeTotal, lock],
  );

  const next = useCallback(
    (manual = true) => {
      if (lockRef.current) return;
      setActiveIndex((p) => (p + 1) % safeTotal);
      lock();
      if (manual) setIsAutoplay(false);
    },
    [safeTotal, lock],
  );

  const prev = useCallback(
    (manual = true) => {
      if (lockRef.current) return;
      setActiveIndex((p) => (p - 1 + safeTotal) % safeTotal);
      lock();
      if (manual) setIsAutoplay(false);
    },
    [safeTotal, lock],
  );

  const toggleAutoplay = useCallback(() => {
    setIsAutoplay((v) => !v);
  }, []);

  const stopAutoplay = useCallback(() => setIsAutoplay(false), []);

  useEffect(() => {
    if (!isAutoplay) return;
    const id = window.setTimeout(() => {
      setActiveIndex((p) => (p + 1) % safeTotal);
      lock();
    }, AUTOPLAY_DURATION_MS);
    return () => window.clearTimeout(id);
  }, [isAutoplay, activeIndex, safeTotal, lock]);

  const onWheel = useCallback(
    (e: React.WheelEvent) => {
      if (Math.abs(e.deltaY) < WHEEL_THRESHOLD) return;
      if (e.deltaY > 0) next(true);
      else prev(true);
    },
    [next, prev],
  );

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartY.current = e.touches[0]?.clientY ?? null;
  }, []);

  const onTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (touchStartY.current === null) return;
      const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
      const delta = touchStartY.current - endY;
      touchStartY.current = null;
      if (Math.abs(delta) < SWIPE_THRESHOLD) return;
      if (delta > 0) next(true);
      else prev(true);
    },
    [next, prev],
  );

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (["ArrowDown", "ArrowRight", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        next(true);
      } else if (["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key)) {
        e.preventDefault();
        prev(true);
      } else if (e.key === "Escape") {
        stopAutoplay();
      }
    }
    window.addEventListener("keydown", onKeyDown, { passive: false });
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [next, prev, stopAutoplay]);

  return {
    activeIndex,
    isAutoplay,
    goTo,
    next,
    prev,
    toggleAutoplay,
    onWheel,
    onTouchStart,
    onTouchEnd,
  };
}
