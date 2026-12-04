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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A1A]/55 p-4 sm:p-6 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-3xl flex-col border border-[#D5D2CA] bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D5D2CA] bg-[#F7F5F0] px-5 py-3.5 sm:px-7">
          <span
            id="resume-preview-heading"
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4942]"
          >
            Curriculum Vitae · Preview
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D5D2CA] bg-[#FAF9F6] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1A1A1A] hover:border-[#1A1A1A] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5" />
              Print
            </button>
            <a
              href={PROFILE.resumePath}
              download="Akanksha_Kinalkar_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1A1A1A] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FAF9F6] hover:bg-[#D93829] transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#D5D2CA] bg-[#FAF9F6] text-[#1A1A1A] hover:border-[#1A1A1A] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable A4-style sheet */}
        <div
          id="printable-resume-sheet"
          className="overflow-y-auto bg-[#FAF9F6] px-6 py-7 sm:px-10 sm:py-9 text-[#1A1A1A]"
        >
          <div className="border-b border-[#D5D2CA] pb-5">
            <h2 className="font-serif text-3xl font-bold italic text-[#D93829]">
              {PROFILE.fullName}
            </h2>
            <p className="mt-1 text-sm font-semibold text-[#3E2723]">
              {PROFILE.headline}
            </p>
            <p className="mt-1.5 font-mono text-[11px] text-[#5C4942]">
              {PROFILE.location} · {PROFILE.email} · {PROFILE.githubHandle}
            </p>
          </div>

          <section className="mt-5">
            <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5C4942]">
              Education
            </h3>
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm font-bold text-[#1A1A1A]">
                {EDUCATION.degree} ({EDUCATION.specialization})
              </p>
              <span className="font-mono text-[11px] text-[#5C4942] tabular-nums">
                {EDUCATION.period}
              </span>
            </div>
            <p className="text-xs text-[#3E2723]">
              {EDUCATION.institution} · Student ID: {EDUCATION.studentId}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5C4942]">
              <strong className="font-semibold text-[#1A1A1A]">Coursework:</strong>{' '}
              {EDUCATION.coursework.join(', ')}.
            </p>
          </section>

          <section className="mt-5 border-t border-[#D5D2CA] pt-5">
            <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5C4942]">
              Experience, Leadership & Hackathons
            </h3>
            <div className="mt-2.5 space-y-3.5">
              {RESUME_HIGHLIGHTS.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-bold text-[#1A1A1A]">{item.role}</p>
                    <span className="font-mono text-[11px] text-[#5C4942] tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#3E2723]">{item.organization}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C4942]">{item.summary}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-5 border-t border-[#D5D2CA] pt-5">
            <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5C4942]">
              Selected Projects
            </h3>
            <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
              {PROJECTS.map((p) => (
                <div key={p.id} className="border-b border-[#D5D2CA]/60 pb-2.5">
                  <p className="text-xs font-bold text-[#1A1A1A]">{p.title}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#5C4942]">{p.tagline}</p>
                  <p className="mt-1 font-mono text-[10px] text-[#3E2723]">
                    {p.techStack.slice(0, 4).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-5 border-t border-[#D5D2CA] pt-5">
            <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5C4942]">
              Technical & Design Skills
            </h3>
            <div className="mt-2 space-y-1.5 text-xs text-[#3E2723]">
              {SKILL_GROUPS.map((group) => (
                <p key={group.id}>
                  <strong className="font-semibold text-[#1A1A1A]">{group.label}:</strong>{' '}
                  {group.skills.join(', ')}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-5 border-t border-[#D5D2CA] pt-5">
            <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5C4942]">
              Certifications & Credentials
            </h3>
            <ul className="mt-2 space-y-1 text-xs text-[#3E2723]">
              {EDUCATION.credentials.map((cred) => (
                <li key={cred.title}>
                  <strong className="font-semibold text-[#1A1A1A]">{cred.title}</strong> ({cred.year})
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};
