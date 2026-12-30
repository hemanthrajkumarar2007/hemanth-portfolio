import railsyncDashboard from '../assets/projects/railsync-dashboard.png';
import railsyncSeatmap from '../assets/projects/railsync-seatmap.png';
import railsyncStress from '../assets/projects/railsync-stress.png';
import tailorHome from '../assets/projects/tailor-home.png';
import tailorSearch from '../assets/projects/tailor-search.png';
import veloraWorkflow from '../assets/projects/velora-workflow.png';
import veloraChat from '../assets/projects/velora-chat.png';
import veloraTasks from '../assets/projects/velora-tasks.png';
import flowcareDashboard from '../assets/projects/flowcare-dashboard.png';
import flowcareBottlenecks from '../assets/projects/flowcare-bottlenecks.png';
import flowcarePriorityQueue from '../assets/projects/flowcare-priority-queue.png';
import flowcareCausalLinks from '../assets/projects/flowcare-causal-links.png';
import financeTracker from '../assets/projects/finance-tracker.png';

const CONTACT_EMAIL = 'hemanthrajkumarar2007@gmail.com';
const MAILTO_SUBJECT = encodeURIComponent('Hello Hemanth — Reaching Out via Portfolio');
const MAILTO_BODY = encodeURIComponent(
  'Hi Hemanth,\n\nI came across your portfolio and would love to connect regarding '
);

export const PROFILE = {
  name: 'Hemanth Rajkumar A R',
  shortName: 'Hemanth',
  brandSuffix: '.dev',
  role: 'AI/ML Engineering Student & Software Developer',
  location: 'Bengaluru, IN',
  email: CONTACT_EMAIL,
  mailtoHref: `mailto:${CONTACT_EMAIL}?subject=${MAILTO_SUBJECT}&body=${MAILTO_BODY}`,
  tagline:
    'Building intelligent workflows, concurrent backend systems, and practical full-stack applications — from architecture through clean, working software.',
  education: {
    degree: 'B.Tech in Artificial Intelligence & Machine Learning',
    institution: 'Nitte Meenakshi Institute of Technology (NMIT), Bengaluru',
    shortInstitution: 'NMIT · Bengaluru',
    summary:
      'Undergraduate engineering studies focused on artificial intelligence, machine learning foundations, algorithms, software engineering, and hands-on system building across Python, Java, and modern web technologies.',
  },
  github: 'https://github.com/hemanthrajkumarar2007',
  githubHandle: '@hemanthrajkumarar2007',
  linkedin: 'https://linkedin.com/in/hemanth-rajkumar',
  linkedinHandle: 'in/hemanth-rajkumar',
};

export type SkillIconKey =
  | 'python'
  | 'c'
  | 'cpp'
  | 'java'
  | 'ml'
  | 'dl'
  | 'genai'
  | 'prompt'
  | 'nlp'
  | 'cv'
  | 'agents'
  | 'vibecoding'
  | 'git'
  | 'github'
  | 'vscode'
  | 'n8n'
  | 'sqlite'
  | 'docker'
  | 'linux'
  | 'rest'
  | 'antigravity'
  | 'dsa'
  | 'algorithms'
  | 'oop'
  | 'dbms'
  | 'os'
  | 'networks';

