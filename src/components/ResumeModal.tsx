import React, { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { EDUCATION, PROFILE, PROJECTS, RESUME_HIGHLIGHTS, SKILL_GROUPS } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-preview-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12151C]/50 p-4 sm:p-6 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[24px] border border-[#E2E7EF] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E7EF] bg-[#F7F9FC] px-5 py-3.5 sm:px-7">
          <span
            id="resume-preview-heading"
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#555E6B]"
          >
            Curriculum Vitae · Preview
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#12151C]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#12151C] hover:border-[#12151C] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5" />
              Print
            </button>
            <a
              href={PROFILE.resumePath}
              download="Akanksha_Kinalkar_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#12151C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2F5BEA] transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E7EF] bg-white text-[#12151C] hover:border-[#12151C] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable A4-style sheet */}
        <div
          id="printable-resume-sheet"
          className="overflow-y-auto bg-white px-6 py-7 sm:px-10 sm:py-9 text-[#12151C]"
        >
          <div className="border-b border-[#E2E7EF] pb-5">
            <h2 className="text-3xl font-bold tracking-[-0.02em] text-[#12151C]">
              {PROFILE.fullName}
            </h2>
            <p className="mt-1 text-sm font-semibold text-[#2F5BEA]">
              {PROFILE.headline}
            </p>
            <p className="mt-1.5 font-mono text-[11px] text-[#555E6B]">
              {PROFILE.location} · {PROFILE.email} · {PROFILE.githubHandle}
            </p>
          </div>

          <section className="mt-5">
            <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#555E6B]">
              Education
            </h3>
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm font-bold text-[#12151C]">
                {EDUCATION.degree} ({EDUCATION.specialization})
              </p>
              <span className="font-mono text-[11px] text-[#555E6B] tabular-nums">
                {EDUCATION.period}
              </span>
            </div>
            <p className="text-xs text-[#555E6B]">
              {EDUCATION.institution} · Student ID: {EDUCATION.studentId}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#555E6B]">
              <strong className="font-semibold text-[#12151C]">Coursework:</strong>{' '}
              {EDUCATION.coursework.join(', ')}.
            </p>
          </section>

          <section className="mt-5 border-t border-[#E2E7EF] pt-5">
            <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#555E6B]">
              Experience, Leadership &amp; Hackathons
            </h3>
            <div className="mt-2.5 space-y-3.5">
              {RESUME_HIGHLIGHTS.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-bold text-[#12151C]">{item.role}</p>
                    <span className="font-mono text-[11px] text-[#555E6B] tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#2F5BEA]">{item.organization}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#555E6B]">{item.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-5 border-t border-[#E2E7EF] pt-5">
            <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#555E6B]">
              Selected Projects
            </h3>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
              {PROJECTS.map((p) => (
                <div key={p.id} className="border-b border-[#E2E7EF] pb-2.5">
                  <p className="text-xs font-bold text-[#12151C]">{p.title}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#555E6B]">{p.tagline}</p>
                  <p className="mt-1 font-mono text-[10px] text-[#555E6B]">
                    {p.techStack.slice(0, 4).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-5 border-t border-[#E2E7EF] pt-5">
            <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#555E6B]">
              Technical &amp; Design Skills
            </h3>
            <div className="mt-2 space-y-1.5 text-xs text-[#555E6B]">
              {SKILL_GROUPS.map((group) => (
                <p key={group.id}>
                  <strong className="font-semibold text-[#12151C]">{group.label}:</strong>{' '}
                  {group.skills.join(', ')}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-5 border-t border-[#E2E7EF] pt-5">
            <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#555E6B]">
              Certifications, Credentials &amp; Languages
            </h3>
            <ul className="mt-2 space-y-1 text-xs text-[#555E6B]">
              {EDUCATION.credentials.map((cred) => (
                <li key={cred.title}>
                  <strong className="font-semibold text-[#12151C]">{cred.title}</strong> ({cred.year})
                </li>
              ))}
              <li>
                <strong className="font-semibold text-[#12151C]">Languages:</strong>{' '}
                {EDUCATION.languagesSummary}
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};
