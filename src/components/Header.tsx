import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import workerLogo from '../assets/images/Worker_LOGO.png';
import { EDITORIAL_EASE } from './MotionPrimitives';

const WHATSAPP_URL = 'https://wa.me/+919790815455';

interface HeaderProps {
  onOpenContact?: () => void;
}

export const Header: React.FC<HeaderProps> = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Work', path: '/work' },
    { label: 'About', path: '/about' },
    { label: 'Expertise', path: '/expertise' },
    { label: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/work') {
      return location.pathname === '/work' || location.pathname.startsWith('/work/');
    }
    return location.pathname === path;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      {/* Progressive top-to-bottom background blur & gradient fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -bottom-10 z-0 backdrop-blur-lg bg-gradient-to-b from-[#050507]/85 via-[#050507]/45 to-transparent [mask-image:linear-gradient(to_bottom,black_0%,black_40%,rgba(0,0,0,0.6)_68%,rgba(0,0,0,0.2)_86%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_40%,rgba(0,0,0,0.6)_68%,rgba(0,0,0,0.2)_86%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-24 z-0 backdrop-blur-2xl transition-opacity duration-300 [mask-image:linear-gradient(to_bottom,black_0%,rgba(0,0,0,0.9)_42%,rgba(0,0,0,0.4)_74%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,rgba(0,0,0,0.9)_42%,rgba(0,0,0,0.4)_74%,transparent_100%)] ${
          scrolled ? 'opacity-100' : 'opacity-80'
        }`}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand Identity */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A84FF] rounded-full py-1 px-1.5 -ml-1.5 transition-opacity hover:opacity-90"
          aria-label="Vignesh V Portfolio Home"
        >
          <img
            src={workerLogo}
            alt=""
            aria-hidden="true"
            className="w-7 h-7 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex items-baseline gap-2.5">
            <span className="text-[15px] sm:text-base font-semibold tracking-tight text-[#F5F5F7]">
              Vignesh V
            </span>
            <span className="hidden lg:inline text-xs text-[#A1A1A6] font-normal">
              Senior UI/UX Designer
            </span>
          </div>
        </Link>

        {/* Desktop Floating Glass Navigation Pill */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 glass-surface p-1 rounded-full"
        >
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-1.5 text-[13px] font-medium rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A84FF] ${
                  active ? 'text-[#F5F5F7]' : 'text-[#A1A1A6] hover:text-[#F5F5F7]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-white/[0.11] border border-white/[0.08]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Desktop Primary Action */}
        <div className="hidden md:flex items-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium text-white bg-[#0A84FF] hover:bg-[#409CFF] rounded-full transition-all duration-200 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A84FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507]"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 text-xs font-medium text-white bg-[#0A84FF] hover:bg-[#409CFF] rounded-full transition-colors"
          >
            Let's Talk
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 rounded-full text-[#A1A1A6] hover:text-[#F5F5F7] hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A84FF]"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="md:hidden mx-4 mt-3 glass-surface rounded-2xl p-4 shadow-2xl"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                      active
                        ? 'bg-white/10 text-[#F5F5F7]'
                        : 'text-[#A1A1A6] hover:bg-white/5 hover:text-[#F5F5F7]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-3 mt-2 border-t border-white/10">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 text-sm font-medium text-white bg-[#0A84FF] hover:bg-[#409CFF] rounded-xl transition-colors"
                >
                  <span>Let's Talk</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
