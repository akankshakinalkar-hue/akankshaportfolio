import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { type ProjectItem } from '../data/portfolio';

interface ProjectTileProps {
  project: ProjectItem;
  highlighted?: boolean;
  dimmed?: boolean;
  onSelect: (project: ProjectItem) => void;
}

export const ProjectTile: React.FC<ProjectTileProps> = ({
  project,
  highlighted = false,
  dimmed = false,
  onSelect,
}) => {
  const accentTop =
    project.tileVariant === 'hms'
      ? 'bg-[#FDF6E3]'
      : 'bg-[#EBF5FB]';

  const statusTextColor =
    project.tileVariant === 'hms'
      ? 'text-[#D93829]'
      : 'text-[#3F68D8]';

  return (
    <article
      className={`group flex flex-col justify-between border bg-[#FAF9F6] transition-all duration-200 ${
        highlighted
          ? 'border-[#D93829] ring-2 ring-[#D93829]/25'
          : 'border-[#D5D2CA] hover:border-[#1A1A1A]'
      } ${dimmed ? 'opacity-40' : 'opacity-100'}`}
    >
      {/* Top clickable body */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Open details for ${project.title}`}
        className="flex flex-1 flex-col text-left cursor-pointer focus-visible:outline-none"
      >
        <div className={`w-full border-b border-[#D5D2CA] px-5 py-4 sm:px-6 ${accentTop}`}>
          <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#5C4942]">
            <span className="tabular-nums">
              {project.number} / {project.categoryLabel}
            </span>
            <span className={`font-semibold ${statusTextColor}`}>
              {project.statusNote}
            </span>
          </div>

          <h3 className="mt-2.5 font-serif text-2xl font-bold leading-snug text-[#1A1A1A] group-hover:text-[#D93829] transition-colors">
            {project.title}
          </h3>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-[#3E2723]">
            {project.description}
          </p>

          <ul className="mt-4 space-y-1.5 border-t border-[#D5D2CA]/70 pt-4 text-xs leading-relaxed text-[#5C4942]">
            {project.highlights.slice(0, 2).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-1.5 h-1 w-1 rounded-full bg-[#D93829] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-4 font-mono text-[10.5px] text-[#3E2723]/85">
            {project.techStack.join(' · ')}
          </p>
        </div>
      </button>

      {/* Card footer actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D5D2CA] bg-[#F7F5F0]/75 px-5 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#1A1A1A] hover:text-[#D93829] transition-colors cursor-pointer"
        >
          <span>View Details</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>

        <div className="flex items-center gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-[#1A1A1A] bg-[#1A1A1A] px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#FAF9F6] hover:bg-[#D93829] hover:border-[#D93829] transition-colors whitespace-nowrap"
            >
              Live Demo
              <ArrowUpRight className="h-3 w-3" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D5D2CA] bg-[#FAF9F6] px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#1A1A1A] hover:border-[#1A1A1A] hover:bg-[#F9E076] transition-colors whitespace-nowrap"
            >
              <Github className="h-3 w-3" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
