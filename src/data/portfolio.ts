export const PROFILE = {
  firstName: 'Akanksha',
  fullName: 'Akanksha Kinalkar',
  wordmark: 'AKANKSHA.',
  headline: 'B.Tech CSE (AI & ML) Student | AI-Assisted Builder & Product Innovator',
  subheadPrefix: 'Ideas into ',
  subheadItalic: 'human-centric products.',
  bio: 'Second-year Computer Science (AI & ML) student at REVA University, Public Relations Lead for AiFi Club, and aspiring entrepreneur passionate about building human-centric web applications, visual brand experiences, and innovative product concepts.',
  location: 'Bengaluru, India',
  email: 'akanksha.kinalkar137@gmail.com',
  githubUrl: 'https://github.com/akankshakinalkar-hue',
  githubHandle: 'github.com/akankshakinalkar-hue',
  linkedinUrl: 'https://www.linkedin.com/in/akanksha-kinalkar',
  linkedinHandle: 'linkedin.com/in/akanksha-kinalkar',
  resumePath: '/resume.pdf',
} as const;

export const EDUCATION = {
  degree: 'B.Tech in Computer Science and Engineering',
  specialization: 'Specialization in AI & ML',
  institution: 'REVA University, Bengaluru',
  period: '2025 – Present',
  studentId: 'R25EA018',
  coursework: [
    'Data Structures',
    'Database Management Systems (SQL)',
    'Python',
    'C Programming',
    'Artificial Intelligence',
    'Discrete Mathematics',
    'Web Development',
  ],
  credentials: [
    {
      title: 'Public Relations (PR) Lead — AiFi Student Club',
      detail: 'Leading outreach, brand storytelling, partnerships, and campus tech event communications.',
      year: '2025 – Present',
    },
    {
      title: 'Wadhwani NEN Ignite India 5.0',
      detail: 'Entrepreneurship program focused on venture ideation, customer discovery, and startup validation.',
      year: '2025',
    },
    {
      title: 'A1 German Certification',
      detail: 'Foundational certification in German reading, writing, listening, and conversational fluency.',
      year: '2025',
    },
  ],
} as const;

export interface SkillGroup {
  id: string;
  label: string;
  tint: 'cream' | 'blue' | 'paper' | 'butter';
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai',
    label: 'AI & Prototyping',
    tint: 'cream',
    skills: ['Google AI Studio', 'Google Antigravity', 'Google Stitch', 'Vibe Coding Workflows'],
  },
  {
    id: 'frontend',
    label: 'Frontend & Deployment',
    tint: 'blue',
    skills: ['React', 'Tailwind CSS', 'HTML', 'CSS', 'Vercel', 'GitHub'],
  },
  {
    id: 'backend',
    label: 'Backend & Languages',
    tint: 'paper',
    skills: ['Python', 'C', 'SQL', 'Supabase'],
  },
  {
    id: 'design',
    label: 'Design & Product',
    tint: 'butter',
    skills: ['Figma', 'Canva', 'Brand Management', 'UI/UX Prototyping'],
  },
];

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  categoryLabel: string;
  year: string;
  role: string;
  tagline: string;
  description: string;
  problem: string;
  outcome: string;
  highlights: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  statusNote: string;
  tileVariant: 'hms' | 'todo';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hospital-management',
    number: '01',
    title: 'Hospital Management System',
    shortTitle: 'Hospital Management',
    categoryLabel: 'Full-Stack Web App',
    year: '2026',
    role: 'Full-Stack Builder & UI Designer',
    tagline: 'Light-themed healthcare operations and patient portal powered by Supabase.',
    description:
      'Full-stack, light-themed healthcare management web application integrated with Supabase and deployed on Vercel for streamlined patient registration, appointments, and clinical coordination.',
    problem:
      'Small and mid-sized clinics frequently rely on cluttered legacy forms or scattered spreadsheets, slowing down patient check-ins and doctor scheduling.',
    outcome:
      'Designed a calm, accessible, editorial-light interface backed by real-time PostgreSQL tables in Supabase, deployed globally on Vercel for instant desktop and tablet access.',
    highlights: [
      'Patient intake, doctor directory, and structured appointment scheduling',
      'Supabase database integration with relational SQL schema',
      'Clean light-themed UI prioritizing legibility for busy clinical desks',
      'Continuous deployment pipeline connected via GitHub & Vercel',
    ],
    techStack: ['React', 'Tailwind CSS', 'Supabase', 'SQL', 'Vercel', 'GitHub'],
    liveUrl: 'https://healthcaremanagement-ruby.vercel.app',
    githubUrl: 'https://github.com/akankshakinalkar-hue/hospital-management',
    statusNote: 'Live on Vercel',
    tileVariant: 'hms',
  },
  {
    id: 'todo-list',
    number: '02',
    title: 'To-Do List',
    shortTitle: 'To-Do List',
    categoryLabel: 'Productivity Web App',
    year: '2026',
    role: 'Frontend Developer & UI Designer',
    tagline: 'Focused, tactile task manager for organizing daily study, club, and build priorities.',
    description:
      'Clean, responsive task management web application built with React and Tailwind CSS to capture daily tasks, mark progress, filter active items, and keep routines structured without visual clutter.',
    problem:
      'Overbuilt productivity tools bury simple daily checklists behind heavy menus, notifications, and multi-step setup.',
    outcome:
      'Crafted a fast, keyboard-friendly checklist interface with instant task creation, completion toggles, priority grouping, and clean status filtering.',
    highlights: [
      'Instant task creation, completion toggle, and one-click item removal',
      'Clean filter states (All, Active, Completed) with live remaining task count',
      'Calm, distraction-free editorial layout with crisp mobile touch targets',
      'Version-controlled and structured with modular React state hooks',
    ],
    techStack: ['React', 'Tailwind CSS', 'HTML', 'CSS', 'GitHub'],
    githubUrl: 'https://github.com/akankshakinalkar-hue',
    statusNote: 'Web Application',
    tileVariant: 'todo',
  },
];

