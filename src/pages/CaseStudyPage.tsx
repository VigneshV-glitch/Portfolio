import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PROJECTS } from '../data/portfolioData';
import { InteractiveSystemMockup } from '../components/InteractiveSystemMockup';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { EditorialReveal, EditorialStaggerGroup, EditorialStaggerItem } from '../components/MotionPrimitives';

interface CaseStudyPageProps {
  onOpenContact: () => void;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({ onOpenContact }) => {
  const { slug } = useParams<{ slug: string }>();

  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[projectIndex];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen pt-36 pb-20 flex flex-col items-center justify-center text-center px-5 bg-[#050507]">
        <h2 className="text-3xl font-semibold text-[#F5F5F7] mb-3">Case Study Not Found</h2>
        <p className="text-[#A1A1A6] mb-6 text-sm">The requested case study path does not exist.</p>
        <Link
          to="/work"
          className="px-6 py-2.5 bg-[#0A84FF] text-white rounded-full text-sm font-medium hover:bg-[#409CFF] transition-colors"
        >
          Back to Work
        </Link>
      </div>
    );
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <article className="pt-32 pb-24 bg-[#050507] min-h-screen font-sans">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Back Link */}
        <EditorialReveal immediate yOffset={8} className="mb-8">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A1A6] hover:text-[#F5F5F7] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Selected Work</span>
          </Link>
        </EditorialReveal>

        {/* Case Study Header */}
        <EditorialReveal immediate delay={0.05}>
          <header className="mb-14 border-b border-white/[0.08] pb-12">
            <div className="flex items-center gap-3 mb-5 text-xs font-mono">
              <span className="px-3 py-1 rounded-full bg-[#0A84FF]/15 border border-[#0A84FF]/25 text-[#0A84FF]">
                {project.industry}
              </span>
              <span className="text-[#A1A1A6]">{project.year}</span>
            </div>

            <h1 className="text-[clamp(2rem,4.5vw,3.6rem)] font-semibold tracking-[-0.035em] text-[#F5F5F7] mb-5 leading-[1.08]">
              {project.title}
            </h1>

            <p className="text-lg sm:text-xl text-[#A1A1A6] font-normal max-w-[58ch] leading-relaxed mb-9">
              {project.subtitle}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 editorial-surface p-6 rounded-2xl">
              <div className="md:col-span-5 space-y-1">
                <span className="text-[11px] font-mono text-[#6E6E73] uppercase tracking-wider block">
                  Role & Category
                </span>
                <p className="text-sm font-semibold text-[#F5F5F7]">{project.role}</p>
              </div>

              <div className="md:col-span-7 border-t md:border-t-0 md:border-l border-white/[0.08] pt-4 md:pt-0 md:pl-6 space-y-1">
                <span className="text-[11px] font-mono text-[#6E6E73] uppercase tracking-wider block">
                  Design Focus
                </span>
                <p className="text-sm font-medium text-[#D1D1D6]">{project.designFocus}</p>
              </div>
            </div>
          </header>
        </EditorialReveal>

        {/* Overview & Challenge */}
        <EditorialReveal delay={0.08}>
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 items-start">
            <div className="lg:col-span-6 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-[#0A84FF]">
                Overview
              </h3>
              <p className="text-base text-[#D1D1D6] leading-relaxed font-normal">
                {project.caseStudy.overview}
              </p>
            </div>

            <div className="lg:col-span-6 space-y-3 editorial-surface p-6 sm:p-7 rounded-2xl">
              <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-amber-400">
                The Operational Challenge
              </h3>
              <p className="text-sm sm:text-[15px] text-[#A1A1A6] leading-relaxed">
                {project.caseStudy.challenge}
              </p>
            </div>
          </section>
        </EditorialReveal>

        {/* Interactive Prototype Viewport */}
        <EditorialReveal>
          <section className="mb-20">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono uppercase text-[#6E6E73] tracking-wider">
                Interactive Interface Preview
              </span>
              <span className="text-xs font-mono text-[#0A84FF]">Live Simulation</span>
            </div>
            <InteractiveSystemMockup type={project.visualType} />
          </section>
        </EditorialReveal>

        {/* System Approach */}
        <EditorialReveal>
          <section className="mb-20 editorial-surface p-8 sm:p-10 rounded-[24px]">
            <h3 className="text-xs font-mono uppercase text-[#0A84FF] tracking-[0.14em] mb-3">
              System Architecture
            </h3>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F5F5F7] mb-6">
              Strategy & Key Decisions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#D1D1D6]">
              {project.caseStudy.systemApproach.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#050507]/70 border border-white/[0.08] flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#0A84FF] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </section>
        </EditorialReveal>

        {/* Key Features */}
        <section className="mb-20 space-y-8">
          <EditorialReveal>
            <span className="text-xs font-mono uppercase text-[#0A84FF] tracking-[0.14em] block mb-2">
              Feature Breakdown
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F5F5F7]">
              Key Capabilities Delivered
            </h2>
          </EditorialReveal>

          <EditorialStaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {project.caseStudy.keyFeatures.map((feat) => (
              <EditorialStaggerItem key={feat.title} className="h-full">
                <div className="h-full editorial-surface p-6 rounded-[22px] flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <h4 className="text-lg font-semibold text-[#F5F5F7]">{feat.title}</h4>
                    <p className="text-sm text-[#A1A1A6] leading-relaxed font-normal">{feat.description}</p>
                  </div>
                  <div className="pt-3 border-t border-white/[0.08] text-xs font-mono text-[#0A84FF]">
                    {feat.detail}
                  </div>
                </div>
              </EditorialStaggerItem>
            ))}
          </EditorialStaggerGroup>
        </section>

        {/* Impact */}
        <EditorialReveal>
          <section className="mb-20 editorial-surface p-8 rounded-[24px]">
            <h3 className="text-xs font-mono uppercase text-emerald-400 tracking-[0.14em] mb-2">
              Outcomes
            </h3>
            <h2 className="text-2xl font-semibold text-[#F5F5F7] mb-6">Impact & Results</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {project.caseStudy.impact.map((imp) => (
                <div key={imp.title} className="bg-[#050507]/70 p-5 rounded-2xl border border-white/[0.08]">
                  <h4 className="text-base font-semibold text-[#F5F5F7] mb-1.5">{imp.title}</h4>
                  <p className="text-sm text-[#A1A1A6] leading-relaxed font-normal">{imp.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </EditorialReveal>

        {/* Next Project Footer */}
        <footer className="pt-12 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono text-[#6E6E73] uppercase tracking-wider block mb-1.5">
              Next Case Study
            </span>
            <Link
              to={`/work/${nextProject.slug}`}
              className="text-xl sm:text-2xl font-semibold text-[#F5F5F7] hover:text-[#0A84FF] transition-colors inline-flex items-center gap-2"
            >
              <span>{nextProject.title}</span>
              <ArrowRight className="w-5 h-5 text-[#0A84FF]" />
            </Link>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className="px-6 py-3 bg-[#0A84FF] hover:bg-[#409CFF] text-white font-medium text-sm rounded-full transition-colors whitespace-nowrap shrink-0"
          >
            Discuss a Similar Project
          </button>
        </footer>
      </div>
    </article>
  );
};
