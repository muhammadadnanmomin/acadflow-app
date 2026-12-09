import Image from 'next/image';
import {
  GENERAL_AGRICULTURE_COVER_PATH,
  GENERAL_AGRICULTURE_PREVIEW_PDF_PATH,
  generalAgricultureProduct,
} from '@/lib/products';

interface GeneralAgriculturePreviewSectionProps {
  hasCoverImage: boolean;
  hasPreviewPdf: boolean;
}

export default function GeneralAgriculturePreviewSection({
  hasCoverImage,
  hasPreviewPdf,
}: GeneralAgriculturePreviewSectionProps) {
  return (
    <section
      aria-label="Free 50-Page General Agriculture PDF Preview"
      className="my-8 rounded-2xl border border-[#D8D3C4] bg-white shadow-sm overflow-hidden"
    >
      <div className="bg-[#FAF8F2] border-b border-[#E5E0D3] px-5 py-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#143D30]">
          Free 50-Page Sample Preview
        </span>
        <span className="text-xs font-medium text-[#4B5563]">
          AcadFlow – Free Preview – Not for Redistribution
        </span>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        {/* Thumbnail + Summary */}
        <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
          {hasCoverImage && (
            <div className="w-28 sm:w-32 shrink-0 rounded-lg bg-[#FAF8F2] border border-[#E5E0D3] p-2">
              <div className="relative w-full aspect-[3/4]">
                <Image
                  src={GENERAL_AGRICULTURE_COVER_PATH}
                  alt={generalAgricultureProduct.coverImageAlt}
                  fill
                  sizes="128px"
                  className="object-contain"
                />
              </div>
            </div>
          )}

          <div className="flex-1 min-w-0">
            <p className="text-sm sm:text-base text-[#374151] leading-relaxed mb-3">
              You can read a <strong>50-page sample preview</strong> of our General Agriculture
              study material before deciding to buy the complete PDF. Review the writing clarity,
              topic organisation, and revision layout first.
            </p>

            {hasPreviewPdf ? (
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={GENERAL_AGRICULTURE_PREVIEW_PDF_PATH}
                  download="AcadFlow-General-Agriculture-50-Page-Preview.pdf"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1B4D3E] text-white font-semibold text-sm hover:bg-[#143D30] transition-colors"
                >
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
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  <span>Download Free 50-Page Preview</span>
                </a>
                <a
                  href={GENERAL_AGRICULTURE_PREVIEW_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2.5 rounded-xl border border-[#1B4D3E]/30 text-[#143D30] font-semibold text-sm hover:border-[#1B4D3E] transition-colors"
                >
                  Open PDF in New Tab
                </a>
              </div>
            ) : (
              <div
                role="status"
                className="rounded-xl border border-[#E7D8B1] bg-[#FDF8EC] px-4 py-3 text-sm text-[#5A4A24]"
              >
                <p className="font-semibold mb-1">
                  50-Page Preview PDF Not Yet Uploaded
                </p>
                <p className="text-xs sm:text-sm leading-relaxed">
                  The watermarked 50-page sample file has not been added to{' '}
                  <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-[#E7D8B1] break-all">
                    public{GENERAL_AGRICULTURE_PREVIEW_PDF_PATH}
                  </code>{' '}
                  yet. Once placed there, the embedded PDF reader and download button will activate
                  here automatically.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Embedded Responsive Viewer when real preview file exists */}
        {hasPreviewPdf && (
          <div className="space-y-2">
            <div className="rounded-xl border border-[#E5E0D3] overflow-hidden bg-[#F5F7FA]">
              <iframe
                src={`${GENERAL_AGRICULTURE_PREVIEW_PDF_PATH}#view=FitH`}
                title="AcadFlow General Agriculture 50-Page Free Preview PDF"
                className="w-full h-[420px] sm:h-[540px] lg:h-[620px]"
              />
            </div>
            <p className="text-xs text-[#6B7280] text-center">
              AcadFlow – Free Preview – Not for Redistribution · If your mobile browser does not
              render embedded PDFs inline, use the &ldquo;Download Free 50-Page Preview&rdquo; button above.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

