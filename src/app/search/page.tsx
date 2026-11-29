import { Metadata } from 'next';
import { searchArticles } from '@/lib/articles';
import Breadcrumbs from '@/components/Breadcrumbs';
import ArticleCard from '@/components/ArticleCard';

export const metadata: Metadata = {
  title: 'Search Articles',
  description: 'Search through all study materials, notes, and exam preparation articles.',
};

type Props = {
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: Props) {
  const { q: query } = await searchParams;
  const results = query ? searchArticles(query) : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs items={[{ label: 'Search' }]} />

      <div className="mt-8 mb-10">
        <h1 className="text-3xl font-bold text-navy mb-3">Search Results</h1>
        {query && (
          <p className="text-lg text-grey-dark">
            {results.length} result{results.length !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;
          </p>
        )}
      </div>

      {/* Search Form */}
      <form action="/search" method="GET" className="mb-10">
        <div className="relative max-w-2xl">
          <input
            type="text"
            name="q"
            defaultValue={query || ''}
            placeholder="Search articles, topics, categories..."
            className="w-full px-5 py-4 pl-12 bg-grey border border-border rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent"
          />
          <svg className="absolute left-4 top-4.5 w-5 h-5 text-grey-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </form>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : query ? (
        <div className="text-center py-16 bg-grey rounded-xl">
          <svg className="w-16 h-16 text-grey-medium mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <h3 className="text-xl font-semibold text-navy mb-2">No results found</h3>
          <p className="text-grey-dark">Try different keywords or browse our categories.</p>
        </div>
      ) : null}
    </div>
  );
}
