import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { EditorialReveal } from './MotionPrimitives';

export const AboutSnapshot: React.FC = () => {
  const viewerOutcomes = [
    {
      index: '01',
      title: 'Alignment Before Pixels',
      desc: 'Your business requirements and user journeys are mapped upfront—eliminating costly rework mid-sprint.',
    },
    {
      index: '02',
      title: 'Systems That Scale With Your Product',
      desc: 'Consistent components, design tokens, and clear information architecture built to grow alongside your roadmap.',
    },
    {
      index: '03',
      title: 'Engineering-Ready Handoff',
      desc: 'Interactive prototypes and unambiguous specifications so your frontend team ships faster with fewer questions.',
    },
  ];

  return (
    <section id="about" className="py-24 md:py-36 bg-[#090A0D] relative border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Narrative */}
          <EditorialReveal className="lg:col-span-6">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0A84FF] mb-4">
              How Your Product Benefits
            </p>

            <h2 className="text-[clamp(1.85rem,3.6vw,3rem)] font-semibold tracking-[-0.03em] text-[#F5F5F7] mb-6 leading-[1.12] [text-wrap:balance]">
              Design that respects your users' time and your team's velocity.
            </h2>

            <div className="space-y-4 text-base sm:text-[17px] text-[#A1A1A6] font-normal leading-[1.65] mb-9 max-w-[54ch]">
              <p>
                I specialize in enterprise applications, SaaS platforms, and high-density operational systems. Combining business context with user-centered structure, I help teams replace fragmented screens with practical, predictable experiences.
              </p>
              <p className="text-sm sm:text-[15px] text-[#8E8E93]">
                Whether you need a fresh product foundation or an overhaul of an existing workflow, I stay involved from discovery and information architecture through prototyping and implementation support.
              </p>
            </div>

            <Link
              to="/about"
              className="group inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#F5F5F7] bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] hover:border-white/[0.2] rounded-full transition-all duration-200 active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <span>About My Approach</span>
              <ArrowUpRight className="w-4 h-4 text-[#A1A1A6] group-hover:text-[#F5F5F7] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </EditorialReveal>

          {/* Open Editorial Lifecycle Progression */}
          <EditorialReveal delay={0.1} className="lg:col-span-6">
            <div className="editorial-surface rounded-[24px] p-6 sm:p-8">
              <div className="flex items-center justify-between pb-5 mb-2 border-b border-white/[0.08]">
                <span className="text-xs font-medium text-[#F5F5F7]">
                  End-to-End Product Lifecycle
                </span>
                <span className="text-xs font-mono text-[#A1A1A6]">
                  Discovery → Delivery
                </span>
              </div>

              <div className="divide-y divide-white/[0.07]">
                {viewerOutcomes.map((stage) => (
                  <div key={stage.index} className="py-5 first:pt-4 last:pb-2 flex gap-4 items-start">
                    <span className="text-xs font-mono text-[#0A84FF] pt-1 shrink-0 tabular-nums">
                      {stage.index}
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="text-[15px] sm:text-base font-semibold text-[#F5F5F7]">
                        {stage.title}
                      </h3>
                      <p className="text-sm text-[#A1A1A6] leading-relaxed">
                        {stage.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
};
