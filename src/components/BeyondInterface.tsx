import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DOMAIN_EXPERIENCES } from '../data/portfolioData';
import { Truck, Package, Warehouse, Play, HeartPulse, Compass } from 'lucide-react';
import { EditorialReveal, EditorialStaggerGroup, EditorialStaggerItem, EDITORIAL_EASE } from './MotionPrimitives';

const domainIcons: Record<string, React.ReactNode> = {
  transportation: <Compass className="w-5 h-5" />,
  logistics: <Package className="w-5 h-5" />,
  'warehouse-operations': <Warehouse className="w-5 h-5" />,
  'fleet-operations': <Truck className="w-5 h-5" />,
  'sports-creative': <Play className="w-5 h-5" />,
  healthcare: <HeartPulse className="w-5 h-5" />,
};

export const BeyondInterface: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<string>('transportation');

  const activeDomain = DOMAIN_EXPERIENCES.find((d) => d.id === selectedDomain) || DOMAIN_EXPERIENCES[0];

  return (
    <section className="py-24 md:py-32 bg-[#090A0D] relative border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <EditorialReveal className="max-w-3xl mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0A84FF] mb-4">
            Domain Fluency
          </p>
          <h2 className="text-[clamp(1.85rem,3.6vw,3rem)] font-semibold tracking-[-0.03em] text-[#F5F5F7] mb-5 leading-[1.12] [text-wrap:balance]">
            Experience across the industries your users operate in.
          </h2>
          <p className="text-base sm:text-[17px] text-[#A1A1A6] font-normal leading-[1.6] max-w-[56ch]">
            From transportation and warehouse operations to marketplaces, healthcare, and media, designing for real-world constraints means understanding workflows, roles, and edge cases—not just screens.
          </p>
        </EditorialReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Domain Selector */}
          <EditorialStaggerGroup staggerDelay={0.04} className="lg:col-span-6 grid grid-cols-2 gap-3">
            {DOMAIN_EXPERIENCES.map((domain) => {
              const isSelected = selectedDomain === domain.id;
              return (
                <EditorialStaggerItem key={domain.id} yOffset={14}>
                  <button
                    type="button"
                    onClick={() => setSelectedDomain(domain.id)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between h-28 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A84FF] ${
                      isSelected
                        ? 'bg-white/[0.08] border-white/[0.2] text-[#F5F5F7]'
                        : 'bg-white/[0.025] border-white/[0.08] hover:border-white/[0.15] text-[#A1A1A6] hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className={`p-2 rounded-xl border ${isSelected ? 'bg-[#0A84FF]/15 border-[#0A84FF]/30 text-[#0A84FF]' : 'bg-white/[0.04] border-white/[0.08] text-[#A1A1A6]'}`}>
                        {domainIcons[domain.id]}
                      </div>
                      {isSelected && <span className="w-2 h-2 rounded-full bg-[#0A84FF]" />}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#F5F5F7] mb-0.5">{domain.name}</h4>
                      <span className="text-[11px] text-[#6E6E73]">Inspect domain</span>
                    </div>
                  </button>
                </EditorialStaggerItem>
              );
            })}
          </EditorialStaggerGroup>

          {/* Active Domain Inspector */}
          <EditorialReveal delay={0.1} className="lg:col-span-6 editorial-surface rounded-[24px] p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDomain.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              >
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="p-2.5 rounded-xl bg-[#0A84FF]/15 border border-[#0A84FF]/25 text-[#0A84FF]">
                    {domainIcons[activeDomain.id]}
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase text-[#0A84FF] tracking-wider">Domain Focus</span>
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F5F7]">{activeDomain.name}</h3>
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] text-[#A1A1A6] leading-relaxed font-normal mb-6">
                  {activeDomain.description}
                </p>

                <div className="mb-5 p-4 rounded-2xl bg-[#050507]/70 border border-white/[0.08]">
                  <span className="text-[11px] font-mono uppercase text-[#6E6E73] block mb-2.5">
                    Complexity Handled
                  </span>
                  <ul className="space-y-2 text-xs sm:text-[13px] text-[#D1D1D6]">
                    {activeDomain.complexityFactors.map((factor) => (
                      <li key={factor} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0A84FF] shrink-0" />
                        <span>{factor}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-[#0A84FF]/[0.08] border border-[#0A84FF]/20 text-xs sm:text-[13px] text-[#E5E5EA]">
                  <span className="text-[11px] font-mono uppercase text-[#0A84FF] block font-medium mb-1">
                    Key Outcome
                  </span>
                  <p className="leading-relaxed">
                    {activeDomain.keyChallengesSolved}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
};
