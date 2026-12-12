import Image from 'next/image';
import Link from 'next/link';
import { generalAgricultureProduct } from '@/lib/products';

interface GeneralAgriculturePromoCardProps {
  checkoutUrl: string | null;
  hasCoverImage: boolean;
  customTitle?: string;
  customDescription?: string;
  ctaLabel?: string;
  preCtaNotice?: string;
}

const promoBenefits = [
  'Topic-wise study material.',
  'Important agricultural concepts and definitions.',
  'Revision-focused content.',
  'Important agricultural facts and terminology.',
];

export default function GeneralAgriculturePromoCard({
  checkoutUrl,
  hasCoverImage,
  customTitle,
  customDescription,
  ctaLabel,
  preCtaNotice,
}: GeneralAgriculturePromoCardProps) {
  const product = generalAgricultureProduct;
  const displayTitle = customTitle || product.title;
  const displayDescription = customDescription || product.description;
  const displayCta = ctaLabel || `Get General Agriculture Notes – ${product.priceDisplay}`;

  return (
    <aside
      aria-label="AcadFlow General Agriculture Study Notes"
      className="my-8 rounded-2xl border border-[#D8D3C4] bg-[#FAF8F2] shadow-sm overflow-hidden"
    >
      <div className="bg-[#1B4D3E] px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-white">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#E9F2EE]">
          AcadFlow Study Resource · {product.formatBadge}
        </span>
        <span className="text-xs font-medium text-[#E9F2EE]">
          Paper I – General Agriculture
        </span>
      </div>

      <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Cover Image */}
        <div className="md:col-span-4 flex justify-center">
          <Link
            href={`/resources/${product.slug}`}
            className="block w-full max-w-[210px] rounded-xl bg-white border border-[#E5E0D3] p-2.5 shadow-sm hover:shadow-md transition-shadow"
            aria-label={`View details for ${product.title}`}
          >
            {hasCoverImage ? (
              <div className="relative w-full aspect-[3/4]">
                <Image
                  src={product.coverImagePath}
                  alt={product.coverImageAlt}
                  fill
                  sizes="(max-width: 768px) 210px, 220px"
                  className="object-contain"
                />
              </div>
            ) : (
              <div className="w-full aspect-[3/4] rounded-lg border border-dashed border-[#1B4D3E]/40 bg-[#F2F6F3] p-3 flex flex-col items-center justify-center text-center">
                <span className="inline-block px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider rounded bg-[#1B4D3E] text-white mb-2">
                  {product.formatBadge}
                </span>
                <p className="text-xs font-semibold text-[#1B4D3E]">
                  Cover Asset Missing
                </p>
                <p className="text-[11px] text-grey-dark mt-1 break-all">
                  public{product.coverImagePath}
                </p>
              </div>
            )}
          </Link>
        </div>

        {/* Details & CTA */}
        <div className="md:col-span-8 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#E9F2EE] text-[#143D30]">
              {product.formatBadge} Format
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-[#143D30] border border-[#D8D3C4]">
              {product.priceDisplay}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-navy leading-snug mb-2">
            {displayTitle}
          </h3>

          <p className="text-sm font-medium text-[#1B4D3E] mb-2">
            {product.shortDescription}
          </p>

          <p className="text-sm sm:text-base text-[#374151] leading-relaxed mb-3">
            {displayDescription}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
            {promoBenefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-2 text-sm text-[#374151]"
              >
                <svg
                  className="w-4 h-4 text-[#1B4D3E] shrink-0 mt-0.5"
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
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <div className="bg-white rounded-xl border border-[#E5E0D3] px-4 py-3 mb-4 text-xs sm:text-sm text-[#4B5563] flex flex-wrap gap-x-5 gap-y-1">
            <span>
              <strong className="text-navy">Format:</strong> {product.formatBadge}
            </span>
            <span>
              <strong className="text-navy">Price:</strong> {product.priceDisplay}
            </span>
            <span>
              <strong className="text-navy">Delivery:</strong> Digital download via Topmate
            </span>
            <span>
              <strong className="text-navy">Usage:</strong> Personal study
            </span>
          </div>

          {preCtaNotice && (
            <p className="text-xs sm:text-sm font-medium text-[#143D30] bg-[#E9F2EE] border border-[#1B4D3E]/20 rounded-lg px-3.5 py-2.5 mb-3.5 leading-relaxed">
              {preCtaNotice}
            </p>
          )}

          {checkoutUrl ? (
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1B4D3E] text-white font-semibold text-sm sm:text-base shadow-sm hover:bg-[#143D30] transition-colors"
              >
                <span>{displayCta}</span>
                <svg
                  className="w-4 h-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
              <Link
                href={`/resources/${product.slug}`}
                className="inline-flex items-center px-4 py-3 rounded-xl border border-[#1B4D3E]/30 bg-white text-[#143D30] font-semibold text-sm hover:border-[#1B4D3E] transition-colors"
              >
                View Full Details
              </Link>
            </div>
          ) : (
            <div className="space-y-2">
              <p
                role="status"
                className="text-sm text-[#5A4A24] bg-[#FDF8EC] border border-[#E7D8B1] rounded-lg px-4 py-2.5"
              >
                Topmate checkout link is not configured yet. Set{' '}
                <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#E7D8B1]">
                  NEXT_PUBLIC_TOPMATE_GENERAL_AGRICULTURE_URL
                </code>{' '}
                to enable the purchase button.
              </p>
              <Link
                href={`/resources/${product.slug}`}
                className="inline-flex items-center text-sm font-semibold text-[#1B4D3E] hover:text-[#143D30] transition-colors"
              >
                View Study Notes Overview →
              </Link>
            </div>
          )}

          <p className="mt-3 text-xs text-[#6B7280] leading-relaxed">
            {product.disclaimer}
          </p>
        </div>
      </div>
    </aside>
  );
}
