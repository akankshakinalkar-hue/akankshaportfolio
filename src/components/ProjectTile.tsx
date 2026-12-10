import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { type ProjectItem } from '../data/portfolio';

interface ProjectTileProps {
  project: ProjectItem;
  highlighted?: boolean;
  dimmed?: boolean;
  className?: string;
  onSelect: (project: ProjectItem) => void;
}

export const ProjectTile: React.FC<ProjectTileProps> = ({
  project,
  highlighted = false,
  dimmed = false,
  className = '',
  onSelect,
}) => {
  const cardThemes: Record<
    ProjectItem['tileVariant'],
    {
      gradient: string;
      topBlob: string;
      bottomBlob: string;
      badgeText: string;
      dotColor: string;
    }
  > = {
    hms: {
      gradient: 'bg-gradient-to-br from-[#C8DDF8] via-[#E5EFFB] to-[#DCF3A4]',
      topBlob: 'bg-[#8EB7E9]/45',
      bottomBlob: 'bg-[#C4EB6A]/55',
      badgeText: 'Full-Stack Web',
      dotColor: 'bg-[#3B82F6]',
    },
    ecosort: {
      gradient: 'bg-gradient-to-br from-[#D1D7F9] via-[#E6EEFB] to-[#AEEB94]',
      topBlob: 'bg-[#5B7BF0]/30',
      bottomBlob: 'bg-[#7CE36B]/50',
      badgeText: 'AI & Sustainability',
      dotColor: 'bg-[#3B82F6]',
    },
    piezo: {
      gradient: 'bg-gradient-to-br from-[#CBE1F9] via-[#DFECFA] to-[#CFDAB9]',
      topBlob: 'bg-[#8EB7E9]/50',
      bottomBlob: 'bg-[#B3C492]/55',
      badgeText: 'IoT & Hardware',
      dotColor: 'bg-[#3B82F6]',
    },
    sahayak: {
      gradient: 'bg-gradient-to-br from-[#CFE3FA] via-[#EDF2FB] to-[#F7E5B4]',
      topBlob: 'bg-[#8EB7E9]/45',
      bottomBlob: 'bg-[#F5D27A]/55',
      badgeText: 'AI Voice & Caretech',
      dotColor: 'bg-[#3B82F6]',
    },
    todo: {
      gradient: 'bg-gradient-to-br from-[#D7E2FB] via-[#EDF4FD] to-[#C8F2B8]',
      topBlob: 'bg-[#8EB7E9]/45',
      bottomBlob: 'bg-[#95E482]/50',
      badgeText: 'Productivity Web App',
      dotColor: 'bg-[#3B82F6]',
    },
  };

  const theme = cardThemes[project.tileVariant];

  return (
    <article
      className={`group relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[24px] p-5 sm:p-6 transition-all duration-200 hover:-translate-y-1 ${
        theme.gradient
      } ${
        highlighted
          ? 'ring-2 ring-[#12151C] ring-offset-2 ring-offset-white'
          : 'border border-[#12151C]/8 shadow-[0_12px_30px_-18px_rgba(18,21,28,0.2)]'
      } ${dimmed ? 'opacity-40' : 'opacity-100'} ${className}`}
    >
      {/* Organic layered curved shapes inspired by reference showcase cards (zero photos) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-[44%] blur-xl transition-transform duration-500 group-hover:scale-110 ${theme.topBlob}`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-14 -left-10 h-48 w-52 rounded-[48%] blur-xl transition-transform duration-500 group-hover:scale-105 ${theme.bottomBlob}`}
      />

      {/* Top row: Category label pill + circular arrow button */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-white/90 px-3.5 py-1.5 text-[11px] font-semibold text-[#12151C] shadow-xs whitespace-nowrap">
          {theme.badgeText}
        </span>

        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Open details for ${project.title}`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#12151C] shadow-xs transition-transform duration-200 group-hover:rotate-12 hover:bg-[#12151C] hover:text-white cursor-pointer shrink-0"
        >
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      {/* Middle editorial card body */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative z-10 my-auto py-5 text-left cursor-pointer focus-visible:outline-none"
      >
        <p className="font-mono text-xs font-semibold text-[#12151C]/65 tabular-nums">
          {project.number}/
        </p>
        <h3 className="mt-1 text-[22px] sm:text-2xl font-bold leading-[1.15] tracking-[-0.02em] text-[#12151C] group-hover:text-[#2F5BEA] transition-colors">
          {project.title}
        </h3>
        <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#12151C]/80 line-clamp-3">
          {project.description}
        </p>
        <p className="mt-3 font-mono text-[11px] font-medium text-[#12151C]/70">
          {project.displayTags.join(' / ')}
        </p>
      </button>

      {/* Bottom white pill action strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-2">
        <div className="flex flex-wrap items-center gap-2">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#12151C] shadow-xs transition-colors hover:bg-[#12151C] hover:text-white whitespace-nowrap"
            >
              <span>Live Demo</span>
              <span className={`h-1.5 w-1.5 rounded-full ${theme.dotColor}`} aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#12151C] shadow-xs transition-colors hover:bg-[#12151C] hover:text-white cursor-pointer whitespace-nowrap"
            >
              <span>Explore</span>
              <span className={`h-1.5 w-1.5 rounded-full ${theme.dotColor}`} aria-hidden="true" />
            </button>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3.5 py-2 text-xs font-semibold text-[#12151C] transition-colors hover:bg-white whitespace-nowrap"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-[#12151C] hover:bg-white transition-colors cursor-pointer shrink-0"
          aria-label={`Inspect ${project.title} case study`}
          title="Case Study Details"
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
};
