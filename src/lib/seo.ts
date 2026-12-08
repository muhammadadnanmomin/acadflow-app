import { Metadata } from 'next';
import { siteConfig } from './config';
import { Article } from './types';

export function generateArticleMetadata(article: Article): Metadata {
  const title = article.seoTitle || article.title;
  const description = article.seoDescription || article.excerpt;
  const url = `${siteConfig.url}/article/${article.slug}`;
  const image = article.ogImage || article.featuredImage;

  return {
    title,
    description,
    ...(article.tags.length > 0 ? { keywords: article.tags } : {}),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type: 'article',
      locale: 'en_IN',
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt || article.publishedAt,
      authors: [article.author],
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: article.featuredImageAlt || article.title }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export function generateCategoryMetadata(categoryName: string, categoryDescription: string, slug: string): Metadata {
  const title = `${categoryName} – Study Materials & Notes`;
  const description = categoryDescription;
  const url = `${siteConfig.url}/category/${slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  };
}

export function generateArticleJsonLd(article: Article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.seoDescription || article.excerpt,
    ...(article.featuredImage ? { image: `${siteConfig.url}${article.featuredImage}` } : {}),
    ...(article.tags.length > 0 ? { keywords: article.tags.join(', ') } : {}),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: {
      '@type': 'Person',
      name: article.author,
      url: siteConfig.url,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteConfig.url}/article/${article.slug}`,
    },
  };
}

export function generateBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
