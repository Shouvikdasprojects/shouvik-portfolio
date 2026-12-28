import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Shouvik Das | UI/UX Architect & Full-Stack Developer';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #050507 0%, #0b0d14 55%, #040406 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          padding: '60px 80px',
          fontFamily: 'sans-serif',
          position: 'relative',
          border: '3px solid rgba(228, 228, 231, 0.22)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-120px',
            right: '-80px',
            width: '420px',
            height: '420px',
            borderRadius: '50%',
            background: 'rgba(6, 182, 212, 0.16)',
            filter: 'blur(90px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-120px',
            left: '-60px',
            width: '380px',
            height: '380px',
            borderRadius: '50%',
            background: 'rgba(16, 185, 129, 0.14)',
            filter: 'blur(90px)',
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: '#18181b',
              border: '1px solid rgba(255,255,255,0.28)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#f4f4f5',
              fontSize: '18px',
              fontWeight: 900,
            }}
          >
            SD
          </div>
          <span
            style={{
              color: '#e4e4e7',
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '3px',
              textTransform: 'uppercase',
            }}
          >
            SHOUVIK DAS · PORTFOLIO
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h1
            style={{
              fontSize: '58px',
              fontWeight: 900,
              color: '#ffffff',
              lineHeight: 1.08,
              margin: 0,
            }}
          >
            UI/UX Architect &amp;
            <span
              style={{
                display: 'block',
                color: '#d4d4d8',
              }}
            >
              Full-Stack Developer
            </span>
          </h1>
          <p
            style={{
              fontSize: '23px',
              color: '#a1a1aa',
              maxWidth: '880px',
              lineHeight: 1.4,
              margin: 0,
            }}
          >
            Clean interfaces, fast web apps, REST APIs &amp; Edge Cloud tools. 25K+ IG followers (Anime Nation India) · 1,594 YT subscribers (5 channels).
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {['Next.js 16', 'NestJS 11', 'TypeScript', 'Edge Cloud'].map((tag) => (
            <div
              key={tag}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                padding: '10px 22px',
                borderRadius: '999px',
                color: '#f4f4f5',
                fontSize: '16px',
                fontWeight: 700,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
