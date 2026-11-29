import fs from 'fs';
import path from 'path';
import { Article } from './types';

const DATA_DIR = path.join(process.cwd(), 'content');
const ARTICLES_FILE = path.join(DATA_DIR, 'articles.json');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(ARTICLES_FILE)) {
    fs.writeFileSync(ARTICLES_FILE, JSON.stringify([], null, 2));
  }
}

export function getAllArticles(): Article[] {
  ensureDataDir();
  const data = fs.readFileSync(ARTICLES_FILE, 'utf-8');
  const articles: Article[] = JSON.parse(data);
  return articles
    .filter(a => a.status === 'published')
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getAllArticlesIncludingDrafts(): Article[] {
  ensureDataDir();
  const data = fs.readFileSync(ARTICLES_FILE, 'utf-8');
  return JSON.parse(data);
}

export function getArticleBySlug(slug: string): Article | undefined {
  const articles = getAllArticlesIncludingDrafts();
  return articles.find(a => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return getAllArticles().filter(a => a.categories.includes(categorySlug));
}

export function getRelatedArticles(article: Article, limit = 4): Article[] {
  const all = getAllArticles().filter(a => a.slug !== article.slug);
  // First try articles with same categories
  const sameCat = all.filter(a => a.categories.some(c => article.categories.includes(c)));
  if (sameCat.length >= limit) return sameCat.slice(0, limit);
  // Fill with other articles
  const rest = all.filter(a => !sameCat.includes(a));
  return [...sameCat, ...rest].slice(0, limit);
}

export function searchArticles(query: string): Article[] {
  const q = query.toLowerCase();
  return getAllArticles().filter(a =>
    a.title.toLowerCase().includes(q) ||
    a.excerpt.toLowerCase().includes(q) ||
    a.tags.some(t => t.toLowerCase().includes(q)) ||
    a.categories.some(c => c.toLowerCase().includes(q))
  );
}

export function saveArticle(article: Article): void {
  ensureDataDir();
  const articles = getAllArticlesIncludingDrafts();
  const index = articles.findIndex(a => a.slug === article.slug);
  if (index >= 0) {
    articles[index] = article;
  } else {
    articles.push(article);
  }
  fs.writeFileSync(ARTICLES_FILE, JSON.stringify(articles, null, 2));
}

export function deleteArticle(slug: string): void {
  ensureDataDir();
  const articles = getAllArticlesIncludingDrafts().filter(a => a.slug !== slug);
  fs.writeFileSync(ARTICLES_FILE, JSON.stringify(articles, null, 2));
}

export function calculateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}
