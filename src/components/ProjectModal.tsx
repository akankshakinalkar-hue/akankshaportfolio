import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (project: ProjectItem) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        const next = PROJECTS[(currentIdx + 1) % PROJECTS.length];
        onNavigate(next);
      }
      if (e.key === 'ArrowLeft') {
        const prev = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
        onNavigate(prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  const accentBg: Record<ProjectItem['tileVariant'], string> = {
    hms: 'bg-gradient-to-br from-[#D4E5FA] via-[#EBF3FC] to-[#E2F4B2]',
    ecosort: 'bg-gradient-to-br from-[#D7DCFA] via-[#EBF1FC] to-[#BCEE9E]',
    piezo: 'bg-gradient-to-br from-[#D3E5FA] via-[#E7F0FA] to-[#D6DFC3]',
    sahayak: 'bg-gradient-to-br from-[#CFE3FA] via-[#EDF2FB] to-[#F7E5B4]',
    todo: 'bg-gradient-to-br from-[#D7E2FB] via-[#EDF4FD] to-[#C8F2B8]',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12151C]/50 p-4 sm:p-6 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-[#E2E7EF] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header band */}
        <div className={`border-b border-[#E2E7EF] px-6 pb-6 pt-6 sm:px-8 ${accentBg[project.tileVariant]}`}>
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex items-center rounded-full bg-white/90 px-3.5 py-1 font-mono text-[11px] font-semibold text-[#12151C] tabular-nums">
              {project.number} / {project.categoryLabel} · {project.year}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#12151C] shadow-xs hover:bg-[#12151C] hover:text-white transition-colors shrink-0 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <h2
            id="project-modal-title"
            className="mt-4 text-2xl sm:text-3xl font-bold leading-tight tracking-[-0.02em] text-[#12151C]"
          >
            {project.title}
          </h2>
          <p className="mt-2 text-base font-medium text-[#12151C]/75">
            {project.tagline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#12151C]/75">
            <span>
              <strong className="font-semibold text-[#12151C]">Role:</strong> {project.role}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="font-semibold text-[#12151C]">Status:</strong> {project.statusNote}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-6 px-6 py-6 sm:px-8 sm:py-7">
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#555E6B]">
              Overview
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#12151C]/90">
              {project.description}
            </p>
          </div>

          <div className="grid gap-5 border-y border-[#E2E7EF] py-5 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2F5BEA]">
                The Problem
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#555E6B]">
                {project.problem}
              </p>
            </div>
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#12151C]">
                The Solution
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#555E6B]">
                {project.outcome}
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#555E6B]">
              Key Highlights
            </h3>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#12151C]/90">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 rounded-full bg-[#3B76E1] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#555E6B]">
              Tools & Stack
            </h3>
            <p className="mt-2 text-sm font-medium text-[#12151C]">
              {project.techStack.join('  ·  ')}
            </p>
          </div>

          {/* Action links */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#12151C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2F5BEA] transition-colors whitespace-nowrap"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#12151C] bg-white px-5 py-2.5 text-xs font-semibold text-[#12151C] hover:bg-[#EEF2F7] transition-colors whitespace-nowrap"
              >
                <Github className="h-3.5 w-3.5" />
                View on GitHub
              </a>
            )}
            {!project.liveUrl && !project.githubUrl && (
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full bg-[#12151C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2F5BEA] transition-colors whitespace-nowrap"
              >
                Request Prototype Walkthrough
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Footer prev/next navigation */}
        <div className="flex items-center justify-between border-t border-[#E2E7EF] bg-[#F7F9FC] px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={() => onNavigate(prevProject)}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#12151C] hover:text-[#2F5BEA] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="truncate max-w-[140px] sm:max-w-[210px]">{prevProject.shortTitle}</span>
          </button>
          <span className="font-mono text-[11px] text-[#555E6B] tabular-nums">
            {currentIdx + 1} / {PROJECTS.length}
          </span>
          <button
            type="button"
            onClick={() => onNavigate(nextProject)}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#12151C] hover:text-[#2F5BEA] transition-colors cursor-pointer"
          >
            <span className="truncate max-w-[140px] sm:max-w-[210px]">{nextProject.shortTitle}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
