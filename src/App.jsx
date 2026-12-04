import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const mainRef = useRef(null);
  const lenisRef = useRef(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'sunset' || saved === 'graphite' ? saved : 'graphite';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.6,
      wheelMultiplier: 0.8,
      touchMultiplier: 0.9,
      smoothWheel: true,
      anchors: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (isResumeOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [isResumeOpen]);

  const scrollToTarget = useCallback((target) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target);
      return;
    }
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    } else if (typeof target === 'string') {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'graphite' ? 'sunset' : 'graphite'));
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const sections = ['#about', '#skills', '#projects', '#experience', '#education', '#contact'];

      sections.forEach((selector) => {
        const el = document.querySelector(selector);
        if (el) {
          gsap.from(el, {
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: 'power2.out',
          });
        }
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen bg-base-100 text-base-content selection:bg-secondary selection:text-secondary-content font-sans antialiased transition-colors duration-300">
      {/* SECTION 01 — NAVIGATION */}
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onScrollTo={scrollToTarget}
      />

      <main>
        {/* SECTION 02 — HERO SECTION (Recruiter & 100vh Optimized) */}
        <Hero onOpenResume={() => setIsResumeOpen(true)} onScrollTo={scrollToTarget} />

        {/* SECTION 03 — ABOUT ME */}
        <About />

        {/* SECTION 04 — TECHNICAL SKILLS */}
        <Skills />

        {/* SECTION 05 — FEATURED PROJECTS */}
        <Projects />

        {/* SECTION 06 — EXPERIENCE */}
        <Experience />

        {/* SECTION 07 — EDUCATION & CREDENTIALS */}
        <Education />

        {/* SECTION 08 — CONTACT */}
        <Contact onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      {/* SECTION 09 — FOOTER */}
      <Footer onScrollTo={scrollToTarget} />

      {/* RESUME / CV MODAL */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
