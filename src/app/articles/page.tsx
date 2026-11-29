import { Metadata } from 'next';
import { getAllArticles } from '@/lib/articles';
import { categories } from '@/lib/config';
import Breadcrumbs from '@/components/Breadcrumbs';
import ArticleCard from '@/components/ArticleCard';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'All Articles – Study Materials & Notes',
  description: 'Browse all published articles, study notes, exam guides, and preparation resources for ASRB–ICAR CCE 2026.',
};

const ARTICLES_PER_PAGE = 12;

type Props = {
  searchParams: Promise<{ page?: string; category?: string }>;
};

export default async function ArticlesPage({ searchParams }: Props) {
  const { page: pageParam, category: categoryParam } = await searchParams;
  const currentPage = Math.max(1, parseInt(pageParam || '1'));
  let articles = getAllArticles();

  const selectedCategory = categoryParam ? categories.find(c => c.slug === categoryParam) : null;
  if (selectedCategory) {
    articles = articles.filter(a => a.categories.includes(selectedCategory.slug));
  }

  const totalPages = Math.ceil(articles.length / ARTICLES_PER_PAGE);
  const paginatedArticles = articles.slice((currentPage - 1) * ARTICLES_PER_PAGE, currentPage * ARTICLES_PER_PAGE);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: 'All Articles' }]} />

      <div className="mt-8 mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-navy mb-3">
          {selectedCategory ? selectedCategory.name : 'All Articles'}
        </h1>
        <p className="text-lg text-grey-dark">
          {selectedCategory
            ? selectedCategory.description
            : 'Browse all published study materials, notes, and exam preparation articles.'}
        </p>
      </div>

      {/* Category Filter */}
      <div className="mb-8 flex flex-wrap gap-2">
        <Link
          href="/articles"
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            !selectedCategory ? 'bg-navy text-white' : 'bg-grey text-navy hover:bg-border'
          }`}
        >
          All
        </Link>
        {categories.slice(0, 10).map(cat => (
          <Link
            key={cat.slug}
            href={`/articles?category=${cat.slug}`}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory?.slug === cat.slug ? 'bg-navy text-white' : 'bg-grey text-navy hover:bg-border'
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {paginatedArticles.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12">
              {currentPage > 1 && (
                <Link
                  href={`/articles?page=${currentPage - 1}${categoryParam ? `&category=${categoryParam}` : ''}`}
                  className="px-4 py-2 text-sm font-medium text-navy border border-border rounded-lg hover:bg-grey transition-colors"
                >
                  ← Previous
                </Link>
              )}
              <span className="px-4 py-2 text-sm text-grey-dark">
                Page {currentPage} of {totalPages}
              </span>
              {currentPage < totalPages && (
                <Link
                  href={`/articles?page=${currentPage + 1}${categoryParam ? `&category=${categoryParam}` : ''}`}
                  className="px-4 py-2 text-sm font-medium text-navy border border-border rounded-lg hover:bg-grey transition-colors"
                >
                  Next →
                </Link>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-16 bg-grey rounded-xl">
          <h3 className="text-xl font-semibold text-navy mb-2">No articles found</h3>
          <p className="text-grey-dark">Check back soon for new content.</p>
        </div>
      )}
    </div>
  );
}
