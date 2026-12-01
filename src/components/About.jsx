import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const statementLines = [
  [
    { text: "I'm Varad Mule, a", bold: false },
    { text: 'Computer Engineering graduate and Full Stack Developer', bold: true },
    { text: 'from Pune, India.', bold: false },
  ],
  [
    { text: 'I enjoy building modern, responsive web applications and turning ideas into practical digital solutions.', bold: false },
  ],
  [
    { text: 'My technical interests include', bold: false },
    { text: 'Java, Spring Boot, React.js, and the MERN stack,', bold: true },
    { text: 'with a focus on backend development, REST APIs, database management, and secure authentication.', bold: false },
  ],
  [
    { text: 'I believe in writing clean, maintainable code and continuously improving my skills by learning and building new things.', bold: false },
  ],
];

export default function About() {
  const headingRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !headingRef.current) return;

    const ctx = gsap.context(() => {
      const words = headingRef.current.querySelectorAll('.reveal-word');
      gsap.fromTo(
        words,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 82%',
            end: 'bottom 42%',
            scrub: 0.4,
          },
        }
      );
    }, headingRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="py-16 sm:py-28 lg:py-36 w-full bg-base-100 border-b border-neutral/50 transition-colors duration-300">
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-10 lg:px-16 xl:px-20 text-center space-y-6 sm:space-y-10">
        
        {/* Subtle Section Tag */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral bg-base-200 text-[11px] font-mono uppercase tracking-wider text-secondary">
          <span>About Me</span>
        </div>

        {/* Large Editorial Typographic Statement with Scroll Reading Effect */}
        <div
          ref={headingRef}
          className="w-full space-y-4 sm:space-y-5 text-lg sm:text-2xl lg:text-[1.9rem] font-medium leading-[1.5] sm:leading-[1.45] tracking-tight max-w-6xl mx-auto"
        >
          {statementLines.map((line, lineIdx) => (
            <p key={lineIdx}>
              {line.map((segment, segIdx) =>
                segment.text.split(' ').map((word, wordIdx) => (
                  <React.Fragment key={`${lineIdx}-${segIdx}-${wordIdx}`}>
                    <span
                      className={`reveal-word inline-block text-white ${
                        segment.bold ? 'font-bold' : 'font-medium'
                      }`}
                    >
                      {word}
                    </span>{' '}
                  </React.Fragment>
                ))
              )}
            </p>
          ))}
        </div>

      </div>
    </section>
  );
}
