import fs from 'fs';
import path from 'path';

export interface StudyProduct {
  slug: string;
  title: string;
  brand: string;
  priceInr: number;
  priceDisplay: string;
  productType: string;
  formatBadge: string;
  shortDescription: string;
  description: string;
  coverImagePath: string;
  coverImageAlt: string;
  whatsIncluded: string[];
  whoShouldBuy: string[];
  deliveryInfo: string;
  disclaimer: string;
  faqs: { question: string; answer: string }[];
  seo: {
    title: string;
    description: string;
  };
}

export const GENERAL_AGRICULTURE_COVER_PATH = '/images/asrb-icar-general-agriculture-cover.png';
export const GENERAL_AGRICULTURE_PREVIEW_PDF_PATH = '/previews/asrb-icar-general-agriculture-50-page-preview.pdf';

export const generalAgricultureProduct: StudyProduct = {
  slug: 'asrb-icar-general-agriculture-notes',
  title: 'ASRB–ICAR CCE 2026 – General Agriculture Complete Notes',
  brand: 'AcadFlow',
  priceInr: 99,
  priceDisplay: '₹99',
  productType: 'Digital PDF study material',
  formatBadge: 'PDF',
  shortDescription: 'ASRB–ICAR 2026 General Agriculture Notes PDF',
  description:
    'Prepare for ASRB–ICAR CCE 2026 with structured and exam-oriented General Agriculture notes.',
  coverImagePath: GENERAL_AGRICULTURE_COVER_PATH,
  coverImageAlt:
    'ASRB–ICAR CCE 2026 – General Agriculture Complete Notes PDF cover by AcadFlow',
  whatsIncluded: [
    'Topic-wise General Agriculture notes.',
    'Important agricultural concepts and definitions.',
    'Key facts and revision material.',
    'Important agricultural organisations and terminology.',
    'Downloadable PDF for convenient self-study.',
  ],
  whoShouldBuy: [
    'ASRB–ICAR CCE 2026 aspirants preparing for Technical Assistant (T-3) and Senior Technical Assistant (T-4) Paper I.',
    'Candidates from Information Technology and other non-agriculture backgrounds who want structured General Agriculture notes in clear English.',
    'Self-study learners looking for concise topic-wise concepts, agricultural organisations, and key facts in one portable PDF.',
  ],
  deliveryInfo:
    'Instant digital delivery as a downloadable PDF via Topmate immediately after completing your purchase.',
  disclaimer:
    'This is independently prepared educational material. It is not affiliated with or endorsed by ASRB, ICAR or any government organisation.',
  faqs: [
    {
      question: 'What format is this study material delivered in?',
      answer:
        'This is a digital PDF study material designed for convenient reading on laptops, tablets, and mobile devices, or for personal printing.',
    },
    {
      question: 'How will I receive the PDF after payment?',
      answer:
        'Clicking "Buy Now – ₹99" takes you to our checkout page on Topmate. Once your purchase is confirmed on Topmate, you receive instant digital access to download the PDF.',
    },
    {
      question: 'What language are the notes written in?',
      answer:
        'The notes are written in clear, beginner-friendly English so candidates from any academic background can follow agricultural concepts easily.',
    },
    {
      question: 'Which exam stage do these notes cover?',
      answer:
        'These notes focus on the General Agriculture section of Paper I (Common Preliminary Examination) for ASRB–ICAR CCE 2026.',
    },
    {
      question: 'Is this an official ASRB or ICAR publication?',
      answer:
        'No. This is independently prepared educational material by AcadFlow and is not affiliated with or endorsed by ASRB, ICAR, or any government organisation.',
    },
  ],
  seo: {
    title: 'ASRB–ICAR CCE 2026 General Agriculture Notes PDF | AcadFlow',
    description:
      'Get exam-oriented General Agriculture notes for ASRB–ICAR CCE 2026. Download structured study material from AcadFlow.',
  },
};

export const studyProducts: StudyProduct[] = [generalAgricultureProduct];

export function hasProductCoverImage(publicRelativePath: string): boolean {
  const cleanPath = publicRelativePath.replace(/^\/+/, '');
  const fullPath = path.join(process.cwd(), 'public', cleanPath);
  return fs.existsSync(fullPath);
}

export function hasProductPreviewPdf(
  publicRelativePath: string = GENERAL_AGRICULTURE_PREVIEW_PDF_PATH
): boolean {
  const cleanPath = publicRelativePath.replace(/^\/+/, '');
  const fullPath = path.join(process.cwd(), 'public', cleanPath);
  return fs.existsSync(fullPath);
}

export function getTopmateCheckoutUrl(rawUrl?: string): string | null {
  const value = (rawUrl ?? process.env.NEXT_PUBLIC_TOPMATE_GENERAL_AGRICULTURE_URL ?? '').trim();
  if (!value) return null;
  try {
    const parsed = new URL(value);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

