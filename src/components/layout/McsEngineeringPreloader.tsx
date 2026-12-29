'use client';

import { useEffect, useState } from 'react';

const RAY_ANGLES = [
  [2, 15],
  [17.5, 25],
  [27.5, 34.5],
  [37, 43.5],
  [46, 52],
  [54.5, 60.5],
  [63, 69],
  [71.5, 77.5],
  [80, 86.5],
] as const;

const PILLARS = [
  { label: 'Design', threshold: 15 },
  { label: 'Construct', threshold: 38 },
  { label: 'MEP Work', threshold: 62 },
  { label: 'Maintain', threshold: 85 },
];

const STAGES = [
  { max: 25, text: 'Drafting architectural & building design models...' },
  { max: 50, text: 'Staging construction schedules & structural specs...' },
  { max: 78, text: 'Calibrating mechanical, electrical & plumbing (MEP)...' },
  { max: 99, text: 'Verifying maintenance & quality assurance systems...' },
  { max: 100, text: 'All engineering systems ready.' },
];

function getRayPoint(degrees: number, side: 'left' | 'right', radius?: number) {
  const radians = (degrees * Math.PI) / 180;
  const distance = radius ?? 134 / (Math.cos(radians) + (134 / 68) * Math.sin(radians));
  const x = side === 'left' ? 100 - distance * Math.sin(radians) : 100 + distance * Math.sin(radians);

  return {
    x: x.toFixed(2),
    y: (146 - distance * Math.cos(radians)).toFixed(2),
  };
}

function LogoRays() {
  return (
    <g>
      {RAY_ANGLES.flatMap(([start, end], index) =>
        (['left', 'right'] as const).map((side) => {
          const outerStart = getRayPoint(start, side);
          const outerEnd = getRayPoint(end, side);
          const innerEnd = getRayPoint(end, side, 34);
          const innerStart = getRayPoint(start, side, 34);
          const arcSweep = side === 'left' ? 1 : 0;
          const fill = side === 'left' ? 'url(#mcs-loader-blue)' : 'url(#mcs-loader-orange)';

          return (
            <path
              key={`${side}-${index}`}
              d={`M ${outerStart.x} ${outerStart.y} L ${outerEnd.x} ${outerEnd.y} L ${innerEnd.x} ${innerEnd.y} A 34 34 0 0 ${arcSweep} ${innerStart.x} ${innerStart.y} Z`}
              fill={fill}
              className="mcs-loader-ray"
              style={{ animationDelay: `${220 + (8 - index) * 65}ms, 1.6s` }}
            />
          );
        })
      )}
    </g>
  );
}

export function McsEngineeringPreloader() {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minimumDuration = reducedMotion ? 500 : 3000;
    const startTime = performance.now();
    let frameId = 0;
    let finished = false;
    let hideTimeout: ReturnType<typeof setTimeout> | undefined;

    const finishLoading = () => {
      if (finished) return;
      finished = true;
      setProgress(100);
      document.body.style.overflow = '';
      document.body.removeAttribute('aria-busy');
      hideTimeout = setTimeout(() => setHidden(true), 450);
    };

    const handlePageLoad = () => {
      if (performance.now() - startTime >= minimumDuration) finishLoading();
    };

    window.addEventListener('load', handlePageLoad, { once: true });
    document.body.style.overflow = 'hidden';
    document.body.setAttribute('aria-busy', 'true');

    // Hard safety timeout so the preloader can never stall on throttled tabs or late load events
    const safetyTimeout = setTimeout(finishLoading, minimumDuration + 1200);

    const tick = (now: number) => {
      const elapsed = Math.max(0, now - startTime);
      const ratio = Math.min(elapsed / minimumDuration, 1);
      const easedProgress = 1 - Math.pow(1 - ratio, 2.2);
      const pageLoaded = document.readyState === 'complete';
      const nextProgress = Math.max(
        0,
        Math.min(Math.round(easedProgress * 100), pageLoaded ? 100 : 94)
      );

      setProgress(nextProgress);

      if (elapsed < minimumDuration || !pageLoaded) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        finishLoading();
      }
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('load', handlePageLoad);
      window.cancelAnimationFrame(frameId);
      clearTimeout(safetyTimeout);
      if (hideTimeout) clearTimeout(hideTimeout);
      document.body.style.overflow = '';
      document.body.removeAttribute('aria-busy');
    };
  }, []);

  const activeStage = STAGES.find((stage) => progress <= stage.max) ?? STAGES[STAGES.length - 1];

  return (
    <div
      id="mcs-preloader"
      role="status"
      aria-live="polite"
      aria-label="Loading MCS Engineering website"
      aria-hidden={hidden}
      className={`mcs-preloader${hidden ? ' is-hidden' : ''}`}
    >
      <div className="mcs-loader-scan" aria-hidden="true" />
      <div className="mcs-loader-corners" aria-hidden="true">
        <span className="corner-mark top-right" />
        <span className="corner-mark bottom-left" />
        <span className="top-left">CAD-GRID // 01-A</span>
        <span className="top-right">MEP-CORE // READY</span>
        <span className="bottom-left">STD // ISO-ENG</span>
        <span className="bottom-right">ELEV +00.00m</span>
      </div>

      <div className="mcs-loader-content">
        <svg
          className="mcs-loader-logo"
          viewBox="0 0 200 162"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mcs-loader-blue" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#223A7D" />
              <stop offset="60%" stopColor="#2E4D9F" />
              <stop offset="100%" stopColor="#3B5CB8" />
            </linearGradient>
            <linearGradient id="mcs-loader-orange" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F57B20" />
              <stop offset="55%" stopColor="#EB481E" />
              <stop offset="100%" stopColor="#D42818" />
            </linearGradient>
          </defs>
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M 100 10 L 30 146 L 170 146 Z"
              stroke="#2B4896"
              strokeOpacity="0.22"
              strokeWidth="1"
              className="mcs-loader-wireframe"
            />
            <path
              d="M 65 146 A 35 35 0 0 1 135 146"
              stroke="#EC531E"
              strokeOpacity="0.32"
              strokeWidth="1"
              className="mcs-loader-arc"
            />
            <line
              x1="100"
              y1="2"
              x2="100"
              y2="152"
              stroke="#94A3B8"
              strokeOpacity="0.35"
              strokeWidth="0.75"
              strokeDasharray="3 3"
            />
          </g>
          <LogoRays />
        </svg>

        <h1 className="mcs-loader-title">Mcs Engineering</h1>
        <p className="mcs-loader-tagline">
          Building Design, Construction, All The MEP Work and Maintenance Services
        </p>
        <div className="mcs-loader-accent" aria-hidden="true" />

        <div className="mcs-loader-controls">
          <div className="mcs-loader-pillars">
            {PILLARS.map((pillar, index) => {
              const active = progress >= pillar.threshold;

              return (
                <div
                  key={pillar.label}
                  className={`mcs-loader-pillar${active ? ` active accent-${index < 2 ? 'blue' : 'orange'}` : ''}`}
                >
                  <span className="mcs-loader-dot" />
                  <span>{pillar.label}</span>
                </div>
              );
            })}
          </div>

          <div className="mcs-loader-status">
            <span>{activeStage.text}</span>
            <span className="mcs-loader-percent">{progress}%</span>
          </div>
          <div
            className="mcs-loader-track"
            role="progressbar"
            aria-label="Website loading progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <span className="mcs-loader-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
