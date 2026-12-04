import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Pause,
  Play,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';

export default function Hero({ onOpenResume, onScrollTo }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || isPaused) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % projectsData.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [isPaused, currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % projectsData.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + projectsData.length) % projectsData.length);
  };

  const handleAnchorClick = (e, href) => {
    if (!onScrollTo) return;
    e.preventDefault();
    onScrollTo(href);
  };

  const activeProject = projectsData[currentSlide];
  const prevProject = projectsData[(currentSlide - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(currentSlide + 1) % projectsData.length];

  return (
    <section
      id="hero"
      className="relative pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 w-full bg-base-100 overflow-hidden"
    >
      {/* Subtle Architectural Orbital Rings */}
      <div className="pointer-events-none select-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="hidden sm:block absolute top-[270px] -left-[110px] w-[400px] h-[400px] rounded-full border border-neutral/40" />
        <div className="absolute top-[285px] -left-[65px] sm:top-[310px] sm:-left-[85px] w-[210px] h-[210px] sm:w-[320px] sm:h-[320px] rounded-full border border-secondary/20 bg-base-200/40" />

        <div className="absolute -top-[120px] -right-[100px] sm:-top-[190px] sm:-right-[140px] w-[260px] h-[260px] sm:w-[440px] sm:h-[440px] rounded-full border border-secondary/20" />
        <div className="hidden sm:block absolute -top-[230px] -right-[180px] w-[560px] h-[560px] rounded-full border border-neutral/30" />
      </div>

      <div className="relative z-10 w-full max-w-[1800px] mx-auto px-4 sm:px-10 lg:px-16 xl:px-20 text-center">
        {/* Greeting with Crisp Hairlines */}
        <div className="flex items-center justify-center gap-3 sm:gap-5 mb-3 sm:mb-4">
          <span className="h-px w-8 sm:w-20 bg-neutral" />
          <p className="text-base sm:text-xl md:text-2xl font-medium tracking-wide text-base-content/90">
            Hey there, I&apos;m
          </p>
          <span className="h-px w-8 sm:w-20 bg-neutral" />
        </div>

        {/* Massive Centered Headline */}
        <h1 className="w-full mx-auto mb-5 sm:mb-6">
          <span className="block text-[11.2vw] sm:text-[10.5vw] lg:text-[9.5vw] xl:text-[9rem] font-extrabold text-white tracking-tighter leading-none whitespace-nowrap uppercase hero-title-shadow">
            VARAD MULE
          </span>
          <span className="block mt-2 sm:mt-3 text-[4.5vw] sm:text-[4.2vw] lg:text-[3.9vw] xl:text-[3.75rem] font-extrabold text-secondary tracking-tight leading-none whitespace-nowrap uppercase">
            FULL STACK DEVELOPER
          </span>
        </h1>

        {/* Minimal Subtitle */}
        <p className="text-sm sm:text-lg text-base-content/75 max-w-2xl mx-auto leading-relaxed mb-7 sm:mb-9">
          Full-stack engineer building with Java, Spring Boot, React, and the MERN stack.
        </p>

        {/* Centered CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-8 sm:mb-10">
          <div className="aura-btn text-white group">
            <a
              href="#projects"
              onClick={(e) => handleAnchorClick(e, '#projects')}
              className="relative z-10 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-secondary text-secondary-content text-xs font-semibold tracking-wide hover:bg-primary hover:text-primary-content transition-colors"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="aura-btn-dual text-secondary group">
            <button
              type="button"
              onClick={onOpenResume}
              className="relative z-10 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-base-100 text-white text-xs font-semibold tracking-wide group-hover:bg-base-200 transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-secondary" />
              <span>View Resume (PDF)</span>
            </button>
          </div>
        </div>

        {/* Minimal Tech Stack Strip */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-base-content/65 mb-10 sm:mb-12">
          <span>React.js</span>
          <span aria-hidden="true" className="hidden sm:inline-block h-3 w-px bg-base-content/20" />
          <span>Spring Boot</span>
          <span aria-hidden="true" className="hidden sm:inline-block h-3 w-px bg-base-content/20" />
          <span>Java</span>
          <span aria-hidden="true" className="hidden sm:inline-block h-3 w-px bg-base-content/20" />
          <span>Node.js</span>
          <span aria-hidden="true" className="hidden sm:inline-block h-3 w-px bg-base-content/20" />
          <span>MySQL</span>
          <span aria-hidden="true" className="hidden sm:inline-block h-3 w-px bg-base-content/20" />
          <span>Docker</span>
          <span aria-hidden="true" className="hidden sm:inline-block h-3 w-px bg-base-content/20" />
          <span>MongoDB</span>
        </div>

        {/* 3D Laptop Showcase Mockup Carousel */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className="relative w-full max-w-[1220px] mx-auto px-0 sm:px-8"
        >
          <div className="relative flex items-center justify-center">
            {/* Peeking Left Card (Rotated slightly) */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label={`Previous project preview: ${prevProject.title}`}
              className="hidden lg:block absolute left-2 xl:left-6 w-64 h-40 rounded-2xl border border-neutral bg-base-200/90 shadow-lg overflow-hidden transform -rotate-6 scale-90 cursor-pointer opacity-70 hover:opacity-100 transition-opacity duration-300 z-10 text-left"
            >
              <img
                src={prevProject.image}
                alt={prevProject.title}
                className="w-full h-full object-cover grayscale contrast-105"
              />
              <div className="absolute inset-0 bg-base-100/30" />
              <div className="absolute bottom-2 left-3 bg-base-200/95 px-2 py-0.5 rounded text-xs font-medium text-base-content">
                {prevProject.title}
              </div>
            </button>

            {/* Center Main Realistic Laptop Mockup Frame */}
            <div className="relative w-full max-w-3xl z-20">
              {/* Laptop Screen Top Bezel with Camera */}
              <div className="rounded-t-2xl bg-base-300 p-2 sm:p-2.5 shadow-2xl">
                <div className="flex items-center justify-between gap-2 px-3 pb-1.5 text-[11px] font-medium text-base-content/60">
                  <div className="flex items-center gap-1.5 flex-shrink-0" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-error/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-warning/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-success/80" />
                  </div>
                  <span className="min-w-0 flex-1 text-base-content/85 text-[11px] sm:text-xs text-center px-2 truncate">
                    {activeProject.title}: {activeProject.subtitle}
                  </span>
                  <div className="w-2 h-2 rounded-full bg-neutral flex-shrink-0" aria-hidden="true" />
                </div>

                {/* Display Screen */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-base-100">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeProject.id}
                      src={activeProject.image}
                      alt={activeProject.title}
                      fetchPriority="high"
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
              <div className="h-3 sm:h-4 w-full bg-neutral rounded-b-xl border-t border-neutral flex items-center justify-center">
                <div className="w-16 h-1 bg-base-content/30 rounded-full" />
              </div>
            </div>

            {/* Peeking Right Card (Rotated slightly) */}
            <button
              type="button"
              onClick={nextSlide}
              aria-label={`Next project preview: ${nextProject.title}`}
              className="hidden lg:block absolute right-2 xl:right-6 w-64 h-40 rounded-2xl border border-neutral bg-base-200/90 shadow-lg overflow-hidden transform rotate-6 scale-90 cursor-pointer opacity-70 hover:opacity-100 transition-opacity duration-300 z-10 text-left"
            >
              <img
                src={nextProject.image}
                alt={nextProject.title}
                className="w-full h-full object-cover grayscale contrast-105"
              />
              <div className="absolute inset-0 bg-base-100/30" />
              <div className="absolute bottom-2 left-3 bg-base-200/95 px-2 py-0.5 rounded text-xs font-medium text-base-content">
                {nextProject.title}
              </div>
            </button>
          </div>

          {/* Carousel Controls & Pagination Dots */}
          <div className="flex items-center justify-center gap-3.5 mt-6">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous Slide"
              className="p-2 rounded-full border border-neutral bg-base-200 text-base-content hover:border-secondary transition-colors shadow-sm"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {projectsData.map((p, idx) => (
                <button
                  type="button"
                  key={p.id}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}: ${p.title}`}
                  className={`h-2 rounded-full transition-colors duration-300 ${
                    idx === currentSlide ? 'w-6 bg-secondary' : 'w-2 bg-neutral hover:bg-base-content/50'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next Slide"
              className="p-2 rounded-full border border-neutral bg-base-200 text-base-content hover:border-secondary transition-colors shadow-sm"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsPaused((paused) => !paused)}
              aria-label={isPaused ? 'Resume showcase rotation' : 'Pause showcase rotation'}
              title={isPaused ? 'Resume showcase' : 'Pause showcase'}
              className="p-2 rounded-full border border-neutral bg-base-200 text-base-content/80 hover:text-base-content hover:border-secondary transition-colors shadow-sm"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
