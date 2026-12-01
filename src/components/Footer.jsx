import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer({ onScrollTo }) {
  const scrollToTop = () => {
    if (onScrollTo) {
      onScrollTo(0);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative w-full bg-base-100 pt-12 sm:pt-16 pb-6 sm:pb-8 overflow-hidden transition-colors duration-300">
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-10 lg:px-16 xl:px-20 relative z-10">
        
        {/* Top Row: Brand & Scroll to Top */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 pb-8 sm:pb-12 border-b border-neutral/50">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-secondary text-secondary-content flex items-center justify-center font-bold text-xs">
                VM
              </div>
              <h3 className="font-bold text-sm tracking-tight text-white uppercase">
                {personalInfo.fullName}
              </h3>
            </div>
            <p className="text-xs text-base-content/60">
              Full Stack Developer • Java & MERN Ecosystem • Pune, India
            </p>
          </div>

          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-base-content/70">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="hover:text-primary transition-colors">
                  {link.name}
                </a>
              ))}
            </nav>

            <button
              onClick={scrollToTop}
              aria-label="Back to Top"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-neutral bg-base-200 text-xs font-medium text-base-content/85 hover:border-secondary transition-colors"
            >
              <span>Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Middle Row: Socials & Contact */}
        <div className="py-6 sm:py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-base-content/60 border-b border-neutral/50">
          <p>© {new Date().getFullYear()} {personalInfo.fullName}. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px]">
            <a href={`mailto:${personalInfo.social.email}`} className="hover:text-primary transition-colors">
              {personalInfo.social.email}
            </a>
            <span>•</span>
            <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              GitHub
            </a>
            <span>•</span>
            <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              LinkedIn
            </a>
          </div>
        </div>

      </div>

      {/* Massive White Name Watermark Typography */}
      <div className="w-full overflow-hidden select-none pointer-events-none pt-6 sm:pt-8">
        <div className="text-[13vw] sm:text-[15vw] font-extrabold text-white text-center tracking-tighter leading-none whitespace-nowrap">
          VARAD MULE
        </div>
      </div>
    </footer>
  );
}
