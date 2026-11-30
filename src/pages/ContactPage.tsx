import React, { useState } from 'react';
import { Mail, Clock, Send, CheckCircle2, MapPin } from 'lucide-react';
import { InquiryFormData } from '../types';
import { EditorialReveal } from '../components/MotionPrimitives';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    email: '',
    company: '',
    projectType: 'SaaS & Enterprise System',
    timeline: 'Within 1-3 months',
    budget: '$15k - $30k',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const projectTypes = [
    'SaaS & Enterprise System',
    'Logistics & Fleet Operations',
    'AI Product Experience',
    'Design System Architecture',
    'UX Strategy & Advisory',
  ];

  return (
    <div className="pt-32 pb-24 bg-[#050507] min-h-screen font-sans">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <EditorialReveal immediate className="max-w-3xl mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0A84FF] mb-4">
            Get In Touch
          </p>
          <h1 className="text-[clamp(2.1rem,4.5vw,3.5rem)] font-semibold tracking-[-0.035em] text-[#F5F5F7] mb-4 leading-[1.08]">
            Let's Talk
          </h1>
          <p className="text-base sm:text-[18px] text-[#A1A1A6] leading-relaxed max-w-[54ch]">
            Have a complex product challenge or need experienced UX leadership for your platform? Send a message below or reach out directly.
          </p>
        </EditorialReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Contact Details */}
          <EditorialReveal immediate delay={0.06} className="lg:col-span-5 space-y-6">
            <div className="editorial-surface p-6 sm:p-8 rounded-[24px] space-y-6">
              <h3 className="text-xl font-semibold text-[#F5F5F7]">Direct Communication</h3>

              <div className="space-y-3.5 text-xs">
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#050507]/70 border border-white/[0.08]">
                  <Mail className="w-5 h-5 text-[#0A84FF] shrink-0" />
                  <div>
                    <span className="text-[10px] font-mono text-[#6E6E73] block uppercase">Primary Email</span>
                    <a href="mailto:vigneshv7678@gmail.com" className="text-[#F5F5F7] hover:text-[#0A84FF] font-medium transition-colors">
                      vigneshv7678@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#050507]/70 border border-white/[0.08]">
                  <Clock className="w-5 h-5 text-[#0A84FF] shrink-0" />
                  <div>
                    <span className="text-[10px] font-mono text-[#6E6E73] block uppercase">Response Time</span>
                    <span className="text-[#F5F5F7]">Within 24 hours</span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#050507]/70 border border-white/[0.08]">
                  <MapPin className="w-5 h-5 text-[#0A84FF] shrink-0" />
                  <div>
                    <span className="text-[10px] font-mono text-[#6E6E73] block uppercase">Collaboration</span>
                    <span className="text-[#F5F5F7]">Remote Global</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] text-xs text-[#A1A1A6] leading-relaxed">
                Focused on long-term product engagements, design systems architecture, and high-impact operational UX overhauls.
              </div>
            </div>
          </EditorialReveal>

          {/* Inquiry Form */}
          <EditorialReveal immediate delay={0.12} className="lg:col-span-7 editorial-surface p-6 sm:p-8 rounded-[24px]">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-semibold text-[#F5F5F7]">Inquiry Sent Successfully</h3>
                <p className="text-sm text-[#A1A1A6] max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#F5F5F7]">{formData.name}</strong>. I have received your message regarding <strong className="text-[#0A84FF]">{formData.projectType}</strong> and will follow up within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 text-sm font-medium text-white bg-[#0A84FF] hover:bg-[#409CFF] rounded-full transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 text-xs">
                <div>
                  <label className="block text-[#D1D1D6] mb-2.5 font-medium">Project Domain / Scope</label>
                  <div className="flex flex-wrap gap-2">
                    {projectTypes.map((pt) => (
                      <button
                        type="button"
                        key={pt}
                        onClick={() => setFormData({ ...formData, projectType: pt })}
                        className={`px-3.5 py-1.5 rounded-full border text-left transition-all text-xs ${
                          formData.projectType === pt
                            ? 'bg-[#0A84FF] text-white border-[#0A84FF] font-medium'
                            : 'bg-white/[0.04] text-[#A1A1A6] border-white/[0.1] hover:border-white/[0.2] hover:text-[#F5F5F7]'
                        }`}
                      >
                        {pt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-[#D1D1D6] mb-1.5 font-medium">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Alex Morgan"
                      className="w-full px-3.5 py-2.5 bg-[#050507]/80 border border-white/[0.1] rounded-xl text-[#F5F5F7] placeholder:text-[#6E6E73] focus:outline-none focus:border-[#0A84FF] transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-[#D1D1D6] mb-1.5 font-medium">
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-3.5 py-2.5 bg-[#050507]/80 border border-white/[0.1] rounded-xl text-[#F5F5F7] placeholder:text-[#6E6E73] focus:outline-none focus:border-[#0A84FF] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-company" className="block text-[#D1D1D6] mb-1.5 font-medium">
                    Company / Organization
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Optional"
                    className="w-full px-3.5 py-2.5 bg-[#050507]/80 border border-white/[0.1] rounded-xl text-[#F5F5F7] placeholder:text-[#6E6E73] focus:outline-none focus:border-[#0A84FF] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[#D1D1D6] mb-1.5 font-medium">
                    Project Context & Goals
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share your product context, timeline, and what you'd like to improve..."
                    className="w-full px-3.5 py-2.5 bg-[#050507]/80 border border-white/[0.1] rounded-xl text-[#F5F5F7] placeholder:text-[#6E6E73] focus:outline-none focus:border-[#0A84FF] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-medium text-white bg-[#0A84FF] hover:bg-[#409CFF] transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
          </EditorialReveal>
        </div>
      </div>
    </div>
  );
};
