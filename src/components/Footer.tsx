import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/+919790815455';

interface FooterProps {
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  const navLinks = [
    { label: 'Work', path: '/work' },
    { label: 'About', path: '/about' },
    { label: 'Expertise', path: '/expertise' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-[#050507] border-t border-white/[0.06] py-16 text-[#A1A1A6] font-sans">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.06]">
          {/* Brand & Positioning */}
          <div className="md:col-span-6 space-y-3">
            <Link to="/" className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A84FF] rounded">
              <span className="text-lg font-semibold tracking-tight text-[#F5F5F7] hover:text-white transition-colors">
                Vignesh V
              </span>
            </Link>
            <p className="text-sm text-[#A1A1A6] max-w-sm leading-relaxed">
              Senior UI/UX Designer turning complex enterprise requirements into clear, scalable products.
            </p>
            <p className="text-xs font-mono text-[#6E6E73]">
              Enterprise SaaS · Operational Workflows · Design Systems
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-[#6E6E73] block mb-2">
              Explore
            </span>
            <ul className="space-y-2.5 text-sm font-medium">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-[#A1A1A6] hover:text-[#F5F5F7] transition-colors inline-flex items-center gap-1"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Channels */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-[#6E6E73] block mb-2">
              Direct Contact
            </span>
            <div className="flex flex-col gap-2.5 text-sm font-medium">
              <button
                type="button"
                onClick={onOpenContact}
                className="text-[#A1A1A6] hover:text-[#F5F5F7] transition-colors inline-flex items-center gap-2 text-left"
              >
                <Mail className="w-4 h-4 text-[#0A84FF]" />
                <span>Send an Inquiry</span>
              </button>
              <a
                href="mailto:vigneshv7678@gmail.com"
                className="text-[#A1A1A6] hover:text-[#F5F5F7] transition-colors inline-flex items-center gap-2"
              >
                <span>vigneshv7678@gmail.com</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A1A1A6] hover:text-[#F5F5F7] transition-colors inline-flex items-center gap-1.5"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#6E6E73]" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#6E6E73] gap-4">
          <p>© {new Date().getFullYear()} Vignesh V. All rights reserved.</p>
          <p>Designed with clarity, systems thinking, and product craft.</p>
        </div>
      </div>
    </footer>
  );
};
