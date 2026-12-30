export const profile = {
  first: 'Ravindra',
  last: 'JADHAV',
  role: 'Senior Full-Stack Developer',
  tagline:
    'I design and ship web products end to end: SaaS platforms, marketplaces and AI features, built on Node.js, NestJS and React/Next.js.',
  location: 'Navi Mumbai, India',
  phone: '+91 99809 24267',
  phoneHref: 'tel:+919980924267',
  email: 'rjadha757@gmail.com',
  github: 'https://github.com/ravicodr',
  linkedin: 'https://www.linkedin.com/in/ravindra-jadhav-119732250',
};

export const stats = [
  { value: '6+', label: 'Years building' },
  { value: '5+', label: 'Years on MERN' },
  { value: '4', label: 'Live products' },
];

export interface Project {
  title: string;
  kind: string;
  blurb: string;
  highlights: string[];
  stack: string[];
  demo?: string;
  code?: string;
  tone: 'peach' | 'teal' | 'orange' | 'purple';
}

export const projects: Project[] = [
  {
    title: 'IWIYGI Marketplace',
    kind: 'Marketplace platform',
    blurb:
      'A production buyer-seller marketplace with two payment gateways, automated tax, live shipping rates, map-based listings and real-time chat.',
    highlights: [
      'Stripe and PayPal checkout, including PayPal authorize, capture and payout flows',
      'TaxJar for tax compliance and Shippo for live shipping rates',
      'Google Maps listings and Socket.io messaging between buyers and sellers',
      'Next.js frontend on Vercel, NestJS API on Railway',
    ],
    stack: ['Next.js', 'NestJS', 'TypeScript', 'MySQL', 'TypeORM', 'Stripe', 'PayPal', 'Socket.io'],
    demo: 'https://httpdocs-plum.vercel.app',
    tone: 'teal',
  },
  {
    title: 'AI-Powered Enterprise ERP',
    kind: 'AI / Business software',
    blurb:
      'ERP for inventory, orders and analytics, with AI help for product descriptions, demand forecasting and plain-language business questions.',
    highlights: [
      'Role-based access with JWT auth',
      'Analytics dashboard with automated stock alerts',
      'OpenAI-driven descriptions and forecasting assistance',
    ],
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'OpenAI', 'Tailwind CSS', 'Recharts'],
    demo: 'https://enterprise-erp-business-management-seven.vercel.app/',
    code: 'https://github.com/ravicodr/Enterprise-ERP-Business-Management-System',
    tone: 'orange',
  },
  {
    title: 'DevHire India',
    kind: 'AI job board',
    blurb:
      'A niche job board for MERN and JavaScript developers with AI interview prep, live video interviews and employer dashboards.',
    highlights: [
      'Razorpay subscription tiers for employers',
      'Google Generative AI for interview preparation',
      'Daily.co video interviews, admin approval workflow',
    ],
    stack: ['Next.js', 'MongoDB', 'NextAuth', 'Razorpay', 'Daily.co', 'Cloudinary'],
    demo: 'https://devhire-india.vercel.app',
    tone: 'purple',
  },
  {
    title: 'AI Email Summarizer',
    kind: 'AI workflow',
    blurb:
      'Turns a crowded inbox into short summaries, categories and keywords, stored in PostgreSQL and exportable to CSV.',
    highlights: [
      'LLM summaries, automatic categories and keyword extraction',
      'Re-summarize on demand, CSV export',
      'Express API with Drizzle ORM on Neon PostgreSQL',
    ],
    stack: ['React', 'TypeScript', 'Express', 'OpenAI', 'PostgreSQL', 'Drizzle'],
    demo: 'https://email-summarizer-workflow--bloodthrone9.replit.app',
    code: 'https://github.com/ravicodr/email-summarizer-workflow',
    tone: 'peach',
  },
];

export const skills = [
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'REST APIs', 'Socket.io', 'JWT / RBAC'] },
  { group: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'TypeORM', 'Mongoose'] },
  { group: 'AI', items: ['OpenAI', 'Gemini', 'LangChain', 'RAG', 'pgvector'] },
  { group: 'Payments & APIs', items: ['Stripe', 'PayPal', 'Razorpay', 'Shippo', 'TaxJar'] },
  { group: 'Cloud & tools', items: ['AWS (EC2, S3, RDS)', 'Docker', 'GitHub Actions', 'Git', 'Postman'] },
];

export const experience = [
  {
    company: 'Infine Ascents',
    role: 'Software Developer',
    place: 'Mumbai, India',
    period: 'Dec 2024 – Present',
    points: [
      'Built a full ERP system for a client, with JWT auth and role-based access for 50+ users',
      'Faster MongoDB queries through aggregation and indexing work',
      'Containerised the app with Docker to shorten deployments',
    ],
  },
  {
    company: 'Maptek Software',
    role: 'Software Developer and Technical Mentor',
    place: 'Mumbai, India',
    period: 'Feb 2024 – Mar 2024',
    points: [
      'Contributed to a CRM application used by 200+ concurrent users',
      'Mentored junior developers and set up a reusable component library',
    ],
  },
  {
    company: 'Site Genius',
    role: 'Software Developer',
    place: 'Mumbai, India',
    period: 'Jan 2022 – Jan 2024',
    points: [
      'Built a multi-country e-commerce platform with Stripe and PayPal',
      'Designed REST APIs and dynamic React components',
      'Implemented authentication flows and cart improvements',
    ],
  },
];
