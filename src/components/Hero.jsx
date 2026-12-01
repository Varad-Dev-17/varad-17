import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, FileText, Github, Linkedin, ExternalLink, Sparkles } from 'lucide-react';
import { personalInfo, projectsData } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % projectsData.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + projectsData.length) % projectsData.length);
  };

  const activeProject = projectsData[currentSlide];
  const prevProject = projectsData[(currentSlide - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(currentSlide + 1) % projectsData.length];

  return (
    <section id="hero" className="relative pt-24 sm:pt-36 lg:pt-40 pb-14 sm:pb-20 w-full overflow-hidden hero-glow">
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-10 lg:px-16 xl:px-20 text-center">
        
        {/* Top Centered Greeting */}
        <p className="text-base sm:text-xl md:text-2xl font-mono tracking-wide text-secondary mb-2 sm:mb-3">
          Hey there, I&apos;m
        </p>

        {/* Massive Centered Headline */}
        <h1 className="w-full mx-auto mb-5 sm:mb-6">
          <span className="block text-[11.2vw] sm:text-[11.5vw] lg:text-[11vw] font-extrabold text-white tracking-tighter leading-none whitespace-nowrap uppercase">
            VARAD MULE
          </span>
          <span className="block mt-1.5 sm:mt-2 text-[4.5vw] sm:text-[4.6vw] lg:text-[4.3vw] font-extrabold text-secondary tracking-tighter leading-none whitespace-nowrap uppercase">
            FULL STACK DEVELOPER
          </span>
        </h1>

        {/* Minimal Subtitle */}
        <p className="text-sm sm:text-lg text-base-content/75 max-w-4xl mx-auto leading-relaxed mb-6 sm:mb-8">
          Specializing in Java, Spring Boot, React, and MERN ecosystems. Bridging complex enterprise logic with responsive modern interfaces.
        </p>

        {/* Centered CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-8 sm:mb-12">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-secondary text-secondary-content text-xs font-semibold tracking-wide hover:bg-primary hover:text-primary-content transition-all shadow-md hover:shadow-lg"
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-neutral bg-base-200 text-base-content text-xs font-semibold tracking-wide hover:border-secondary hover:bg-neutral transition-all shadow-sm"
          >
            <FileText className="w-3.5 h-3.5 text-secondary" />
            <span>View Resume (PDF)</span>
          </button>
        </div>

        {/* Minimal Tech Stack Strip */}
        <div className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-6 gap-y-1.5 text-[11px] sm:text-xs font-mono text-base-content/60 uppercase tracking-wider mb-8 sm:mb-10">
          <span>React.js</span>
          <span>•</span>
          <span>Spring Boot</span>
          <span>•</span>
          <span>Java</span>
          <span>•</span>
          <span>Node.js</span>
          <span>•</span>
          <span>MySQL</span>
          <span>•</span>
          <span>Docker</span>
          <span>•</span>
          <span>MongoDB</span>
        </div>

        {/* 3D Laptop Showcase Mockup Carousel (Exact match to reference UI) */}
        <div className="relative w-full max-w-[1220px] mx-auto px-0 sm:px-8">
          <div className="relative flex items-center justify-center">
            
            {/* Peeking Left Card (Rotated slightly) */}
            <div
              onClick={prevSlide}
              className="hidden lg:block absolute left-2 xl:left-6 w-64 h-40 rounded-2xl border border-neutral bg-base-200/70 backdrop-blur-sm shadow-lg overflow-hidden transform -rotate-6 scale-90 cursor-pointer opacity-70 hover:opacity-100 transition-all duration-300 z-10"
            >
              <img
                src={prevProject.image}
                alt={prevProject.title}
                className="w-full h-full object-cover grayscale contrast-105"
              />
              <div className="absolute inset-0 bg-base-100/30" />
              <div className="absolute bottom-2 left-3 bg-base-200/90 px-2 py-0.5 rounded text-[10px] font-mono text-base-content">
                {prevProject.title}
              </div>
            </div>

            {/* Center Main Realistic Laptop Mockup Frame */}
            <div className="relative w-full max-w-3xl z-20 transition-all duration-500">
              {/* Laptop Screen Top Bezel with Camera */}
              <div className="rounded-t-2xl bg-base-300 p-2 sm:p-2.5 shadow-2xl border border-neutral">
                <div className="flex items-center justify-between px-3 pb-1.5 text-[10px] font-mono text-base-content/60">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-error/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-warning/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-success/80" />
                  </div>
                  <span className="text-base-content/80 text-[10px] sm:text-xs text-center px-2 truncate max-w-[190px] sm:max-w-none">
                    {activeProject.title} — {activeProject.subtitle}
                  </span>
                  <div className="w-2 h-2 rounded-full bg-neutral flex-shrink-0" />
                </div>

                {/* Display Screen */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-base-100">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeProject.id}
                      src={activeProject.image}
                      alt={activeProject.title}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.02 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full object-cover object-top"
                    />
                  </AnimatePresence>

                  {/* Screen Bottom Action Button */}
                  <a
                    href={activeProject.liveUrl || activeProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-2.5 right-2.5 sm:bottom-4 sm:right-4 inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-secondary text-secondary-content text-[11px] sm:text-xs font-semibold hover:bg-primary hover:text-primary-content transition-colors shadow-lg"
                  >
                    <span>{activeProject.liveUrl ? 'Live Demo' : 'GitHub'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Laptop Bottom Base Bezel */}
              <div className="h-3 sm:h-4 w-full bg-neutral rounded-b-xl border-t border-neutral shadow-xl flex items-center justify-center">
                <div className="w-16 h-1 bg-base-content/30 rounded-full" />
              </div>
            </div>

            {/* Peeking Right Card (Rotated slightly) */}
            <div
              onClick={nextSlide}
              className="hidden lg:block absolute right-2 xl:right-6 w-64 h-40 rounded-2xl border border-neutral bg-base-200/70 backdrop-blur-sm shadow-lg overflow-hidden transform rotate-6 scale-90 cursor-pointer opacity-70 hover:opacity-100 transition-all duration-300 z-10"
            >
              <img
                src={nextProject.image}
                alt={nextProject.title}
                className="w-full h-full object-cover grayscale contrast-105"
              />
              <div className="absolute inset-0 bg-base-100/30" />
              <div className="absolute bottom-2 left-3 bg-base-200/90 px-2 py-0.5 rounded text-[10px] font-mono text-base-content">
                {nextProject.title}
              </div>
            </div>

          </div>

          {/* Carousel Controls & Pagination Dots */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prevSlide}
              aria-label="Previous Slide"
              className="p-2 rounded-full border border-neutral bg-base-200 text-base-content hover:border-secondary transition-colors shadow-sm"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {projectsData.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentSlide ? 'w-6 bg-secondary' : 'w-2 bg-neutral hover:bg-base-content/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              aria-label="Next Slide"
              className="p-2 rounded-full border border-neutral bg-base-200 text-base-content hover:border-secondary transition-colors shadow-sm"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
