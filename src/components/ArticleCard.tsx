import Link from 'next/link';
import { Article } from '@/lib/types';
import { formatDate } from '@/lib/utils';
import { categories } from '@/lib/config';

export default function ArticleCard({ article }: { article: Article }) {
  const primaryCategory = categories.find(c => c.slug === article.categories[0]);

  return (
    <article className="group bg-white border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
      {/* Image placeholder */}
      {article.featuredImage ? (
        <div className="aspect-video bg-grey overflow-hidden">
          <img
            src={article.featuredImage}
            alt={article.featuredImageAlt || article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      ) : (
        <div className="aspect-video bg-gradient-to-br from-navy to-navy-light flex items-center justify-center">
          <svg className="w-12 h-12 text-teal opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
      )}

      <div className="p-5">
        {/* Category */}
        {primaryCategory && (
          <Link
            href={`/category/${primaryCategory.slug}`}
            className="inline-block text-xs font-semibold uppercase tracking-wider text-teal hover:text-teal-dark transition-colors mb-2"
          >
            {primaryCategory.name}
          </Link>
        )}

        {/* Title */}
        <h3 className="text-lg font-bold text-navy mb-2 leading-snug group-hover:text-teal transition-colors">
          <Link href={`/article/${article.slug}`}>
            {article.title}
          </Link>
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-grey-dark leading-relaxed mb-4 line-clamp-2">
          {article.excerpt}
        </p>

        {/* Meta */}
        <div className="flex items-center justify-between text-xs text-grey-medium">
          <div className="flex items-center gap-3">
            <span>{formatDate(article.publishedAt)}</span>
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {article.readingTime} min read
            </span>
          </div>
          <Link
            href={`/article/${article.slug}`}
            className="text-teal font-medium hover:text-teal-dark transition-colors"
          >
            Read →
          </Link>
        </div>
      </div>
    </article>
  );
}
