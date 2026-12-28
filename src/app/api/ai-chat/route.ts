import { NextResponse } from 'next/server';
import { personalInfo, portfolioStats, projectsList, socialLinks, youtubeChannels } from '@/lib/realData';

const KNOWLEDGE_BASE = {
  name: personalInfo.name,
  role: personalInfo.role,
  bio: personalInfo.bio,
  email: personalInfo.email,
  github: 'https://github.com/Shouvikdasprojects',
  location: personalInfo.aboutDetails.location,
  skills: personalInfo.aboutDetails.skills,
  projects: projectsList.map((p) => ({
    title: p.title,
    description: p.description,
    techStack: p.techStack,
    demoUrl: p.demoUrl,
    githubUrl: 'githubUrl' in p ? p.githubUrl : undefined,
    featured: p.featured,
  })),
  socials: socialLinks.map((s) => ({
    name: s.name,
    username: s.username,
    url: s.url,
    followers: s.followers,
  })),
  youtube: youtubeChannels.map((y) => ({
    name: y.name,
    url: y.url,
    subscribers: y.subscribers,
    focus: y.focus,
  })),
};

function generateSmartAnswer(query: string): string {
  const q = query.toLowerCase();

  if (q.includes('codewa') || q.includes('whatsapp') || q.includes('baileys') || q.includes('api gateway') || q.includes('n8n')) {
    return `**CodeWA v1.0.1** is Shouvik's flagship self-hosted WhatsApp API Gateway!\n\n• **Stack:** NestJS 11, TypeScript 6, React 19, Baileys 7.2.4, Neon PostgreSQL, Socket.IO.\n• **Highlights:** 208 REST endpoints, 15-language dashboard, built-in anti-ban pacing & typing simulation, HMAC-SHA256 webhooks, 12 sandboxed plugins & n8n nodes.\n• **Links:** [Website](https://codewa-website.pages.dev) · [GitHub](https://github.com/Shouvikdasprojects/CodeWA) · [Case Study](/projects/codewa-v101)`;
  }

  if (q.includes('hire') || q.includes('contact') || q.includes('email') || q.includes('reach') || q.includes('work with') || q.includes('price')) {
    return `You can collaborate with or hire **Shouvik Das** directly:\n\n• **Email:** [${personalInfo.email}](mailto:${personalInfo.email})\n• **GitHub:** [Shouvikdasprojects](https://github.com/Shouvikdasprojects)\n• **Location:** ${personalInfo.aboutDetails.location}\n• **Form:** Send a message anytime on [/contact](/contact).`;
  }

  if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('react') || q.includes('next') || q.includes('node') || q.includes('mongo')) {
    return `Shouvik's core tech stack:\n\n• **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion, Three.js, HTML5/CSS3.\n• **Backend & APIs:** Node.js 22, NestJS 11, MongoDB, PostgreSQL (Neon), Supabase, Socket.IO, Baileys.\n• **Cloud & Automation:** Cloudflare Workers/Pages, Vercel, Render, n8n, Git/GitHub, Figma.`;
  }

  if (q.includes('project') || q.includes('app') || q.includes('work') || q.includes('build') || q.includes('7media') || q.includes('otaku')) {
    const list = projectsList
      .slice(0, 5)
      .map((p) => `• **${p.title}:** ${p.techStack.slice(0, 3).join(', ')}`)
      .join('\n');
    return `Shouvik has **${projectsList.length} real shipped projects**, including:\n\n${list}\n\nExplore all case studies at [/projects](/projects).`;
  }

  if (q.includes('youtube') || q.includes('anime') || q.includes('manga') || q.includes('channel') || q.includes('social')) {
    return `Shouvik runs **Anime Nation India** on Instagram (${portfolioStats.instagramAnimeNationFollowers} Instagram followers) and **${portfolioStats.youtubeChannelCount} YouTube channels** (${portfolioStats.youtubeSubscribersFormatted} YouTube subscribers): Shouvik Das Vlogs, Manga Explanations, Shouvik X Anime, Shouvik Senpai, and Anime Nation India.\n\nBrowse the ${portfolioStats.uniqueSocialProfileCount} unique social profiles and ${portfolioStats.youtubeChannelCount} channels at [/socials](/socials).`;
  }

  if (q.includes('resume') || q.includes('cv') || q.includes('experience') || q.includes('about')) {
    return `You can view Shouvik's interactive resume or download the PDF at [/resume](/resume), or read more on [/about](/about).`;
  }

  return `Hi! I'm Shouvik's AI assistant. Ask me about **CodeWA v1.0.1**, his **${projectsList.length} shipped projects**, **tech stack**, **YouTube channels**, or **how to hire him** at [${personalInfo.email}](mailto:${personalInfo.email}).`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }
    if (message.length > 1000) {
      return NextResponse.json({ error: 'Message is too long (max 1000 characters).' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && !apiKey.includes('your_')) {
      try {
        const systemInstruction = `You are the official AI assistant for Shouvik Das's portfolio website.
Use ONLY the factual knowledge base below (do not invent projects or fake numbers):
${JSON.stringify(KNOWLEDGE_BASE)}

Guidelines:
- Be concise (under 130 words), friendly, clear, and honest.
- Use simple markdown (**bold**, • bullets, [links](url)).
- Highlight CodeWA v1.0.1, 7MEDIA, Otaku Insider, Next.js 16, NestJS, and contact email ${personalInfo.email}.`;

        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemInstruction }] },
              contents: [{ role: 'user', parts: [{ text: message }] }],
              generationConfig: {
                maxOutputTokens: 320,
                temperature: 0.6,
              },
            }),
          },
        );

        if (geminiRes.ok) {
          const geminiData = await geminiRes.json();
          const reply = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (reply) {
            return NextResponse.json({ reply });
          }
        }
      } catch (err) {
        console.error('Gemini fallback triggered:', err);
      }
    }

    return NextResponse.json({ reply: generateSmartAnswer(message) });
  } catch (error) {
    console.error('AI chat error:', error);
    return NextResponse.json({ error: 'Failed to process message' }, { status: 500 });
  }
}
