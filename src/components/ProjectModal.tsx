import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { MaskingTapeStrip } from './ScrapbookDoodles';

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
    hms: 'bg-[#FDF6E3]',
    todo: 'bg-[#EBF5FB]',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A1A]/55 p-4 sm:p-6 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#D5D2CA] bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <MaskingTapeStrip className="mx-auto -mt-3 h-6 w-28 -rotate-1" />

        {/* Header band */}
        <div className={`border-b border-[#D5D2CA] px-6 pb-6 pt-5 sm:px-8 ${accentBg[project.tileVariant]}`}>
          <div className="flex items-start justify-between gap-4">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#5C4942] tabular-nums">
              {project.number} / {project.categoryLabel} · {project.year}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D5D2CA] bg-[#FAF9F6] text-[#1A1A1A] hover:border-[#1A1A1A] transition-colors shrink-0 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <h2
            id="project-modal-title"
            className="mt-3 font-serif text-3xl sm:text-4xl font-bold leading-tight text-[#1A1A1A]"
          >
            {project.title}
          </h2>
          <p className="mt-2 font-serif text-lg italic text-[#3E2723]">
            {project.tagline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5C4942]">
            <span>
              <strong className="font-semibold text-[#1A1A1A]">Role:</strong> {project.role}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="font-semibold text-[#1A1A1A]">Status:</strong> {project.statusNote}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-6 px-6 py-6 sm:px-8 sm:py-7">
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4942]">
              Overview
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-[#1A1A1A]/90">
              {project.description}
            </p>
          </div>

          <div className="grid gap-5 border-y border-[#D5D2CA] py-5 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D93829]">
                The Problem
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3E2723]">
                {project.problem}
              </p>
            </div>
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3F68D8]">
                The Solution
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3E2723]">
                {project.outcome}
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4942]">
              Key Highlights
            </h3>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#1A1A1A]/90">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#D93829] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4942]">
              Tools & Stack
            </h3>
            <p className="mt-2 text-sm font-medium text-[#3E2723]">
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
                className="inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#FAF9F6] hover:bg-[#D93829] transition-colors whitespace-nowrap"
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
                className="inline-flex items-center gap-2 rounded-full border border-[#1A1A1A] bg-[#FAF9F6] px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#1A1A1A] hover:bg-[#F9E076] transition-colors whitespace-nowrap"
              >
                <Github className="h-3.5 w-3.5" />
                View on GitHub
              </a>
            )}
            {!project.liveUrl && !project.githubUrl && (
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#FAF9F6] hover:bg-[#D93829] transition-colors whitespace-nowrap"
              >
                Request Case Study Walkthrough
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Footer prev/next navigation */}
        <div className="flex items-center justify-between border-t border-[#D5D2CA] bg-[#F7F5F0] px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={() => onNavigate(prevProject)}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#1A1A1A] hover:text-[#D93829] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="truncate max-w-[140px] sm:max-w-[210px]">{prevProject.shortTitle}</span>
          </button>
          <span className="font-mono text-[11px] text-[#5C4942] tabular-nums">
            {currentIdx + 1} / {PROJECTS.length}
          </span>
          <button
            type="button"
            onClick={() => onNavigate(nextProject)}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#1A1A1A] hover:text-[#D93829] transition-colors cursor-pointer"
          >
            <span className="truncate max-w-[140px] sm:max-w-[210px]">{nextProject.shortTitle}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
