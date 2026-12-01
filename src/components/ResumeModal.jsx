import React from 'react';
import { X, Printer, Download, Mail, Phone, MapPin, Github, Linkedin, ExternalLink } from 'lucide-react';
import { personalInfo, experienceData, projectsData, educationData, certificationsData, skillsData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-6 lg:p-10">
      <div className="relative w-full max-w-4xl bg-base-100 border border-neutral shadow-2xl max-h-[92vh] sm:max-h-[90vh] flex flex-col print:bg-white print:text-black">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-2 px-4 sm:px-6 py-3 sm:py-4 border-b border-neutral bg-base-200 flex-shrink-0 print:hidden">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-secondary flex-shrink-0" />
            <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider text-base-content truncate">
              CV // {personalInfo.fullName}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-secondary text-secondary-content text-[11px] sm:text-xs font-mono uppercase tracking-wider hover:bg-primary hover:text-primary-content transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print<span className="hidden sm:inline"> / Save PDF</span></span>
            </button>
            <button
              onClick={onClose}
              aria-label="Close Resume"
              className="p-1.5 text-base-content/60 hover:text-base-content transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Printable Content */}
        <div
          id="printable-resume"
          data-lenis-prevent
          className="p-5 sm:p-12 overflow-y-auto space-y-6 sm:space-y-8 text-base-content font-sans print:bg-white print:text-black"
        >
          {/* Header */}
          <div className="border-b border-neutral pb-6 space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-base-content print:text-black">
              {personalInfo.fullName}
            </h1>
            <p className="text-sm font-semibold text-secondary print:text-neutral-600">
              {personalInfo.role} • Pune, India
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono text-base-content/75 print:text-neutral-700 pt-1">
              <span>Email: {personalInfo.social.email}</span>
              <span>•</span>
              <span>Phone: {personalInfo.phone}</span>
              <span>•</span>
              <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="underline">
                LinkedIn
              </a>
              <span>•</span>
              <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer" className="underline">
                GitHub
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-secondary border-b border-neutral pb-1">
              Summary
            </h2>
            <p className="text-xs sm:text-sm text-base-content/85 leading-relaxed">
              {personalInfo.bio}
            </p>
          </div>

          {/* Technical Skills */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-secondary border-b border-neutral pb-1">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {skillsData.map((cat) => (
                <div key={cat.category} className="text-base-content/85">
                  <span className="font-semibold text-base-content">{cat.category}: </span>
                  <span>{cat.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Internship Experience */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-secondary border-b border-neutral pb-1">
              Internship Experience
            </h2>
            <div className="space-y-4">
              {experienceData.map((exp, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-0.5 text-xs sm:text-sm">
                    <span className="font-bold text-base-content">{exp.role}, {exp.company}</span>
                    <span className="font-mono text-[11px] sm:text-xs text-base-content/60">{exp.period} | {exp.location}</span>
                  </div>
                  <ul className="space-y-1 text-xs text-base-content/80">
                    {exp.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <span className="w-1 h-1 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-secondary border-b border-neutral pb-1">
              Projects
            </h2>
            <div className="space-y-3">
              {projectsData.filter((proj) => !proj.placeholder).map((proj) => (
                <div key={proj.id} className="space-y-1 text-xs">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 sm:gap-2">
                    <span className="font-bold text-base-content">{proj.title} — {proj.subtitle}</span>
                    <div className="flex items-center gap-3 font-mono text-info flex-shrink-0">
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="underline">
                          Live Site
                        </a>
                      )}
                      {proj.github && (
                        <a href={proj.github} target="_blank" rel="noopener noreferrer" className="underline">
                          GitHub Repo
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-base-content/80">{proj.description}</p>
                  <p className="font-mono text-[11px] text-base-content/60">Tech: {proj.technologies.join(', ')}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-secondary border-b border-neutral pb-1">
                Education
              </h2>
              <div className="text-xs space-y-1">
                <p className="font-bold text-base-content">{educationData.degree}</p>
                <p className="text-base-content/80">{educationData.institution} ({educationData.period})</p>
                <p className="font-mono text-[11px] text-base-content/60">{educationData.metrics}</p>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-secondary border-b border-neutral pb-1">
                Key Certifications
              </h2>
              <ul className="text-xs space-y-1 text-base-content/80">
                {certificationsData.slice(0, 4).map((cert, cIdx) => (
                  <li key={cIdx} className="truncate">
                    • <span className="font-medium text-base-content">{cert.title}</span> ({cert.issuer})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

