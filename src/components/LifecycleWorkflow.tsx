import { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { LIFECYCLE_STEPS } from '../data/content';
import type { Lang } from '../types/catalog';

interface LifecycleWorkflowProps {
  lang: Lang;
}

export function LifecycleWorkflow({ lang }: LifecycleWorkflowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % LIFECYCLE_STEPS.length);
    }, 2400);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const progressPercent = (activeIndex / (LIFECYCLE_STEPS.length - 1)) * 100;

  return (
    <div
      className="mt-14"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-medium tracking-wide text-slate-400">
          {lang === 'id' ? 'Alur Dukungan Terintegrasi' : 'End-to-End Lifecycle Workflow'}
        </p>
        <span className="font-mono text-[11px] text-slate-500 tabular-nums">
          {String(activeIndex + 1).padStart(2, '0')} / {String(LIFECYCLE_STEPS.length).padStart(2, '0')}
        </span>
      </div>

      {/* Animated connecting track (desktop) */}
      <div className="relative mt-5 hidden lg:block h-[2px] w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full bg-blue-500 transition-transform duration-700 ease-out origin-left"
          style={{ transform: `scaleX(${Math.max(0.06, progressPercent / 100)})` }}
        />
        <div className="workflow-beam pointer-events-none absolute inset-y-0 left-0 w-1/4" />
      </div>

      {/* 5 animated step nodes */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-4 lg:grid-cols-5 lg:gap-4">
        {LIFECYCLE_STEPS.map((s, idx) => {
          const isActive = idx === activeIndex;
          const isDone = idx < activeIndex;

          return (
            <button
              key={s.step}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group relative flex flex-col items-start rounded-lg border p-4 text-left transition-all duration-300 cursor-pointer ${
                isActive
                  ? 'border-blue-500/80 bg-slate-800/90 -translate-y-0.5 shadow-sm shadow-blue-950/40'
                  : isDone
                    ? 'border-slate-700 bg-slate-800/40 hover:border-slate-600'
                    : 'border-slate-800 bg-slate-900/50 opacity-75 hover:border-slate-700 hover:opacity-100'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={`font-mono text-xs font-semibold tabular-nums transition-colors duration-300 ${
                    isActive
                      ? 'text-blue-400'
                      : isDone
                        ? 'text-slate-300'
                        : 'text-slate-500'
                  }`}
                >
                  {s.step}
                </span>

                {idx < LIFECYCLE_STEPS.length - 1 && (
                  <ChevronRight
                    className={`hidden lg:block h-3.5 w-3.5 transition-all duration-300 ${
                      isActive
                        ? 'translate-x-1 text-blue-400 opacity-100'
                        : isDone
                          ? 'text-slate-500 opacity-80'
                          : 'text-slate-700 opacity-40'
                    }`}
                    aria-hidden="true"
                  />
                )}
              </div>

              <p
                className={`mt-2 font-display text-sm font-semibold transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-slate-200'
                }`}
              >
                {s.title[lang]}
              </p>

              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {s.desc[lang]}
              </p>

              {/* Active step bottom sweep bar */}
              <span
                className="mt-3 block h-[2px] w-full overflow-hidden rounded-full bg-slate-700/60"
                aria-hidden="true"
              >
                <span
                  className={`block h-full origin-left bg-blue-500 transition-transform duration-500 ${
                    isDone ? 'scale-x-100 opacity-60' : isActive ? 'workflow-step-fill' : 'scale-x-0'
                  }`}
                />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
