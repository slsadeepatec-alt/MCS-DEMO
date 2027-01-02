'use client';

import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';

export function ScrollRevealSections({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const previousPathRef = useRef(pathname);
  const [hasNavigated, setHasNavigated] = useState(false);

  useEffect(() => {
    if (previousPathRef.current !== pathname) {
      previousPathRef.current = pathname;
      const raf = requestAnimationFrame(() => setHasNavigated(true));
      return () => cancelAnimationFrame(raf);
    }
  }, [pathname]);

  if (pathname.startsWith('/admin')) {
    return <div className="contents page-scroll-reveals">{children}</div>;
  }

  return (
    <div className="page-scroll-reveals relative">
      {hasNavigated && !reduceMotion && (
        <motion.div
          key={`route-progress-${pathname}`}
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#274A9B] via-[#F15A24] to-[#0D9488]"
        />
      )}
      <motion.div
        key={pathname}
        initial={hasNavigated && !reduceMotion ? { opacity: 0, y: 14 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
