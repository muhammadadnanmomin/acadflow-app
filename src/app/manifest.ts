import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'AcadFlow – Exam Preparation Blog',
    short_name: 'AcadFlow',
    description: 'ASRB–ICAR CCE 2026 preparation resources in English',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#10243A',
    icons: [
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
