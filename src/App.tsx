import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  X,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ProjectTile } from './components/ProjectTile';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import {
  EditorialArrow,
  MaskingTapeStrip,
  OutlineHeart,
  RedStarDoodle,
  SmileySticker,
  WaveBannerContainer,
} from './components/ScrapbookDoodles';
import {
  EDUCATION,
  PROFILE,
  PROJECTS,
  RESUME_HIGHLIGHTS,
  SKILL_GROUPS,
  type ProjectItem,
  type ResumeTrack,
  type SkillGroup,
} from './data/portfolio';

const RESUME_FILTERS: { id: ResumeTrack; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'entrepreneurship', label: 'Entrepreneurship' },
];

const SKILL_TINT_CLASSES: Record<SkillGroup['tint'], string> = {
  cream:
    'bg-[#FDF6E3] border-[#E0D3B0] text-[#3E2723] hover:border-[#D93829] hover:text-[#1A1A1A]',
  blue:
    'bg-[#EBF5FB] border-[#C1DAF0] text-[#1E355E] hover:border-[#3F68D8] hover:text-[#1A1A1A]',
  paper:
    'bg-[#FAF9F6] border-[#D5D2CA] text-[#1A1A1A] hover:border-[#1A1A1A]',
  butter:
    'bg-[#F9E076]/45 border-[#DFC452] text-[#3E2723] hover:border-[#1A1A1A] hover:bg-[#F9E076]/75',
};

