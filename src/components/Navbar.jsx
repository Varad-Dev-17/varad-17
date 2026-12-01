import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ArrowUpRight,
  FileText,
  Sun,
  Moon,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenResume, theme, onToggleTheme, onScrollTo }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const updateScrollState = () => {
      setScrolled(window.scrollY > 20);

      const triggerLine = window.innerHeight * 0.4;
      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

      if (isAtBottom) {
        setActiveSection('#contact');
        return;
      }

      let current = '';
      for (const link of navLinks) {
        const el = document.querySelector(link.href);
        if (el && el.getBoundingClientRect().top <= triggerLine) {
          current = link.href;
        }
      }
      setActiveSection(current);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (onScrollTo) {
      onScrollTo(href);
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 py-3 sm:py-4 transition-all duration-300">
        <div className="w-full max-w-[1800px] mx-auto px-3 sm:px-8 lg:px-12">
          <div
            className={`flex items-center justify-between px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full border transition-all duration-300 ${
              scrolled
                ? 'bg-base-200/85 backdrop-blur-md border-neutral shadow-[0_4px_20px_rgba(0,0,0,0.35)]'
                : 'bg-base-200/65 backdrop-blur-sm border-neutral/70'
            }`}
          >
            {/* Left: Brand Monogram / Name */}
            <a
              href="#hero"
              onClick={(e) => handleLinkClick(e, '#hero')}
              className="flex items-center gap-2 group"
            >
              <div className="w-7 h-7 rounded-full bg-secondary text-secondary-content flex items-center justify-center font-bold text-xs tracking-tighter group-hover:scale-105 transition-transform">
                VM
              </div>
              <span className="font-semibold text-xs tracking-tight text-white hidden sm:inline">
                {personalInfo.name}
              </span>
            </a>

            {/* Center: Desktop Navigation Links with Active Highlight */}
            <nav className="hidden md:flex items-center gap-1.5 text-xs font-medium">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`relative px-3.5 py-1.5 rounded-full transition-colors ${
                      isActive ? 'text-white' : 'text-base-content/70 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navActivePill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-secondary/20 border border-secondary/40 -z-10"
                      />
                    )}
                    <span>{link.name}</span>
                  </a>
                );
              })}
            </nav>

            {/* Right: Action Pills */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={onOpenResume}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-neutral text-xs font-medium text-base-content hover:border-secondary hover:bg-base-300 transition-all"
              >
                <FileText className="w-3 h-3 text-secondary" />
                <span>Resume</span>
              </button>

              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="inline-flex items-center gap-1 px-3 sm:px-4 py-1.5 rounded-full bg-secondary text-secondary-content text-[11px] sm:text-xs font-medium hover:bg-primary hover:text-primary-content transition-colors shadow-sm whitespace-nowrap"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>

              {/* Mobile Off-Canvas Drawer Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open Navigation Menu"
                aria-expanded={mobileMenuOpen}
                className="p-1.5 text-base-content hover:text-white md:hidden transition-colors"
              >
                <Menu className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dracula' ? 'Switch to Sunset theme' : 'Switch to Dracula theme'}
                title={theme === 'dracula' ? 'Switch to Sunset theme' : 'Switch to Dracula theme'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-base-content/25 bg-base-100 hover:border-secondary hover:bg-neutral transition-all flex-shrink-0"
              >
                {theme === 'dracula' ? (
                  <Sun className="w-4 h-4 text-warning" />
                ) : (
                  <Moon className="w-4 h-4 text-accent" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Off-Canvas Side Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />

            {/* Slide-In Drawer Panel */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              data-lenis-prevent
              aria-label="Mobile Navigation"
              className="fixed top-0 right-0 bottom-0 z-50 w-[82%] max-w-[320px] bg-base-200 border-l border-neutral shadow-2xl flex flex-col justify-between p-6 overflow-y-auto md:hidden"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between pb-5 mb-6 border-b border-neutral/60">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-secondary text-secondary-content flex items-center justify-center font-bold text-xs">
                      VM
                    </div>
                    <span className="font-semibold text-sm text-white">
                      {personalInfo.name}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close Navigation Menu"
                    className="p-2 rounded-full border border-neutral bg-base-100 text-base-content hover:text-white hover:border-secondary transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Drawer Nav Links */}
                <nav className="flex flex-col space-y-2">
                  {navLinks.map((link, idx) => {
                    const isActive = activeSection === link.href;
                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        className={`flex items-center justify-between px-3.5 py-3 rounded-xl border transition-colors ${
                          isActive
                            ? 'bg-secondary/15 border-secondary/40 text-white'
                            : 'border-transparent text-base-content/85 hover:bg-base-100/60 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-[11px] font-mono text-secondary">
                            0{idx + 1}
                          </span>
                          <span className="text-sm font-medium">{link.name}</span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-base-content/50" />
                      </a>
                    );
                  })}
                </nav>
              </div>

              {/* Drawer Footer Actions */}
              <div className="pt-6 mt-6 border-t border-neutral/60 space-y-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-secondary text-secondary-content text-xs font-semibold hover:bg-primary hover:text-primary-content transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>View Resume (PDF)</span>
                </button>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <a
                      href={personalInfo.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="p-2 rounded-full border border-neutral bg-base-100 text-base-content hover:text-white hover:border-secondary transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    <a
                      href={personalInfo.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="p-2 rounded-full border border-neutral bg-base-100 text-base-content hover:text-white hover:border-secondary transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={`mailto:${personalInfo.social.email}`}
                      aria-label="Email"
                      className="p-2 rounded-full border border-neutral bg-base-100 text-base-content hover:text-white hover:border-secondary transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                  <span className="text-[11px] font-mono text-base-content/60">
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
