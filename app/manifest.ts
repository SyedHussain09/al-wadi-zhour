import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'AL WADI ZHOUR',
    short_name: 'AL WADI ZHOUR',
    description: 'Workforce consultancy and travel enquiry support across the UAE.',
    start_url: '/en',
    display: 'standalone',
    background_color: '#FBF8F1',
    theme_color: '#FBF8F1',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