export interface SkillItem {
  name: string;
  icon: SkillIconKey;
  accent?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  span?: 'wide' | 'normal';
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for systems, software engineering, and AI development.',
    skills: [
      { name: 'Python', icon: 'python', accent: '#3776AB' },
      { name: 'C', icon: 'c', accent: '#A8B9CC' },
      { name: 'C++', icon: 'cpp', accent: '#00599C' },
      { name: 'Java', icon: 'java', accent: '#ED8B00' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Intelligent systems, generative models, and applied AI workflows.',
    span: 'wide',
    skills: [
      { name: 'Machine Learning', icon: 'ml' },
      { name: 'Deep Learning', icon: 'dl' },
      { name: 'Generative AI', icon: 'genai' },
      { name: 'Prompt Engineering', icon: 'prompt' },
      { name: 'NLP', icon: 'nlp' },
      { name: 'Computer Vision', icon: 'cv' },
      { name: 'AI Agents', icon: 'agents' },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Modern rapid prototyping and product building workflows.',
    skills: [
      {
        name: 'AI-Assisted Web Development (Vibe Coding)',
        icon: 'vibecoding',
      },
    ],
  },
  {
    id: 'tools-technologies',
    title: 'Tools & Technologies',
    subtitle: 'Daily engineering toolchain, automation, storage, and environments.',
    span: 'wide',
    skills: [
      { name: 'Git', icon: 'git', accent: '#F05032' },
      { name: 'GitHub', icon: 'github', accent: '#E4E4E7' },
      { name: 'VS Code', icon: 'vscode', accent: '#007ACC' },
      { name: 'n8n', icon: 'n8n', accent: '#EA4B71' },
      { name: 'SQLite', icon: 'sqlite', accent: '#4DA3D4' },
      { name: 'Docker', icon: 'docker', accent: '#2496ED' },
      { name: 'Linux', icon: 'linux', accent: '#FCC624' },
      { name: 'REST APIs', icon: 'rest' },
      { name: 'Antigravity', icon: 'antigravity', accent: '#F97316' },
    ],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    subtitle: 'Foundational concepts behind reliable and scalable software.',
    span: 'wide',
    skills: [
      { name: 'Data Structures', icon: 'dsa' },
      { name: 'Algorithms', icon: 'algorithms' },
      { name: 'OOP', icon: 'oop' },
      { name: 'DBMS', icon: 'dbms' },
      { name: 'Operating Systems', icon: 'os' },
      { name: 'Computer Networks', icon: 'networks' },
    ],
  },
];

export type ProjectCategory = 'All' | 'Full-Stack' | 'AI / Automation' | 'Python / Apps';

export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  categoryLabel: string;
  filterCategory: Exclude<ProjectCategory, 'All'>;
  year: string;
  repoName: string;
  repoUrl: string;
  summary: string;
  overview: string;
  highlights: string[];
  tech: string[];
  screenshots: ProjectScreenshot[];
  missingScreenshotNote?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'railsync',
    title: 'RailSync — Concurrent Railway Reservation System',
    shortTitle: 'RailSync',
    categoryLabel: 'JAVA · CONCURRENCY · FULL-STACK',
    filterCategory: 'Full-Stack',
    year: '2026',
    repoName: 'hemanthrajkumarar2007/RailSync',
    repoUrl: 'https://github.com/hemanthrajkumarar2007/RailSync',
    summary:
      'A full-stack Java and Spring Boot railway reservation system engineered for thread-safe seat allocation, per-seat fair ReentrantLock management, booking conflict resolution, and group seating optimization.',
    overview:
      'Simulates high-contention railway ticket reservation workflows with an embedded H2 database pre-seeded with 5 demo trains, 15 coaches, 990 seats, and 5 sample passengers, plus an optional MySQL 8 profile. Includes an interactive web UI and Swagger/OpenAPI documentation.',
    highlights: [
      'Per-seat fair ReentrantLock(true) inside ConcurrentHashMap wrapping READ_COMMITTED transactions to prevent double-booking races.',
      'Automated conflict resolution returning HTTP 409 Conflict with the highest-scoring alternative seat.',
      'Interactive 8-berth coach & seat map across A1, B1, and S1 showing live AVAILABLE, HELD, and BOOKED states.',
      'Sliding-window group seating optimizer acquiring multi-seat locks in ascending seatId order to avoid deadlocks.',
      'Verified with 8/8 passing JUnit 5 tests and a 1,000-thread concurrency stress test (0 duplicates).',
    ],
    tech: ['Java 17+', 'Spring Boot 3.3', 'Hibernate / JPA', 'MySQL / H2', 'REST API', 'Swagger UI'],
    screenshots: [
      {
        src: railsyncDashboard,
        caption: 'Home trains dashboard — live schedules, recommendations & search',
      },
      {
        src: railsyncSeatmap,
        caption: 'Interactive visual coach & seat map (Available, Held & Booked states)',
      },
      {
        src: railsyncStress,
        caption: 'Concurrency stress test — 1,000 simultaneous threads with 0 duplicates',
      },
    ],
  },
  {
    id: 'tailor-management',
    title: 'Tailor Management System',
    shortTitle: 'Tailor Management System',
    categoryLabel: 'WEB APP · PYTHON & FLASK',
    filterCategory: 'Full-Stack',
    year: '2026',
    repoName: 'hemanthrajkumarar2007/tailor-management-system',
    repoUrl: 'https://github.com/hemanthrajkumarar2007/tailor-management-system',
    summary:
      'A web-based tailoring shop management system built with Python, Flask, and SQLite that stores customer records alongside detailed shirt and pant measurements, designed for mobile and tablet shop use.',
    overview:
      'Helps local tailor shops replace paper ledgers with fast digital lookup and editing. Supports auto-generated customer/bill records, separate shirt and pant measurement profiles, instant search, and safe record deletion.',
    highlights: [
      'Customer management with contact details and auto-generated bill/customer records.',
      'Detailed shirt measurements (Length, Shoulder, Sleeve, Chest, Stomach, Hip, Collar) and pant measurements (Length, Waist, Hip, Thigh, Knee, Bottom, Fork).',
      'Instant search by bill number or phone number for quick counter lookup.',
      'Separate edit/update workflows and confirmed deletion for maintaining clean shop records.',
    ],
    tech: ['Python', 'Flask', 'SQLite', 'HTML5', 'CSS3', 'Jinja2'],
    screenshots: [
      {
        src: tailorSearch,
        caption: 'Instant customer search by bill number or phone number',
      },
      {
        src: tailorHome,
        caption: 'Home measurement intake form for shirt and pant profiles',
      },
    ],
  },
  {
    id: 'velora-ai',
    title: 'Velora AI – Telegram Assistant',
    shortTitle: 'Velora AI',
    categoryLabel: 'AI AGENT · WORKFLOW AUTOMATION',
    filterCategory: 'AI / Automation',
    year: '2026',
    repoName: 'hemanthrajkumarar2007/Velora-AI-Telegram-Assistant',
    repoUrl: 'https://github.com/hemanthrajkumarar2007/Velora-AI-Telegram-Assistant',
    summary:
      'An AI-powered Telegram productivity assistant built with n8n, LLMs via OpenRouter, OpenAI Speech-to-Text, and Google Workspace integrations to handle voice/text requests, tasks, calendar events, and emails.',
    overview:
      'Orchestrates conversational AI with real-world productivity APIs through a modular n8n workflow. Users interact naturally inside Telegram via text or voice notes to manage daily workflows from one unified chat interface.',
    highlights: [
      'Voice and text conversational interface powered by Telegram Bot API and OpenAI Speech-to-Text.',
      'LLM reasoning and response generation routed through OpenRouter with context-aware conversation memory.',
      'Direct Google Workspace integration across Google Calendar, Google Tasks, and Gmail.',
      'Modular n8n JSON workflow architecture supporting easy extension and OAuth-secured API calls.',
    ],
    tech: ['n8n', 'LLMs / OpenRouter', 'OpenAI STT', 'Telegram Bot API', 'Google Workspace'],
    screenshots: [
      {
        src: veloraWorkflow,
        caption: 'Modular n8n workflow orchestrating Telegram, OpenRouter LLM & Google APIs',
      },
      {
        src: veloraChat,
        caption: 'Conversational Telegram assistant interface',
      },
      {
        src: veloraTasks,
        caption: 'Automated task creation via natural language prompt',
      },
    ],
  },
  {
    id: 'flowcare-ai',
    title: 'FlowCare AI (BedFlow-AI)',
    shortTitle: 'FlowCare AI',
    categoryLabel: 'AI · OPERATIONS INTELLIGENCE',
    filterCategory: 'AI / Automation',
    year: '2026',
    repoName: 'hemanthrajkumarar2007/cypher-4.0-flowcare-ai',
    repoUrl: 'https://github.com/hemanthrajkumarar2007/cypher-4.0-flowcare-ai',
    summary:
      'Hospital Operations Intelligence & Bottleneck Resolution Agent built for the Cypher 2026 "The Blocked Bed" challenge. Detects cascading bottlenecks, traces root-cause causal links, ranks issues on a transparent 0–100 priority queue, and recommends human-reviewed actions.',
    overview:
      'Built on a fictional demonstration dataset (Sanjeevani Multispeciality Hospital) spanning 8 connected hospital data categories. Runs a FastAPI + Pydantic backend powering 10 React/TypeScript command-center views — strictly as operational decision support with zero autonomous clinical actions.',
    highlights: [
      'Executive Operations Overview tracking live telemetry: 89 total beds (86.5% occupancy), 9 blocked beds, 11 overdue diagnostics, 22 active bottlenecks (8 Critical), and 100% ICU occupancy.',
      'Operational Bottleneck Intelligence filtering across departments and priority levels with supporting telemetry evidence.',
      'Cross-domain Root-Cause Causal Links correlating discharge delays, lab latency, ER intake choke, and evening shift deficits with explicit operational uncertainty notes.',
      'Actionable Priority Queue using a transparent 0–100 formula (Urgency + Impact + Context Modifiers) paired with REC-xxx recommended steps and one-click task queueing.',
      'Simulated human-in-the-loop task review lifecycle with an immutable audit trail and 30 passing Pytest test cases.',
    ],
    tech: ['Python', 'FastAPI', 'Pydantic', 'React 18', 'TypeScript', 'Vite', 'Pytest'],
    screenshots: [
      {
        src: flowcareDashboard,
        caption: 'Executive Operations Overview — live bed telemetry, alerts & ward capacity',
      },
      {
        src: flowcareBottlenecks,
        caption: 'Operational Bottleneck Intelligence — 22 detected bottlenecks with evidence & filters',
      },
      {
        src: flowcarePriorityQueue,
        caption: 'Actionable Priority Queue & Recommendations — transparent 0–100 scoring & REC steps',
      },
      {
        src: flowcareCausalLinks,
        caption: 'Root-Cause Cross-Domain Causal Links — propagation path & uncertainty disclosures',
      },
    ],
  },
  {
    id: 'personal-finance-tracker',
    title: 'Personal Finance Tracker',
    shortTitle: 'Personal Finance Tracker',
    categoryLabel: 'PYTHON · DESKTOP UTILITY',
    filterCategory: 'Python / Apps',
    year: '2026',
    repoName: 'hemanthrajkumarar2007/personal-finance-tracker',
    repoUrl: 'https://github.com/hemanthrajkumarar2007/personal-finance-tracker',
    summary:
      'A desktop Personal Finance Tracker built with Python, Tkinter, CSV storage, and Matplotlib for logging categorized expenses, searching records, computing totals, exporting data, and visualizing spending with pie charts.',
    overview:
      'A clean local-first expense tracking utility requiring zero external database setup. Stores entries in CSV files and presents an approachable Tkinter GUI with instant filtering and visual spending breakdowns.',
    highlights: [
      'Add and delete expenses with date, category, amount, and optional notes stored locally in CSV.',
      'Search recorded expenses by date or category and view live cumulative totals.',
      'Interactive category breakdown visualization via Matplotlib pie charts.',
      'One-click CSV export for portable backup and spreadsheet analysis.',
    ],
    tech: ['Python', 'Tkinter', 'CSV', 'Matplotlib'],
    screenshots: [
      {
        src: financeTracker,
        caption: 'Tkinter desktop GUI with expense entry, search, totals, and CSV export',
      },
    ],
  },
];

export const FILTER_CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack',
  'AI / Automation',
  'Python / Apps',
];
