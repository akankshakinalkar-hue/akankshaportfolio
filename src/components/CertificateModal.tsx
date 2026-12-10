import React, { useEffect } from 'react';
import { Award, Download, ExternalLink, X } from 'lucide-react';
import { GERMAN_CERTIFICATION } from '../data/portfolio';

interface CertificateModalProps {
  open: boolean;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ open, onClose }) => {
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
      aria-labelledby="certificate-modal-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12151C]/55 p-3 sm:p-6 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-[90vh] max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[24px] border border-[#D4BEF6] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4BEF6]/70 bg-[#EBDEFC]/70 px-5 py-3.5 sm:px-7">
          <div className="flex items-center gap-2.5 min-w-0">
            <Award className="h-4 w-4 shrink-0 text-[#6D28D9]" />
            <div className="min-w-0">
              <span
                id="certificate-modal-heading"
                className="block truncate font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#12151C]"
              >
                {GERMAN_CERTIFICATION.issuer} · {GERMAN_CERTIFICATION.stampMain} {GERMAN_CERTIFICATION.stampSub}
              </span>
              <span className="block truncate text-[11px] text-[#555E6B]">
                {GERMAN_CERTIFICATION.gradeNote} · Issued {GERMAN_CERTIFICATION.issueDate}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={GERMAN_CERTIFICATION.certificatePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D1D5DB] bg-white px-3.5 py-2 text-xs font-semibold text-[#12151C] hover:bg-[#EBDEFC] hover:border-[#6D28D9] transition-colors whitespace-nowrap"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Open PDF</span>
            </a>
            <a
              href={GERMAN_CERTIFICATION.certificatePdfPath}
              download="Akanksha_Kinalkar_German_A1_Certificate.pdf"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#12151C] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#6D28D9] transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E7EF] bg-white text-[#12151C] hover:bg-[#EBDEFC] hover:border-[#6D28D9] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Embedded PDF certificate viewer */}
        <div className="flex-1 bg-[#F5EEFE] p-3 sm:p-5">
          <object
            data={`${GERMAN_CERTIFICATION.certificatePdfPath}#view=FitH`}
            type="application/pdf"
            aria-label="German Language Certification Level A1 PDF"
            className="h-full w-full rounded-[16px] border border-[#D4BEF6] bg-white shadow-sm"
          >
            <iframe
              src={`${GERMAN_CERTIFICATION.certificatePdfPath}#view=FitH`}
              title="German Language Certification Level A1 PDF"
              className="h-full w-full rounded-[16px] border border-[#D4BEF6] bg-white shadow-sm"
            />
          </object>
        </div>
      </div>
    </div>
  );
};
