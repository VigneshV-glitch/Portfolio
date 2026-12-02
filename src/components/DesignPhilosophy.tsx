import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/portfolioData';
import { CheckCircle2, Search, Users, GitMerge, Layers, PlaySquare, Code2 } from 'lucide-react';
import { EditorialReveal, EDITORIAL_EASE } from './MotionPrimitives';

const AUTO_ADVANCE_MS = 4000;

const stepIcons = [
  <Search className="w-4 h-4" />,
  <Users className="w-4 h-4" />,
  <GitMerge className="w-4 h-4" />,
  <Layers className="w-4 h-4" />,
  <PlaySquare className="w-4 h-4" />,
  <Code2 className="w-4 h-4" />,
];

export const DesignPhilosophy: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const prefersReducedMotion = useReducedMotion();
  const currentStep = PROCESS_STEPS[activeStep];

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [activeStep, isPaused, prefersReducedMotion]);

  return (
    <section id="process" className="py-24 md:py-36 bg-[#050507] relative border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <EditorialReveal className="max-w-3xl mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0A84FF] mb-4">
            How We Work Together
          </p>

          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-[-0.025em] text-[#F5F5F7] mb-4 leading-[1.14] [text-wrap:balance]">
            From your requirements to a shipped product.
          </h2>

          <p className="text-base text-[#A1A1A6] font-normal leading-[1.65] max-w-[54ch]">
            A transparent, repeatable six-stage workflow that keeps stakeholders aligned, reduces ambiguity, and gives engineering clear direction at every milestone.
          </p>
        </EditorialReveal>

        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          {/* Stage Indicators */}
          <EditorialReveal delay={0.06} className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-medium text-[#A1A1A6]">
                End-to-end delivery workflow
              </span>
              <span className="text-xs font-mono text-[#0A84FF] tabular-nums">
                0{activeStep + 1} / 0{PROCESS_STEPS.length}
              </span>
            </div>

            {/* Desktop Segmented Control */}
            <div
              role="tablist"
              aria-label="Design process stages"
              className="hidden lg:grid lg:grid-cols-6 gap-1.5 editorial-surface p-1.5 rounded-2xl"
            >
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={step.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStep(idx)}
                    className={`relative p-4 rounded-xl text-left transition-colors duration-200 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A84FF] ${
                      isActive ? 'text-[#F5F5F7]' : 'text-[#A1A1A6] hover:text-[#F5F5F7]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="process-active-stage"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-white/[0.09] border border-white/[0.12] shadow-sm"
                        aria-hidden="true"
                      />
                    )}
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-2.5">
                        <span
                          className={`text-xs font-mono tabular-nums ${
                            isActive ? 'text-[#0A84FF]' : 'text-[#6E6E73]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className={isActive ? 'text-[#0A84FF]' : 'text-[#6E6E73]'}>
                          {stepIcons[idx]}
                        </span>
                      </div>
                      <h4 className="text-sm font-semibold leading-snug">{step.title}</h4>
                    </div>

                    {/* 4-second auto-advance progress bar */}
                    {isActive && !prefersReducedMotion && (
                      <motion.span
                        key={`progress-${activeStep}-${isPaused}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused ? 0 : 1 }}
                        transition={{ duration: isPaused ? 0 : AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
                        style={{ transformOrigin: 'left center' }}
                        className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-[#0A84FF]/80 z-20"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Mobile Stage Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:hidden gap-2">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`relative p-3.5 rounded-xl text-left transition-all border overflow-hidden ${
                      isActive
                        ? 'bg-white/[0.09] border-white/[0.16] text-[#F5F5F7]'
                        : 'bg-white/[0.02] border-white/[0.07] text-[#A1A1A6] hover:bg-white/[0.05]'
                    }`}
                  >
                    <span className={`text-xs font-mono block tabular-nums mb-1 ${isActive ? 'text-[#0A84FF]' : 'text-[#6E6E73]'}`}>
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-semibold leading-snug block">{step.title}</span>
                    {isActive && !prefersReducedMotion && (
                      <motion.span
                        key={`mobile-progress-${activeStep}-${isPaused}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused ? 0 : 1 }}
                        transition={{ duration: isPaused ? 0 : AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
                        style={{ transformOrigin: 'left center' }}
                        className="absolute bottom-0 left-2 right-2 h-[2px] rounded-full bg-[#0A84FF]/80"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </EditorialReveal>

          {/* Stage Inspector */}
          <EditorialReveal delay={0.1}>
            <div className="editorial-surface rounded-[24px] p-6 sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
                >
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#A1A1A6] mb-3">
                      <span className="text-[#0A84FF] font-medium">Stage 0{activeStep + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{currentStep.subtitle}</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-semibold text-[#F5F5F7] mb-4">
                      {currentStep.title}
                    </h3>

                    <p className="text-base text-[#A1A1A6] leading-relaxed font-normal max-w-[52ch]">
                      {currentStep.description}
                    </p>
                  </div>

                  <div className="lg:col-span-5 bg-[#050507]/70 p-6 rounded-2xl border border-white/[0.08]">
                    <span className="text-xs font-medium text-[#A1A1A6] block mb-4">
                      What you receive
                    </span>
                    <ul className="space-y-3 text-sm text-[#F5F5F7]">
                      {currentStep.keyActivities.map((activity) => (
                        <li key={activity} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#0A84FF] shrink-0 mt-0.5" />
                          <span className="text-sm text-[#D1D1D6]">{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
};
