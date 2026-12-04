import React from 'react';
import { experienceData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-24 w-full bg-base-200 border-b border-neutral/50 transition-colors duration-300"
    >
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-10 lg:px-16 xl:px-20">
        {/* Section Heading */}
        <div className="pb-5 mb-8 border-b border-neutral/60">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Experience
          </h2>
        </div>

        {/* Hairline-Divided Experience Entries */}
        <div className="divide-y divide-neutral/60 border-b border-neutral/60">
          {experienceData.map((exp, idx) => (
            <article
              key={idx}
              className="py-7 sm:py-9 first:pt-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              {/* Left Column: Company, Role, Period & Location */}
              <div className="lg:col-span-5 space-y-1.5">
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  {exp.company}
                </h3>
                <p className="text-sm sm:text-base font-semibold text-secondary">
                  {exp.role}
                </p>
                <p className="text-xs font-medium tabular-nums text-base-content/75 pt-0.5">
                  {exp.period}
                </p>
                <p className="text-xs text-base-content/60">
                  {exp.location}
                </p>
              </div>

              {/* Right Column: Work Summary, Domains & Stack */}
              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-3 text-sm text-base-content/85 leading-relaxed max-w-3xl">
                  {(exp.summary || exp.points).map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>

                {exp.domains && exp.domains.length > 0 && (
                  <div className="space-y-2.5 pt-1">
                    <p className="text-xs sm:text-sm font-medium text-white leading-relaxed">
                      Worked on real-world projects across different domains:
                    </p>
                    <ul className="space-y-2 text-xs sm:text-sm text-base-content/85 leading-normal">
                      {exp.domains.map((domain) => (
                        <li key={domain} className="flex items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0"
                          />
                          <span>{domain}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <p className="text-xs sm:text-sm text-base-content/75 leading-relaxed pt-1">
                  <span className="font-medium text-base-content/90">Stack: </span>
                  {exp.technologies.join(', ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
