/**
 * Portfolio projects catalogue.
 *
 * All initial entries are clearly marked `isDemo: true` demonstration concepts
 * featuring live interactive HTML/CSS interface previews instead of static renders.
 *
 * To add a real client project:
 *   1. Append an entry below with `isDemo: false`.
 *   2. Provide either `image` (imported from `src/assets/`) or a custom `previewType`.
 */
export const PROJECT_CATEGORIES = [
  'All',
  'Business Website',
  'AI Application',
  'Management Platform',
];

export const PROJECTS = [
  {
    id: 'corporate-web-presence',
    index: '01',
    slug: 'business-website-showcase',
    title: 'Modern Corporate Web Presence',
    category: 'Business Website',
    isDemo: true,
    demoLabel: 'Demonstration Concept',
    previewType: 'web',
    imageAlt:
      'Interactive demonstration preview of a minimal corporate business website interface',
    shortDescription:
      'Sharp editorial web architecture engineered for clarity, speed, and international brand credibility.',
    overview:
      'A live reference blueprint showing how Sanazora Labs approaches enterprise web presence: stark typography, disciplined whitespace, responsive navigation, and friction-free inquiry paths.',
    highlights: [
      'Responsive multi-page layout with crisp hierarchy',
      'Accessibility-first semantic structure and focus states',
      'Technical SEO metadata, sitemap, and Open Graph readiness',
      'Fast asset delivery and reduced-motion safe transitions',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Technical SEO'],
    liveUrl: '',
    caseStudyScope: 'UI/UX Concept & Frontend Architecture',
    status: 'Concept Blueprint',
  },
  {
    id: 'ai-workflow-application',
    index: '02',
    slug: 'ai-powered-application-concept',
    title: 'AI-Powered Workflow Application',
    category: 'AI Application',
    isDemo: true,
    demoLabel: 'Demonstration Concept',
    previewType: 'ai',
    imageAlt:
      'Interactive demonstration preview of an AI-powered workflow automation and assistant interface',
    shortDescription:
      'Calm orchestration UI connecting intelligent automation, structured prompts, and human review.',
    overview:
      'An interactive concept demonstrating how businesses can embed AI assistants and automated multi-step routing inside a transparent, dependable software interface.',
    highlights: [
      'Interactive multi-step automation pipeline visibility',
      'Conversational prompt interface built for review and control',
      'Clean webhook and AI API integration architecture',
      'Zero-clutter dark interface tailored for daily operation',
    ],
    technologies: ['React', 'AI APIs', 'Workflow Automation', 'Webhooks', 'REST'],
    liveUrl: '',
    caseStudyScope: 'Product Concept & Interface Architecture',
    status: 'Concept Blueprint',
  },
  {
    id: 'business-management-platform',
    index: '03',
    slug: 'business-management-platform-concept',
    title: 'Business Management Platform',
    category: 'Management Platform',
    isDemo: true,
    demoLabel: 'Demonstration Concept',
    previewType: 'platform',
    imageAlt:
      'Interactive demonstration preview of a unified business management and operations workspace',
    shortDescription:
      'Modular operations and CRM workspace unifying client records, milestones, and active workflows.',
    overview:
      'A structured software blueprint outlining custom operational tooling with clean tabular ledgers, modular navigation, status tracking, and API-ready frontend foundations.',
    highlights: [
      'Unified ledger for clients, active deliverables, and status',
      'Modular panel structure built for long-term extension',
      'Clean API-first data layer ready for backend integration',
      'Consistent keyboard and mobile-friendly responsiveness',
    ],
    technologies: ['React', 'Custom Software', 'CRM Architecture', 'REST APIs', 'Design System'],
    liveUrl: '',
    caseStudyScope: 'System Concept & UI Architecture',
    status: 'Concept Blueprint',
  },
];
