import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Shaan Belchada — Official',
    short_name: 'Shaan Belchada',
    description:
      '14-year-old singer-songwriter, composer & multi-instrumentalist from Bengaluru. Alternative rock × jazz × progressive metal.',
    start_url: '/',
    display: 'standalone',
    background_color: '#07060d',
    theme_color: '#07060d',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
