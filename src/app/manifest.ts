import type { MetadataRoute } from 'next';
import { homePath, isActivityBookSite, siteName } from '@/lib/app-mode';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: isActivityBookSite ? 'Activity Book — Speakout, Academy Stars & Project' : 'SpeakLevel — English Speaking Assessment',
    short_name: siteName,
    description: isActivityBookSite ? 'Speaking activities and worksheets for Speakout, Academy Stars and Project.' : 'English placement and speaking assessment for language schools.',
    start_url: homePath,
    scope: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: '#060a13',
    theme_color: '#060a13',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
