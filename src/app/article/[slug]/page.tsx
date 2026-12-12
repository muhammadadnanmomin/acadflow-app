import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticleBySlug, getAllArticles, getRelatedArticles } from '@/lib/articles';
import { generateArticleMetadata, generateArticleJsonLd, generateBreadcrumbJsonLd } from '@/lib/seo';
import { categories, siteConfig } from '@/lib/config';
import { formatDate } from '@/lib/utils';
import Breadcrumbs from '@/components/Breadcrumbs';
import ShareButtons from '@/components/ShareButtons';
import TableOfContents from '@/components/TableOfContents';
import ArticleCard from '@/components/ArticleCard';
import GeneralAgriculturePromoCard from '@/components/GeneralAgriculturePromoCard';
import GeneralAgriculturePreviewSection from '@/components/GeneralAgriculturePreviewSection';
import {
  GENERAL_AGRICULTURE_COVER_PATH,
  GENERAL_AGRICULTURE_PREVIEW_PDF_PATH,
  getTopmateCheckoutUrl,
  hasProductCoverImage,
  hasProductPreviewPdf,
} from '@/lib/products';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.status !== 'published') return { title: 'Article Not Found' };
  return generateArticleMetadata(article);
}

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article || article.status !== 'published') {
    notFound();
  }

  const relatedArticles = getRelatedArticles(article, 3);
  const allArticles = getAllArticles();
  const currentIndex = allArticles.findIndex(a => a.slug === article.slug);
  const prevArticle = currentIndex < allArticles.length - 1 ? allArticles[currentIndex + 1] : null;
  const nextArticle = currentIndex > 0 ? allArticles[currentIndex - 1] : null;

  const primaryCategory = categories.find(c => c.slug === article.categories[0]);
  const articleUrl = `${siteConfig.url}/article/${article.slug}`;

  const breadcrumbItems = [
    ...(primaryCategory ? [{ label: primaryCategory.name, href: `/category/${primaryCategory.slug}` }] : []),
    { label: article.title },
  ];

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: 'Home', url: siteConfig.url },
    ...(primaryCategory ? [{ name: primaryCategory.name, url: `${siteConfig.url}/category/${primaryCategory.slug}` }] : []),
    { name: article.title, url: articleUrl },
  ]);

  const articleJsonLd = generateArticleJsonLd(article);
  const promoMarker = '<!-- ACADFLOW_GEN_AGRI_PROMO -->';
  const completePromoMarker = '<!-- ACADFLOW_GEN_AGRI_PROMO_COMPLETE -->';
  const previewMarker = '<!-- ACADFLOW_GEN_AGRI_PREVIEW -->';
  const markerRegex =
    /(<!-- ACADFLOW_GEN_AGRI_PROMO -->|<!-- ACADFLOW_GEN_AGRI_PROMO_COMPLETE -->|<!-- ACADFLOW_GEN_AGRI_PREVIEW -->)/;

  const hasInteractiveBlocks =
    article.content.includes(promoMarker) ||
    article.content.includes(completePromoMarker) ||
    article.content.includes(previewMarker);

  const checkoutUrl = hasInteractiveBlocks ? getTopmateCheckoutUrl() : null;
  const coverExists = hasInteractiveBlocks
    ? hasProductCoverImage(GENERAL_AGRICULTURE_COVER_PATH)
    : false;
  const previewPdfExists = article.content.includes(previewMarker)
    ? hasProductPreviewPdf(GENERAL_AGRICULTURE_PREVIEW_PDF_PATH)
    : false;

  const contentSegments = hasInteractiveBlocks
    ? article.content.split(markerRegex)
    : [article.content];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumbs */}
        <div className="mb-6">
          <Breadcrumbs items={breadcrumbItems} />
        </div>

        <div className="lg:grid lg:grid-cols-[1fr_280px] lg:gap-10">
          {/* Main Content */}
          <article className="min-w-0">
            {/* Article Header */}
            <header className="mb-8">
              {primaryCategory && (
                <Link
                  href={`/category/${primaryCategory.slug}`}
                  className="inline-block text-xs font-semibold uppercase tracking-wider text-teal hover:text-teal-dark transition-colors mb-3"
                >
                  {primaryCategory.name}
                </Link>
              )}
              <h1 className="text-3xl md:text-4xl font-bold text-navy leading-tight mb-4">
                {article.title}
              </h1>
              <p className="text-lg text-grey-dark leading-relaxed mb-6">
                {article.excerpt}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-grey-dark border-y border-border py-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-navy rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">AM</span>
                  </div>
                  <span className="font-medium text-navy">{article.author}</span>
                </div>
                <span>Published {formatDate(article.publishedAt)}</span>
                {article.updatedAt && article.updatedAt !== article.publishedAt && (
                  <span>Updated {formatDate(article.updatedAt)}</span>
                )}
                <span className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {article.readingTime} min read
                </span>
              </div>
            </header>

            {/* Featured Image */}
            {article.featuredImage && (
              <div className="mb-8 rounded-xl overflow-hidden">
                <img
                  src={article.featuredImage}
                  alt={article.featuredImageAlt || article.title}
                  className="w-full h-auto"
                />
              </div>
            )}

            {/* Mobile TOC */}
            <div className="lg:hidden mb-8 bg-grey rounded-xl p-5">
              <TableOfContents content={article.content} />
            </div>

            {/* Article Content */}
            {hasInteractiveBlocks ? (
              contentSegments.map((segment, index) => {
                if (segment === previewMarker) {
                  return (
                    <GeneralAgriculturePreviewSection
                      key={`preview-${index}`}
                      hasCoverImage={coverExists}
                      hasPreviewPdf={previewPdfExists}
                    />
                  );
                }
                if (segment === promoMarker) {
                  return (
                    <GeneralAgriculturePromoCard
                      key={`promo-${index}`}
                      checkoutUrl={checkoutUrl}
                      hasCoverImage={coverExists}
                    />
                  );
                }
                if (segment === completePromoMarker) {
                  return (
                    <GeneralAgriculturePromoCard
                      key={`promo-complete-${index}`}
                      checkoutUrl={checkoutUrl}
                      hasCoverImage={coverExists}
                      customTitle="ASRB–ICAR CCE 2026 Prelims – General Agriculture Complete Notes (PDF)"
                      customDescription="The free preview above covers only a sample portion. Get the complete, full-length PDF notes covering all topic-wise explanations, key facts, definitions, and revision summaries through Topmate checkout."
                      ctaLabel="Get Complete General Agriculture Notes – ₹99"
                      preCtaNotice="These notes are exclusively for Preliminary Examination Paper I – General Agriculture. They are not intended for Mains preparation."
                    />
                  );
                }
                if (!segment.trim()) return null;
                return (
                  <div
                    key={`content-${index}`}
                    className="article-content"
                    dangerouslySetInnerHTML={{ __html: segment }}
                  />
                );
              })
            ) : (
              <div
                className="article-content"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            )}

            {/* Tags */}
            {article.tags.length > 0 && (
              <div className="mt-8 pt-6 border-t border-border">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-grey-dark">Tags:</span>
                  {article.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-grey text-sm text-navy rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Share */}
            <div className="mt-6 pt-6 border-t border-border">
              <ShareButtons title={article.title} url={articleUrl} />
            </div>

            {/* Previous / Next Navigation */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevArticle && (
                <Link
                  href={`/article/${prevArticle.slug}`}
                  className="p-4 border border-border rounded-xl hover:border-teal hover:shadow-md transition-all group"
                >
                  <span className="text-xs text-grey-dark uppercase tracking-wider">← Previous</span>
                  <span className="block mt-1 text-sm font-semibold text-navy group-hover:text-teal transition-colors line-clamp-2">
                    {prevArticle.title}
                  </span>
                </Link>
              )}
              {nextArticle && (
                <Link
                  href={`/article/${nextArticle.slug}`}
                  className="p-4 border border-border rounded-xl hover:border-teal hover:shadow-md transition-all group text-right sm:col-start-2"
                >
                  <span className="text-xs text-grey-dark uppercase tracking-wider">Next →</span>
                  <span className="block mt-1 text-sm font-semibold text-navy group-hover:text-teal transition-colors line-clamp-2">
                    {nextArticle.title}
                  </span>
                </Link>
              )}
            </div>
          </article>

          {/* Sidebar */}
          <aside className="hidden lg:block self-start">
            <div className="sticky top-24 space-y-6">
              {/* TOC with independent scroll */}
              <div className="max-h-[calc(100vh-14rem)] overflow-y-auto pr-2 scrollbar-thin">
                <TableOfContents content={article.content} />
              </div>

              {/* Related Articles - always visible below TOC */}
              {relatedArticles.length > 0 && (
                <div className="border-t border-border pt-4">
                  <h4 className="text-sm font-bold text-navy uppercase tracking-wider mb-3">Related Articles</h4>
                  <div className="space-y-3">
                    {relatedArticles.map(ra => (
                      <Link
                        key={ra.slug}
                        href={`/article/${ra.slug}`}
                        className="block p-3 rounded-lg border border-border hover:border-teal hover:bg-grey transition-all"
                      >
                        <span className="text-sm font-medium text-navy leading-snug line-clamp-2 block">{ra.title}</span>
                        <span className="text-xs text-grey-medium mt-1 block">{ra.readingTime} min read</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>

        {/* Related Articles (bottom, full width) */}
        {relatedArticles.length > 0 && (
          <div className="mt-16 pt-12 border-t border-border">
            <h2 className="text-2xl font-bold text-navy mb-6">You Might Also Like</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map(ra => (
                <ArticleCard key={ra.slug} article={ra} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
