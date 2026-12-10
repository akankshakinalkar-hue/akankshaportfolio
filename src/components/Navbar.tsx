import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'resume', label: 'Resume', href: '#resume' },
] as const;

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [...NAV_LINKS.map((l) => l.id), 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -52% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-30 transition-all duration-200 ${
        scrolled || mobileOpen
          ? 'bg-white/92 backdrop-blur-md border-b border-[#E2E7EF] shadow-[0_6px_24px_rgba(18,21,28,0.05)]'
          : 'bg-[#EEF2F7]/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line geometric brand mark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-[15px] font-bold tracking-[-0.02em] text-[#12151C] hover:text-[#3B76E1] transition-colors whitespace-nowrap shrink-0"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#12151C] text-[11px] font-extrabold text-white"
          >
            AK
          </span>
          <span>{PROFILE.wordmark}</span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-1 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#12151C] font-semibold' : 'text-[#555E6B] hover:text-[#12151C]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#8EB7E9] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA button (Desktop) + Menu Pill (Mobile) */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#12151C] px-5 py-2 text-xs font-semibold text-white transition-all duration-150 hover:bg-[#2F5BEA] whitespace-nowrap shrink-0"
          >
            <span>Get in Touch</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center gap-2 rounded-full bg-[#12151C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2F5BEA] transition-colors shrink-0 cursor-pointer"
          >
            {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {/* Collapsible mobile menu drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E2E7EF] bg-white px-5 py-4"
        >
          <ul className="flex flex-col divide-y divide-[#E2E7EF]">
            {[...NAV_LINKS, { id: 'contact', label: 'Contact', href: '#contact' }].map(
              (link, idx) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between py-3.5 text-sm font-medium transition-colors ${
                      activeId === link.id ? 'text-[#2F5BEA] font-semibold' : 'text-[#12151C]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-[11px] text-[#555E6B] tabular-nums">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              )
            )}
          </ul>
        </nav>
      )}
    </header>
  );
};
