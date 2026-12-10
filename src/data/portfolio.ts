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
      year: '2026',
    },
  ],
  languagesSummary: 'English (Fluent), German (A1 Certified)',
} as const;

export const GERMAN_CERTIFICATION = {
  eyebrow: 'Language Proficiency',
  stampMain: 'DEUTSCH',
  stampSub: 'CEFR A1',
  title: 'German Language Certification — Level A1 (CEFR)',
  issuer: 'inlingua Bangalore',
  year: 'Completed 2026',
  issueDate: '26/02/2026',
  gradeNote: 'Gesamtnote: A (Gut) · 67/100',
  certificatePdfPath: '/assets/aistudio/1795610646496_52aa0fe3.pdf',
  summary:
    'Elementary German proficiency (reading, writing, listening, and foundational conversational communication) certified through inlingua Bangalore to build cross-cultural readiness for international academic and global business environments.',
  tags: ['German (A1 Certified)', 'inlingua Bangalore', 'Grade A · 67/100'],
  modules: [
    {
      skill: 'Teil 1 · Grammatik Strukturen',
      detail: '10 / 20 Punkte — Foundational German grammar and sentence structures.',
    },
    {
      skill: 'Teil 2 · Leseverstehen',
      detail: '8 / 20 Punkte — Reading comprehension of simple messages and notices.',
    },
    {
      skill: 'Teil 3 · Hörverstehen',
      detail: '18 / 20 Punkte — Listening comprehension of everyday phrases and spoken context.',
    },
    {
      skill: 'Teil 4 · Schreibfertigkeit',
      detail: '16 / 20 Punkte — Writing short notes, personal details, and structured messages.',
    },
    {
      skill: 'Teil 5 · Mündliche Prüfung',
      detail: '15 / 20 Punkte — Conversational speaking, greetings, and introductions.',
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

export type ProjectCategory = 'all' | 'web' | 'ai-ui' | 'hardware';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  role: string;
  tagline: string;
  description: string;
  problem: string;
  outcome: string;
  highlights: string[];
  techStack: string[];
  displayTags: string[];
  liveUrl?: string;
  githubUrl?: string;
  statusNote: string;
  tileVariant: 'hms' | 'ecosort' | 'piezo' | 'sahayak' | 'todo';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hospital-management',
    number: '01',
    title: 'Hospital Management System',
    shortTitle: 'Hospital Management',
    category: 'web',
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
    displayTags: ['React', 'Supabase', 'Vercel'],
    liveUrl: 'https://healthcaremanagement-ruby.vercel.app',
    githubUrl: 'https://github.com/akankshakinalkar-hue/hospital-management',
    statusNote: 'Live on Vercel',
    tileVariant: 'hms',
  },
  {
    id: 'ecosort',
    number: '02',
    title: 'EcoSort (AI Waste Sorting & Recycling Companion)',
    shortTitle: 'EcoSort',
    category: 'ai-ui',
    categoryLabel: 'AI & Sustainability',
    year: '2026',
    role: 'AI Builder & Product Designer',
    tagline: 'Smart waste classification, recycling guidance, and pre-owned item exchange.',
    description:
      'AI-powered smart waste sorting, recycling guidance, and pre-owned item exchange web application built with multimodal generative AI and computer vision.',
    problem:
      'Unclear local disposal rules and friction in passing along usable household items cause recyclable materials to end up in general waste.',
    outcome:
      'Built an accessible multimodal companion that identifies item categories via computer vision, explains actionable disposal steps, and connects users to a community exchange flow.',
    highlights: [
      'Multimodal generative AI and computer vision item recognition',
      'Clear bin-by-bin recycling and reuse guidance tailored for daily use',
      'Pre-owned item exchange module encouraging circular community sharing',
      'Deployed live on Vercel for instant mobile and desktop access',
    ],
    techStack: ['AI', 'Computer Vision', 'Sustainability', 'React', 'Tailwind CSS', 'Vercel', 'GitHub'],
    displayTags: ['AI', 'Computer Vision', 'Sustainability'],
    liveUrl: 'https://ecosort-iota-two.vercel.app/',
    githubUrl: 'https://github.com/akankshakinalkar-hue/Eco_sort',
    statusNote: 'Live on Vercel',
    tileVariant: 'ecosort',
  },
  {
    id: 'piezoelectric-generator',
    number: '03',
    title: 'Piezoelectric Footstep Power Generator',
    shortTitle: 'Piezoelectric Power',
    category: 'hardware',
    categoryLabel: 'IoT & Hardware',
    year: '2026',
    role: 'Hardware & IoT Prototyper',
    tagline: 'Kinetic footstep energy-harvesting prototype with battery storage.',
    description:
      'IoT energy-harvesting hardware prototype that converts mechanical pressure from footsteps into clean electrical energy using piezoelectric transducers, microcontrollers, and battery storage.',
    problem:
      'High-footfall walkways generate abundant kinetic energy every day that goes completely uncaptured for low-power ambient infrastructure.',
    outcome:
      'Assembled a modular floor-tile energy-harvesting unit pairing arrayed piezoelectric discs, bridge rectification, microcontroller voltage monitoring, and rechargeable battery storage.',
    highlights: [
      'Piezoelectric transducer array converting step pressure into electrical charge',
      'Microcontroller-based voltage sensing and power generation tracking',
      'Energy conditioning and rechargeable battery storage stage',
      'Scalable tile concept for corridors, campuses, and transit walkways',
    ],
    techStack: ['IoT', 'Hardware', 'Renewable Energy', 'C', 'Microcontrollers'],
    displayTags: ['IoT', 'Hardware', 'Renewable Energy'],
    statusNote: 'Hardware Prototype',
    tileVariant: 'piezo',
  },
  {
    id: 'sahayak',
    number: '04',
    title: 'Sahayak (AI Voice Agent for Elderly)',
    shortTitle: 'Sahayak AI',
    category: 'ai-ui',
    categoryLabel: 'AI Voice & Caretech',
    year: '2026',
    role: 'AI Builder & Product Designer',
    tagline: 'Voice-first AI companion and live caregiver monitoring dashboard.',
    description:
      'Voice-assisted AI companion for elderly care paired with a caregiver dashboard for tracking daily check-ins, reminders, and well-being updates in real time.',
    problem:
      'Complex screen interfaces create friction for elderly users, while family caregivers lack a calm, unified view of daily routines and alerts.',
    outcome:
      'Built an accessible conversational voice experience backed by a structured caregiver dashboard deployed on Vercel for clear daily oversight.',
    highlights: [
      'Conversational AI voice companion tailored for elderly accessibility',
      'Dedicated caregiver dashboard for daily check-ins and status tracking',
      'Calm, high-legibility layout minimizing cognitive load',
      'Live deployment on Vercel with responsive desktop and mobile views',
    ],
    techStack: ['AI', 'Voice UI', 'React', 'Tailwind CSS', 'Vercel'],
    displayTags: ['AI Voice Agent', 'Caregiver Dashboard', 'Accessibility'],
    liveUrl: 'https://sahayak-ai-voice-agent-for-elderly.vercel.app/caregiver/dashboard',
    statusNote: 'Live on Vercel',
    tileVariant: 'sahayak',
  },
  {
    id: 'todo-list',
    number: '05',
    title: 'To-Do List',
    shortTitle: 'To-Do List',
    category: 'web',
    categoryLabel: 'Productivity Web App',
    year: '2026',
    role: 'Frontend Developer & UI Designer',
    tagline: 'Clean, focused daily task manager deployed live on Vercel.',
    description:
      'Responsive task management web application built to organize daily priorities, toggle completed tasks, and keep study and project workflows clutter-free.',
    problem:
      'Overbuilt productivity apps bury simple daily checklists behind heavy menus, notifications, and multi-step setup.',
    outcome:
      'Built and deployed a fast, distraction-free checklist experience on Vercel with instant task creation, completion toggles, and clean filtering.',
    highlights: [
      'Instant task creation, completion toggle, and checklist management',
      'Clean status filtering and live remaining-task overview',
      'Responsive mobile-first layout deployed on Vercel',
      'Built with modular React state and Tailwind CSS styling',
    ],
    techStack: ['React', 'Tailwind CSS', 'HTML', 'CSS', 'Vercel', 'GitHub'],
    displayTags: ['React', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://to-do-list-5qczoloha-akankshakinalkar-hues-projects.vercel.app/',
    githubUrl: 'https://github.com/akankshakinalkar-hue',
    statusNote: 'Live on Vercel',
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
      'Collaborated in fast-paced hackathon sprints to ideate, prototype, and pitch human-centric AI, sustainability, and hardware-enabled solutions.',
    bullets: [
      'Translated real-world pain points into structured user flows and working prototypes under tight sprint timelines.',
      'Designed clear visual pitch narratives and product interfaces using Figma, Canva, and Google AI Studio.',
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
      'Applied lean product thinking to healthcare, sustainability, and renewable energy concepts.',
    ],
  },
];
