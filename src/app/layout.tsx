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
    default: 'Shouvik Das | UI/UX Architect · Web3D Developer · Anime Content Creator',
    template: '%s | Shouvik Das',
  },
  description: 'Official portfolio of Shouvik Das — UI/UX Architect & Full-Stack Developer from India. Building fast web apps, REST APIs, and digital content. 25K+ Instagram followers (Anime Nation India) and 1,594 YouTube subscribers (5 channels).',
  keywords: [
    // Core Identity
    'Shouvik Das', 'Shouvik Das portfolio', 'Shouvik Das developer', 'Shouvik Das India',
    'Shouvik Das Web3D', 'Shouvik Das anime', 'Shouvik Das Next.js',
    // Roles
    'UI UX Architect India', 'Web3D Developer India', 'Spatial web developer', 
    'Three.js developer India', 'Next.js developer West Bengal',
    'React developer India', 'Frontend developer India', 'Creative developer portfolio',
    // Technologies
    'Next.js 16 portfolio', 'Three.js portfolio', 'React Three Fiber developer',
    'Tailwind CSS developer', 'TypeScript developer India', 'Framer Motion developer',
    'Supabase developer', 'Cloudflare Workers developer',
    // Content Creator
    'Anime content creator India', 'Anime Nation India', 'YouTube anime channel India',
    'Manga explanation YouTube', 'Anime Nation India Instagram',
    // Projects
    'Otaku Insider anime app', 'AniSpectra', 'ANI Media Online', 'AniOtakuMedia',
    'anime tracking platform', 'anime watchlist app Next.js',
    // Portfolio type
    '3D portfolio website', 'immersive portfolio', 'interactive portfolio India',
    'WebGL portfolio', 'glassmorphism portfolio', 'anime developer portfolio',
    // Hire
    'hire UI UX designer India', 'hire web developer West Bengal India',
    'freelance Next.js developer', 'freelance Three.js developer',
  ],
  authors: [{ name: 'Shouvik Das', url: 'https://shouvikdasportfolio.qzz.io' }],
  creator: 'Shouvik Das',
  publisher: 'Shouvik Das',
  category: 'Portfolio, Technology, Design',
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    title: 'Shouvik Das | UI/UX Architect · Web3D Developer · Anime Creator',
    description: 'Shouvik Das designs clean interfaces and builds fast web apps & APIs with Next.js 16, NestJS & Edge Cloud. 25K+ Instagram followers (Anime Nation India) and 1,594 YouTube subscribers (5 channels).',
    url: 'https://shouvikdasportfolio.qzz.io',
    siteName: 'Shouvik Das',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shouvik Das | UI/UX Architect · Full-Stack & API Builder',
    description: 'Portfolio of Shouvik Das — UI/UX Architecture, Next.js 16, NestJS & Edge Cloud. Open to selected freelance projects.',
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
        "description": "India's premier 3D portfolio — UI/UX Architecture, Spatial Web3D Development, and anime content creation by Shouvik Das.",
        "publisher": { "@id": "https://shouvikdasportfolio.qzz.io/#person" },
        "potentialAction": [{
          "@type": "SearchAction",
          "target": { "@type": "EntryPoint", "urlTemplate": "https://shouvikdasportfolio.qzz.io/articles?q={search_term_string}" },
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
        "description": "India-based UI/UX Architect, Full-Stack Developer, and content creator. 25K+ Instagram followers (Anime Nation India) and 1,594 YouTube subscribers (5 channels).",
        "url": "https://shouvikdasportfolio.qzz.io",
        "email": "shouvikdaswork@gmail.com",
        "jobTitle": "UI/UX Architect & Spatial Web3D Developer",
        "worksFor": { "@type": "Organization", "name": "Freelance / Self-Employed" },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "West Bengal",
          "addressCountry": "IN"
        },
        "sameAs": [
          "https://www.instagram.com/shouvik_das_official",
          "https://x.com/shouvikdas155",
          "https://www.facebook.com/share/1EWixcZYDr/",
          "https://heylink.me/ShouvikDas/",
          "https://www.youtube.com/@shouvikdasvlogss",
          "https://www.instagram.com/animenationindia"
        ],
        "knowsAbout": [
          "Three.js", "React Three Fiber", "Next.js 16", "UI/UX Architecture",
          "Tailwind CSS", "Spatial Web Development", "Anime Content Creation",
          "Video Editing", "Cinematography", "TypeScript", "Supabase"
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What does Shouvik Das specialize in?",
            "acceptedAnswer": { "@type": "Answer", "text": "Shouvik Das specializes in UI/UX Architecture, Spatial Web3D Development using Three.js and React Three Fiber, and anime/digital content creation across YouTube and Instagram." }
          },
          {
            "@type": "Question",
            "name": "Is Shouvik Das available for hire?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes! Shouvik Das is available for Web3D contracts, UI/UX design collaborations, Next.js frontend projects, and creative digital media productions. Contact via shouvikdaswork@gmail.com." }
          },
          {
            "@type": "Question",
            "name": "What tech stack does Shouvik Das use?",
            "acceptedAnswer": { "@type": "Answer", "text": "Primary stack includes Next.js 16, React 19, Three.js, React Three Fiber, TypeScript, Tailwind CSS, Framer Motion, Supabase, MongoDB, Cloudflare Workers, and Drizzle ORM." }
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
