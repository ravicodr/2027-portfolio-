export const profile = {
  first: 'Ravindra',
  last: 'JADHAV',
  role: 'Senior Full-Stack Developer',
  tagline:
    'I design and ship web products end to end: SaaS platforms, marketplaces and AI features, built on Node.js, NestJS and React/Next.js.',
  location: 'Navi Mumbai, India',
  phone: '+91 91378 20401',
  phoneHref: 'tel:+919137820401',
  whatsapp: 'https://wa.me/919137820401?text=Hi%20Ravindra%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20talk.',
  email: 'rjadha757@gmail.com',
  github: 'https://github.com/ravicodr',
  linkedin: 'https://www.linkedin.com/in/ravindra-jadhav-119732250',
};

export const stats = [
  { value: '6+', label: 'Years building' },
  { value: '5+', label: 'Years on MERN' },
  { value: '5', label: 'Key projects' },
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
      'A production peer-to-peer marketplace with dual payment gateways, real-time messaging, automated shipping and US sales tax.',
    highlights: [
      'PayPal PPCP pipeline (authorize, capture, payout) with webhook handling and idempotent payouts, plus Stripe',
      'Shippo (UPS/USPS) rates, labels and tracking, and TaxJar for state-accurate sales tax',
      'Real-time buyer and seller chat with Socket.io, offers and order management',
      'NestJS API and Next.js 14 frontend deployed on AWS EC2',
    ],
    stack: ['Next.js 14', 'React 18', 'NestJS', 'MySQL', 'TypeORM', 'Stripe', 'PayPal', 'Socket.io', 'TaxJar'],
    demo: 'https://httpdocs-plum.vercel.app',
    tone: 'teal',
  },
  {
    title: 'AI-Powered Enterprise ERP',
    kind: 'AI / Business software',
    blurb:
      'AI-native ERP for inventory, orders and analytics, with OpenAI-powered content generation and inventory forecasting.',
    highlights: [
      'JWT auth with role-based access for 50+ users',
      'Real-time analytics dashboards with automated stock alerts',
      'OpenAI GPT-3.5 for content generation and inventory forecasting',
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
      'An AI job board for software engineers in India, with a Gemini-driven interview prep agent, employer dashboards and video interviews.',
    highlights: [
      'Four-tier Razorpay payment integration for employers',
      'Google Gemini interview preparation agent',
      'Daily.co video interviews and an admin approval workflow',
    ],
    stack: ['Next.js', 'MongoDB', 'NextAuth', 'Razorpay', 'Daily.co', 'Cloudinary'],
    demo: 'https://devhire-india.vercel.app',
    tone: 'purple',
  },
  {
    title: 'AI Email Summarizer',
    kind: 'AI workflow',
    blurb:
      'A workflow tool that turns a crowded inbox into short summaries, categories and priority scores, stored in PostgreSQL and exportable to CSV.',
    highlights: [
      'Processes 12+ emails in under 20 seconds with GPT summaries, classification and priority scoring',
      'Re-summarize on demand, CSV export',
      'Express API with Drizzle ORM on Neon PostgreSQL',
    ],
    stack: ['React', 'TypeScript', 'Express', 'OpenAI', 'PostgreSQL', 'Drizzle'],
    demo: 'https://email-summarizer-workflow--bloodthrone9.replit.app',
    code: 'https://github.com/ravicodr/email-summarizer-workflow',
    tone: 'peach',
  },
  {
    title: 'Cevrilo GST Invoicing',
    kind: 'Business web app (PWA)',
    blurb:
      'A multi-company GST invoicing app for small businesses, with credit notes, part payments, UPI QR codes and CSV reports.',
    highlights: [
      'GST invoices with CGST, SGST and IGST, HSN/SAC codes and credit notes',
      'Per-business data isolation, CSRF protection and rate limiting',
      'Installable PWA with 8 CSV-exportable reports and an automated test suite',
    ],
    stack: ['Node.js', 'Express', 'JavaScript', 'PWA', 'JSON storage'],
    tone: 'orange',
  },
];

export const skills = [
  { group: 'Frontend', items: ['React', 'Next.js 14', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'Microservices', 'REST APIs', 'JWT / RBAC'] },
  { group: 'Data', items: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'Redis', 'pgvector'] },
  { group: 'AI', items: ['OpenAI GPT', 'Gemini', 'LangChain', 'AI agents', 'RAG', 'Prompt engineering'] },
  { group: 'Real-time & payments', items: ['Socket.io', 'BullMQ', 'WebSockets', 'Stripe', 'PayPal', 'Razorpay'] },
  { group: 'Cloud & tools', items: ['AWS (EC2, S3, RDS)', 'Azure', 'GCP', 'Docker', 'GitHub Actions', 'Python'] },
];

export const certification = 'Relevel Certified Full Stack Developer, MERN Stack (May 2023)';

export const experience = [
  {
    company: 'Seedfist Consultancy Services',
    role: 'Senior Full Stack Developer',
    place: 'US startup client (IWIYGI)',
    period: 'Jan 2026 – Sep 2026',
    points: [
      'Owned features end to end on a peer-to-peer marketplace across NestJS/TypeORM and a Next.js 14 frontend, working directly with US stakeholders',
      'Architected the PayPal PPCP pipeline (authorize, capture, payout) with webhooks across 8 event types and a buyer-confirmation-only payout redesign',
      'Built Shippo shipping (rates, labels, tracking, refunds) and TaxJar tax with an admin Tax Reports dashboard',
      'Built a blog/CMS module with an SEO Manager role, and owned the AWS EC2 deployment pipeline and architecture guide',
    ],
  },
  {
    company: 'Infine Ascents',
    role: 'Senior Full Stack Developer',
    place: 'Mumbai, India',
    period: 'Dec 2024 – Jan 2026',
    points: [
      'Built an AI-native ERP with OpenAI-powered agents for content generation, report summaries and inventory forecasting',
      'Architected a modular MERN backend with JWT and RBAC for 50+ concurrent users',
      'Cut API response times by 40% with MongoDB aggregation and indexing work, plus Redis caching',
      'Containerised with Docker and set up CI/CD for zero-downtime releases',
    ],
  },
  {
    company: 'Radical Management',
    role: 'Senior Full Stack Developer',
    place: 'Remote',
    period: 'Feb 2024 – Dec 2024',
    points: [
      'Architected the IWIYGI C2C marketplace from scratch with NestJS microservices and ACID-compliant MySQL workflows',
      'Integrated Stripe and PayPal with idempotent transaction handling and error reconciliation',
      'Built real-time chat with Socket.io, Shippo and TaxJar order flows, Redis caching and BullMQ background jobs',
    ],
  },
  {
    company: 'Site Genius',
    role: 'Full Stack Developer',
    place: 'Mumbai, India',
    period: 'Jul 2020 – Jan 2024',
    points: [
      'Built and scaled a MERN marketplace handling 100K+ daily API requests with sub-200ms responses',
      'Built a reusable React component library that improved UI responsiveness by about 45%',
      'Engineered payment systems processing $500K+ monthly with strong error handling and reconciliation',
    ],
  },
];
