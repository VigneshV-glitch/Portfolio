import React from 'react';
import { WhatIDo } from '../components/WhatIDo';
import { ToolsTech } from '../components/ToolsTech';
import { FinalCTA } from '../components/FinalCTA';
import { Layers, Sparkles, Check } from 'lucide-react';
import { EditorialReveal, EditorialStaggerGroup, EditorialStaggerItem } from '../components/MotionPrimitives';

interface ExpertisePageProps {
  onOpenContact: () => void;
}

export const ExpertisePage: React.FC<ExpertisePageProps> = ({ onOpenContact }) => {
  return (
    <div className="pt-32 bg-[#050507] min-h-screen font-sans">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-12">
        <EditorialReveal immediate className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0A84FF] mb-4">
            Capabilities & Toolkit
          </p>
          <h1 className="text-[clamp(2.1rem,4.5vw,3.5rem)] font-semibold tracking-[-0.035em] text-[#F5F5F7] mb-4 leading-[1.08]">
            Design Capabilities & Tools
          </h1>
          <p className="text-base sm:text-[18px] text-[#A1A1A6] leading-relaxed max-w-[54ch]">
            End-to-end product discovery, UX architecture, UI design systems, interactive prototyping, and developer handoff.
          </p>
        </EditorialReveal>
      </div>

      <WhatIDo />
      <ToolsTech />

      {/* Design System & AI Methodology */}
      <section className="py-24 bg-[#050507] border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <EditorialStaggerGroup className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <EditorialStaggerItem className="h-full">
              <div className="h-full editorial-surface p-8 rounded-[24px] space-y-4">
                <div className="p-3 bg-[#0A84FF]/15 rounded-2xl w-fit border border-[#0A84FF]/25 text-[#0A84FF]">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-semibold text-[#F5F5F7]">Design Systems Architecture</h3>
                <p className="text-sm text-[#A1A1A6] leading-relaxed">
                  Building multi-theme token hierarchies (Color, Typography, Spacing, Radius, Motion) synchronized across Figma components and CSS variables.
                </p>
                <ul className="space-y-2.5 text-xs text-[#D1D1D6] pt-2">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#0A84FF]" />
                    <span>Semantic Token Mapping (Primary, Surface, Status)</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#0A84FF]" />
                    <span>WCAG 2.2 AA Contrast Enforcement</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#0A84FF]" />
                    <span>High-Density Control Components for Enterprise Data</span>
                  </li>
                </ul>
              </div>
            </EditorialStaggerItem>

            <EditorialStaggerItem className="h-full">
              <div className="h-full editorial-surface p-8 rounded-[24px] space-y-4">
                <div className="p-3 bg-[#0A84FF]/15 rounded-2xl w-fit border border-[#0A84FF]/25 text-[#0A84FF]">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-semibold text-[#F5F5F7]">AI-Assisted Workflow Methodology</h3>
                <p className="text-sm text-[#A1A1A6] leading-relaxed">
                  Utilizing generative AI and inspection workflows to audit accessibility, explore edge-case states, and accelerate design-to-code handoff.
                </p>
                <ul className="space-y-2.5 text-xs text-[#D1D1D6] pt-2">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#0A84FF]" />
                    <span>Automated WCAG & Touch-Target Audits</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#0A84FF]" />
                    <span>Rapid Edge-Case Scenario Synthesis</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#0A84FF]" />
                    <span>Explainable AI UX Principles for Copilots</span>
                  </li>
                </ul>
              </div>
            </EditorialStaggerItem>
          </EditorialStaggerGroup>
        </div>
      </section>

      <FinalCTA onOpenContact={onOpenContact} />
    </div>
  );
};
