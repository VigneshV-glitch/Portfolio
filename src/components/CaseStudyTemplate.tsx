import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';
import { PROJECTS } from '../data/portfolioData';
import { InteractiveSystemMockup } from './InteractiveSystemMockup';
import { EditorialReveal, EditorialStaggerGroup, EditorialStaggerItem } from './MotionPrimitives';

interface CaseStudyTemplateProps {
  project: Project;
  onOpenContact: () => void;
}

export const CaseStudyTemplate: React.FC<CaseStudyTemplateProps> = ({
  project,
  onOpenContact,
}) => {
  const projectIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project.slug]);

  return (
    <article className="pt-28 pb-24 bg-[#050507] min-h-screen font-sans relative overflow-x-clip">
      {/* Subtle atmospheric top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] bg-[radial-gradient(ellipse_at_center,rgba(10,132,255,0.1)_0%,rgba(10,132,255,0)_70%)] blur-2xl"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Top Back Link */}
        <EditorialReveal immediate yOffset={6} className="mb-10">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A1A6] hover:text-[#F5F5F7] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Case Studies</span>
          </Link>
        </EditorialReveal>

        {/* Centered Keynote Hero */}
        <EditorialReveal immediate delay={0.04}>
          <header className="text-center max-w-4xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-surface text-xs font-mono text-[#A1A1A6] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0A84FF]" aria-hidden="true" />
              <span>{project.industry}</span>
              <span aria-hidden="true" className="text-[#6E6E73]">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true" className="text-[#6E6E73]">·</span>
              <span>{project.year}</span>
            </div>

            <h1 className="text-[clamp(2rem,3.8vw,3.15rem)] font-semibold tracking-[-0.03em] text-[#F5F5F7] mb-5 leading-[1.08] [text-wrap:balance]">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg text-[#A1A1A6] font-normal max-w-[52ch] mx-auto leading-relaxed">
              {project.subtitle}
            </p>
          </header>
        </EditorialReveal>

        {/* Wide Interactive Stage */}
        <EditorialReveal delay={0.08} className="mb-20 sm:mb-24">
          <div className="relative rounded-[28px] p-1 sm:p-2 bg-gradient-to-b from-white/[0.08] to-white/[0.02] shadow-[0_32px_90px_rgba(0,0,0,0.75)]">
            <InteractiveSystemMockup type={project.visualType} />
          </div>
        </EditorialReveal>

        {/* Asymmetric Split: Sticky Left Rail + Open Editorial Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-24 border-b border-white/[0.08] items-start">
          {/* Sticky Left Rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-8">
            <EditorialReveal>
              <div className="space-y-5">
                <div>
                  <span className="text-xs font-mono uppercase tracking-[0.12em] text-[#6E6E73] block mb-1">
                    Role
                  </span>
                  <p className="text-sm font-medium text-[#F5F5F7]">{project.role}</p>
                </div>

                <div>
                  <span className="text-xs font-mono uppercase tracking-[0.12em] text-[#6E6E73] block mb-1">
                    Design Focus
                  </span>
                  <p className="text-sm text-[#A1A1A6] leading-relaxed">{project.designFocus}</p>
                </div>

                <div className="pt-5 border-t border-white/[0.08]">
                  <span className="text-xs font-mono uppercase tracking-[0.12em] text-[#6E6E73] block mb-3">
                    Scope & Contributions
                  </span>
                  <ul className="space-y-2.5">
                    {project.contributions.map((item) => (
                      <li
                        key={item}
                        className="text-sm text-[#D1D1D6] leading-snug flex items-start gap-2.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0A84FF] mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0A84FF] hover:bg-[#409CFF] rounded-full transition-colors whitespace-nowrap"
                  >
                    <span>Discuss a Similar Project</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </EditorialReveal>
          </aside>

          {/* Right Open Narrative Stream */}
          <div className="lg:col-span-8 space-y-16 sm:space-y-20">
            {/* 01 Overview & Challenge */}
            <EditorialReveal>
              <section className="space-y-5">
                <span className="text-xs font-mono uppercase tracking-[0.12em] text-[#0A84FF] block">
                  01 · Context & Challenge
                </span>
                <p className="text-lg sm:text-xl font-medium text-[#F5F5F7] leading-snug">
                  {project.caseStudy.overview}
                </p>
                <p className="text-base text-[#A1A1A6] leading-relaxed">
                  {project.caseStudy.challenge}
                </p>
              </section>
            </EditorialReveal>

            {/* 02 Key Solution Highlights (Numbered Rows) */}
            <section className="pt-12 border-t border-white/[0.08]">
              <EditorialReveal className="mb-8">
                <span className="text-xs font-mono uppercase tracking-[0.12em] text-[#0A84FF] block mb-2">
                  02 · Key Highlights
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#F5F5F7]">
                  How it came together
                </h2>
              </EditorialReveal>

              <EditorialStaggerGroup className="divide-y divide-white/[0.08]">
                {project.caseStudy.keyFeatures.map((feat, idx) => (
                  <EditorialStaggerItem key={feat.title}>
                    <div className="py-7 first:pt-2 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                      <div className="sm:col-span-5 flex items-baseline gap-3">
                        <span className="text-xs font-mono text-[#0A84FF] tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <h3 className="text-base sm:text-lg font-semibold text-[#F5F5F7] leading-snug">
                          {feat.title}
                        </h3>
                      </div>
                      <p className="sm:col-span-7 text-sm sm:text-base text-[#A1A1A6] leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </EditorialStaggerItem>
                ))}
              </EditorialStaggerGroup>
            </section>

            {/* 03 Outcome */}
            <EditorialReveal>
              <section className="pt-12 border-t border-white/[0.08]">
                <span className="text-xs font-mono uppercase tracking-[0.12em] text-emerald-400 block mb-6">
                  03 · Outcome
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {project.caseStudy.impact.map((imp) => (
                    <div key={imp.title} className="pl-4 border-l-2 border-emerald-400/40 space-y-1.5">
                      <h3 className="text-lg font-semibold text-[#F5F5F7]">{imp.title}</h3>
                      <p className="text-sm sm:text-base text-[#A1A1A6] leading-relaxed">{imp.desc}</p>
                    </div>
                  ))}
                </div>
              </section>
            </EditorialReveal>
          </div>
        </div>

        {/* Next Case Study Banner */}
        <footer className="pt-14">
          <Link
            to={`/work/${nextProject.slug}`}
            className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 rounded-2xl transition-colors"
          >
            <div>
              <span className="text-xs font-mono text-[#6E6E73] uppercase tracking-wider block mb-1.5">
                Next Case Study
              </span>
              <span className="text-2xl sm:text-3xl font-semibold text-[#F5F5F7] group-hover:text-[#0A84FF] transition-colors">
                {nextProject.title}
              </span>
            </div>
            <div className="inline-flex items-center gap-2 text-sm font-medium text-[#A1A1A6] group-hover:text-[#F5F5F7] transition-colors shrink-0">
              <span>Read Case Study</span>
              <ArrowRight className="w-5 h-5 text-[#0A84FF] transition-transform duration-200 group-hover:translate-x-1" />
            </div>
          </Link>
        </footer>
      </div>
    </article>
  );
};
