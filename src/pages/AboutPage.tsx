import React from 'react';
import { AboutSnapshot } from '../components/AboutSnapshot';
import { BeyondInterface } from '../components/BeyondInterface';
import { DesignPhilosophy } from '../components/DesignPhilosophy';
import { FinalCTA } from '../components/FinalCTA';
import { Check } from 'lucide-react';
import { EditorialReveal, EditorialStaggerGroup, EditorialStaggerItem } from '../components/MotionPrimitives';

interface AboutPageProps {
  onOpenContact: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenContact }) => {
  const principles = [
    {
      title: 'Clarity over Cleverness',
      desc: 'In complex enterprise systems, ambiguous UI choices lead to operational errors. I prioritize clear hierarchy, high contrast, and predictable interactions.',
    },
    {
      title: 'Systems-First Architecture',
      desc: 'Individual screens evolve; design token structures and component hierarchies endure. I build scalable libraries designed for long-term product velocity.',
    },
    {
      title: 'Respect Cognitive Load',
      desc: 'Dispatchers, dock operators, and managers make high-stakes decisions under pressure. Progressive disclosure surfaces the right detail at the right moment.',
    },
    {
      title: 'AI as a Capability Multiplier',
      desc: 'AI helps audit accessibility, explore edge cases, and streamline repetitive tasks—while keeping human product judgment at the center.',
    },
  ];

  return (
    <div className="pt-32 bg-[#050507] min-h-screen font-sans">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-16">
        <EditorialReveal immediate className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0A84FF] mb-4">
            About Vignesh V
          </p>
          <h1 className="text-[clamp(2.1rem,4.5vw,3.5rem)] font-semibold tracking-[-0.035em] text-[#F5F5F7] mb-5 leading-[1.08]">
            Designing clarity for high-complexity domains.
          </h1>
          <p className="text-base sm:text-[18px] text-[#A1A1A6] leading-relaxed max-w-[54ch]">
            I'm a Senior UI/UX Designer specializing in digital products, SaaS platforms, enterprise systems, operational workflows, and AI-assisted experiences.
          </p>
        </EditorialReveal>
      </div>

      <AboutSnapshot />

      {/* Working Principles */}
      <section className="py-24 bg-[#050507] border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <EditorialReveal className="max-w-3xl mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0A84FF] mb-3">
              Working Principles
            </p>
            <h2 className="text-[clamp(1.75rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] text-[#F5F5F7]">
              What guides every product decision
            </h2>
          </EditorialReveal>

          <EditorialStaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {principles.map((p) => (
              <EditorialStaggerItem key={p.title} className="h-full">
                <div className="h-full editorial-surface p-6 sm:p-8 rounded-[24px] space-y-3">
                  <div className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#0A84FF] shrink-0" />
                    <h3 className="text-lg sm:text-xl font-semibold text-[#F5F5F7]">{p.title}</h3>
                  </div>
                  <p className="text-sm text-[#A1A1A6] leading-relaxed font-normal">{p.desc}</p>
                </div>
              </EditorialStaggerItem>
            ))}
          </EditorialStaggerGroup>
        </div>
      </section>

      <DesignPhilosophy />
      <BeyondInterface />
      <FinalCTA onOpenContact={onOpenContact} />
    </div>
  );
};
