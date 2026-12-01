import React from 'react';
import { skillsData } from '../data/portfolioData';
import SkillIcon from './SkillIcons';

export default function Skills() {
  const allSkills = skillsData.flatMap((group) => group.items);

  return (
    <section
      id="skills"
      className="py-16 sm:py-28 lg:py-36 w-full bg-base-200 border-b border-neutral/50 bento-glow transition-colors duration-300"
    >
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-10 lg:px-16 xl:px-20">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-neutral bg-base-100 text-[11px] font-mono uppercase tracking-wider text-secondary shadow-sm">
            <span>Skills</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Technical Skills &amp; Stack
          </h2>
          <p className="text-sm sm:text-base text-base-content/75">
            Languages, frameworks, databases, and tools I use to build full-stack web applications.
          </p>
        </div>

        {/* Cardless Icon + Text Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-x-4 sm:gap-x-6 gap-y-7 sm:gap-y-12">
          {allSkills.map((skill) => (
            <div
              key={skill}
              className="flex flex-col items-center justify-start gap-2.5 sm:gap-3 text-center group"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 transition-transform duration-200 group-hover:scale-110">
                <SkillIcon name={skill} />
              </div>
              <span className="text-[11px] sm:text-sm font-medium text-base-content/90 group-hover:text-white leading-snug break-words transition-colors">
                {skill}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
