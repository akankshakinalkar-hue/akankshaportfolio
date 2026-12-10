import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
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
import { CertificateModal } from './components/CertificateModal';
import {
  EDUCATION,
  GERMAN_CERTIFICATION,
  PROFILE,
  PROJECTS,
  RESUME_HIGHLIGHTS,
  SKILL_GROUPS,
  type ProjectCategory,
  type ProjectItem,
  type ResumeTrack,
  type SkillGroup,
} from './data/portfolio';

const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web Apps' },
  { id: 'ai-ui', label: 'AI & UI' },
  { id: 'hardware', label: 'IoT & Hardware' },
];

const RESUME_FILTERS: { id: ResumeTrack; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'entrepreneurship', label: 'Entrepreneurship' },
];

const SKILL_TINT_CLASSES: Record<SkillGroup['tint'], string> = {
  cream:
    'bg-[#F7F9FC] border-[#D7E2F0] text-[#12151C] hover:border-[#12151C] hover:bg-white',
  blue:
    'bg-[#DBEAFE] border-[#BFDBFE] text-[#12151C] hover:border-[#3B82F6]',
  paper:
    'bg-white border-[#D1D5DB] text-[#12151C] hover:border-[#12151C] hover:bg-[#F3F4F6]',
  butter:
    'bg-[#FCE7F3] border-[#FBCFE8] text-[#12151C] hover:border-[#DB2777]',
};

