import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Monitor, ChevronUp } from 'lucide-react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../data/portfolioData';
import { InteractiveSystemMockup } from './InteractiveSystemMockup';
import { EditorialReveal, EDITORIAL_EASE } from './MotionPrimitives';
import { Project } from '../types';

const STICKY_TOP_CLASSES = [
  'top-[4.5rem] lg:top-[5rem]',
  'top-[4.75rem] lg:top-[5.625rem]',
  'top-[5rem] lg:top-[6.25rem]',
  'top-[5.25rem] lg:top-[6.875rem]',
  'top-[5.5rem] lg:top-[7.5rem]',
  'top-[5.75rem] lg:top-[8.125rem]',
  'top-[6rem] lg:top-[8.75rem]',
  'top-[6.25rem] lg:top-[9.375rem]',
];

interface StackedProjectCardProps {
  project: Project;
  index: number;
  total: number;
  cardRef: React.RefObject<HTMLDivElement | null>;
  nextCardRef?: React.RefObject<HTMLDivElement | null>;
}

const StackedProjectCard: React.FC<StackedProjectCardProps> = ({
  project,
  index,
  total,
  cardRef,
  nextCardRef,
}) => {
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);

  const isLast = index === total - 1;
  const targetScale = isLast ? 1 : 1 - (total - 1 - index) * 0.018;

  const { scrollYProgress } = useScroll({
    target: nextCardRef ?? cardRef,
    offset: ['start end', 'start 88px'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  const shadeOpacity = useTransform(scrollYProgress, [0, 1], [0, isLast ? 0 : 0.36]);

  const stickyTopClass =
    STICKY_TOP_CLASSES[index] ?? STICKY_TOP_CLASSES[STICKY_TOP_CLASSES.length - 1];

  return (
    <div
      ref={cardRef}
      className={`${
        mobilePreviewOpen ? 'relative lg:sticky' : 'sticky'
      } ${stickyTopClass} pb-4 sm:pb-6 lg:pb-10 last:pb-0`}
      style={{ zIndex: index + 1 }}
    >
      <motion.article
        style={{ scale }}
        className="group relative origin-top bg-[#0E1015] rounded-[26px] border border-white/[0.09] hover:border-white/[0.18] overflow-hidden transition-colors duration-300 shadow-[0_-16px_48px_rgba(0,0,0,0.78)]"
      >
        {/* Subtle depth darkening overlay as the next card overlaps */}
        <motion.div
          style={{ opacity: shadeOpacity }}
          className="absolute inset-0 bg-[#050507] pointer-events-none z-20"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 p-5 sm:p-7 lg:p-9 items-center">
          {/* Project Details */}
          <div className="lg:col-span-6 min-w-0 flex flex-col justify-between h-full">
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-3 text-xs font-mono text-[#A1A1A6]">
                <span className="text-[#0A84FF] font-medium">0{index + 1}</span>
                <span aria-hidden="true" className="text-[#6E6E73]">·</span>
                <span>{project.industry}</span>
                <span aria-hidden="true" className="text-[#6E6E73]">·</span>
                <span className="text-[#D1D1D6]">{project.category}</span>
              </div>

              <h3 className="text-xl sm:text-2xl lg:text-[28px] font-semibold text-[#F5F5F7] mb-3 group-hover:text-white transition-colors leading-[1.18]">
                {project.title}
              </h3>

              <p className="text-sm sm:text-[15px] text-[#A1A1A6] leading-relaxed mb-5 font-normal max-w-[50ch]">
                {project.description}
              </p>

              {/* Key Contributions */}
              {project.contributions.length > 0 ? (
                <div className="mb-5">
                  <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#6E6E73] block mb-2.5">
                    Key Contributions
                  </span>
                  <ul className="flex flex-wrap gap-2">
                    {project.contributions.map((item) => (
                      <li
                        key={item}
                        className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs text-[#D1D1D6] leading-snug"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                project.contributionNote && (
                  <div className="mb-5 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] text-xs text-[#D1D1D6]">
                    <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#6E6E73] block mb-1.5">
                      Project Contribution
                    </span>
                    <p className="leading-relaxed">{project.contributionNote}</p>
                  </div>
                )
              )}
            </div>

            <div>
              <div className="py-3.5 border-t border-white/[0.08] mb-4">
                <span className="text-[11px] font-mono text-[#6E6E73] block mb-1">
                  Outcome & Focus
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#D1D1D6] leading-snug block">
                  {project.designFocus}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  to={`/work/${project.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium text-white bg-[#0A84FF] hover:bg-[#409CFF] rounded-full transition-all duration-200 active:scale-[0.98] whitespace-nowrap shrink-0"
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <button
                  type="button"
                  onClick={() => setMobilePreviewOpen((prev) => !prev)}
                  aria-expanded={mobilePreviewOpen}
                  className="lg:hidden inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#F5F5F7] bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.1] rounded-full transition-colors whitespace-nowrap shrink-0"
                >
                  {mobilePreviewOpen ? (
                    <>
                      <ChevronUp className="w-3.5 h-3.5" />
                      <span>Hide UI</span>
                    </>
                  ) : (
                    <>
                      <Monitor className="w-3.5 h-3.5" />
                      <span>Interactive UI</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Expandable Interactive UI Preview */}
          <AnimatePresence initial={false}>
            {mobilePreviewOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                className="lg:hidden min-w-0 overflow-hidden"
              >
                <div className="pt-1 rounded-2xl overflow-hidden">
                  <InteractiveSystemMockup type={project.visualType} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Desktop Interactive UI Preview */}
          <div className="hidden lg:block lg:col-span-6 min-w-0">
            <div className="relative rounded-2xl overflow-hidden transform group-hover:scale-[1.01] transition-transform duration-300 ease-out">
              <InteractiveSystemMockup type={project.visualType} />
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
};

export const SelectedWork: React.FC = () => {
  const cardRefs = useRef<React.RefObject<HTMLDivElement | null>[]>(
    PROJECTS.map(() => React.createRef<HTMLDivElement | null>())
  );

  return (
    <section id="selected-work" className="py-24 md:py-36 bg-[#090A0D] relative border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-12 sm:mb-16">
          <EditorialReveal className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0A84FF] mb-4">
              Selected Work
            </p>
            <h2 className="text-[clamp(1.85rem,3.6vw,3rem)] font-semibold tracking-[-0.03em] text-[#F5F5F7] leading-[1.12] mb-4 [text-wrap:balance]">
              See how complex operations become clear, dependable products.
            </h2>
            <p className="text-base sm:text-[17px] text-[#A1A1A6] font-normal leading-[1.6] max-w-[54ch]">
              Explore seven production engagements across enterprise SaaS, logistics, facility operations, marketplaces, and digital storytelling—each with an interactive interface preview.
            </p>
          </EditorialReveal>
        </div>

        <div className="relative space-y-6 sm:space-y-10 lg:space-y-14">
          {PROJECTS.map((project, index) => (
            <StackedProjectCard
              key={project.id}
              project={project}
              index={index}
              total={PROJECTS.length}
              cardRef={cardRefs.current[index]}
              nextCardRef={cardRefs.current[index + 1]}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
