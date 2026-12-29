'use client';

import React, { useEffect, useRef, useState } from 'react';

export type MotionEffect =
  | 'rise'
  | 'scale'
  | 'slide-left'
  | 'slide-right'
  | 'draw-x'
  | 'draw-y';

interface MotionRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
  effect?: MotionEffect;
  /**
   * When true (default), elements smoothly animate into view both when
   * scrolling DOWN (from +yOffset) and scrolling UP (from -yOffset).
   */
  bidirectional?: boolean;
}

type RevealPhase = 'visible' | 'hidden-below' | 'hidden-above';
type ObserverHandler = (entry: IntersectionObserverEntry) => void;

const observerCallbacks = new WeakMap<Element, ObserverHandler>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const cb = observerCallbacks.get(entry.target);
          cb?.(entry);
        }
      },
      {
        threshold: 0.04,
        rootMargin: '0px 0px -16px 0px',
      }
    );
  }
  return sharedObserver;
}

let reducedMotionQuery: MediaQueryList | null = null;
const reducedMotionListeners = new Set<(matches: boolean) => void>();

function subscribeReducedMotion(listener: (matches: boolean) => void): () => void {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }
  if (!reducedMotionQuery) {
    reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionQuery.addEventListener?.('change', (e) => {
      for (const fn of reducedMotionListeners) {
        fn(e.matches);
      }
    });
  }
  reducedMotionListeners.add(listener);
  listener(reducedMotionQuery.matches);
  return () => {
    reducedMotionListeners.delete(listener);
  };
}

export function MotionReveal({
  children,
  delay = 0,
  className = '',
  yOffset = 20,
  effect = 'rise',
  bidirectional = true,
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<RevealPhase>('visible');
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    let active = true;
    const raf = requestAnimationFrame(() => {
      if (!active) return;
    });
    const unsubscribe = subscribeReducedMotion((matches) => {
      if (active) setReducedMotion(matches);
    });
    return () => {
      active = false;
      cancelAnimationFrame(raf);
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const node = ref.current;
    const observer = getSharedObserver();
    if (!node || !observer) {
      return;
    }

    const raf = requestAnimationFrame(() => {
      const initialRect = node.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (initialRect.top >= vh * 0.96) {
        setPhase('hidden-below');
      } else if (initialRect.bottom <= vh * 0.04 && bidirectional) {
        setPhase('hidden-above');
      } else {
        setPhase('visible');
      }
    });

    observerCallbacks.set(node, (entry) => {
      if (entry.isIntersecting) {
        setPhase('visible');
        if (!bidirectional) {
          observer.unobserve(entry.target);
          observerCallbacks.delete(entry.target);
        }
      } else if (bidirectional) {
        const rect = entry.boundingClientRect;
        const currentVh = window.innerHeight || document.documentElement.clientHeight;
        if (rect.top >= currentVh * 0.88) {
          setPhase('hidden-below');
        } else if (rect.bottom <= currentVh * 0.12) {
          setPhase('hidden-above');
        }
      }
    });

    observer.observe(node);
    return () => {
      cancelAnimationFrame(raf);
      observer.unobserve(node);
      observerCallbacks.delete(node);
    };
  }, [bidirectional, reducedMotion]);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const translateY =
    phase === 'hidden-below' ? yOffset : phase === 'hidden-above' ? -yOffset : 0;
  const opacity = phase === 'visible' ? 1 : 0;

  let transform: string;
  if (effect === 'draw-x') {
    transform = `scaleX(${opacity})`;
  } else if (effect === 'draw-y') {
    transform = `scaleY(${opacity})`;
  } else if (effect === 'scale') {
    const scale = phase === 'visible' ? 1 : 0.96;
    transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
  } else if (effect === 'slide-left') {
    const x = phase === 'visible' ? 0 : -22;
    transform = `translate3d(${x}px, ${Math.round(translateY * 0.35)}px, 0)`;
  } else if (effect === 'slide-right') {
    const x = phase === 'visible' ? 0 : 22;
    transform = `translate3d(${x}px, ${Math.round(translateY * 0.35)}px, 0)`;
  } else {
    transform = `translate3d(0, ${translateY}px, 0)`;
  }

  const clampedDelay = Math.min(Math.max(delay, 0), 0.36);

  return (
    <div
      ref={ref}
      style={{
        opacity,
        transform,
        transformOrigin:
          effect === 'draw-x'
            ? 'left center'
            : effect === 'draw-y'
              ? 'top center'
              : 'center center',
        transitionProperty: 'opacity, transform',
        transitionDuration: '520ms',
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay:
          phase === 'visible' && clampedDelay > 0
            ? `${Math.round(clampedDelay * 1000)}ms`
            : '0ms',
        willChange: phase === 'visible' ? 'auto' : 'opacity, transform',
      }}
      className={className}
    >
      {children}
    </div>
  );
}
