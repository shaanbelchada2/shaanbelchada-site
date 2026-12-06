import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Shaan Belchada — Official',
    short_name: 'Shaan Belchada',
    description:
      'Singer-songwriter, IFP award-winning composer & multi-instrumentalist redefining alternative metal out of India with smooth vocals, jazz piano & heavy 8-string guitar.',
    start_url: '/',
    display: 'standalone',
    background_color: '#07060d',
    theme_color: '#7c3aed',
    icons: [
      { src: '/icon-192.png?v=purple', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png?v=purple', sizes: '512x512', type: 'image/png' },
      { src: '/icon-512.png?v=purple', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