export function App() {
  // Projects state
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Resume state
  const [resumeTrack, setResumeTrack] = useState<ResumeTrack>('all');
  const [expandedHighlightId, setExpandedHighlightId] = useState<string>('aifi-pr');
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);

  // Contact state
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedNote, setSubmittedNote] = useState<{
    name: string;
    email: string;
  } | null>(null);

  const matchingSkillProjectIds = useMemo(() => {
    if (!activeSkill) return new Set<string>();
    const lower = activeSkill.toLowerCase();
    return new Set(
      PROJECTS.filter((p) =>
        p.techStack.some(
          (t) => t.toLowerCase() === lower || t.toLowerCase().includes(lower)
        )
      ).map((p) => p.id)
    );
  }, [activeSkill]);

  const visibleResumeHighlights = useMemo(() => {
    if (resumeTrack === 'all') return RESUME_HIGHLIGHTS;
    return RESUME_HIGHLIGHTS.filter((h) => h.track === resumeTrack);
  }, [resumeTrack]);

  const handleSkillClick = (skill: string) => {
    if (activeSkill === skill) {
      setActiveSkill(null);
      return;
    }
    setActiveSkill(skill);
    const workEl = document.getElementById('work');
    if (workEl) {
      workEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleFocusContactForm = () => {
    nameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => nameInputRef.current?.focus(), 260);
  };

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, email address, and a short message.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setFormError('Please enter a valid email address so I can reply to you.');
      return;
    }

    setFormError(null);
    setSubmittedNote({ name: trimmedName, email: trimmedEmail });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div id="top" className="paper-grain paper-noise min-h-screen bg-[#F7F5F0] text-[#1A1A1A]">
      <Navbar />

      <main className="mx-auto max-w-[1140px] px-5 sm:px-8 lg:px-10">
        {/* ============================================================
            HERO SECTION (Introduction)
        ============================================================ */}
        <section
          aria-label="Introduction"
          className="relative grid grid-cols-1 items-end gap-10 pb-16 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-12 lg:pb-24 lg:pt-16"
        >
          {/* Left Typographic Column */}
          <div className="relative z-10 lg:col-span-8">
            <div className="flex items-center gap-4">
              <p className="font-sans text-2xl sm:text-[32px] font-extrabold uppercase tracking-[0.01em] text-[#1A1A1A] leading-none">
                HELLO, I&apos;M
              </p>
              <RedStarDoodle className="h-8 w-8 rotate-6 shrink-0" />
            </div>

            <h1 className="mt-1 font-serif text-[clamp(3.6rem,9.5vw,6.25rem)] font-extrabold italic leading-[0.94] tracking-[-0.03em] text-[#D93829] select-none sm:select-auto">
              {PROFILE.firstName}!
            </h1>

            <p className="mt-5 font-sans text-xl sm:text-2xl font-medium tracking-[-0.015em] text-[#1A1A1A]">
              {PROFILE.subheadPrefix}
              <span className="font-serif italic font-semibold text-[#1A1A1A]">
                {PROFILE.subheadItalic}
              </span>
            </p>

            <div className="my-5 h-[1.5px] w-11 bg-[#1A1A1A]" aria-hidden="true" />

            <p className="font-mono text-[11px] sm:text-xs font-medium text-[#3E2723] tracking-[0.02em]">
              {PROFILE.headline}
            </p>

            <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.68] text-[#3E2723]/90">
              {PROFILE.bio}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a
                href="#work"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#1A1A1A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D93829] whitespace-nowrap"
              >
                View Projects
                <EditorialArrow className="w-5 h-3" />
              </a>

              <a
                href="#resume"
                className="group inline-flex items-center gap-2 border-b border-[#1A1A1A] pb-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:border-[#D93829] hover:text-[#D93829] whitespace-nowrap"
              >
                Download Resume
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  ↓
                </span>
              </a>
            </div>
          </div>

          {/* Right Editorial Index Summary (no picture frames) */}
          <aside
            aria-label="Quick profile details"
            className="lg:col-span-4 border-t border-[#D5D2CA] pt-5 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0"
          >
            <dl className="space-y-4">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5C4942]">
                  University
                </dt>
                <dd className="mt-0.5 text-sm font-semibold text-[#1A1A1A]">
                  REVA University, Bengaluru
                </dd>
                <dd className="text-xs text-[#3E2723]">
                  B.Tech CSE (AI &amp; ML) · 2025 – Present
                </dd>
              </div>

              <div className="border-t border-[#D5D2CA]/70 pt-3.5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5C4942]">
                  Club Leadership
                </dt>
                <dd className="mt-0.5 text-sm font-semibold text-[#1A1A1A]">
                  Public Relations Lead — AiFi Club
                </dd>
              </div>

              <div className="border-t border-[#D5D2CA]/70 pt-3.5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5C4942]">
                  Focus Areas
                </dt>
                <dd className="mt-0.5 text-xs leading-relaxed text-[#3E2723]">
                  Human-centric web apps · Visual branding · AI-assisted prototyping
                </dd>
              </div>
            </dl>
          </aside>
        </section>

        {/* ============================================================
            01 / SELECTED WORK (Projects Grid)
        ============================================================ */}
        <section id="work" aria-labelledby="work-heading" className="pb-16 pt-6 sm:pb-24 sm:pt-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Intro Column */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#3E2723]">
                  01 / SELECTED WORK
                </p>

                <h2
                  id="work-heading"
                  className="mt-4 font-serif text-[34px] sm:text-[42px] font-normal leading-[1.1] tracking-[-0.02em] text-[#1A1A1A]"
                >
                  A collection of things I&apos;ve{' '}
                  <span className="italic font-semibold">built.</span>
                </h2>

                <div className="mt-5 text-[#1A1A1A]" aria-hidden="true">
                  <EditorialArrow className="w-8 h-4" />
                </div>

                <p className="mt-5 max-w-[30ch] text-sm leading-relaxed text-[#5C4942]">
                  Human-centric web applications built with React, Tailwind CSS, and Supabase. Select any card to inspect details and links.
                </p>

                {/* Active skill highlight banner if triggered from Skills section */}
                {activeSkill && (
                  <div className="mt-5 inline-flex items-center gap-2 border border-[#D93829]/40 bg-[#FDF6E3] px-3 py-1.5 text-xs text-[#3E2723]">
                    <span>
                      Highlighting: <strong className="font-semibold text-[#1A1A1A]">{activeSkill}</strong>{' '}
                      ({matchingSkillProjectIds.size})
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveSkill(null)}
                      aria-label="Clear skill highlight"
                      className="inline-flex h-5 w-5 items-center justify-center rounded-full hover:bg-[#1A1A1A]/10 cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right 2-Column Tactile Project Grid */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
                {PROJECTS.map((project) => {
                  const hasSkillFilter = activeSkill !== null && matchingSkillProjectIds.size > 0;
                  const isHighlighted = hasSkillFilter && matchingSkillProjectIds.has(project.id);
                  const isDimmed = hasSkillFilter && !isHighlighted;
                  return (
                    <ProjectTile
                      key={project.id}
                      project={project}
                      highlighted={isHighlighted}
                      dimmed={isDimmed}
                      onSelect={setSelectedProject}
                    />
                  );
                })}
              </div>
              {activeSkill && matchingSkillProjectIds.size === 0 && (
                <p className="mt-4 font-mono text-xs text-[#5C4942]">
                  Used across coursework and ongoing explorations.{' '}
                  <button
                    type="button"
                    onClick={() => setActiveSkill(null)}
                    className="underline hover:text-[#D93829] cursor-pointer"
                  >
                    Show all
                  </button>
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Crisp Horizontal Hairline Divider */}
        <hr className="border-0 border-t border-[#D5D2CA]" />

        {/* ============================================================
            02 / ABOUT, EDUCATION & SKILLS
        ============================================================ */}
        <section
          id="education"
          aria-labelledby="education-heading"
          className="py-16 sm:py-24"
        >
          {/* Upper Split: Editorial Heading Left + Academic Details Right (no picture frames) */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Intro Column */}
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#3E2723]">
                02 / EDUCATION &amp; SKILLS
              </p>
              <h2
                id="education-heading"
                className="mt-4 font-serif text-[34px] sm:text-[42px] font-normal leading-[1.1] tracking-[-0.02em] text-[#1A1A1A]"
              >
                Behind every product, there&apos;s a{' '}
                <span className="italic font-semibold">curious</span> mind.
              </h2>

              <div className="mt-6 flex items-center gap-4">
                <SmileySticker className="h-16 w-16 sm:h-20 sm:w-20 shrink-0" />
                <p className="text-xs leading-relaxed text-[#5C4942]">
                  Blending Computer Science fundamentals, AI tooling, and brand storytelling in Bengaluru.
                </p>
              </div>
            </div>

            {/* Right Structured Academic & Credentials Column */}
            <div className="lg:col-span-8">
              <div className="border-t border-[#D5D2CA] pt-6 lg:border-t-0 lg:pt-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1A1A1A]">
                    {EDUCATION.degree}
                  </h3>
                  <span className="font-mono text-xs text-[#5C4942] tabular-nums">
                    {EDUCATION.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-[#D93829]">
                  {EDUCATION.specialization}
                </p>
                <p className="mt-1 text-sm text-[#3E2723]">
                  {EDUCATION.institution}{' '}
                  <span aria-hidden="true" className="mx-1.5 text-[#5C4942]">
                    ·
                  </span>
                  <span className="font-mono text-xs text-[#5C4942] tabular-nums">
                    Student ID: {EDUCATION.studentId}
                  </span>
                </p>

                {/* Relevant Coursework */}
                <div className="mt-5">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5C4942]">
                    Relevant Coursework
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#3E2723]">
                    {EDUCATION.coursework.join('  ·  ')}
                  </p>
                </div>

                {/* Additional Credentials */}
                <div className="mt-6 border-t border-[#D5D2CA] pt-5">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5C4942]">
                    Certifications &amp; Leadership Credentials
                  </p>
                  <ul className="mt-3 divide-y divide-[#D5D2CA]/70">
                    {EDUCATION.credentials.map((cred) => (
                      <li
                        key={cred.title}
                        className="flex flex-col justify-between gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#1A1A1A]">{cred.title}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#5C4942]">
                            {cred.detail}
                          </p>
                        </div>
                        <span className="font-mono text-[11px] text-[#5C4942] tabular-nums shrink-0">
                          {cred.year}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Lower Sub-Section: Categorized Tactile Stamp-Style Skill Badges */}
          <div id="skills" className="mt-16 border-t border-[#D5D2CA] pt-12 sm:mt-20 sm:pt-14">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#5C4942]">
                  TOOLKIT &amp; CAPABILITIES
                </p>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-normal text-[#1A1A1A]">
                  Technical &amp; <span className="italic font-semibold">Design</span> Skills
                </h3>
              </div>
              <p className="text-xs text-[#5C4942]">
                Select any badge to highlight matching projects in Selected Work.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {SKILL_GROUPS.map((group, idx) => (
                <div key={group.id} className="flex flex-col">
                  <div className="flex items-baseline justify-between border-b border-[#D5D2CA] pb-2">
                    <h4 className="font-sans text-xs font-bold uppercase tracking-[0.1em] text-[#1A1A1A]">
                      {group.label}
                    </h4>
                    <span className="font-mono text-[10px] text-[#5C4942] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => {
                      const isSelected = activeSkill === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => handleSkillClick(skill)}
                          aria-pressed={isSelected}
                          className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-150 cursor-pointer whitespace-nowrap ${
                            isSelected
                              ? 'border-[#1A1A1A] bg-[#1A1A1A] text-[#FAF9F6] -translate-y-0.5'
                              : SKILL_TINT_CLASSES[group.tint]
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Crisp Horizontal Hairline Divider */}
        <hr className="border-0 border-t border-[#D5D2CA]" />

        {/* ============================================================
            03 / RESUME
        ============================================================ */}
        <section id="resume" aria-labelledby="resume-heading" className="py-16 sm:py-24">
          <div className="relative border border-[#D5D2CA] bg-[#FAF9F6] p-6 sm:p-10 lg:p-12 shadow-[0_8px_24px_-16px_rgba(62,39,35,0.16)]">
            {/* Subtle top masking tape holding the editorial summary sheet */}
            <MaskingTapeStrip className="absolute -top-3.5 left-1/2 h-7 w-28 -translate-x-1/2 rotate-[1.5deg] sm:w-36" />

            <div className="flex flex-col justify-between gap-6 border-b border-[#D5D2CA] pb-8 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#3E2723]">
                  03 / RESUME
                </p>
                <h2
                  id="resume-heading"
                  className="mt-3 font-serif text-[32px] sm:text-[40px] font-normal leading-[1.12] tracking-[-0.02em] text-[#1A1A1A]"
                >
                  Leadership, hackathons &amp;{' '}
                  <span className="italic font-semibold">experience.</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5C4942]">
                  A scannable summary of my student leadership, 24-hour product sprints, and entrepreneurship foundation. Download the full single-page PDF anytime.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={PROFILE.resumePath}
                  download="Akanksha_Kinalkar_Resume.pdf"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#1A1A1A] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D93829] whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Resume (PDF)
                  <span aria-hidden="true">→</span>
                </a>
                <button
                  type="button"
                  onClick={() => setResumePreviewOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D5D2CA] bg-[#FDF6E3] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#3E2723] transition-colors hover:border-[#1A1A1A] hover:text-[#1A1A1A] cursor-pointer whitespace-nowrap"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Preview Sheet
                </button>
              </div>
            </div>

            {/* Interactive Track Filter */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div
                role="group"
                aria-label="Filter resume highlights"
                className="flex flex-wrap gap-1.5"
              >
                {RESUME_FILTERS.map((tab) => {
                  const active = resumeTrack === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setResumeTrack(tab.id)}
                      className={`px-3 py-1.5 text-[11px] font-semibold tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap rounded-sm ${
                        active
                          ? 'bg-[#3E2723] text-[#FAF9F6]'
                          : 'bg-[#F1EDE4] text-[#5C4942] hover:text-[#1A1A1A]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <p className="font-mono text-[11px] text-[#5C4942] tabular-nums">
                {visibleResumeHighlights.length} milestone
                {visibleResumeHighlights.length === 1 ? '' : 's'}
              </p>
            </div>

            {/* Scannable Expandable Experience Rows */}
            <ul className="mt-5 divide-y divide-[#D5D2CA]">
              {visibleResumeHighlights.map((item) => {
                const isExpanded = expandedHighlightId === item.id;
                return (
                  <li key={item.id} className="py-4 first:pt-2 last:pb-0">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedHighlightId(isExpanded ? '' : item.id)
                      }
                      aria-expanded={isExpanded}
                      className="flex w-full items-start justify-between gap-4 text-left cursor-pointer group"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5C4942]">
                          <span className="text-[#D93829] font-semibold">
                            {item.trackLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{item.period}</span>
                        </div>
                        <h3 className="mt-1 font-serif text-lg sm:text-xl font-semibold text-[#1A1A1A] group-hover:text-[#D93829] transition-colors">
                          {item.role}
                        </h3>
                        <p className="text-xs font-medium text-[#3E2723]">
                          {item.organization}
                        </p>
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5C4942]">
                          {item.summary}
                        </p>
                      </div>
                      <span
                        className={`mt-2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D5D2CA] text-[#1A1A1A] transition-transform duration-200 shrink-0 ${
                          isExpanded ? 'rotate-180 bg-[#FDF6E3]' : 'bg-[#FAF9F6]'
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>

                    {isExpanded && (
                      <ul className="mt-3.5 space-y-1.5 pl-4 text-sm leading-relaxed text-[#3E2723]">
                        {item.bullets.map((bullet) => (
                          <li key={bullet} className="list-disc marker:text-[#D93829]">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ============================================================
            04 / LET'S TALK (Organic Wave-Edged Baby-Blue Banner)
        ============================================================ */}
        <section id="contact" aria-labelledby="contact-heading" className="pt-4 pb-8">
          <WaveBannerContainer className="wave-banner-texture px-6 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            {/* Top Editorial Row matching zine wave banner */}
            <div className="flex flex-col items-start justify-between gap-6 border-b border-white/35 pb-9 lg:flex-row lg:items-center">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#1A1A1A]">
                  04 / LET&apos;S TALK
                </p>
                <h2
                  id="contact-heading"
                  className="mt-2.5 font-sans text-[30px] sm:text-[40px] lg:text-[44px] font-medium leading-[1.1] tracking-[-0.02em] text-[#1A1A1A]"
                >
                  Have something in mind?
                  <span className="mt-0.5 block font-serif font-semibold italic text-[#FAF9F6]">
                    Let&apos;s create something.
                  </span>
                </h2>
              </div>

              <button
                type="button"
                onClick={handleFocusContactForm}
                className="inline-flex items-center gap-3 rounded-full bg-[#FAF9F6] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#1A1A1A] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F9E076] cursor-pointer whitespace-nowrap shrink-0"
              >
                GET IN TOUCH
                <EditorialArrow className="w-5 h-3" />
              </button>
            </div>

            {/* Direct Links + Clean Interactive Contact Form */}
            <div className="mt-9 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Social & Email Column */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="text-[15px] leading-relaxed text-[#1A1A1A]/90">
                    Open to internships, student club collaborations, hackathon teams, and conversations around human-centric AI &amp; product design.
                  </p>

                  <ul className="mt-6 space-y-3">
                    <li>
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between border-b border-[#1A1A1A]/20 pb-3 text-sm font-semibold text-[#1A1A1A] hover:border-[#1A1A1A] transition-colors"
                      >
                        <span className="inline-flex items-center gap-2.5 min-w-0">
                          <Github className="h-4 w-4 shrink-0" />
                          <span className="truncate">{PROFILE.githubHandle}</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </li>
                    <li>
                      <a
                        href={PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between border-b border-[#1A1A1A]/20 pb-3 text-sm font-semibold text-[#1A1A1A] hover:border-[#1A1A1A] transition-colors"
                      >
                        <span className="inline-flex items-center gap-2.5 min-w-0">
                          <Linkedin className="h-4 w-4 shrink-0" />
                          <span className="truncate">LinkedIn · {PROFILE.fullName}</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </li>
                    <li className="flex items-center justify-between gap-2 border-b border-[#1A1A1A]/20 pb-3">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#1A1A1A] hover:underline min-w-0"
                      >
                        <Mail className="h-4 w-4 shrink-0" />
                        <span className="truncate">{PROFILE.email}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1 rounded-full bg-[#FAF9F6]/85 px-2.5 py-1 text-[10.5px] font-semibold text-[#1A1A1A] hover:bg-[#FAF9F6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3 w-3 text-[#1A1A1A]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </li>
                  </ul>
                </div>

                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[#1A1A1A]/75">
                  Based in {PROFILE.location}
                </p>
              </div>

              {/* Right Interactive Contact Form */}
              <div className="lg:col-span-7">
                {submittedNote ? (
                  <div
                    role="status"
                    className="rounded-xl bg-[#FAF9F6] p-6 sm:p-8 text-[#1A1A1A] shadow-xs"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F9E076] text-[#1A1A1A]">
                      <Check className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-bold text-[#1A1A1A]">
                      Thank you, {submittedNote.name}!
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3E2723]">
                      Your note has been recorded. I&apos;ll get back to you at{' '}
                      <strong className="font-semibold text-[#1A1A1A]">
                        {submittedNote.email}
                      </strong>{' '}
                      soon — or feel free to email me directly anytime.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedNote(null)}
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#FAF9F6] hover:bg-[#D93829] transition-colors cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleContactSubmit}
                    noValidate
                    className="rounded-xl bg-[#FAF9F6]/95 p-5 sm:p-7 shadow-xs space-y-4"
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#3E2723]"
                        >
                          Name
                        </label>
                        <input
                          ref={nameInputRef}
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Your name"
                          value={formData.name}
                          onChange={(e) => {
                            setFormData((prev) => ({ ...prev, name: e.target.value }));
                            if (formError) setFormError(null);
                          }}
                          className="mt-1.5 w-full rounded-md border border-[#D5D2CA] bg-[#F7F5F0] px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#5C4942]/60 focus:border-[#1A1A1A] focus:bg-white transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#3E2723]"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={(e) => {
                            setFormData((prev) => ({ ...prev, email: e.target.value }));
                            if (formError) setFormError(null);
                          }}
                          className="mt-1.5 w-full rounded-md border border-[#D5D2CA] bg-[#F7F5F0] px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#5C4942]/60 focus:border-[#1A1A1A] focus:bg-white transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#3E2723]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={3}
                        required
                        placeholder="Tell me about your project, idea, or opportunity..."
                        value={formData.message}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, message: e.target.value }));
                          if (formError) setFormError(null);
                        }}
                        className="mt-1.5 w-full resize-none rounded-md border border-[#D5D2CA] bg-[#F7F5F0] px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#5C4942]/60 focus:border-[#1A1A1A] focus:bg-white transition-colors"
                      />
                    </div>

                    {formError && (
                      <p
                        role="alert"
                        className="text-xs font-medium text-[#B42318]"
                      >
                        {formError}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <span className="text-[11.5px] text-[#5C4942]">
                        I typically reply within 1–2 days.
                      </span>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF9F6] hover:bg-[#D93829] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Send Message
                        <EditorialArrow className="w-4 h-3" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </WaveBannerContainer>
        </section>
      </main>

      {/* ============================================================
          BOTTOM BAR
      ============================================================ */}
      <footer className="mx-auto flex max-w-[1140px] flex-col items-center justify-between gap-3 px-5 py-8 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A1A1A] sm:flex-row sm:px-8 lg:px-10">
        <p className="inline-flex items-center gap-1.5">
          <span>MADE WITH CURIOSITY</span>
          <OutlineHeart className="h-3.5 w-3.5 text-[#1A1A1A]" />
        </p>
        <p className="tabular-nums">© AKANKSHA KINALKAR 2026</p>
      </footer>

      {/* Interactive Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={(next) => setSelectedProject(next)}
      />
      <ResumeModal
        open={resumePreviewOpen}
        onClose={() => setResumePreviewOpen(false)}
      />
    </div>
  );
}

export default App;
