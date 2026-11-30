import React from 'react';
import { CAPABILITIES } from '../data/portfolioData';
import { Layout, GitMerge, Layers, Search, PlaySquare, Code2, Check } from 'lucide-react';
import { EditorialReveal, EditorialStaggerGroup, EditorialStaggerItem } from './MotionPrimitives';

const iconMap: Record<string, React.ReactNode> = {
  Search: <Search className="w-5 h-5 text-[#F5F5F7]" />,
  GitMerge: <GitMerge className="w-5 h-5 text-[#F5F5F7]" />,
  Layout: <Layout className="w-5 h-5 text-[#F5F5F7]" />,
  Layers: <Layers className="w-5 h-5 text-[#F5F5F7]" />,
  PlaySquare: <PlaySquare className="w-5 h-5 text-[#F5F5F7]" />,
  Code2: <Code2 className="w-5 h-5 text-[#F5F5F7]" />,
};

export const WhatIDo: React.FC = () => {
  return (
    <section id="expertise" className="py-24 md:py-36 bg-[#050507] relative border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <EditorialReveal className="max-w-3xl mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0A84FF] mb-4">
            Capabilities
          </p>
          <h2 className="text-[clamp(1.85rem,3.6vw,3rem)] font-semibold tracking-[-0.03em] text-[#F5F5F7] mb-4 leading-[1.12] [text-wrap:balance]">
            What you can count on across every engagement.
          </h2>
          <p className="text-base sm:text-[17px] text-[#A1A1A6] font-normal leading-[1.6] max-w-[54ch]">
            End-to-end UX strategy, structured information architecture, scalable design systems, and collaborative engineering delivery.
          </p>
        </EditorialReveal>

        <EditorialStaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAPABILITIES.map((cap) => (
            <EditorialStaggerItem key={cap.id} className="h-full">
              <div className="group h-full editorial-surface editorial-surface-hover rounded-[24px] p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono text-[#0A84FF] tabular-nums">
                      {cap.index}
                    </span>
                    <div className="p-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08]">
                      {iconMap[cap.iconName] || <Layout className="w-5 h-5 text-[#F5F5F7]" />}
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold text-[#F5F5F7] mb-3">
                    {cap.title}
                  </h3>

                  <p className="text-sm text-[#A1A1A6] leading-relaxed mb-6 font-normal">
                    {cap.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.07]">
                  <ul className="space-y-2 text-xs text-[#D1D1D6]">
                    {cap.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#0A84FF] shrink-0" />
                        <span className="truncate">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </EditorialStaggerItem>
          ))}
        </EditorialStaggerGroup>
      </div>
    </section>
  );
};
