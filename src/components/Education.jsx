import React from 'react';
import { Award } from 'lucide-react';
import { educationData, certificationsData } from '../data/portfolioData';

export default function Education() {
  const [degreeTitle, degreeBranch] = educationData.degree.split(' — ');

  return (
    <section
      id="education"
      className="py-16 sm:py-24 w-full bg-base-100 border-b border-neutral/50 transition-colors duration-300"
    >
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-10 lg:px-16 xl:px-20">
        {/* Bold Uppercase Section Title */}
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 pb-5 mb-6 border-b border-neutral/60">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight uppercase text-white">
            EDUCATION
          </h2>
          <span className="px-3 sm:px-3.5 py-1 rounded-full bg-base-200 border border-neutral text-[11px] sm:text-xs font-mono text-secondary">
            {educationData.period}
          </span>
        </div>

        {/* 3-Column Degree Card (Matches Experience Layout) */}
        <div className="p-4 sm:p-7 rounded-2xl border border-neutral/60 bg-base-200/50 hover:border-secondary/50 transition-colors mb-8 sm:mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-start">
            {/* Left Column: Institution, Location, Period */}
            <div className="lg:col-span-4 space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                {educationData.institution}
              </h3>
              <p className="text-xs text-base-content/65">
                {educationData.location}
              </p>
              <p className="text-xs font-mono text-secondary pt-0.5">
                {educationData.period}
              </p>
            </div>

            {/* Middle Column: Degree Details */}
            <div className="lg:col-span-3 grid grid-cols-[72px_1fr] gap-y-2 gap-x-3 text-xs">
              <span className="text-base-content/55">Degree</span>
              <span className="font-semibold text-white">{degreeTitle}</span>

              <span className="text-base-content/55">Major</span>
              <span className="font-semibold text-base-content/90">{degreeBranch || 'Computer Engineering'}</span>

              <span className="text-base-content/55">Score</span>
              <span className="font-semibold text-secondary">{educationData.metrics}</span>
            </div>

            {/* Right Column: Relevant Coursework */}
            <div className="lg:col-span-5 space-y-2.5">
              <span className="text-xs font-mono uppercase tracking-wider text-base-content/55 block">
                Relevant Coursework
              </span>
              <div className="flex flex-wrap gap-2">
                {educationData.coursework.map((course) => (
                  <span
                    key={course}
                    className="px-3 py-1 bg-base-100 border border-neutral text-xs font-mono text-base-content/85 rounded-full"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Certifications Sub-section */}
        <div>
          <div className="flex items-center justify-between pb-3 mb-5 border-b border-neutral/60">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Certifications
            </h3>
            <span className="text-xs font-mono text-secondary">
              {String(certificationsData.length).padStart(2, '0')} Credentials
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certificationsData.map((cert, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-neutral/60 bg-base-200/40 hover:border-secondary/50 transition-colors flex flex-col justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <Award className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                  <h4 className="text-sm font-semibold text-white leading-snug">
                    {cert.title}
                  </h4>
                </div>
                <span className="text-xs font-mono text-base-content/60 pl-7">
                  {cert.issuer}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
