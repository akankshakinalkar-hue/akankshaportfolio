import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { id: 'work', label: 'WORK', href: '#work' },
  { id: 'education', label: 'EDUCATION', href: '#education' },
  { id: 'skills', label: 'SKILLS', href: '#skills' },
  { id: 'resume', label: 'RESUME', href: '#resume' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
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
    const sectionIds = NAV_LINKS.map((l) => l.id);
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
      className={`sticky top-0 z-30 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#F7F5F0]/95 backdrop-blur-sm border-b border-[#D5D2CA]'
          : 'bg-[#F7F5F0]/80 backdrop-blur-[2px] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1140px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-sans text-[15px] sm:text-base font-extrabold tracking-[0.06em] text-[#1A1A1A] hover:text-[#D93829] transition-colors whitespace-nowrap shrink-0"
        >
          {PROFILE.wordmark}
        </a>

        {/* Zone 2: Desktop minimalist uppercase navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 lg:gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative text-[11px] font-semibold tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 py-1 ${
                  isActive ? 'text-[#D93829]' : 'text-[#1A1A1A]/85 hover:text-[#1A1A1A]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#D93829] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-md text-[#1A1A1A] hover:bg-[#ECE8DF] transition-colors shrink-0"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Collapsible mobile menu drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#D5D2CA] bg-[#F7F5F0] px-5 py-4"
        >
          <ul className="flex flex-col divide-y divide-[#D5D2CA]/70">
            {NAV_LINKS.map((link, idx) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between py-3.5 text-xs font-semibold tracking-[0.16em] transition-colors ${
                    activeId === link.id ? 'text-[#D93829]' : 'text-[#1A1A1A]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[11px] text-[#5C4942] tabular-nums">
                    0{idx + 1}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
