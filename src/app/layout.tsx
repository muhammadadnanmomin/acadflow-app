import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://acadflow.in'),
  title: {
    default: 'AcadFlow – ASRB–ICAR 2026 Exam Preparation Blog',
    template: '%s | AcadFlow – Exam Preparation',
  },
  description: 'Prepare for ASRB–ICAR CCE 2026 with structured study materials, syllabus explanations, exam updates, topic-wise notes, and practice questions in English.',
  keywords: ['ASRB', 'ICAR', 'CCE 2026', 'ASRB ICAR 2026', 'ASRB T-3 syllabus', 'ASRB T-4 syllabus', 'ASRB IT syllabus', 'ASRB Common Prelims', 'exam preparation'],
  authors: [{ name: 'AcadFlow', url: 'https://acadflow.in' }],
  creator: 'AcadFlow',
  publisher: 'AcadFlow',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://acadflow.in',
    siteName: 'AcadFlow – Exam Preparation Blog',
    title: 'AcadFlow – ASRB–ICAR 2026 Exam Preparation Blog',
    description: 'Prepare for ASRB–ICAR CCE 2026 with structured study materials, syllabus explanations, exam updates, topic-wise notes, and practice questions in English.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AcadFlow – ASRB–ICAR 2026 Exam Preparation Blog',
    description: 'Prepare for ASRB–ICAR CCE 2026 with structured study materials, syllabus explanations, exam updates, topic-wise notes, and practice questions in English.',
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