export type ResumeTrack = 'all' | 'leadership' | 'hackathons' | 'entrepreneurship';

export interface ResumeHighlight {
  id: string;
  track: Exclude<ResumeTrack, 'all'>;
  trackLabel: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  bullets: string[];
}

export const RESUME_HIGHLIGHTS: ResumeHighlight[] = [
  {
    id: 'aifi-pr',
    track: 'leadership',
    trackLabel: 'Leadership',
    role: 'Public Relations (PR) Lead',
    organization: 'AiFi Student Club · REVA University',
    period: '2025 – Present',
    summary:
      'Directing external communications, visual brand identity, and student community outreach for REVA University’s AI & FinTech club.',
    bullets: [
      'Craft campaign messaging, visual collaterals, and cross-campus announcements in Canva & Figma.',
      'Coordinate speaker outreach, workshop promotions, and event-day engagement with student cohorts.',
      'Maintain a cohesive, human-centered club voice across digital channels and live sessions.',
    ],
  },
  {
    id: 'hackathons',
    track: 'hackathons',
    trackLabel: 'Hackathons',
    role: 'Product & AI Concept Builder',
    organization: '24-Hour & National Student Hackathons',
    period: '2025',
    summary:
      'Collaborated in fast-paced hackathon sprints to ideate, prototype, and pitch human-centric AI and social-impact web concepts.',
    bullets: [
      'Translated user pain points into structured product flows and interactive UI prototypes under 24-hour timelines.',
      'Designed clear visual decks, brand identities, and jury pitch narratives using Figma, Canva, and Google AI Studio.',
    ],
  },
  {
    id: 'wadhwani',
    track: 'entrepreneurship',
    trackLabel: 'Entrepreneurship',
    role: 'Entrepreneurship Program Participant',
    organization: 'Wadhwani NEN Ignite India 5.0',
    period: '2025',
    summary:
      'Structured founder-readiness program exploring problem validation, market sizing, lean prototyping, and storytelling.',
    bullets: [
      'Practiced customer discovery interviews and value proposition canvas iteration.',
      'Applied lean product thinking to healthcare and everyday web software concepts.',
    ],
  },
];
