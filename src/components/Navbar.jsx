import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, FileText, Sunset, Moon } from 'lucide-react';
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

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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
      <header className="fixed top-0 left-0 right-0 z-50 py-3 sm:py-4 transition-all duration-300">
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

            {/* Center: Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-7 text-xs font-medium text-base-content/75">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Right: Action Pills */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dracula' ? 'Switch to Sunset theme' : 'Switch to Dracula theme'}
                title={theme === 'dracula' ? 'Switch to Sunset theme' : 'Switch to Dracula theme'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-base-content/25 bg-base-100 hover:border-secondary hover:bg-neutral transition-all flex-shrink-0"
              >
                {theme === 'dracula' ? (
                  <Sunset className="w-4 h-4 text-primary" />
                ) : (
                  <Moon className="w-4 h-4 text-accent" />
                )}
              </button>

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

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Menu"
                className="p-1.5 text-base-content md:hidden ml-0.5"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-3 top-[68px] z-40 bg-base-200/95 backdrop-blur-md rounded-2xl border border-neutral p-5 shadow-xl md:hidden"
          >
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-sm font-medium text-base-content py-1.5 border-b border-neutral/60"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2 flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary underline"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>View Resume (PDF)</span>
                </button>
                <span className="text-xs font-mono text-base-content/60">{personalInfo.location}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
