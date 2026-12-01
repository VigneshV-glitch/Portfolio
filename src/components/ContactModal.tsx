import React, { useState } from 'react';
import { X, Send, CheckCircle2 } from 'lucide-react';
import { InquiryFormData } from '../types';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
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

  if (!isOpen) return null;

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
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
    >
      <div className="relative w-full max-w-2xl glass-surface rounded-[28px] p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#A1A1A6] hover:text-[#F5F5F7] hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A84FF]"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 id="contact-modal-title" className="text-2xl font-semibold text-[#F5F5F7]">
              Inquiry Received
            </h3>
            <p className="text-sm text-[#A1A1A6] max-w-md mx-auto leading-relaxed">
              Thank you for reaching out, <strong className="text-[#F5F5F7]">{formData.name}</strong>. I have received your details regarding <strong className="text-[#0A84FF]">{formData.projectType}</strong> and will follow up shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-6 px-6 py-2.5 text-sm font-medium text-white bg-[#0A84FF] hover:bg-[#409CFF] rounded-full transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#0A84FF] mb-2">
              Project Inquiry
            </p>
            <h3 id="contact-modal-title" className="text-2xl font-semibold text-[#F5F5F7] mb-2">
              Let's Talk
            </h3>
            <p className="text-sm text-[#A1A1A6] mb-6">
              Share a few details about your product or team, and let's explore how we can work together.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <div>
                <label className="block text-[#D1D1D6] mb-2 font-medium">Project Domain / Scope</label>
                <div className="flex flex-wrap gap-2">
                  {projectTypes.map((pt) => (
                    <button
                      type="button"
                      key={pt}
                      onClick={() => setFormData({ ...formData, projectType: pt })}
                      className={`px-3.5 py-1.5 rounded-full border text-left transition-all text-xs sm:text-sm ${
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
                  <label htmlFor="modal-name" className="block text-[#D1D1D6] mb-1.5 font-medium">
                    Your Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Morgan"
                    className="w-full px-3.5 py-2.5 bg-[#050507]/80 border border-white/[0.1] rounded-xl text-[#F5F5F7] placeholder:text-[#6E6E73] focus:outline-none focus:border-[#0A84FF] transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="modal-email" className="block text-[#D1D1D6] mb-1.5 font-medium">
                    Work Email
                  </label>
                  <input
                    id="modal-email"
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
                <label htmlFor="modal-message" className="block text-[#D1D1D6] mb-1.5 font-medium">
                  Project Context & Goals
                </label>
                <textarea
                  id="modal-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your product, current bottlenecks, and what you're aiming to ship..."
                  className="w-full px-3.5 py-2.5 bg-[#050507]/80 border border-white/[0.1] rounded-xl text-[#F5F5F7] placeholder:text-[#6E6E73] focus:outline-none focus:border-[#0A84FF] transition-colors resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full text-xs font-medium text-[#A1A1A6] hover:text-[#F5F5F7] hover:bg-white/[0.06] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-medium text-white bg-[#0A84FF] hover:bg-[#409CFF] transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Inquiry</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
