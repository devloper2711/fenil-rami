import portraitImg from '../assets/fenil.jpg'
import portraitMobileImg from '../assets/fenil-mobile.webp'

/**
 * Single source of truth for all portfolio content:
 * intro screen, profile, about, rotating roles, doors, projects, timeline, and links.
 *
 * TODO placeholders are marked below for LinkedIn, GitHub, and per-project URLs/screenshots.
 */

export const siteMeta = {
  title: 'Fenil Rami — Python Backend & Full Stack Developer',
  description:
    'Portfolio of Fenil Rami, a Python Backend & Full Stack Developer from Ahmedabad, India building scalable web apps, ERP systems, and API-driven products with Django and React.',
  url: 'https://fenilrami.com', // TODO: Update with your deployed production URL
  ogImage: '/og-image.png',
}

export const introContent = {
  introGreetings: ['Hello'],
  introName: 'Fenil',
  introLine: 'I build the software real businesses run on.',
  introRole: 'PYTHON BACKEND · FULL STACK DEVELOPER',
}

export const profile = {
  name: 'Fenil Rami',
  firstName: 'Fenil',
  initials: 'F',
  location: 'Ahmedabad, India',
  timezone: 'Asia/Kolkata',
  availabilityLabel: 'Available for work',
  recruiterBadge: 'Open to Python Backend / Full Stack roles',
  topTag: 'Python · Django · React · AI',
  greeting: "Hi, I'm Fenil Rami.",
  rolePrefix: 'I am a',
  roles: [
    'REST API Developer',
    'Python Backend Developer',
    'Full Stack Developer',
    'Django Developer',
    'AI Engineer',
  ],
  tagline: 'I build scalable web apps, ERP systems and API-driven products.',
  portrait: {
    src: portraitImg,
    mobileSrc: portraitMobileImg,
    alt: 'Fenil Rami, Python Backend & Full Stack Developer',
  },
  resumePath: '/Fenil_Rami_Resume.pdf',
  resumeFileName: 'Fenil_Rami_Resume.pdf',
  about:
    'IT undergraduate and Python Developer Intern with 6 months of hands-on experience in Python, Django and React. I built the frontend of a multi-company pharmaceutical ERP, and I am working on an AI Voice Sales Agent & Lead Generation platform and a university website backend.',
}

export const aboutSection = {
  eyebrow: 'About',
  heading: 'About me',
  captionBadge: 'Python Backend & Full Stack Developer',
  summary:
    'IT undergraduate and Python Developer Intern with 6 months of hands-on experience in Python, Django and React. I built the frontend of a multi-company pharmaceutical ERP, and I am working on an AI Voice Sales Agent & Lead Generation platform and a university website backend.',
  highlights: [
    {
      id: 'python-django',
      title: 'Python & Django',
      description: 'REST APIs, authentication, RBAC, PostgreSQL & SQLite database design',
      accentKey: 'backend',
    },
    {
      id: 'reactjs',
      title: 'React & Redux',
      description: 'Built the complete multi-company CMHP ERP frontend (in development)',
      accentKey: 'frontend',
    },
    {
      id: 'university-backend',
      title: 'HR University Backend',
      description: 'Contributing to the Django backend for admissions, events, placements & departments',
      accentKey: 'erp',
    },
    {
      id: 'ai-apps',
      title: 'AI Sales Agent & Lead Gen',
      description: 'Working on the React frontend connected to an AI voice agent & lead-gen backend',
      accentKey: 'ai',
    },
  ],
  infoRow: [
    'B.Tech IT, Gandhinagar University (2023-2027)',
    'Python Developer Intern, Vibe Tech Labs',
    'Ahmedabad, India',
  ],
}

export const contactLinks = {
  email: 'fenilrami1266@gmail.com',
  phone: '+91 9978643380',
  phoneHref: 'tel:+919978643380',
  whatsapp: 'https://wa.me/919978643380',
  linkedin: 'https://www.linkedin.com/in/fenil-rami-67303938a',
  github: 'https://github.com/fenilrami27',
}

