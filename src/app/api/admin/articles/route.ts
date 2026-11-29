import { NextRequest, NextResponse } from 'next/server';
import { getAllArticlesIncludingDrafts, saveArticle, deleteArticle, calculateReadingTime } from '@/lib/articles';
import { Article } from '@/lib/types';
import { slugify, generateId } from '@/lib/utils';

function isAuthenticated(request: NextRequest): boolean {
  const token = request.cookies.get('admin_token')?.value;
  const expected = Buffer.from(process.env.ADMIN_PASSWORD || 'acadflow2026').toString('base64');
  return token === expected;
}

export async function GET(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const articles = getAllArticlesIncludingDrafts();
  return NextResponse.json(articles);
}

export async function POST(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const data = await request.json();

    const article: Article = {
      slug: data.slug || slugify(data.title),
      title: data.title,
      excerpt: data.excerpt || '',
      content: data.content || '',
      categories: data.categories || [],
      tags: data.tags || [],
      author: data.author || 'AcadFlow',
      publishedAt: data.publishedAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      readingTime: calculateReadingTime(data.content || ''),
      seoTitle: data.seoTitle || '',
      seoDescription: data.seoDescription || '',
      ogImage: data.ogImage || '',
      featuredImage: data.featuredImage || '',
      featuredImageAlt: data.featuredImageAlt || '',
      status: data.status || 'draft',
      relatedSlugs: data.relatedSlugs || [],
    };

    saveArticle(article);
    return NextResponse.json(article, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function PUT(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const data = await request.json();

    if (!data.slug) {
      return NextResponse.json({ error: 'Slug is required' }, { status: 400 });
    }

    const article: Article = {
      ...data,
      updatedAt: new Date().toISOString(),
      readingTime: calculateReadingTime(data.content || ''),
    };

    saveArticle(article);
    return NextResponse.json(article);
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { slug } = await request.json();
    if (!slug) {
      return NextResponse.json({ error: 'Slug is required' }, { status: 400 });
    }
    deleteArticle(slug);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
