import type { Metadata } from 'next';
import './globals.css';
import Providers from '@/components/Providers';

export const metadata: Metadata = {
  title: 'Ravindra Jadhav | Senior Full-Stack Developer',
  description:
    'Portfolio of Ravindra Jadhav, a senior full-stack developer (Node.js, NestJS, React/Next.js) building SaaS platforms, marketplaces and AI features.',
  keywords: 'Full Stack Developer, MERN Stack, NestJS, Next.js, Node.js, React, AI, Portfolio',
  authors: [{ name: 'Ravindra Jadhav' }],
  openGraph: {
    title: 'Ravindra Jadhav | Senior Full-Stack Developer',
    description: 'SaaS platforms, marketplaces and AI features, built end to end.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
