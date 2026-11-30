import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, User } from 'lucide-react';
import { EditorialReveal } from './MotionPrimitives';
import profilePortrait from '../assets/images/vignesh_profile_portrait_1794570177176.jpg';

const WHATSAPP_URL = 'https://wa.me/+919790815455';

interface HeroProps {
  onOpenContact?: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
      {/* Restrained atmospheric top light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[760px] h-[380px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(10,132,255,0.12)_0%,rgba(10,132,255,0)_70%)] blur-2xl"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Hero Narrative */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <EditorialReveal immediate delay={0.04} yOffset={10}>
              <p className="text-xs sm:text-[13px] font-medium text-[#A1A1A6] tracking-wide mb-5 flex items-center gap-2">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#0A84FF]" aria-hidden="true" />
                <span>Vignesh V — Senior UI/UX Designer</span>
              </p>
            </EditorialReveal>

            <EditorialReveal immediate delay={0.1} yOffset={16} duration={0.6}>
              <h1 className="text-[clamp(2.35rem,5vw,4.1rem)] font-semibold tracking-[-0.035em] text-[#F5F5F7] leading-[1.06] mb-6 max-w-2xl [text-wrap:balance]">
                Your Complex Workflows,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#F5F5F7] via-[#F5F5F7] to-[#8E8E93]">
                  Designed for Effortless Clarity.
                </span>
              </h1>
            </EditorialReveal>

            <EditorialReveal immediate delay={0.18} yOffset={14} duration={0.6}>
              <div className="space-y-4 text-base sm:text-[18px] text-[#A1A1A6] font-normal leading-[1.6] mb-10 max-w-[54ch]">
                <p>
                  Whether you are scaling an enterprise SaaS platform, untangling operational logistics, or launching an AI-assisted product, I turn intricate business requirements into interfaces your users can master without friction.
                </p>
                <p className="text-sm sm:text-[15px] text-[#8E8E93]">
                  From early requirement discovery and UX architecture to scalable design systems, interactive prototypes, and developer handoff.
                </p>
              </div>
            </EditorialReveal>

            <EditorialReveal immediate delay={0.24} yOffset={12}>
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#selected-work"
                  className="group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#0A84FF] hover:bg-[#409CFF] rounded-full transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A84FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507] whitespace-nowrap shrink-0"
                >
                  <span>Explore Selected Work</span>
                  <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-[#F5F5F7] bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] hover:border-white/[0.2] rounded-full transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A84FF] whitespace-nowrap shrink-0"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="w-4 h-4 text-[#A1A1A6] group-hover:text-[#F5F5F7] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </EditorialReveal>
          </div>

          {/* Studio Portrait */}
          <EditorialReveal
            immediate
            delay={0.14}
            yOffset={18}
            duration={0.68}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] aspect-[4/5] rounded-[28px] overflow-hidden bg-[#0D0E12] border border-white/[0.09] shadow-[0_32px_80px_rgba(0,0,0,0.65)]">
              {!imageFailed ? (
                <>
                  <img
                    src={profilePortrait}
                    alt="Vignesh V, Senior UI/UX Designer studio portrait"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#050507]/70 via-transparent to-transparent pointer-events-none"
                  />
                  <div className="absolute bottom-4 left-4 right-4 glass-surface rounded-2xl px-4 py-3 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#F5F5F7]">Vignesh V</p>
                      <p className="text-[11px] text-[#A1A1A6]">Enterprise SaaS & Systems UX</p>
                    </div>
                    <span className="text-[11px] font-mono text-[#0A84FF] bg-[#0A84FF]/15 px-2.5 py-1 rounded-full">
                      7 Products
                    </span>
                  </div>
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#15171E] to-[#050507] text-[#A1A1A6] p-6 text-center">
                  <User className="w-12 h-12 text-[#0A84FF]/70 mb-3" />
                  <span className="text-sm font-medium text-[#F5F5F7]">Vignesh V</span>
                  <span className="text-xs font-mono text-[#A1A1A6] mt-1">Senior UI/UX Designer</span>
                </div>
              )}
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
};
