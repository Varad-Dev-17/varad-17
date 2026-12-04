import React from 'react';
import { educationData, certificationsData } from '../data/portfolioData';

export default function Education() {
  return (
    <section
      id="education"
      className="py-16 sm:py-24 w-full bg-base-100 border-b border-neutral/50 transition-colors duration-300"
    >
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-10 lg:px-16 xl:px-20">
        {/* Section Heading */}
        <div className="pb-5 mb-8 border-b border-neutral/60">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Education
          </h2>
        </div>

        {/* Editorial Degree Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pb-10 mb-10 border-b border-neutral/60 items-start">
          <div className="lg:col-span-5 space-y-1.5">
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              {educationData.institution}
            </h3>
            <p className="text-sm text-base-content/70">
              {educationData.location}
            </p>
            <p className="text-xs font-medium tabular-nums text-secondary pt-0.5">
              {educationData.period}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-base sm:text-lg font-semibold text-white">
                {educationData.degree}
              </p>
              <span className="text-sm font-semibold tabular-nums text-secondary">
                {educationData.metrics}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-base-content/75 leading-relaxed max-w-3xl">
              <span className="font-medium text-base-content/90">Coursework: </span>
              {educationData.coursework.join(', ')}
            </p>
          </div>
        </div>

        {/* Certifications List */}
        <div>
          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white mb-4">
            Certifications
          </h3>

          <ul className="divide-y divide-neutral/60 border-y border-neutral/60">
            {certificationsData.map((cert, idx) => (
              <li
                key={idx}
                className="py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-6"
              >
                <span className="text-sm sm:text-base font-medium text-white">
                  {cert.title}
                </span>
                <span className="text-xs sm:text-sm text-base-content/65 sm:text-right flex-shrink-0">
                  {cert.issuer}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
