import type { Metadata } from 'next';
import './globals.css';
import Providers from '@/components/Providers';
import { profile } from '@/lib/data';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: '/' },
  openGraph: {
    title: site.title,
    description: site.shareDescription,
    url: '/',
    siteName: site.name,
    type: 'profile',
    firstName: 'Ravindra',
    lastName: 'Jadhav',
    images: [{ url: '/profile.jpg', alt: site.name }],
  },
  twitter: {
    card: 'summary',
    title: site.title,
    description: site.shareDescription,
    images: ['/profile.jpg'],
  },
};

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: 'Senior Full Stack Developer',
  url: `${site.url}/`,
  image: `${site.url}/profile.jpg`,
  address: { '@type': 'PostalAddress', addressLocality: 'Navi Mumbai', addressCountry: 'IN' },
  knowsAbout: ['Node.js', 'NestJS', 'React', 'Next.js', 'TypeScript', 'MongoDB', 'AWS', 'AI chatbots', 'LLM integration'],
  sameAs: [profile.linkedin, profile.github],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* apply the saved theme before the page is painted */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.add('light')}catch(e){}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
