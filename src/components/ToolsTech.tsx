import React from 'react';
import { PenTool, Image, Film, Cpu, Globe, Terminal, Sparkles } from 'lucide-react';
import { TOOLS_AND_TECH } from '../data/portfolioData';
import { EditorialReveal, EditorialStaggerGroup, EditorialStaggerItem } from './MotionPrimitives';

const toolIconMap: Record<string, React.ReactNode> = {
  PenTool: <PenTool className="w-5 h-5 text-[#F5F5F7]" />,
  Image: <Image className="w-5 h-5 text-[#F5F5F7]" />,
  Film: <Film className="w-5 h-5 text-[#F5F5F7]" />,
  Cpu: <Cpu className="w-5 h-5 text-[#F5F5F7]" />,
  Globe: <Globe className="w-5 h-5 text-[#F5F5F7]" />,
  Terminal: <Terminal className="w-5 h-5 text-[#F5F5F7]" />,
  Sparkles: <Sparkles className="w-5 h-5 text-[#F5F5F7]" />,
};

export const ToolsTech: React.FC = () => {
  return (
    <section id="tools" className="py-24 md:py-28 bg-[#090A0D] relative border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <EditorialReveal className="max-w-3xl mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0A84FF] mb-4">
            Toolkit
          </p>
          <h2 className="text-[clamp(1.85rem,3.6vw,3rem)] font-semibold tracking-[-0.03em] text-[#F5F5F7] mb-4 leading-[1.12] [text-wrap:balance]">
            Modern tools that keep delivery fast.
          </h2>
          <p className="text-base sm:text-[17px] text-[#A1A1A6] font-normal leading-[1.6] max-w-[54ch]">
            Design, motion, implementation, and AI-assisted platforms integrated into a cohesive daily workflow.
          </p>
        </EditorialReveal>

        <EditorialStaggerGroup
          staggerDelay={0.04}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {TOOLS_AND_TECH.map((tool) => (
            <EditorialStaggerItem key={tool.id}>
              <div className="group h-full editorial-surface editorial-surface-hover rounded-2xl p-5 flex items-center gap-4">
                <div className="p-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] shrink-0">
                  {toolIconMap[tool.iconName] || <Sparkles className="w-5 h-5 text-[#F5F5F7]" />}
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-[15px] font-semibold text-[#F5F5F7] truncate">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-[#A1A1A6] mt-0.5 truncate">
                    {tool.category}
                  </p>
                </div>
              </div>
            </EditorialStaggerItem>
          ))}
        </EditorialStaggerGroup>
      </div>
    </section>
  );
};
