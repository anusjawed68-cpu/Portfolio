import profilePic from '../assets/profile.png';

export const PROFILE = {
  name: 'ANUS JAWED',
  initials: 'AJ',
  badge: 'CREATIVE DEVELOPER & BUILDER',
  role: 'Full-Stack React Developer & UI Engineer',
  location: 'Karachi, Pakistan',
  email: 'anusjawed38@gmail.com',
  github: 'https://github.com/anusjawed68-cpu',
  avatar: profilePic,
  bio: 'I design and build high-contrast web applications, interactive frontend experiences, and clean digital architectures using React and Tailwind CSS.',
  aboutLead:
    'I build web apps that feel alive, load fast, and stay effortless on every screen. My main focus is frontend engineering with React & Tailwind, paired with solid backend APIs and intentional motion design.',
};

export const ACCENTS = {
  sapphire: {
    id: 'sapphire',
    label: 'Midnight Azure',
    hex: '#38BDF8',
    hexSoft: 'rgba(56, 189, 248, 0.22)',
    hexGlow: 'rgba(56, 189, 248, 0.45)',
    gradFrom: '#2563EB',
    gradTo: '#38BDF8',
    pageBg: '#060A12',
    cardBg: '#0B1220',
    navBg: 'rgba(6, 10, 18, 0.86)',
    inputBg: '#070C16',
  },
  emerald: {
    id: 'emerald',
    label: 'Forest Mint',
    hex: '#34D399',
    hexSoft: 'rgba(52, 211, 153, 0.20)',
    hexGlow: 'rgba(52, 211, 153, 0.42)',
    gradFrom: '#059669',
    gradTo: '#34D399',
    pageBg: '#050C09',
    cardBg: '#0B1612',
    navBg: 'rgba(5, 12, 9, 0.86)',
    inputBg: '#06100C',
  },
  amber: {
    id: 'amber',
    label: 'Burnished Gold',
    hex: '#F59E0B',
    hexSoft: 'rgba(245, 158, 11, 0.20)',
    hexGlow: 'rgba(245, 158, 11, 0.42)',
    gradFrom: '#D97706',
    gradTo: '#FBBF24',
    pageBg: '#0B0907',
    cardBg: '#14100C',
    navBg: 'rgba(11, 9, 7, 0.86)',
    inputBg: '#0D0A08',
  },
  indigo: {
    id: 'indigo',
    label: 'Deep Cobalt',
    hex: '#818CF8',
    hexSoft: 'rgba(129, 140, 248, 0.22)',
    hexGlow: 'rgba(129, 140, 248, 0.44)',
    gradFrom: '#4F46E5',
    gradTo: '#818CF8',
    pageBg: '#080814',
    cardBg: '#101022',
    navBg: 'rgba(8, 8, 20, 0.86)',
    inputBg: '#0A0A18',
  },
};

export const SKILLS = [
  { name: 'React.js', tag: 'UI Library', glow: '#38BDF8', short: 'Re' },
  { name: 'Tailwind CSS', tag: 'Styling', glow: '#22D3EE', short: 'Tw' },
  { name: 'JavaScript', tag: 'ES2024', glow: '#FACC15', short: 'JS' },
  { name: 'TypeScript', tag: 'Types', glow: '#3B82F6', short: 'TS' },
  { name: 'Next.js', tag: 'Framework', glow: '#E5E7EB', short: 'Nx' },
  { name: 'Node.js', tag: 'Runtime', glow: '#4ADE80', short: 'Nd' },
  { name: 'Express.js', tag: 'Backend', glow: '#A3A3A3', short: 'Ex' },
  { name: 'MongoDB', tag: 'Database', glow: '#22C55E', short: 'Mg' },
  { name: 'PostgreSQL', tag: 'SQL', glow: '#60A5FA', short: 'Pg' },
  { name: 'Redux', tag: 'State', glow: '#A855F7', short: 'Rx' },
  { name: 'Figma', tag: 'Design', glow: '#F472B6', short: 'Fg' },
  { name: 'Git & GitHub', tag: 'Workflow', glow: '#FB923C', short: 'Gt' },
];

