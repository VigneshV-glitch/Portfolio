import React from 'react';
import { SelectedWork } from '../components/SelectedWork';
import { FinalCTA } from '../components/FinalCTA';
import { EditorialReveal } from '../components/MotionPrimitives';

interface WorkPageProps {
  onOpenContact: () => void;
}

export const WorkPage: React.FC<WorkPageProps> = ({ onOpenContact }) => {
  return (
    <div className="pt-32 bg-[#050507] min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mb-10">
        <EditorialReveal immediate className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0A84FF] mb-4">
            Portfolio Archive
          </p>
          <h1 className="text-[clamp(2.1rem,4.5vw,3.5rem)] font-semibold tracking-[-0.035em] text-[#F5F5F7] mb-4 leading-[1.08]">
            Selected Work & Case Studies
          </h1>
          <p className="text-base sm:text-[18px] text-[#A1A1A6] leading-relaxed max-w-[54ch]">
            A catalog of production engagements across logistics, fleet operations, warehouse management, marketplaces, and digital storytelling.
          </p>
        </EditorialReveal>
      </div>

      <SelectedWork />
      <FinalCTA onOpenContact={onOpenContact} />
    </div>
  );
};
