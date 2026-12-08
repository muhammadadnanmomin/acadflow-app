import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import BuyNowButton from '@/components/BuyNowButton';
import { siteConfig } from '@/lib/config';
import { generateBreadcrumbJsonLd } from '@/lib/seo';
import {
  generalAgricultureProduct as product,
  getTopmateCheckoutUrl,
  hasProductCoverImage,
} from '@/lib/products';

const pagePath = `/resources/${product.slug}`;
const pageUrl = `${siteConfig.url}${pagePath}`;

export async function generateMetadata(): Promise<Metadata> {
  const coverExists = hasProductCoverImage(product.coverImagePath);

  return {
    title: {
      absolute: product.seo.title,
    },
    description: product.seo.description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: product.seo.title,
      description: product.seo.description,
      url: pageUrl,
      siteName: siteConfig.name,
      type: 'website',
      locale: 'en_IN',
      ...(coverExists
        ? {
            images: [
              {
                url: product.coverImagePath,
                alt: product.coverImageAlt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: coverExists ? 'summary_large_image' : 'summary',
      title: product.seo.title,
      description: product.seo.description,
      ...(coverExists ? { images: [product.coverImagePath] } : {}),
    },
  };
}

export default function GeneralAgricultureNotesPage() {
  const coverExists = hasProductCoverImage(product.coverImagePath);
  const checkoutUrl = getTopmateCheckoutUrl();

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: 'Home', url: siteConfig.url },
    { name: 'Study Resources', url: `${siteConfig.url}/resources` },
    { name: product.title, url: pageUrl },
  ]);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    ...(coverExists ? { image: `${siteConfig.url}${product.coverImagePath}` } : {}),
    offers: {
      '@type': 'Offer',
      url: pageUrl,
      priceCurrency: 'INR',
      price: String(product.priceInr),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="bg-[#FAF8F2] min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          {/* Breadcrumbs */}
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: 'Study Resources', href: '/resources' },
                { label: product.title },
              ]}
            />
          </div>

          {/* Hero Product Card */}
          <section className="bg-white rounded-2xl border border-[#E5E0D3] shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Product Cover Column */}
              <div className="lg:col-span-5 bg-[#F4F1E8] border-b lg:border-b-0 lg:border-r border-[#E5E0D3] p-6 sm:p-8 flex items-center justify-center">
                {coverExists ? (
                  <div className="relative w-full max-w-sm aspect-[3/4] rounded-xl overflow-hidden bg-white shadow-md border border-[#E5E0D3]">
                    <Image
                      src={product.coverImagePath}
                      alt={product.coverImageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 90vw, 384px"
                      className="object-contain p-2"
                    />
                  </div>
                ) : (
                  <div className="w-full max-w-sm aspect-[3/4] rounded-xl border-2 border-dashed border-[#1B4D3E]/35 bg-white p-6 flex flex-col items-center justify-center text-center shadow-sm">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#E9F2EE] text-[#143D30] mb-4">
                      {product.formatBadge} Cover Asset Required
                    </span>
                    <p className="text-base font-bold text-[#10243A] mb-2">
                      {product.title}
                    </p>
                    <p className="text-xs text-[#4B5563] leading-relaxed">
                      Place the supplied cover image at{' '}
                      <code className="font-mono bg-[#FAF8F2] px-1.5 py-0.5 rounded border border-[#E5E0D3] break-all">
                        public{product.coverImagePath}
                      </code>{' '}
                      to display it here.
                    </p>
                  </div>
                )}
              </div>

              {/* Product Details & Checkout Column */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#E9F2EE] text-[#143D30]">
                      {product.formatBadge}
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#FAF8F2] text-[#374151] border border-[#E5E0D3]">
                      {product.productType}
                    </span>
                    <span className="text-xs font-semibold text-[#1B4D3E]">
                      By {product.brand}
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy leading-tight mb-3">
                    {product.title}
                  </h1>

                  <p className="text-base font-medium text-[#1B4D3E] mb-4">
                    {product.shortDescription}
                  </p>

                  <p className="text-base text-[#374151] leading-relaxed mb-6">
                    {product.description}
                  </p>

                  {/* Price Box */}
                  <div className="bg-[#FAF8F2] border border-[#E5E0D3] rounded-xl p-4 sm:p-5 mb-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-4">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] block mb-1">
                          Complete PDF Price
                        </span>
                        <span className="text-3xl font-bold text-[#143D30]">
                          {product.priceDisplay}
                        </span>
                      </div>
                      <div className="text-left sm:text-right text-sm text-[#374151]">
                        <p className="font-semibold text-navy">Format: {product.formatBadge}</p>
                        <p className="text-xs text-[#4B5563]">Instant digital delivery via Topmate</p>
                      </div>
                    </div>
                  </div>

                  {/* Buy Now CTA */}
                  <div className="mb-6">
                    <BuyNowButton
                      checkoutUrl={checkoutUrl}
                      priceDisplay={product.priceDisplay}
                    />
                  </div>
                </div>

                {/* Delivery Summary Bar */}
                <div className="pt-5 border-t border-[#E5E0D3] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-start gap-2.5">
                    <svg
                      className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <div>
                      <span className="font-semibold text-navy block">Format</span>
                      <span className="text-[#4B5563]">{product.productType}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <svg
                      className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                      />
                    </svg>
                    <div>
                      <span className="font-semibold text-navy block">Delivery</span>
                      <span className="text-[#4B5563]">Instant PDF download on Topmate</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* What's Included & Who Should Buy */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* What's Included */}
            <section className="bg-white rounded-2xl border border-[#E5E0D3] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-navy mb-4 flex items-center gap-2.5">
                <span className="w-2 h-6 rounded-full bg-[#1B4D3E]" aria-hidden="true" />
                What&apos;s Included
              </h2>
              <ul className="space-y-3">
                {product.whatsIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[#374151] leading-relaxed">
                    <svg
                      className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Who Should Buy This */}
            <section className="bg-white rounded-2xl border border-[#E5E0D3] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-navy mb-4 flex items-center gap-2.5">
                <span className="w-2 h-6 rounded-full bg-[#1B4D3E]" aria-hidden="true" />
                Who Should Buy This
              </h2>
              <ul className="space-y-3">
                {product.whoShouldBuy.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[#374151] leading-relaxed">
                    <svg
                      className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Delivery Information & Educational Disclaimer */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="bg-white rounded-2xl border border-[#E5E0D3] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-navy mb-3">Delivery Information</h2>
              <p className="text-[#374151] leading-relaxed mb-3">{product.deliveryInfo}</p>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                Format: <strong>PDF</strong> ({product.productType}). Compatible with desktop,
                tablet, and mobile PDF readers. No physical book will be shipped.
              </p>
            </section>

            <section className="bg-[#F4F1E8] rounded-2xl border border-[#E5E0D3] p-6 sm:p-8">
              <h2 className="text-xl font-bold text-navy mb-3">Educational Disclaimer</h2>
              <p className="text-[#374151] leading-relaxed">{product.disclaimer}</p>
            </section>
          </div>

          {/* Frequently Asked Questions */}
          <section className="mt-8 bg-white rounded-2xl border border-[#E5E0D3] p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-navy mb-6">Frequently Asked Questions</h2>
            <div className="divide-y divide-[#E5E0D3]">
              {product.faqs.map((faq) => (
                <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
                  <h3 className="text-base font-bold text-navy mb-2">{faq.question}</h3>
                  <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Back to Study Resources */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B4D3E] hover:text-[#143D30] transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              <span>Back to All Study Resources</span>
            </Link>
            <Link
              href="/article/asrb-icar-prelims-syllabus-2026"
              className="text-sm font-semibold text-[#1B4D3E] hover:text-[#143D30] transition-colors"
            >
              Read ASRB–ICAR Prelims Syllabus 2026 Guide →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

