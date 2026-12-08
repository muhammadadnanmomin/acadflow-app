import Image from 'next/image';
import Link from 'next/link';
import { StudyProduct } from '@/lib/products';

interface StudyProductCardProps {
  product: StudyProduct;
  hasCoverImage: boolean;
}

export default function StudyProductCard({ product, hasCoverImage }: StudyProductCardProps) {
  const productHref = `/resources/${product.slug}`;

  return (
    <article className="bg-white rounded-xl border border-border hover:border-[#1B4D3E] hover:shadow-md transition-all overflow-hidden flex flex-col sm:flex-row">
      {/* Cover Preview */}
      <Link
        href={productHref}
        className="sm:w-52 md:w-56 shrink-0 bg-[#FAF8F2] border-b sm:border-b-0 sm:border-r border-[#E6E2D6] p-4 flex items-center justify-center"
        aria-label={`View ${product.title}`}
      >
        {hasCoverImage ? (
          <div className="relative w-full aspect-[3/4] max-w-[180px] mx-auto">
            <Image
              src={product.coverImagePath}
              alt={product.coverImageAlt}
              fill
              sizes="(max-width: 640px) 180px, 224px"
              className="object-contain"
            />
          </div>
        ) : (
          <div className="w-full aspect-[3/4] max-w-[180px] mx-auto rounded-lg border border-dashed border-[#1B4D3E]/40 bg-[#F2F6F3] p-4 flex flex-col items-center justify-center text-center">
            <span className="inline-block px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider rounded bg-[#1B4D3E] text-white mb-2">
              {product.formatBadge}
            </span>
            <p className="text-xs font-semibold text-[#1B4D3E] leading-snug">
              Cover Image Pending
            </p>
            <p className="text-[11px] text-grey-dark mt-1 break-all">
              public{product.coverImagePath}
            </p>
          </div>
        )}
      </Link>

      {/* Card Body */}
      <div className="p-6 flex flex-col justify-between flex-1 min-w-0">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#E9F2EE] text-[#143D30]">
              {product.formatBadge}
            </span>
            <span className="text-xs font-medium text-grey-dark">{product.brand}</span>
          </div>

          <h3 className="text-lg md:text-xl font-bold text-navy mb-2 leading-snug">
            <Link href={productHref} className="hover:text-[#1B4D3E] transition-colors">
              {product.title}
            </Link>
          </h3>

          <p className="text-sm text-grey-dark leading-relaxed mb-4">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-4 border-t border-border flex items-center justify-between gap-4">
          <div>
            <span className="text-xs text-grey-dark block">Price</span>
            <span className="text-xl font-bold text-[#143D30]">{product.priceDisplay}</span>
          </div>
          <Link
            href={productHref}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#1B4D3E] text-white text-sm font-semibold hover:bg-[#143D30] transition-colors"
          >
            <span>View Details</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}