export const CERTIFICATIONS = [
  {
    id: 'cert-1',
    issuer: 'Modern Web Engineering Track',
    title: 'Full-Stack React & Node Architecture',
    year: '2026',
    credential: 'CERT-2026-MW01',
    summary:
      'Completed intensive hands-on training in React 19 patterns, REST APIs, database modeling, and production deployment.',
  },
  {
    id: 'cert-2',
    issuer: 'National Builders Hackathon',
    title: 'Finalist — Interactive Web Track',
    year: '2026',
    credential: 'HACK-2026-FIN',
    summary:
      'Built a real-time collaborative triage app in 36 hours with custom animations, keyboard shortcuts, and responsive layouts.',
  },
  {
    id: 'cert-3',
    issuer: 'Frontend Systems Guild',
    title: 'Advanced Tailwind & Motion Craft',
    year: '2025',
    credential: 'FSG-2025-UI9',
    summary:
      'Focused on accessible component primitives, high-contrast dark UI systems, and 60fps CSS/React micro-interactions.',
  },
  {
    id: 'cert-4',
    issuer: 'Cloud & API Foundations',
    title: 'JavaScript Algorithms & Data Structures',
    year: '2025',
    credential: 'JS-2025-DS4',
    summary:
      'Mastered asynchronous JavaScript, performance profiling, state machines, and clean modular architecture.',
  },
];

export const PROJECTS = [
  {
    id: 'pulse-desk',
    index: '01',
    title: 'PulseDesk',
    category: 'Web App',
    year: '2026',
    tagline: 'Real-time support & ticket routing workspace',
    description:
      'A fast dark-mode operations hub with live queue filtering, keyboard triage shortcuts, and instant SLA tracking.',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    highlights: [
      'Sub-100ms client search & multi-filter pipeline',
      'Custom slide-over drawer with optimistic status updates',
      'Clean dark contrast palette engineered for 8-hour shifts',
    ],
    accentTint: '#FF4D2E',
    preview: 'desk',
  },
  {
    id: 'kinetix-studio',
    index: '02',
    title: 'Kinetix UI',
    category: 'Design System',
    year: '2026',
    tagline: 'Motion-first React & Tailwind component kit',
    description:
      'Modular UI primitives with smooth scroll reveals, tactile hover states, and zero external animation bloat.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      '30+ accessible dark-mode primitives with custom tokens',
      'GPU-accelerated CSS transitions with reduced-motion support',
      'Interactive playground for testing color & spacing pairs',
    ],
    accentTint: '#38BDF8',
    preview: 'system',
  },
  {
    id: 'bazaar-flow',
    index: '03',
    title: 'BazaarFlow',
    category: 'E-Commerce',
    year: '2025',
    tagline: 'High-speed mobile storefront & 2-step checkout',
    description:
      'Built for independent local brands with instant cart drawer transitions, live stock checks, and crisp product cards.',
    stack: ['React', 'Tailwind CSS', 'Express', 'PostgreSQL'],
    highlights: [
      'Instant slide-over cart with persistent local state',
      'Optimized image framing & skeleton loading states',
      'Reduced checkout friction from 5 screens to 2 steps',
    ],
    accentTint: '#B8F230',
    preview: 'store',
  },
  {
    id: 'ledger-track',
    index: '04',
    title: 'LedgerTrack',
    category: 'Finance',
    year: '2025',
    tagline: 'Personal cashflow & invoice analytics board',
    description:
      'Visualizes monthly burn, recurring subscriptions, and client payouts in a clean obsidian interface.',
    stack: ['React', 'Tailwind CSS', 'REST API'],
    highlights: [
      'Category breakdown bars with animated hover tooltips',
      'One-click CSV export and invoice status tracker',
      'Mobile-first layout that stays crisp on narrow screens',
    ],
    accentTint: '#F59E0B',
    preview: 'finance',
  },
  {
    id: 'civic-fix',
    index: '05',
    title: 'CityPulse PK',
    category: 'Community',
    year: '2025',
    tagline: 'Neighborhood issue reporting & status board',
    description:
      'Community platform for logging local street, water, and utility issues with live neighborhood resolution timelines.',
    stack: ['React', 'Tailwind CSS', 'Supabase'],
    highlights: [
      'Status badges from Reported -> In Progress -> Resolved',
      'Upvote and comment feed with instant optimistic UI',
      'Designed for low-bandwidth 4G mobile connections',
    ],
    accentTint: '#A855F7',
    preview: 'community',
  },
];