export function App() {
  // Projects state
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Resume & Certificate state
  const [resumeTrack, setResumeTrack] = useState<ResumeTrack>('all');
  const [expandedHighlightId, setExpandedHighlightId] = useState<string>('aifi-pr');
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);
  const [certificateModalOpen, setCertificateModalOpen] = useState(false);

  // Contact state
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedNote, setSubmittedNote] = useState<{
    name: string;
    email: string;
  } | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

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
    setActiveCategory('all');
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
    <div id="top" className="min-h-screen bg-[#EEF2F7] text-[#12151C]">
      <Navbar />

      {/* Outer crisp framed container matching reference card shell */}
      <main className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_24px_64px_-30px_rgba(18,21,28,0.16)] border border-[#E2E7EF]">
          {/* ============================================================
              HERO SECTION (Atmospheric Sky Backdrop + Floating White Card)
          ============================================================ */}
          <section aria-label="Introduction" className="relative p-3 sm:p-5">
            <div className="sky-atmosphere relative rounded-[24px] p-5 sm:p-7 lg:p-8">
              {/* Top hero utility strip inside sky frame */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center rounded-full bg-white/30 p-1 backdrop-blur-sm">
                  <a
                    href="#work"
                    className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap"
                  >
                    Projects
                  </a>
                  <a
                    href="#resume"
                    className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#12151C] shadow-xs hover:bg-[#F5F8FC] transition-colors whitespace-nowrap"
                  >
                    Resume
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#12151C] hover:bg-white transition-colors"
                  >
                    <Github className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#12151C] hover:bg-white transition-colors"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label="Email Akanksha"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#12151C] hover:bg-white transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
                {/* Left Atmospheric Floating Conversational Cards (No pictures) */}
                <div className="flex flex-col gap-3.5 lg:col-span-5">
                  <div className="glass-pill max-w-sm rounded-2xl px-4 py-3 text-[13px] leading-relaxed text-[#12151C] shadow-sm">
                    Hi! I&apos;m <strong className="font-bold">{PROFILE.fullName}</strong> — building
                    human-centric web apps, AI prototypes, and visual brand experiences.
                  </div>

                  {/* Audio-wave style status card echoing reference UI */}
                  <div className="glass-pill ml-auto flex max-w-xs items-center gap-3 rounded-2xl px-4 py-2.5 shadow-sm">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#8EB7E9] text-white shrink-0">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                    <div className="flex items-center gap-1" aria-hidden="true">
                      {[10, 18, 12, 22, 16, 20, 11, 17, 14, 19, 10].map((h, i) => (
                        <span
                          key={i}
                          style={{ height: `${h}px` }}
                          className="w-[2.5px] rounded-full bg-[#12151C]/75"
                        />
                      ))}
                    </div>
                    <span className="font-mono text-[10px] font-medium text-[#555E6B] whitespace-nowrap">
                      REVA &apos;25–29
                    </span>
                  </div>

                  <div className="glass-pill max-w-xs rounded-2xl px-4 py-3 text-xs leading-relaxed text-[#12151C] shadow-sm">
                    <span className="font-semibold">PR Lead @ AiFi Club</span> · REVA University, Bengaluru
                  </div>

                  {/* Clean summary stack card */}
                  <div className="rounded-2xl bg-white/95 p-4 shadow-md border border-white max-w-xs">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#555E6B]">
                      Active Highlights
                    </p>
                    <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#12151C]">
                      Hospital Management · EcoSort AI · Piezoelectric Power · Sahayak AI · To-Do List
                    </p>
                    <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-semibold text-[#2F5BEA]">
                      <span>Bengaluru, India</span>
                      <span aria-hidden="true">·</span>
                      <span>CSE (AI &amp; ML)</span>
                    </div>
                  </div>
                </div>

                {/* Right Floating White Hero Card with Signature Outlined Word-Pills */}
                <div className="lg:col-span-7">
                  <div className="rounded-[24px] bg-white p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_rgba(18,35,70,0.12)]">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-extrabold tracking-[0.08em] text-[#12151C]">
                        AKANKSHA KINALKAR
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E7EF] bg-[#F7F9FC] px-3 py-1 font-mono text-[10px] font-medium text-[#555E6B]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" aria-hidden="true" />
                        B.Tech AI &amp; ML
                      </span>
                    </div>

                    {/* Iconic Outlined Pill-Word Headline matching reference image */}
                    <h1 className="mt-7 flex flex-wrap items-center gap-2 sm:gap-2.5 text-[clamp(1.65rem,3.6vw,2.75rem)] font-medium leading-none tracking-[-0.03em] text-[#12151C]">
                      <span className="inline-flex items-center rounded-full border border-[#12151C] px-4 py-1.5">
                        Create.
                      </span>
                      <span className="inline-flex items-center rounded-full border border-[#12151C] px-4 py-1.5">
                        Design.
                      </span>
                      <span className="inline-flex items-center rounded-full border border-[#12151C] px-4 py-1.5">
                        Build.
                      </span>
                      <span className="inline-flex items-center rounded-full border border-[#12151C] px-4 py-1.5">
                        Together.
                      </span>
                      <a
                        href="#work"
                        aria-label="Jump to selected projects"
                        className="inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#8EB7E9] text-white transition-transform duration-150 hover:scale-105 hover:bg-[#2F5BEA]"
                      >
                        <ArrowRight className="h-5 w-5" />
                      </a>
                    </h1>

                    {/* Clean structured arrow-list bio points */}
                    <ul className="mt-6 space-y-2 text-[13.5px] font-medium text-[#12151C]">
                      <li className="flex items-center gap-2.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#12151C] shrink-0" aria-hidden="true" />
                        <span>{PROFILE.headline}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#555E6B] shrink-0 hidden sm:inline" />
                      </li>
                      <li className="flex items-center gap-2.5 text-[#555E6B]">
                        <ArrowDown className="h-3.5 w-3.5 text-[#12151C] shrink-0" />
                        <span>REVA University, Bengaluru · PR Lead for AiFi Club</span>
                      </li>
                      <li className="flex items-center gap-2.5 text-[#555E6B]">
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#12151C] shrink-0" />
                        <span>Human-centric web apps, AI prototypes &amp; product concepts</span>
                      </li>
                    </ul>

                    <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-[#555E6B]">
                      {PROFILE.bio}
                    </p>

                    {/* Primary CTA Row matching reference card */}
                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      <a
                        href="#work"
                        className="inline-flex items-center gap-2 rounded-full border border-[#12151C] bg-white px-6 py-2.5 text-xs font-semibold text-[#12151C] transition-colors hover:bg-[#12151C] hover:text-white whitespace-nowrap"
                      >
                        View Projects
                      </a>

                      <a
                        href="#resume"
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#12151C] hover:text-[#2F5BEA] transition-colors whitespace-nowrap"
                      >
                        <span>Download Resume</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>

                    {/* Micro tagline strip inside card */}
                    <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#E2E7EF] pt-4 text-xs text-[#555E6B]">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex -space-x-1.5" aria-hidden="true">
                          <span className="h-5 w-5 rounded-full border border-white bg-[#8EB7E9]" />
                          <span className="h-5 w-5 rounded-full border border-white bg-[#DCFCE7]" />
                        </span>
                        <span>Ideas into human-centric products //</span>
                      </div>
                      <span className="font-mono text-[10.5px] hidden sm:inline tabular-nums">
                        ID: {EDUCATION.studentId}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom centered scroll indicator pill */}
              <a
                href="#work"
                aria-label="Scroll to Selected Work"
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E7EF] bg-white text-[#12151C] shadow-sm hover:bg-[#12151C] hover:text-white transition-colors"
              >
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </section>

          {/* ============================================================
              01 / SELECTED WORK (Signature Pill Headline + 3 Organic Cards)
          ============================================================ */}
          <section id="work" aria-labelledby="work-heading" className="px-6 pb-16 pt-12 sm:px-10 sm:pb-20 sm:pt-14">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#555E6B]">
                  01 / Selected Work
                </p>
                <h2
                  id="work-heading"
                  className="mt-3 text-[26px] sm:text-[34px] font-medium leading-[1.35] tracking-[-0.02em] text-[#12151C]"
                >
                  Selected{' '}
                  <span className="inline-flex items-center rounded-full border border-[#D1D5DB] px-3.5 py-0.5 font-semibold transition-colors hover:bg-[#F3F4F6]">
                    projects
                  </span>{' '}
                  in{' '}
                  <span className="inline-flex items-center rounded-full bg-[#8AB4F8] px-3.5 py-0.5 font-semibold text-white">
                    AI &amp; web
                  </span>{' '}
                  built for real{' '}
                  <span className="inline-flex items-center rounded-full border border-[#D1D5DB] px-3.5 py-0.5 font-semibold transition-colors hover:bg-[#F3F4F6]">
                    impact
                  </span>
                </h2>
              </div>

              {/* Category filter pills */}
              <div className="flex flex-wrap items-center gap-2">
                <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-1.5">
                  {PROJECT_FILTERS.map((filter) => {
                    const isActive = activeCategory === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        onClick={() => {
                          setActiveCategory(filter.id);
                          setActiveSkill(null);
                        }}
                        className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          isActive
                            ? 'bg-[#12151C] text-white'
                            : 'border border-[#D1D5DB] bg-[#F7F9FC] text-[#555E6B] hover:bg-[#F3F4F6] hover:text-[#12151C]'
                        }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {activeSkill && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#8EB7E9] bg-[#E8F1FC] px-4 py-1.5 text-xs text-[#12151C]">
                <span>
                  Highlighting: <strong className="font-semibold">{activeSkill}</strong> ({matchingSkillProjectIds.size})
                </span>
                <button
                  type="button"
                  onClick={() => setActiveSkill(null)}
                  aria-label="Clear skill highlight"
                  className="inline-flex h-5 w-5 items-center justify-center rounded-full hover:bg-white cursor-pointer"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {visibleProjects.map((project, idx) => {
                const hasSkillFilter = activeSkill !== null && matchingSkillProjectIds.size > 0;
                const isHighlighted = hasSkillFilter && matchingSkillProjectIds.has(project.id);
                const isDimmed = hasSkillFilter && !isHighlighted;
                const spanFullRow =
                  visibleProjects.length % 2 === 1 && idx === visibleProjects.length - 1;
                return (
                  <ProjectTile
                    key={project.id}
                    project={project}
                    highlighted={isHighlighted}
                    dimmed={isDimmed}
                    className={spanFullRow ? 'md:col-span-2' : ''}
                    onSelect={setSelectedProject}
                  />
                );
              })}
            </div>

            {activeSkill && matchingSkillProjectIds.size === 0 && (
              <p className="mt-4 font-mono text-xs text-[#555E6B]">
                Used across coursework and ongoing explorations.{' '}
                <button
                  type="button"
                  onClick={() => setActiveSkill(null)}
                  className="underline hover:text-[#2F5BEA] cursor-pointer"
                >
                  Show all projects
                </button>
              </p>
            )}
          </section>

          {/* ============================================================
              02 / EDUCATION & SKILLS
          ============================================================ */}
          <section
            id="education"
            aria-labelledby="education-heading"
            className="border-t border-[#E2E7EF] px-6 py-12 sm:px-10 sm:py-16"
          >
            <div className="max-w-3xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#555E6B]">
                02 / Education &amp; Skills
              </p>
              <h2
                id="education-heading"
                className="mt-3 text-[26px] sm:text-[34px] font-medium leading-[1.35] tracking-[-0.02em] text-[#12151C]"
              >
                Behind every{' '}
                <span className="inline-flex items-center rounded-full border border-[#D1D5DB] px-3.5 py-0.5 font-semibold transition-colors hover:bg-[#F3F4F6]">
                  product
                </span>{' '}
                is a{' '}
                <span className="inline-flex items-center rounded-full bg-[#8AB4F8] px-3.5 py-0.5 font-semibold text-white">
                  curious
                </span>{' '}
                engineering mind
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Academic Card */}
              <div className="rounded-[24px] border border-[#E2E7EF] bg-[#F7F9FC] p-6 sm:p-8 lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-white px-3.5 py-1 font-mono text-[10.5px] font-semibold text-[#12151C] border border-[#E2E7EF] tabular-nums">
                      {EDUCATION.period}
                    </span>
                    <span className="font-mono text-[11px] text-[#555E6B] tabular-nums">
                      ID: {EDUCATION.studentId}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl sm:text-2xl font-bold leading-snug text-[#12151C]">
                    {EDUCATION.degree}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#2F5BEA]">
                    {EDUCATION.specialization}
                  </p>
                  <p className="mt-1 text-sm text-[#555E6B]">{EDUCATION.institution}</p>
                </div>

                <div className="mt-6 border-t border-[#E2E7EF] pt-5">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#555E6B]">
                    Relevant Coursework
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#12151C]/85">
                    {EDUCATION.coursework.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Credentials Card */}
              <div className="rounded-[24px] border border-[#E2E7EF] bg-white p-6 sm:p-8 lg:col-span-7">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#555E6B]">
                  Certifications &amp; Leadership Credentials
                </p>
                <ul className="mt-4 divide-y divide-[#E2E7EF]">
                  {EDUCATION.credentials.map((cred) => {
                    const isGerman = cred.title.toLowerCase().includes('german');
                    return (
                      <li
                        key={cred.title}
                        className={`flex flex-col justify-between gap-2 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:gap-6 ${
                          isGerman ? 'rounded-2xl bg-[#EBDEFC]/80 px-3.5 my-1 border border-[#D4BEF6]' : ''
                        }`}
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-bold text-[#12151C]">{cred.title}</p>
                            {isGerman && (
                              <span className="inline-flex items-center rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6D28D9] border border-[#D4BEF6]">
                                CEFR A1
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#555E6B]">
                            {cred.detail}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {isGerman && (
                            <button
                              type="button"
                              onClick={() => setCertificateModalOpen(true)}
                              className="inline-flex items-center gap-1.5 rounded-full bg-[#12151C] px-3.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#6D28D9] transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <Award className="h-3 w-3" />
                              <span>View Certificate</span>
                            </button>
                          )}
                          <span className="inline-flex rounded-full bg-[#F7F9FC] px-3 py-1 font-mono text-[11px] font-medium text-[#555E6B] tabular-nums shrink-0">
                            {cred.year}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Highlighted German Language Proficiency & A1 Certification Card */}
            <div className="mt-8">
              <article
                onClick={() => setCertificateModalOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setCertificateModalOpen(true);
                  }
                }}
                aria-label="Open German Language Certification Level A1 certificate"
                className="group relative cursor-pointer rounded-[24px] border border-[#D4BEF6] bg-[#EBDEFC] p-6 sm:p-8 shadow-[0_14px_34px_-22px_rgba(109,40,217,0.2)] transition-transform duration-200 -rotate-[0.6deg] hover:rotate-0 focus-visible:outline-2 focus-visible:outline-[#6D28D9]"
              >
                {/* Translucent masking tape strip at top */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-24 -translate-x-1/2 -rotate-1 rounded-xs border border-white/85 bg-[#EBDEFC]/90 shadow-xs backdrop-blur-xs"
                />

                {/* Tiny cute waving German flag in top-right corner */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-5 sm:right-7 sm:top-6 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3"
                >
                  <svg
                    viewBox="0 0 36 26"
                    className="h-5 w-7 sm:h-6 sm:w-8 drop-shadow-[0_2px_4px_rgba(18,21,28,0.12)]"
                    fill="none"
                  >
                    <path
                      d="M2 5.2C7.5 2.4 13.5 3.1 18.5 4.9C23.5 6.7 28.8 7.3 34 4.5V10.6C28.8 13.4 23.5 12.8 18.5 11C13.5 9.2 7.5 8.5 2 11.3V5.2Z"
                      fill="#12151C"
                    />
                    <path
                      d="M2 11.3C7.5 8.5 13.5 9.2 18.5 11C23.5 12.8 28.8 13.4 34 10.6V16.7C28.8 19.5 23.5 18.9 18.5 17.1C13.5 15.3 7.5 14.6 2 17.4V11.3Z"
                      fill="#DC2626"
                    />
                    <path
                      d="M2 17.4C7.5 14.6 13.5 15.3 18.5 17.1C23.5 18.9 28.8 19.5 34 16.7V22.5C28.8 25.3 23.5 24.7 18.5 22.9C13.5 21.1 7.5 20.4 2 23.2V17.4Z"
                      fill="#FACC15"
                    />
                    <path
                      d="M2 5.2C7.5 2.4 13.5 3.1 18.5 4.9C23.5 6.7 28.8 7.3 34 4.5V22.5C28.8 25.3 23.5 24.7 18.5 22.9C13.5 21.1 7.5 20.4 2 23.2V5.2Z"
                      stroke="#CA8A04"
                      strokeOpacity="0.35"
                      strokeWidth="0.7"
                    />
                  </svg>
                </div>

                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                  <div className="min-w-0 flex-1 pr-10 sm:pr-12">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#6D28D9]">
                        {GERMAN_CERTIFICATION.eyebrow}
                      </span>
                      <span aria-hidden="true" className="text-[#94A3B8]">
                        ·
                      </span>
                      <span className="font-mono text-[11px] font-medium text-[#374151] tabular-nums">
                        {GERMAN_CERTIFICATION.year}
                      </span>
                    </div>

                    <h3 className="mt-2 text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#12151C] group-hover:text-[#6D28D9] transition-colors">
                      {GERMAN_CERTIFICATION.title}
                    </h3>

                    <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#12151C]/80">
                      {GERMAN_CERTIFICATION.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {GERMAN_CERTIFICATION.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center rounded-full border border-[#D4BEF6] bg-white/80 px-3 py-1 text-xs font-semibold text-[#12151C]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Passport Stamp Motif + Open Certificate CTA */}
                  <div className="flex flex-row items-center justify-between gap-5 md:flex-col md:items-center md:justify-center shrink-0">
                    <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#6D28D9] bg-white/85 text-center shadow-xs transition-transform duration-200 group-hover:scale-105 -rotate-6 group-hover:rotate-0">
                      <span className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#6D28D9]">
                        {GERMAN_CERTIFICATION.stampMain}
                      </span>
                      <span className="my-0.5 h-px w-12 bg-[#6D28D9]/35" aria-hidden="true" />
                      <span className="font-mono text-xs font-extrabold tracking-[0.1em] text-[#12151C]">
                        {GERMAN_CERTIFICATION.stampSub}
                      </span>
                      <span className="mt-0.5 font-mono text-[8.5px] font-semibold text-[#555E6B] tabular-nums">
                        2026
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-2 rounded-full bg-[#12151C] px-4 py-2 text-xs font-semibold text-white transition-colors group-hover:bg-[#6D28D9] whitespace-nowrap">
                      <Award className="h-3.5 w-3.5" />
                      <span>Open Certificate</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            </div>

            {/* Technical & Design Skills */}
            <div id="skills" className="mt-8 rounded-[24px] border border-[#E2E7EF] bg-[#F7F9FC]/70 p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#555E6B]">
                    Toolkit &amp; Capabilities
                  </p>
                  <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-[#12151C]">
                    Technical &amp; Design Skills
                  </h3>
                </div>
                <p className="text-xs text-[#555E6B]">
                  Select any badge to highlight matching projects above.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {SKILL_GROUPS.map((group, idx) => (
                  <div key={group.id} className="flex flex-col">
                    <div className="flex items-baseline justify-between border-b border-[#E2E7EF] pb-2">
                      <h4 className="text-xs font-bold uppercase tracking-[0.08em] text-[#12151C]">
                        {group.label}
                      </h4>
                      <span className="font-mono text-[10px] text-[#555E6B] tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.skills.map((skill) => {
                        const isSelected = activeSkill === skill;
                        return (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => handleSkillClick(skill)}
                            aria-pressed={isSelected}
                            className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                              isSelected
                                ? 'border-[#12151C] bg-[#12151C] text-white'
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

          {/* ============================================================
              03 / RESUME
          ============================================================ */}
          <section
            id="resume"
            aria-labelledby="resume-heading"
            className="border-t border-[#E2E7EF] px-6 py-12 sm:px-10 sm:py-16"
          >
            <div className="rounded-[24px] border border-[#E2E7EF] bg-[#F7F9FC] p-6 sm:p-9 lg:p-10">
              <div className="flex flex-col justify-between gap-6 border-b border-[#E2E7EF] pb-7 lg:flex-row lg:items-end">
                <div className="max-w-xl">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#555E6B]">
                    03 / Resume
                  </p>
                  <h2
                    id="resume-heading"
                    className="mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#12151C]"
                  >
                    Leadership, hackathons &amp; experience
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#555E6B]">
                    A scannable summary of my club leadership, product sprints, and entrepreneurship foundation.
                  </p>
                  <p className="mt-2 text-xs font-medium text-[#12151C]">
                    <span className="font-mono uppercase tracking-[0.08em] text-[#555E6B]">
                      Languages:
                    </span>{' '}
                    {EDUCATION.languagesSummary}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={PROFILE.resumePath}
                    download="Akanksha_Kinalkar_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-full bg-[#12151C] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#2F5BEA] whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Resume (PDF)</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setResumePreviewOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#12151C]/20 bg-white px-5 py-3 text-xs font-semibold text-[#12151C] transition-colors hover:border-[#12151C] cursor-pointer whitespace-nowrap"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>Preview Sheet</span>
                  </button>
                </div>
              </div>

              {/* Filter tabs */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div role="group" aria-label="Filter resume highlights" className="flex flex-wrap gap-1.5">
                  {RESUME_FILTERS.map((tab) => {
                    const active = resumeTrack === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setResumeTrack(tab.id)}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#12151C] text-white'
                            : 'bg-white text-[#555E6B] border border-[#E2E7EF] hover:text-[#12151C]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
                <p className="font-mono text-[11px] text-[#555E6B] tabular-nums">
                  {visibleResumeHighlights.length} milestone
                  {visibleResumeHighlights.length === 1 ? '' : 's'}
                </p>
              </div>

              {/* Experience rows */}
              <ul className="mt-5 divide-y divide-[#E2E7EF] rounded-2xl bg-white px-5 sm:px-6 border border-[#E2E7EF]">
                {visibleResumeHighlights.map((item) => {
                  const isExpanded = expandedHighlightId === item.id;
                  return (
                    <li key={item.id} className="py-4">
                      <button
                        type="button"
                        onClick={() => setExpandedHighlightId(isExpanded ? '' : item.id)}
                        aria-expanded={isExpanded}
                        className="flex w-full items-start justify-between gap-4 text-left cursor-pointer group"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#555E6B]">
                            <span className="text-[#2F5BEA] font-semibold">
                              {item.trackLabel}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{item.period}</span>
                          </div>
                          <h3 className="mt-1 text-base sm:text-lg font-bold text-[#12151C] group-hover:text-[#2F5BEA] transition-colors">
                            {item.role}
                          </h3>
                          <p className="text-xs font-medium text-[#555E6B]">
                            {item.organization}
                          </p>
                          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#555E6B]">
                            {item.summary}
                          </p>
                        </div>
                        <span
                          className={`mt-2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E7EF] text-[#12151C] transition-transform duration-200 shrink-0 ${
                            isExpanded ? 'rotate-180 bg-[#E8F1FC]' : 'bg-[#F7F9FC]'
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </button>

                      {isExpanded && (
                        <ul className="mt-3.5 space-y-1.5 pl-4 text-sm leading-relaxed text-[#555E6B]">
                          {item.bullets.map((bullet) => (
                            <li key={bullet} className="list-disc marker:text-[#2F5BEA]">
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
              04 / CONTACT (Sky Atmospheric Banner + Crisp White Form Card)
          ============================================================ */}
          <section id="contact" aria-labelledby="contact-heading" className="p-3 sm:p-5">
            <div className="sky-atmosphere rounded-[24px] p-6 sm:p-9 lg:p-12">
              <div className="flex flex-col items-start justify-between gap-6 border-b border-white/40 pb-8 lg:flex-row lg:items-center">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#12151C]/75">
                    04 / Let&apos;s Talk
                  </p>
                  <h2
                    id="contact-heading"
                    className="mt-2 text-3xl sm:text-4xl font-semibold leading-tight tracking-[-0.025em] text-[#12151C]"
                  >
                    Have something in mind?{' '}
                    <span className="inline-flex items-center rounded-full bg-white px-4 py-0.5 text-[#12151C]">
                      Let&apos;s build
                    </span>{' '}
                    together.
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={handleFocusContactForm}
                  className="inline-flex items-center gap-2 rounded-full bg-[#12151C] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#2F5BEA] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Get in Touch</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Left Social & Email */}
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <p className="text-[15px] leading-relaxed text-[#12151C]/90">
                      Open to internships, student club collaborations, hackathon teams, and conversations around human-centric AI &amp; product design.
                    </p>

                    <ul className="mt-6 space-y-3">
                      <li>
                        <a
                          href={PROFILE.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between rounded-2xl bg-white/85 px-4 py-3 text-sm font-semibold text-[#12151C] hover:bg-white transition-colors"
                        >
                          <span className="inline-flex items-center gap-2.5 min-w-0">
                            <Github className="h-4 w-4 shrink-0" />
                            <span className="truncate">{PROFILE.githubHandle}</span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      </li>
                      <li>
                        <a
                          href={PROFILE.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between rounded-2xl bg-white/85 px-4 py-3 text-sm font-semibold text-[#12151C] hover:bg-white transition-colors"
                        >
                          <span className="inline-flex items-center gap-2.5 min-w-0">
                            <Linkedin className="h-4 w-4 shrink-0" />
                            <span className="truncate">LinkedIn · {PROFILE.fullName}</span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      </li>
                      <li className="flex items-center justify-between gap-2 rounded-2xl bg-white/85 px-4 py-3">
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#12151C] hover:underline min-w-0"
                        >
                          <Mail className="h-4 w-4 shrink-0" />
                          <span className="truncate">{PROFILE.email}</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1 rounded-full bg-[#EEF2F7] px-3 py-1 text-[11px] font-semibold text-[#12151C] hover:bg-[#12151C] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="h-3 w-3" />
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

                  <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-[#12151C]/70">
                    Based in {PROFILE.location}
                  </p>
                </div>

                {/* Right Contact Form Card */}
                <div className="lg:col-span-7">
                  {submittedNote ? (
                    <div
                      role="status"
                      className="rounded-[24px] bg-white p-6 sm:p-8 text-[#12151C] shadow-md"
                    >
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#B7F28E] text-[#12151C]">
                        <Check className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-2xl font-bold text-[#12151C]">
                        Thank you, {submittedNote.name}!
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#555E6B]">
                        Your note has been recorded. I&apos;ll get back to you at{' '}
                        <strong className="font-semibold text-[#12151C]">
                          {submittedNote.email}
                        </strong>{' '}
                        soon — or feel free to email me directly anytime.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmittedNote(null)}
                        className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#12151C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#2F5BEA] transition-colors cursor-pointer"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleContactSubmit}
                      noValidate
                      className="rounded-[24px] bg-white p-6 sm:p-8 shadow-md space-y-4"
                    >
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#555E6B]"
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
                            className="mt-1.5 w-full rounded-xl border border-[#E2E7EF] bg-[#F7F9FC] px-3.5 py-2.5 text-sm text-[#12151C] placeholder:text-[#555E6B]/60 focus:border-[#12151C] focus:bg-white transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#555E6B]"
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
                            className="mt-1.5 w-full rounded-xl border border-[#E2E7EF] bg-[#F7F9FC] px-3.5 py-2.5 text-sm text-[#12151C] placeholder:text-[#555E6B]/60 focus:border-[#12151C] focus:bg-white transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#555E6B]"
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
                          className="mt-1.5 w-full resize-none rounded-xl border border-[#E2E7EF] bg-[#F7F9FC] px-3.5 py-2.5 text-sm text-[#12151C] placeholder:text-[#555E6B]/60 focus:border-[#12151C] focus:bg-white transition-colors"
                        />
                      </div>

                      {formError && (
                        <p role="alert" className="text-xs font-medium text-[#B42318]">
                          {formError}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <span className="text-xs text-[#555E6B]">
                          I typically reply within 1–2 days.
                        </span>
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 rounded-full bg-[#12151C] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#2F5BEA] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>Send Message</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Footer inside frame */}
          <footer className="flex flex-col items-center justify-between gap-3 border-t border-[#E2E7EF] px-6 py-6 text-xs font-medium text-[#555E6B] sm:flex-row sm:px-10">
            <p>Built with curiosity · {PROFILE.fullName}</p>
            <p className="tabular-nums">© 2026 Akanksha Kinalkar</p>
          </footer>
        </div>
      </main>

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
      <CertificateModal
        open={certificateModalOpen}
        onClose={() => setCertificateModalOpen(false)}
      />
    </div>
  );
}

export default App;
