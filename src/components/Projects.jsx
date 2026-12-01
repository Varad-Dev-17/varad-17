import React from 'react';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';
import { projectsData, personalInfo } from '../data/portfolioData';

function TopRightFillet({ className }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path d="M0 0H20V20A20 20 0 0 0 0 0Z" fill="currentColor" />
    </svg>
  );
}

function BottomRightFillet({ className }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path d="M20 0V20H0A20 20 0 0 0 20 0Z" fill="currentColor" />
    </svg>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 sm:py-36 w-full bg-base-100 border-b border-neutral/50 transition-colors duration-300"
    >
      <div className="w-full max-w-[1800px] mx-auto px-6 sm:px-12 lg:px-16 xl:px-20">
        {/* Header Row */}
        <div className="flex items-center justify-between gap-4 mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Recent projects
          </h2>

          <a
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary hover:text-primary transition-colors flex-shrink-0"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 6-Project Notched Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projectsData.map((project) => {
            const tags = project.tags || project.technologies.slice(0, 2);
            const projectLink = project.liveUrl || project.github;
            const isLive = Boolean(project.liveUrl);

            return (
              <div key={project.id} className="group">
                {/* Image Card with Cutout Notches */}
                <div className="relative aspect-[4/3] w-full">
                  <a
                    href={projectLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title}`}
                    className="block w-full h-full overflow-hidden rounded-3xl rounded-br-none bg-base-200"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </a>

                  {/* Top-Right Notched Tags */}
                  <div className="absolute top-0 right-0 bg-base-100 rounded-bl-3xl pl-3 pb-2.5 flex items-center gap-2 z-10">
                    <TopRightFillet className="w-5 h-5 text-base-100 absolute top-0 right-full pointer-events-none" />
                    <TopRightFillet className="w-5 h-5 text-base-100 absolute top-full right-0 pointer-events-none" />
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3.5 py-1.5 rounded-full bg-base-200 border border-neutral text-xs font-medium text-base-content"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Bottom-Right Notched Action Button (unclipped heartbeat) */}
                  <div className="absolute bottom-0 right-0 bg-base-100 rounded-tl-3xl pt-2.5 pl-2.5 z-10">
                    <BottomRightFillet className="w-5 h-5 text-base-100 absolute bottom-0 right-full pointer-events-none" />
                    <BottomRightFillet className="w-5 h-5 text-base-100 absolute bottom-full right-0 pointer-events-none" />
                    <a
                      href={projectLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={isLive ? `${project.title} Live Site` : `${project.title} GitHub Repository`}
                      className="w-12 h-12 rounded-full bg-secondary text-secondary-content hover:bg-primary hover:text-primary-content flex items-center justify-center transition-colors shadow-md animate-heartbeat"
                    >
                      {isLive ? <ExternalLink className="w-5 h-5" /> : <Github className="w-5 h-5" />}
                    </a>
                  </div>
                </div>

                {/* Project Title Only */}
                <h3 className="mt-3.5 text-lg sm:text-xl font-semibold tracking-tight text-white">
                  {project.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
