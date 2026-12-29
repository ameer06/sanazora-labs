import serviceWebImg from '../assets/service-web.jpg';
import serviceSoftwareImg from '../assets/service-software.jpg';
import serviceAiImg from '../assets/service-ai.jpg';
import serviceDesignImg from '../assets/service-design.jpg';
import serviceGrowthImg from '../assets/service-growth.jpg';

export const SERVICES = [
  {
    id: 'web-development',
    title: 'Web Development',
    shortTitle: 'Web Development',
    icon: 'Globe',
    image: serviceWebImg,
    imageAlt:
      'Over-the-shoulder studio view of a developer building a responsive desktop and mobile website layout on a laptop and widescreen monitor',
    tagline: 'Fast, responsive websites engineered to convert and scale.',
    shortDescription:
      'Modern business websites, landing pages, e-commerce stores, and custom web applications crafted for performance and clarity.',
    detailedDescription:
      'We design and build web experiences with clean architecture, responsive layouts, and strong technical foundations. Whether establishing a refined corporate presence or launching a custom web application, every interface is built for accessibility, speed, and long-term maintainability.',
    deliverables: [
      'Business websites',
      'Landing pages',
      'E-commerce websites',
      'Custom web applications',
    ],
    technologies: ['React', 'Vite', 'JavaScript', 'Tailwind CSS', 'REST APIs'],
    featuredOnHome: true,
    ctaLabel: 'Discuss a Web Project',
  },
  {
    id: 'software-development',
    title: 'Software Development',
    shortTitle: 'Software Development',
    icon: 'Cpu',
    image: serviceSoftwareImg,
    imageAlt:
      'Close-up dark studio photograph of a software engineer coding across dual monitors with a minimalist mechanical keyboard',
    tagline: 'Tailored software systems built around real business workflows.',
    shortDescription:
      'Custom business software, CRM solutions, management platforms, and reliable API integrations designed for operational efficiency.',
    detailedDescription:
      'Off-the-shelf tools rarely fit every process. We engineer custom software tailored to how your team actually operates, from internal management systems and CRM workflows to seamless integrations that unify your existing tools.',
    deliverables: [
      'Custom business software',
      'CRM solutions',
      'Management systems',
      'API development and integrations',
    ],
    technologies: ['Full-Stack Web', 'Node.js', 'SQL / NoSQL', 'REST APIs', 'Cloud Deployment'],
    featuredOnHome: true,
    ctaLabel: 'Plan Your Software',
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    shortTitle: 'AI & Automation',
    icon: 'Sparkles',
    image: serviceAiImg,
    imageAlt:
      'Over-the-shoulder studio shot of a technologist designing an automated AI workflow node graph and assistant interface on a widescreen display',
    tagline: 'Intelligent automation that removes friction from everyday work.',
    shortDescription:
      'AI chatbot integration, business workflow automation, AI-powered applications, and practical intelligent business solutions.',
    detailedDescription:
      'We apply AI where it delivers tangible value, connecting modern language models and automated pipelines directly into your products and operations. Our focus is dependable, human-centred automation that saves time and improves customer responsiveness.',
    deliverables: [
      'AI chatbot integration',
      'Business workflow automation',
      'AI-powered applications',
      'Intelligent business solutions',
    ],
    technologies: ['AI APIs', 'Workflow Automation', 'Webhooks', 'Conversational UI', 'Python / JS'],
    featuredOnHome: true,
    ctaLabel: 'Explore AI Solutions',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX & Creative Design',
    shortTitle: 'UI/UX & Design',
    icon: 'Layers',
    image: serviceDesignImg,
    imageAlt:
      'Close-up studio view of a designer using a stylus on a digital tablet to refine mobile UI wireframes and component layouts',
    tagline: 'Purposeful interfaces and cohesive visual systems that earn trust.',
    shortDescription:
      'Website UI/UX design, brand identity and logo systems, graphic design, and polished social media creatives.',
    detailedDescription:
      'Great technology feels effortless. We combine structured user-experience thinking with refined visual direction so your brand communicates clearly across websites, digital products, and marketing channels.',
    deliverables: [
      'Website UI/UX',
      'Branding and logo design',
      'Graphic design',
      'Social media creatives',
    ],
    technologies: ['Design Systems', 'Wireframing', 'Responsive UI', 'Brand Guidelines', 'Prototyping'],
    featuredOnHome: true,
    ctaLabel: 'Start a Design Brief',
  },
  {
    id: 'digital-growth',
    title: 'Digital Growth',
    shortTitle: 'Digital Growth',
    icon: 'TrendingUp',
    image: serviceGrowthImg,
    imageAlt:
      'Over-the-shoulder studio shot of a strategist analysing SEO rankings and organic traffic charts on a laptop',
    tagline: 'Strengthening visibility, speed, and reach across digital channels.',
    shortDescription:
      'Search engine optimisation, website performance optimisation, digital presence improvement, and structured digital marketing solutions.',
    detailedDescription:
      'Launching a product is only the first step. We help businesses strengthen discoverability and polish their digital footprint through technical SEO fundamentals, site-speed improvements, and clear conversion-focused presentation.',
    deliverables: [
      'Search engine optimisation',
      'Website optimisation',
      'Digital presence improvement',
      'Digital marketing solutions',
    ],
    technologies: ['Technical SEO', 'Semantic HTML', 'Core Web Vitals', 'Open Graph', 'Analytics Ready'],
    featuredOnHome: false,
    ctaLabel: 'Improve Your Presence',
  },
];

export const HOME_FEATURED_SERVICES = SERVICES.filter((s) => s.featuredOnHome);

export const STARTER_PLAN = {
  eyebrow: 'Starter Plan',
  badge: 'Dynamic & Responsive',
  title: 'Dynamic Responsive Website',
  description:
    'A modern, mobile-friendly website built for small businesses ready to go online fast without high upfront cost.',
  priceLabel: 'Monthly Plan',
  price: '₹499',
  billingCycle: '/ month',
  billingNote: '₹499 for one month. Transparent monthly pricing.',
  features: [
    'Dynamic, easy-to-update pages',
    'Mobile & tablet responsive design',
    'Clean modern UI & fast load speed',
    'SEO-ready page structure',
    'WhatsApp & email enquiry integration',
    'Direct support from Sanazora Labs',
  ],
  serviceOption: 'Dynamic Responsive Website (₹499/mo)',
  budgetOption: '₹499 for one month',
  ctaLabel: 'Start at ₹499 / Month',
};
