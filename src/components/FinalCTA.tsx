import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EditorialReveal } from './MotionPrimitives';

const WHATSAPP_URL = 'https://wa.me/+919790815455';

interface FinalCTAProps {
  onOpenContact?: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = () => {
  return (
    <section className="py-28 md:py-40 bg-[#050507] relative border-t border-white/[0.06] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[280px] bg-[radial-gradient(ellipse_at_center,rgba(10,132,255,0.12)_0%,rgba(10,132,255,0)_70%)] blur-2xl"
      />

      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center relative z-10">
        <EditorialReveal>
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0A84FF] mb-5">
            Next Step
          </p>

          <h2 className="text-[clamp(2.1rem,4.5vw,3.6rem)] font-semibold tracking-[-0.035em] text-[#F5F5F7] mb-6 leading-[1.08] [text-wrap:balance]">
            Let's build what your users need next.
          </h2>

          <p className="text-base sm:text-[18px] text-[#A1A1A6] font-normal mb-10 max-w-[50ch] mx-auto leading-[1.6]">
            Have a product roadmap, a complex operational workflow, or an interface that needs sharper clarity? Let's turn it into something your team is proud to ship.
          </p>
        </EditorialReveal>

        <EditorialReveal delay={0.08} yOffset={10} className="flex items-center justify-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 px-8 py-4 text-sm sm:text-base font-medium text-white bg-[#0A84FF] hover:bg-[#409CFF] rounded-full transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A84FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507] whitespace-nowrap shrink-0"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </EditorialReveal>
      </div>
    </section>
  );
};
