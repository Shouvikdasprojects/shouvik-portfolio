import type { Metadata } from 'next';
import { Outfit, Fira_Code } from 'next/font/google';
import './globals.css';
import ConsoleGuard from '@/components/ui/ConsoleGuard';
import CommandPalette from '@/components/CommandPalette';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-outfit',
  display: 'swap',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-fira-code',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://shouvikdasportfolio.qzz.io'),
  title: {
    default: 'Shouvik Das | UI/UX Architect · Full-Stack Developer · Content Creator',
    template: '%s | Shouvik Das',
  },
  description: 'Official portfolio of Shouvik Das — UI/UX Architect, Full-Stack Developer, and Digital Content Creator from India. Building fast web apps, REST APIs, and automation tools with Next.js 16, NestJS & Edge Cloud. 25K+ Instagram followers (Anime Nation India) and 1,594 YouTube subscribers (5 channels).',
  keywords: [
    'Shouvik Das',
    'Shouvik Das portfolio',
    'Shouvik Das developer',
    'Shouvik Das India',
    'Shouvik Das GitHub',
    'UI UX Architect India',
    'Full-Stack Developer India',
    'Next.js 16 developer',
    'React 19 developer',
    'NestJS API developer',
    'TypeScript developer India',
    'Tailwind CSS Liquid Glass',
    'Cloudflare Workers developer',
    'Vercel developer India',
    'West Bengal web developer',
    'Freelance Next.js developer',
    'Digital content creator India',
    'Anime Nation India',
    'YouTube anime creator India',
    'Manga explanations YouTube',
  ],
  authors: [{ name: 'Shouvik Das', url: 'https://shouvikdasportfolio.qzz.io' }],
  creator: 'Shouvik Das',
  publisher: 'Shouvik Das',
  category: 'Portfolio, Software Engineering, Design',
  icons: {
    icon: '/favicon.png?v=2',
    shortcut: '/favicon.png?v=2',
    apple: '/favicon.png?v=2',
  },
  openGraph: {
    title: 'Shouvik Das | UI/UX Architect · Full-Stack Developer · Content Creator',
    description: 'Clean interfaces, fast web apps, REST APIs & Edge Cloud tools by Shouvik Das. 25K+ Instagram followers (Anime Nation India) · 1,594 YouTube subscribers (5 channels).',
    url: 'https://shouvikdasportfolio.qzz.io',
    siteName: 'Shouvik Das',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shouvik Das | UI/UX Architect · Full-Stack Developer',
    description: 'UI/UX Architecture, Next.js 16, NestJS & Edge Cloud. Open to selected freelance projects.',
    creator: '@shouvikdas155',
    site: '@shouvikdas155',
  },
  verification: {
    google: 'wlSD6-PTK-u0iUrOjISyX4u0xX3PQMMXllSrNZ_vVEs',
  },
  alternates: {
    canonical: 'https://shouvikdasportfolio.qzz.io',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

import ScrollProgress from '@/components/ScrollProgress';
import LiquidBackground from '@/components/ui/LiquidBackground';
import AIAssistant from '@/components/AIAssistant';
import BookingModal from '@/components/BookingModal';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  // Advanced Google Sitelinks Search Schema + FAQ + Local Person
  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://shouvikdasportfolio.qzz.io/#website",
        "url": "https://shouvikdasportfolio.qzz.io/",
        "name": "Shouvik Das",
        "description": "Official portfolio of Shouvik Das — UI/UX Architecture, Full-Stack & API development, and digital content creation.",
        "publisher": { "@id": "https://shouvikdasportfolio.qzz.io/#person" },
        "potentialAction": [{
          "@type": "SearchAction",
          "target": { "@type": "EntryPoint", "urlTemplate": "https://shouvikdasportfolio.qzz.io/search?query={search_term_string}" },
          "query-input": "required name=search_term_string"
        }],
        "inLanguage": "en-US"
      },
      {
        "@type": "Person",
        "@id": "https://shouvikdasportfolio.qzz.io/#person",
        "name": "Shouvik Das",
        "givenName": "Shouvik",
        "familyName": "Das",
        "image": "https://shouvikdasportfolio.qzz.io/assets/shouvik.webp",
        "description": "India-based UI/UX Architect, Full-Stack Developer, and digital content creator. 25K+ Instagram followers (Anime Nation India) and 1,594 YouTube subscribers (5 channels).",
        "url": "https://shouvikdasportfolio.qzz.io",
        "email": "shouvikdaswork@gmail.com",
        "jobTitle": "UI/UX Architect & Full-Stack Developer",
        "worksFor": { "@type": "Organization", "name": "Independent / Freelance" },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "West Bengal",
          "addressCountry": "IN"
        },
        "sameAs": [
          "https://github.com/Shouvikdasprojects",
          "https://x.com/shouvikdas155",
          "https://www.instagram.com/shouvik_das_official",
          "https://www.instagram.com/animenationindia",
          "https://www.facebook.com/share/1EWixcZYDr/",
          "https://www.youtube.com/@shouvikdasvlogss",
          "https://heylink.me/ShouvikDas/"
        ],
        "knowsAbout": [
          "Next.js 16", "React 19", "NestJS 11", "TypeScript", "Tailwind CSS",
          "UI/UX Architecture", "REST APIs", "PostgreSQL", "Supabase", "MongoDB",
          "Cloudflare Workers", "Vercel", "Digital Content Creation", "Video Editing"
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Who is Shouvik Das and what does he specialize in?",
            "acceptedAnswer": { "@type": "Answer", "text": "Shouvik Das is a UI/UX Architect, Full-Stack Developer, and digital content creator from West Bengal, India. He specializes in Next.js 16, React 19, NestJS 11, REST APIs, and clean responsive design systems." }
          },
          {
            "@type": "Question",
            "name": "Is Shouvik Das available for freelance projects?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes — Shouvik Das is open to selected freelance projects. Contact directly via shouvikdaswork@gmail.com or https://shouvikdasportfolio.qzz.io/contact." }
          },
          {
            "@type": "Question",
            "name": "What tech stack does Shouvik Das use?",
            "acceptedAnswer": { "@type": "Answer", "text": "Primary stack includes Next.js 16, React 19, TypeScript, NestJS 11, Tailwind CSS v4, Framer Motion, PostgreSQL (Neon), Supabase, MongoDB, Drizzle ORM, Cloudflare Workers/Pages, and Vercel." }
          }
        ]
      }
    ]
  };

  return (
    <html lang="en" className={`${outfit.variable} ${firaCode.variable} scroll-smooth`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Prevent theme flash on load */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var m=localStorage.getItem('shouvik_color_mode');document.documentElement.setAttribute('data-mode',(m==='light'||m==='dark')?m:'dark');var b=localStorage.getItem('shouvik_bubbles');document.documentElement.setAttribute('data-bubbles',b==='off'?'off':'on');var t=localStorage.getItem('shouvik_cyber_theme');document.documentElement.setAttribute('data-theme',t||'obsidian-black');}catch(e){}})();`,
          }}
        />
        {/* Rich Schema JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
      </head>
      <body className="antialiased font-sans">
        {/* Global scroll progress bar */}
        <ScrollProgress />

        {/* Pure CSS Liquid Glass shifting gradient shapes (no WebGL) */}
        <LiquidBackground />

        {/* Intercepts and silences third-party deprecations */}
        <ConsoleGuard />

        {/* Global Search (⌘K) */}
        <CommandPalette />

        {/* 1-Click Meeting / Discovery Call Booking Modal */}
        <BookingModal />

        {/* AI Portfolio Assistant */}
        <AIAssistant />

        {/* Main layout contents */}
        {children}
      </body>
    </html>
  );
}
