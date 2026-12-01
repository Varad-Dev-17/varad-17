import React from 'react';
import { experienceData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-24 w-full bg-base-200 border-b border-neutral/50 transition-colors duration-300"
    >
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-10 lg:px-16 xl:px-20">
        {/* Bold Uppercase Section Title */}
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pb-5 mb-5 border-b border-neutral/60">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight uppercase text-white">
            EXPERIENCE
          </h2>
          <span className="px-3 sm:px-3.5 py-1 rounded-full bg-base-100 border border-neutral text-[11px] sm:text-xs font-mono text-secondary">
            Total: 1 Year of Experience
          </span>
        </div>

        {/* Clean 3-Column Experience Rows */}
        <div className="space-y-4">
          {experienceData.map((exp, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-7 rounded-2xl border border-neutral/60 bg-base-100/75 hover:border-secondary/50 transition-colors"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-start">
                {/* Left Column: Company, Tagline, Period */}
                <div className="lg:col-span-4 space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                    {exp.company}
                  </h3>
                  {exp.tagline && (
                    <p className="text-xs text-base-content/65">
                      {exp.tagline}
                    </p>
                  )}
                  <p className="text-xs font-mono text-secondary pt-0.5">
                    {exp.period}
                  </p>
                </div>

                {/* Middle Column: Metadata Key-Value Pairs */}
                <div className="lg:col-span-3 grid grid-cols-[72px_1fr] gap-y-2 gap-x-3 text-xs">
                  <span className="text-base-content/55">Position</span>
                  <span className="font-semibold text-white">{exp.role}</span>

                  <span className="text-base-content/55">Location</span>
                  <span className="font-semibold text-base-content/90">{exp.location}</span>

                  <span className="text-base-content/55">Industry</span>
                  <span className="font-semibold text-base-content/90">{exp.industry}</span>

                  <span className="text-base-content/55">Stack</span>
                  <span className="font-medium text-base-content/85 leading-relaxed">
                    {exp.technologies.join(', ')}
                  </span>
                </div>

                {/* Right Column: Editorial Description Paragraphs */}
                <div className="lg:col-span-5 space-y-3 text-xs sm:text-sm text-base-content/80 leading-relaxed">
                  {(exp.summary || exp.points).map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