export const navItems = [
  { label: 'Home', href: '#hero', sectionId: 'hero' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Doors', href: '#doors', sectionId: 'doors' },
  { label: 'Projects', href: '#projects', sectionId: 'projects' },
  { label: 'My Story', href: '#my-story', sectionId: 'my-story' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
]

/**
 * 3-family color mapping (Teal, Slate-Teal, Warm Cream/Sand, Orange)
 * tuned for WCAG AA contrast in both Light and Dark themes.
 */
export const doorAccentStyles = {
  backend: {
    key: 'backend',
    cssVar: 'var(--primary)',
    inkVar: 'var(--primary-strong)',
    tintVar: 'var(--primary-soft)',
    borderVar: 'var(--primary-border)',
    label: 'Teal',
  },
  frontend: {
    key: 'frontend',
    cssVar: 'var(--primary)',
    inkVar: 'var(--primary-strong)',
    tintVar: 'var(--primary-soft)',
    borderVar: 'var(--primary-border)',
    label: 'Slate Teal',
  },
  erp: {
    key: 'erp',
    cssVar: 'var(--primary)',
    inkVar: 'var(--primary-strong)',
    tintVar: 'var(--cream)',
    borderVar: 'var(--cream-border)',
    label: 'Warm Cream',
  },
  ai: {
    key: 'ai',
    cssVar: 'var(--accent)',
    inkVar: 'var(--accent-strong)',
    tintVar: 'var(--accent-soft)',
    borderVar: 'var(--accent-border)',
    label: 'Orange',
  },
}

export const doors = [
  {
    slug: 'backend',
    number: '01',
    title: 'Backend Development',
    accentKey: 'backend',
    nameplate: '01 · BACKEND',
    description:
      'Server-side architectures built with Python and Django, structured relational schemas, secure authentication, role-based access control, and clean RESTful APIs.',
    skills: [
      'Python',
      'Django',
      'Django REST Framework',
      'RESTful APIs',
      'authentication & authorization',
      'RBAC',
      'business logic',
      'CRUD',
      'PostgreSQL',
      'SQLite',
      'database design and relationships',
    ],
  },
  {
    slug: 'frontend',
    number: '02',
    title: 'Frontend Development',
    accentKey: 'frontend',
    nameplate: '02 · FRONTEND',
    description:
      'Component-driven React.js interfaces, Redux state management, responsive layouts, and reliable API integration designed for daily operational speed.',
    skills: [
      'React.js',
      'Redux',
      'responsive design',
      'component-based architecture',
      'API integration',
      'modern UI',
    ],
  },
  {
    slug: 'erp',
    number: '03',
    title: 'ERP & Business Apps',
    accentKey: 'erp',
    nameplate: '03 · ERP & APPS',
    description:
      'Role-based multi-company business systems covering inventory management, manufacturing QA/QC/BMR/COA workflows, HRMS platforms, and institutional operations.',
    skills: [
      'inventory',
      'role-based dashboards',
      'multi-company data isolation',
      'HRMS',
      'QA/QC/BMR/COA workflows',
    ],
  },
  {
    slug: 'ai',
    number: '04',
    title: 'AI & Automation',
    accentKey: 'ai',
    nameplate: '04 · AI & AUTO',
    description:
      'Applied LLM architectures, voice-based sales conversation workflows, prompt engineering, and automated lead-generation frontend dashboards.',
    skills: [
      'LLMs',
      'AI voice agent concepts',
      'AI-powered automation',
      'prompt engineering',
    ],
  },
]

export const projects = [
  {
    slug: 'ai-voice-sales-agent-lead-gen',
    initial: 'AI',
    featured: true,
    badge: 'Working on',
    title: 'AI Voice Sales Agent & Lead Generation',
    shortTitle: 'AI Sales Agent & Lead Gen',
    role: 'Frontend & AI Application Developer',
    accentKey: 'ai',
    doors: ['frontend', 'backend', 'ai'],
    oneLiner:
      'React frontend for an AI voice sales agent and lead-generation platform connected to an existing backend, covering Apollo, Google Maps, LinkedIn, filters, lead tables, and campaign folders.',
    description: [
      'Building the React frontend for an AI voice sales agent and lead-generation platform connected to an existing backend API.',
      'Implements dedicated lead-source workspaces for Apollo, Google Maps, and LinkedIn with per-source search filters, interactive lead tables, campaign folders, and automated sales workflow controls.',
    ],
    stack: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Python', 'AI / ML'],
    contributions: [
      'React frontend connected to an existing lead-generation backend',
      'Lead-source dashboard and views for Apollo, Google Maps, and LinkedIn',
      'Per-source search filters and query parameter workflows',
      'Lead tables with edit, delete, and campaign folder organization',
      'AI voice sales agent workflow & prompt response architecture',
    ],
    screenshot: '',
    gallery: [],
    liveUrl: '',
    githubUrl: '',
  },
  {
    slug: 'cmhp-pharma-erp',
    initial: 'CM',
    featured: true,
    badge: 'Working on',
    title: 'CMHP Pharmaceutical ERP',
    shortTitle: 'CMHP ERP',
    role: 'Frontend Developer (Independent)',
    accentKey: 'erp',
    doors: ['frontend', 'erp'],
    oneLiner:
      'Complete React + Redux frontend for two companies with a shared Common Inventory covering HRMS, orders, stock ledger, production (BMR), QC/QA, and invoicing (in development).',
    description: [
      'Independently built the complete React + Redux frontend for CMHP, a pharmaceutical ERP supporting two companies and a shared Common Inventory.',
      'Delivered company-wise interfaces and role-based modules covering HRMS, orders, inventory and stock ledger, production (BMR), QC/QA approval, and invoicing. Currently in development and not yet handed over.',
    ],
    stack: ['React', 'Redux', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs'],
    contributions: [
      'Complete React + Redux frontend across two companies with Common Inventory',
      'Role-based dashboards and permission isolation',
      'Orders, inventory, and stock ledger workflows',
      'Production (BMR), QA/QC approval, and invoicing screens',
      'Integrated HRMS modules (attendance, leave, holidays, payroll, shifts, designations)',
    ],
    screenshot: '',
    gallery: [],
    liveUrl: '',
    githubUrl: '',
    privacyNote: 'Company project in development; only approved demo screens are shown.',
  },
  {
    slug: 'hr-university-website',
    initial: 'HU',
    featured: false,
    badge: 'Working on',
    title: 'HR University Website',
    shortTitle: 'HR University',
    role: 'Backend & Full Stack Developer',
    accentKey: 'backend',
    doors: ['backend', 'frontend', 'erp'],
    oneLiner:
      'University website covering admissions, events, placements, and departments with a Django backend currently in progress.',
    description: [
      'Developing a full-stack university website covering admissions, events, placements, and department sections.',
      'Working on the Django backend alongside interactive frontend elements including an animated intro, live counters, hero video, and enquiry popup.',
    ],
    stack: ['Python', 'Django', 'React', 'JavaScript', 'HTML5', 'CSS3'],
    contributions: [
      'Django backend architecture, database models, and APIs (in progress)',
      'Admissions, events, placements, and academic department endpoints',
      'Interactive UI components including live counters and enquiry popup integration',
    ],
    screenshot: '',
    gallery: [],
    liveUrl: '',
    githubUrl: '',
    privacyNote: 'Company project preview awaits confirmation before publishing.',
  },
  {
    slug: 'interior-design-studio',
    initial: 'ID',
    featured: false,
    badge: '',
    title: 'Interior Design Studio',
    shortTitle: 'Interior Design Studio',
    role: 'Python & Django Developer',
    accentKey: 'backend',
    doors: ['backend'],
    oneLiner:
      'Django website with product and project pages, user auth, OTP-based password reset, and an admin-managed gallery.',
    description: [
      'Built an end-to-end Django website at Vibe Tech Labs covering product and project showcase pages alongside authentication.',
      'Implemented login/signup flows, OTP-based password reset, and an admin gallery panel.',
    ],
    stack: ['Python', 'Django', 'HTML5', 'CSS3', 'SQLite'],
    contributions: [
      'Product and project showcase pages with dynamic routing',
      'User login, registration, and OTP password reset flow',
      'Admin-managed project gallery and CRUD views',
    ],
    screenshot: '',
    gallery: [],
    liveUrl: '',
    githubUrl: '',
  },
  {
    slug: 'hrms-platform',
    initial: 'HR',
    featured: false,
    badge: '',
    title: 'HRMS (CMHP ERP Module)',
    shortTitle: 'HRMS Module',
    role: 'Full Stack Developer',
    accentKey: 'erp',
    doors: ['backend', 'frontend', 'erp'],
    oneLiner:
      'Role-based HRMS module inside CMHP ERP managing employees, attendance, leave, holidays, payroll, shifts, and designations.',
    description: [
      'Integrated HRMS module within CMHP Pharmaceutical ERP covering employee lifecycle, attendance, leave requests, holidays, payroll, shifts, and designations.',
      'Full module interface views are presented inside the CMHP Pharmaceutical ERP gallery.',
    ],
    stack: ['React.js', 'Redux', 'Django', 'REST APIs'],
    contributions: [
      'Employee, attendance, leave, holiday, payroll, shift, and designation screens',
      'Role-based permission checks integrated into CMHP ERP',
    ],
    screenshot: '',
    gallery: [],
    liveUrl: '',
    githubUrl: '',
  },
  {
    slug: 'portfolio-website',
    initial: 'FR',
    featured: false,
    badge: '',
    title: 'Developer Portfolio Website',
    shortTitle: 'This Portfolio',
    role: 'Full Stack Frontend Architect',
    accentKey: 'frontend',
    doors: ['frontend'],
    oneLiner:
      'Interactive portfolio built with React, Three.js, Framer Motion, Lenis smooth scroll, room doors, and dual light/dark themes.',
    description: [
      'Designed and built this portfolio featuring an interactive Three.js developer desk hero, 3D door navigation, scroll-driven project showcase, and light/dark View Transitions.',
    ],
    stack: ['React.js', 'Three.js', 'Framer Motion', 'Tailwind CSS', 'Lenis'],
    contributions: [
      'Interactive 3D developer desk scene with SVG/CSS fallback',
      '3D room doors, scroll-driven horizontal project row, and accessibility polish',
    ],
    screenshot: '/screenshots/portfolio/hero.webp',
    gallery: [
      {
        src: '/screenshots/portfolio/hero.webp',
        alt: 'Portfolio hero section featuring interactive 3D developer desk',
        caption: 'Hero & Interactive 3D Desk',
      },
      {
        src: '/screenshots/portfolio/doors.webp',
        alt: 'Four arched 3D room navigation doors across Backend, Frontend, ERP, and AI',
        caption: 'Interactive 3D Doors Navigation',
      },
      {
        src: '/screenshots/portfolio/projects.webp',
        alt: 'Featured work section and scroll-driven horizontal project row',
        caption: 'Featured Work & Project Showcase',
      },
      {
        src: '/screenshots/portfolio/contact.webp',
        alt: 'Two-column Contact section and Footer CTA',
        caption: 'Contact Panel & Footer CTA',
      },
    ],
    liveUrl: '',
    githubUrl: 'https://github.com/fenilrami27',
  },
  {
    slug: 'plus-one',
    initial: 'P1',
    featured: false,
    badge: '',
    title: 'Plus One - Web Application',
    shortTitle: 'Plus One',
    role: 'Full Stack Developer',
    accentKey: 'frontend',
    doors: ['backend', 'frontend', 'erp'],
    oneLiner:
      'Productivity web app with login UX refinements, calendar scheduling, and to-do management workflows.',
    description: [
      'Contributed across React.js, Python, and Django to refine login flows, calendar scheduling, and daily to-do management interfaces.',
    ],
    stack: ['React.js', 'Python', 'Django', 'JavaScript'],
    contributions: [
      'Login UX improvements and responsive form validation',
      'Calendar scheduling and to-do management interfaces',
    ],
    screenshot: '',
    gallery: [],
    liveUrl: '',
    githubUrl: '',
  },
  {
    slug: 'zem-1-studio',
    initial: 'Z1',
    featured: false,
    badge: '',
    title: 'ZEM-1 Studio - Client Project',
    shortTitle: 'ZEM-1 Studio',
    role: 'Frontend Developer',
    accentKey: 'frontend',
    doors: ['frontend'],
    oneLiner:
      'Client-driven React.js UI updates, frontend bug fixes, and interactive workflow improvements.',
    description: [
      'Implemented requested UI refinements in React.js and JavaScript while testing and smoothing client frontend workflows.',
    ],
    stack: ['React.js', 'JavaScript'],
    contributions: [
      'Client UI enhancements and frontend testing',
      'Workflow stability and layout refinements',
    ],
    screenshot: '',
    gallery: [],
    liveUrl: '',
    githubUrl: '',
  },
  {
    slug: 'django-practice-apps',
    initial: 'DP',
    featured: false,
    badge: '',
    title: 'Django Practice Apps',
    shortTitle: 'Django Practice Apps',
    role: 'Python & Django Developer',
    accentKey: 'backend',
    doors: ['backend'],
    oneLiner:
      'Suite of Django CRUD apps covering Library, Interior, To-Do, IT Service, Service Centre, and user auth profiles.',
    description: [
      'Hands-on suite of Django practice apps built to master models, ORM relationships, views, authentication, CRUD operations, and REST API fundamentals.',
    ],
    stack: ['Python', 'Django', 'SQLite', 'HTML5', 'CSS3', 'React.js'],
    contributions: [
      'Models, ORM relationships, auth flows, and CRUD endpoints',
      'Library, Interior, To-Do, IT Service, and Service Centre modules',
    ],
    screenshot: '',
    gallery: [],
    liveUrl: '',
    githubUrl: '',
  },
]

export const techStack = {
  marquee: [
    'Python',
    'Django',
    'Django REST Framework',
    'React.js',
    'JavaScript',
    'Redux',
    'PostgreSQL',
    'SQLite',
    'RESTful APIs',
    'RBAC',
    'LLMs',
    'Voice AI',
    'Git & GitHub',
    'Postman',
  ],
  marqueeRowTwo: [
    'HTML5',
    'CSS3',
    'SQL & Modeling',
    'Prompt Engineering',
    'Server Deployment',
    'ERP Workflows',
    'Multi-Company Isolation',
    'HRMS Systems',
    'Authentication & OTP',
    'API Testing',
    'Debugging',
    'UI Architecture',
    'Component Systems',
    'VS Code',
  ],
  groups: [
    {
      title: 'Languages',
      accentKey: 'backend',
      items: ['Python', 'JavaScript', 'HTML5', 'CSS3'],
    },
    {
      title: 'Frontend',
      accentKey: 'frontend',
      items: [
        'React.js',
        'Redux',
        'Responsive Design',
        'Component-Based Architecture',
        'API Integration',
        'Modern UI',
      ],
    },
    {
      title: 'Backend',
      accentKey: 'backend',
      items: [
        'Django',
        'Django REST Framework',
        'RESTful APIs',
        'Authentication & Authorization',
        'RBAC',
        'Business Logic & CRUD',
      ],
    },
    {
      title: 'Database',
      accentKey: 'erp',
      items: [
        'PostgreSQL',
        'SQLite',
        'Database Design & Relationships',
        'Multi-Company Data Isolation',
      ],
    },
    {
      title: 'AI / ML',
      accentKey: 'ai',
      items: [
        'AI/ML Fundamentals',
        'AI-Powered Application Development',
      ],
    },
    {
      title: 'AI & Emerging Tech',
      accentKey: 'ai',
      items: [
        'LLMs',
        'AI Voice Agent Concepts',
        'AI-Powered Automation',
        'Prompt Engineering',
      ],
    },
    {
      title: 'Tools',
      accentKey: 'frontend',
      items: [
        'Git & GitHub',
        'Postman',
        'VS Code',
        'API Testing',
        'Debugging',
        'Server Setup & Deployment Workflows',
      ],
    },
  ],
}

export const howIWork = [
  {
    id: 'clean-code',
    icon: 'code',
    accentKey: 'backend',
    title: 'Clean and Maintainable Code',
    description:
      'Modular Python, Django, and React codebases structured for readability, consistency, and long-term maintainability.',
  },
  {
    id: 'responsive-ui',
    icon: 'layout',
    accentKey: 'frontend',
    title: 'Responsive and User-Friendly Interfaces',
    description:
      'Interfaces tailored for clarity across mobile, tablet, and desktop viewports with intuitive user workflows.',
  },
  {
    id: 'secure-auth',
    icon: 'shield',
    accentKey: 'erp',
    title: 'Secure Authentication and Authorization',
    description:
      'Role-based access control (RBAC), workspace isolation, OTP recovery flows, and permission-checked endpoints.',
  },
  {
    id: 'database-design',
    icon: 'database',
    accentKey: 'backend',
    title: 'Efficient Database Design',
    description:
      'Normalized PostgreSQL and SQLite schemas with clear relationships built around real-world business rules.',
  },
  {
    id: 'reusable-components',
    icon: 'layers',
    accentKey: 'frontend',
    title: 'Reusable Frontend Components',
    description:
      'Composable React component architectures and clean state patterns that scale across complex dashboards.',
  },
  {
    id: 'api-integration',
    icon: 'workflow',
    accentKey: 'ai',
    title: 'Reliable API Integration',
    description:
      'Consistent RESTful API contracts and dependable frontend-backend communication tested end-to-end.',
  },
]

export const experienceHighlight = {
  role: 'Python Developer Intern',
  company: 'Vibe Tech Labs, Ahmedabad',
  period: 'Jul 2026 – Present',
  points: [
    'July 2026: Python and Django training and assigned tasks.',
    'Built the Interior Design Studio website (auth, OTP password reset, admin gallery).',
    'Built the complete React frontend for the CMHP pharmaceutical ERP (in development, not yet handed over).',
    'Working on the Django backend of the university website.',
  ],
}

export const timeline = [
  {
    id: '2023',
    year: '2023',
    period: '2023 – 2027',
    accentKey: 'backend',
    title: 'Started B.Tech in Information Technology',
    organization: 'Gandhinagar University',
    description:
      'Started B.Tech in Information Technology at Gandhinagar University (2023–2027), building strong foundations in Python, databases, and full-stack software engineering.',
  },
  {
    id: 'jul-2026',
    year: '2026',
    period: 'July 2026',
    accentKey: 'frontend',
    title: 'Python & Django Training + Interior Design Studio',
    organization: 'Vibe Tech Labs, Ahmedabad',
    description:
      'Started as Python Developer Intern with Python and Django training and assigned tasks, then built the Interior Design Studio website featuring user auth, OTP password reset, and an admin gallery.',
  },
  {
    id: 'aug-present-2026',
    year: '2026',
    period: 'Aug 2026 – Present',
    accentKey: 'erp',
    title: 'CMHP Pharmaceutical ERP & HR University Backend',
    organization: 'Vibe Tech Labs, Ahmedabad',
    description:
      'Built the complete React + Redux frontend for the multi-company CMHP pharmaceutical ERP (in development, not yet handed over) and working on the Django backend for the HR University website.',
  },
  {
    id: 'late-2026-ai',
    year: '2026',
    period: 'Working on',
    accentKey: 'ai',
    title: 'AI Voice Sales Agent & Lead Generation',
    organization: 'AI / ML & Full Stack',
    description:
      'Building the React frontend connected to an existing AI voice sales agent and lead-generation backend with Apollo, Google Maps, and LinkedIn sources, search filters, lead tables, and campaign folders.',
  },
  {
    id: '2027',
    year: '2027',
    period: '2027 (Expected)',
    accentKey: 'backend',
    title: 'Graduation',
    organization: 'Gandhinagar University',
    description:
      'Expected graduation in Information Technology, continuing to engineer reliable Django backends and modern React applications.',
  },
]

export const contactSection = {
  heading: "Let's build something together.",
  tag: 'Open to Python Backend / Full Stack roles',
  subtext: 'Open to internships, full-time roles, and collaborative full-stack builds across Python, Django, and React.',
  sliderLabel: 'slide to email me',
  resumeLabel: 'Download Resume',
}

export const footerContent = {
  ctaEyebrow: 'Next Step',
  ctaHeading: "Let's build something together.",
  copyright: '© 2026 Fenil Rami. Designed and built by Fenil.',
}

/**
 * Editable portfolio metrics configuration.
 * All primary counts are derived directly from `projects`, `techStack`, and `timeline` above.
 */
export const metricsConfig = {
  // Change startYear if needed; yearsLearning is computed from timeline start to current/graduation range
  learningStartYear: 2023,
  referenceYear: 2026,
  // Set to null to automatically sum `contributions.length` across all projects, or provide a manual override integer
  modulesBuiltOverride: null,
}

const uniqueTechSet = new Set([
  ...(techStack.groups?.flatMap((g) => g.items || []) || []),
  ...(projects?.flatMap((p) => p.stack || []) || []),
])

const computedModulesBuilt = projects.reduce(
  (sum, project) => sum + (project.contributions?.length || 0),
  0
)

export const portfolioStats = [
  {
    id: 'projects-built',
    label: 'Projects Built',
    value: projects.length,
    suffix: '',
    accentKey: 'backend',
  },
  {
    id: 'technologies-used',
    label: 'Technologies & Tools',
    value: uniqueTechSet.size,
    suffix: '+',
    accentKey: 'frontend',
  },
  {
    id: 'modules-built',
    label: 'Modules Delivered',
    value: metricsConfig.modulesBuiltOverride ?? computedModulesBuilt,
    suffix: '+',
    accentKey: 'erp',
  },
  {
    id: 'years-learning',
    label: 'Years Building',
    value: Math.max(1, metricsConfig.referenceYear - metricsConfig.learningStartYear),
    suffix: '+',
    accentKey: 'ai',
  },
]
