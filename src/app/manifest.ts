import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Shouvik Das | UI/UX Architect & Full-Stack Developer',
    short_name: 'Shouvik Das',
    description: 'Official portfolio of Shouvik Das — UI/UX Architect, Full-Stack Developer & Digital Content Creator.',
    start_url: '/',
    display: 'standalone',
    background_color: '#050507',
    theme_color: '#09090b',
    icons: [
      {
        src: '/favicon.png?v=2',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/favicon.png?v=2',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
