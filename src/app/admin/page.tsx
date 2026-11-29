'use client';

import { useState, useEffect, useCallback, useRef, type FormEvent, type ChangeEvent } from 'react';

/* ------------------------------------------------------------------ */
/*  Constants                                                         */
/* ------------------------------------------------------------------ */

const CATEGORIES = [
  'asrb-icar-2026',
  'recruitment-notifications',
  'common-prelims',
  'general-knowledge',
  'general-english',
  'quantitative-aptitude',
  'general-agriculture',
  'it-mains',
  'computer-fundamentals',
  'operating-systems',
  'computer-networks',
  'dbms-sql',
  'software-engineering',
  'data-structures-programming',
  'web-mobile-development',
  'server-administration',
  'artificial-intelligence',
  'practice-mcqs',
] as const;

type ArticleStatus = 'draft' | 'published' | 'scheduled';

interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  categories: string[];
  tags: string[];
  author: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: number;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  featuredImage: string;
  featuredImageAlt: string;
  status: ArticleStatus;
  relatedSlugs: string[];
}

interface Resource {
  _id?: string;
  id?: string;
  title: string;
  description: string;
  url: string;
  category: string;
  createdAt?: string;
}

const EMPTY_ARTICLE: Article = {
  slug: '',
  title: '',
  excerpt: '',
  content: '',
  categories: [],
  tags: [],
  author: 'AcadFlow',
  publishedAt: '',
  updatedAt: '',
  readingTime: 0,
  seoTitle: '',
  seoDescription: '',
  ogImage: '',
  featuredImage: '',
  featuredImageAlt: '',
  status: 'draft',
  relatedSlugs: [],
};

/* ------------------------------------------------------------------ */
/*  Helpers                                                           */
/* ------------------------------------------------------------------ */

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function categoryLabel(slug: string): string {
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function formatDate(d: string | undefined): string {
  if (!d) return '—';
  try {
    return new Date(d).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return d;
  }
}

async function apiFetch<T = unknown>(
  url: string,
  opts: RequestInit = {},
): Promise<{ ok: boolean; data?: T; error?: string }> {
  try {
    const res = await fetch(url, {
      credentials: 'include',
      headers: { 'Content-Type': 'application/json', ...(opts.headers as Record<string, string> ?? {}) },
      ...opts,
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      return { ok: false, error: (body as Record<string, string>).error ?? `Request failed (${res.status})` };
    }
    const data = (await res.json().catch(() => ({}))) as T;
    return { ok: true, data };
  } catch (err) {
    return { ok: false, error: (err as Error).message ?? 'Network error' };
  }
}

/* ------------------------------------------------------------------ */
/*  Tiny reusable UI atoms                                            */
/* ------------------------------------------------------------------ */

function StatusBadge({ status }: { status: ArticleStatus }) {
  const map: Record<ArticleStatus, string> = {
    draft: 'bg-yellow-100 text-yellow-800',
    published: 'bg-emerald-100 text-emerald-800',
    scheduled: 'bg-blue-100 text-blue-800',
  };
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${map[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

function Spinner() {
  return (
    <svg className="inline-block h-5 w-5 animate-spin text-white" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  );
}

function Toast({ message, type, onClose }: { message: string; type: 'success' | 'error'; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div
      className={`fixed top-6 right-6 z-50 flex items-center gap-3 rounded-lg px-5 py-3 shadow-lg text-sm font-medium transition-all ${
        type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
      }`}
    >
      {type === 'success' ? '✓' : '✕'} {message}
      <button onClick={onClose} className="ml-2 opacity-70 hover:opacity-100">
        ✕
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Admin Page                                                   */
/* ------------------------------------------------------------------ */

export default function AdminPage() {
  /* ---- auth ---- */
  const [authed, setAuthed] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  /* ---- global ---- */
  const [tab, setTab] = useState<'articles' | 'resources'>('articles');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  /* ---- articles ---- */
  const [articles, setArticles] = useState<Article[]>([]);
  const [articlesLoading, setArticlesLoading] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [articleSaving, setArticleSaving] = useState(false);
  const [articleDeleting, setArticleDeleting] = useState(false);
  const [isNewArticle, setIsNewArticle] = useState(false);
  const [articleSearch, setArticleSearch] = useState('');
  const [articleFilterStatus, setArticleFilterStatus] = useState<ArticleStatus | 'all'>('all');

  /* ---- resources ---- */
  const [resources, setResources] = useState<Resource[]>([]);
  const [resourcesLoading, setResourcesLoading] = useState(false);
  const [newResource, setNewResource] = useState<Resource>({ title: '', description: '', url: '', category: '' });
  const [resourceAdding, setResourceAdding] = useState(false);

  /* ---- upload ---- */
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  /* ---------------------------------------------------------------- */
  /*  Auth check on mount                                             */
  /* ---------------------------------------------------------------- */

  useEffect(() => {
    (async () => {
      const { ok } = await apiFetch('/api/admin/articles');
      setAuthed(ok);
      setAuthChecking(false);
    })();
  }, []);

  /* ---------------------------------------------------------------- */
  /*  Data fetchers                                                   */
  /* ---------------------------------------------------------------- */

  const fetchArticles = useCallback(async () => {
    setArticlesLoading(true);
    const { ok, data, error } = await apiFetch<Article[]>('/api/admin/articles');
    if (ok && data) setArticles(data);
    else setToast({ message: error ?? 'Failed to load articles', type: 'error' });
    setArticlesLoading(false);
  }, []);

  const fetchResources = useCallback(async () => {
    setResourcesLoading(true);
    const { ok, data, error } = await apiFetch<Resource[]>('/api/admin/resources');
    if (ok && data) setResources(data);
    else setToast({ message: error ?? 'Failed to load resources', type: 'error' });
    setResourcesLoading(false);
  }, []);

  useEffect(() => {
    if (!authed) return;
    fetchArticles();
    fetchResources();
  }, [authed, fetchArticles, fetchResources]);

  /* ---------------------------------------------------------------- */
  /*  Login                                                           */
  /* ---------------------------------------------------------------- */

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError('');
    const { ok, error } = await apiFetch('/api/admin/auth', {
      method: 'POST',
      body: JSON.stringify({ password }),
    });
    if (ok) {
      setAuthed(true);
    } else {
      setLoginError(error ?? 'Invalid password');
    }
    setLoginLoading(false);
  }

  /* ---------------------------------------------------------------- */
  /*  Article CRUD                                                    */
  /* ---------------------------------------------------------------- */

  function handleNewArticle() {
    setEditingArticle({ ...EMPTY_ARTICLE });
    setIsNewArticle(true);
  }

  function handleEditArticle(a: Article) {
    setEditingArticle({ ...a });
    setIsNewArticle(false);
  }

  function handleArticleField<K extends keyof Article>(field: K, value: Article[K]) {
    setEditingArticle((prev) => {
      if (!prev) return prev;
      const next = { ...prev, [field]: value };
      if (field === 'title' && isNewArticle) {
        next.slug = slugify(value as string);
        if (!next.seoTitle) next.seoTitle = value as string;
      }
      return next;
    });
  }

  function handleCategoryToggle(cat: string) {
    setEditingArticle((prev) => {
      if (!prev) return prev;
      const cats = prev.categories.includes(cat)
        ? prev.categories.filter((c) => c !== cat)
        : [...prev.categories, cat];
      return { ...prev, categories: cats };
    });
  }

  async function handleSaveArticle() {
    if (!editingArticle) return;
    if (!editingArticle.title.trim()) {
      setToast({ message: 'Title is required', type: 'error' });
      return;
    }
    if (!editingArticle.slug.trim()) {
      setToast({ message: 'Slug is required', type: 'error' });
      return;
    }

    setArticleSaving(true);
    const payload = {
      ...editingArticle,
      updatedAt: new Date().toISOString(),
      publishedAt:
        editingArticle.status === 'published' && !editingArticle.publishedAt
          ? new Date().toISOString()
          : editingArticle.publishedAt,
      readingTime: Math.max(1, Math.ceil(editingArticle.content.split(/\s+/).length / 200)),
    };

    const method = isNewArticle ? 'POST' : 'PUT';
    const { ok, error } = await apiFetch('/api/admin/articles', {
      method,
      body: JSON.stringify(payload),
    });

    if (ok) {
      setToast({ message: isNewArticle ? 'Article created' : 'Article updated', type: 'success' });
      setEditingArticle(null);
      setIsNewArticle(false);
      fetchArticles();
    } else {
      setToast({ message: error ?? 'Failed to save article', type: 'error' });
    }
    setArticleSaving(false);
  }

  async function handleDeleteArticle() {
    if (!editingArticle) return;
    if (!confirm('Are you sure you want to delete this article? This cannot be undone.')) return;

    setArticleDeleting(true);
    const { ok, error } = await apiFetch('/api/admin/articles', {
      method: 'DELETE',
      body: JSON.stringify({ slug: editingArticle.slug }),
    });
    if (ok) {
      setToast({ message: 'Article deleted', type: 'success' });
      setEditingArticle(null);
      setIsNewArticle(false);
      fetchArticles();
    } else {
      setToast({ message: error ?? 'Failed to delete article', type: 'error' });
    }
    setArticleDeleting(false);
  }

  /* ---------------------------------------------------------------- */
  /*  Image Upload                                                    */
  /* ---------------------------------------------------------------- */

  async function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        credentials: 'include',
        body: formData,
      });
      if (!res.ok) throw new Error('Upload failed');
      const data = (await res.json()) as { url?: string };
      if (data.url) {
        handleArticleField('featuredImage', data.url);
        setToast({ message: 'Image uploaded', type: 'success' });
      }
    } catch {
      setToast({ message: 'Image upload failed', type: 'error' });
    }
    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  /* ---------------------------------------------------------------- */
  /*  Resource CRUD                                                   */
  /* ---------------------------------------------------------------- */

  async function handleAddResource(e: FormEvent) {
    e.preventDefault();
    if (!newResource.title.trim() || !newResource.url.trim()) {
      setToast({ message: 'Title and URL are required', type: 'error' });
      return;
    }
    setResourceAdding(true);
    const { ok, error } = await apiFetch('/api/admin/resources', {
      method: 'POST',
      body: JSON.stringify(newResource),
    });
    if (ok) {
      setToast({ message: 'Resource added', type: 'success' });
      setNewResource({ title: '', description: '', url: '', category: '' });
      fetchResources();
    } else {
      setToast({ message: error ?? 'Failed to add resource', type: 'error' });
    }
    setResourceAdding(false);
  }

  async function handleDeleteResource(id: string) {
    if (!confirm('Delete this resource?')) return;
    const { ok, error } = await apiFetch('/api/admin/resources', {
      method: 'DELETE',
      body: JSON.stringify({ id }),
    });
    if (ok) {
      setToast({ message: 'Resource deleted', type: 'success' });
      fetchResources();
    } else {
      setToast({ message: error ?? 'Failed to delete resource', type: 'error' });
    }
  }

  /* ---------------------------------------------------------------- */
  /*  Filtered articles                                               */
  /* ---------------------------------------------------------------- */

  const filteredArticles = articles.filter((a) => {
    const matchSearch =
      !articleSearch ||
      a.title.toLowerCase().includes(articleSearch.toLowerCase()) ||
      a.slug.toLowerCase().includes(articleSearch.toLowerCase());
    const matchStatus = articleFilterStatus === 'all' || a.status === articleFilterStatus;
    return matchSearch && matchStatus;
  });

  /* ================================================================ */
  /*  RENDER                                                          */
  /* ================================================================ */

  /* ---- Loading check ---- */
  if (authChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F7FA]">
        <div className="flex flex-col items-center gap-3">
          <Spinner />
          <p className="text-sm text-[#10243A]/60">Checking session…</p>
        </div>
      </div>
    );
  }

  /* ---- Login Screen ---- */
  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F7FA] px-4">
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-[#10243A]">AcadFlow Admin</h1>
            <p className="mt-2 text-sm text-[#10243A]/60">Sign in to manage your content</p>
          </div>
          <form
            onSubmit={handleLogin}
            className="rounded-2xl border border-[#10243A]/10 bg-white p-8 shadow-xl shadow-[#10243A]/5"
          >
            <label htmlFor="admin-password" className="mb-2 block text-sm font-medium text-[#10243A]">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              autoFocus
              className="mb-4 w-full rounded-lg border border-[#10243A]/20 bg-[#F5F7FA] px-4 py-3 text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
            />
            {loginError && (
              <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{loginError}</p>
            )}
            <button
              type="submit"
              disabled={loginLoading || !password}
              className="w-full rounded-lg bg-[#10243A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#10243A]/90 disabled:opacity-50"
            >
              {loginLoading ? <Spinner /> : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* ---- Dashboard ---- */
  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* ===== Top bar ===== */}
      <header className="sticky top-0 z-40 border-b border-[#10243A]/10 bg-[#10243A]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <img
              src="/Digital Learning Flow Icon.png"
              alt="AcadFlow Logo"
              className="h-8 w-8 rounded-lg object-cover"
            />
            <h1 className="text-lg font-bold text-white tracking-wide">
              <span className="text-[#20B8A5]">Acad</span>Flow{' '}
              <span className="ml-1 rounded bg-[#F4B942]/20 px-2 py-0.5 text-xs font-semibold text-[#F4B942]">
                ADMIN
              </span>
            </h1>
          </div>
          <div className="flex items-center gap-4 text-sm text-white/70">
            <span className="hidden sm:inline">Dashboard</span>
            <div className="h-4 w-px bg-white/20" />
            <button
              onClick={() => {
                document.cookie = 'admin_token=; Max-Age=0; path=/';
                setAuthed(false);
              }}
              className="rounded-md px-3 py-1.5 text-sm text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* ===== Tabs ===== */}
        <div className="mb-6 flex gap-1 rounded-xl border border-[#10243A]/10 bg-white p-1 shadow-sm w-fit">
          {(['articles', 'resources'] as const).map((t) => (
            <button
              key={t}
              onClick={() => {
                setTab(t);
                setEditingArticle(null);
              }}
              className={`rounded-lg px-5 py-2.5 text-sm font-medium capitalize transition ${
                tab === t
                  ? 'bg-[#10243A] text-white shadow-sm'
                  : 'text-[#10243A]/60 hover:bg-[#F5F7FA] hover:text-[#10243A]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* ============================================================ */}
        {/*  ARTICLES TAB                                                */}
        {/* ============================================================ */}
        {tab === 'articles' && !editingArticle && (
          <section>
            {/* Controls row */}
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 gap-3">
                <input
                  type="text"
                  placeholder="Search articles…"
                  value={articleSearch}
                  onChange={(e) => setArticleSearch(e.target.value)}
                  className="w-full max-w-xs rounded-lg border border-[#10243A]/15 bg-white px-4 py-2 text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                />
                <select
                  value={articleFilterStatus}
                  onChange={(e) => setArticleFilterStatus(e.target.value as ArticleStatus | 'all')}
                  className="rounded-lg border border-[#10243A]/15 bg-white px-3 py-2 text-sm text-[#10243A] focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                >
                  <option value="all">All Status</option>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="scheduled">Scheduled</option>
                </select>
              </div>
              <button
                onClick={handleNewArticle}
                className="inline-flex items-center gap-2 rounded-lg bg-[#20B8A5] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1aa393]"
              >
                <span className="text-lg leading-none">+</span> New Article
              </button>
            </div>

            {/* Article list */}
            {articlesLoading ? (
              <div className="py-20 text-center">
                <Spinner />
              </div>
            ) : filteredArticles.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#10243A]/15 bg-white py-20 text-center">
                <p className="text-[#10243A]/50 text-sm">
                  {articles.length === 0 ? 'No articles yet. Create your first one!' : 'No articles match your filters.'}
                </p>
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-[#10243A]/10 bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#10243A]/10 bg-[#F5F7FA]/60">
                        <th className="px-5 py-3 text-left font-semibold text-[#10243A]/70">Status</th>
                        <th className="px-5 py-3 text-left font-semibold text-[#10243A]/70">Title</th>
                        <th className="hidden px-5 py-3 text-left font-semibold text-[#10243A]/70 md:table-cell">
                          Categories
                        </th>
                        <th className="hidden px-5 py-3 text-left font-semibold text-[#10243A]/70 sm:table-cell">
                          Date
                        </th>
                        <th className="px-5 py-3" />
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#10243A]/5">
                      {filteredArticles.map((a) => (
                        <tr key={a.slug} className="transition hover:bg-[#F5F7FA]/50">
                          <td className="px-5 py-3.5">
                            <StatusBadge status={a.status} />
                          </td>
                          <td className="max-w-xs truncate px-5 py-3.5 font-medium text-[#10243A]">{a.title}</td>
                          <td className="hidden max-w-[200px] truncate px-5 py-3.5 text-[#10243A]/60 md:table-cell">
                            {a.categories.map(categoryLabel).join(', ') || '—'}
                          </td>
                          <td className="hidden whitespace-nowrap px-5 py-3.5 text-[#10243A]/60 sm:table-cell">
                            {formatDate(a.publishedAt || a.updatedAt)}
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <button
                              onClick={() => handleEditArticle(a)}
                              className="rounded-md px-3 py-1.5 text-sm font-medium text-[#20B8A5] transition hover:bg-[#20B8A5]/10"
                            >
                              Edit
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="border-t border-[#10243A]/5 bg-[#F5F7FA]/40 px-5 py-3 text-xs text-[#10243A]/50">
                  {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''}
                </div>
              </div>
            )}
          </section>
        )}

        {/* ============================================================ */}
        {/*  ARTICLE EDITOR                                              */}
        {/* ============================================================ */}
        {tab === 'articles' && editingArticle && (
          <section>
            {/* Back button */}
            <button
              onClick={() => {
                setEditingArticle(null);
                setIsNewArticle(false);
              }}
              className="mb-4 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-[#10243A]/60 transition hover:bg-white hover:text-[#10243A]"
            >
              ← Back to list
            </button>

            <div className="grid gap-6 lg:grid-cols-3">
              {/* ---- Main column ---- */}
              <div className="space-y-5 lg:col-span-2">
                {/* Title */}
                <div className="rounded-2xl border border-[#10243A]/10 bg-white p-6 shadow-sm">
                  <label className="mb-1.5 block text-sm font-semibold text-[#10243A]">Title</label>
                  <input
                    type="text"
                    value={editingArticle.title}
                    onChange={(e) => handleArticleField('title', e.target.value)}
                    placeholder="Article title"
                    className="w-full rounded-lg border border-[#10243A]/15 bg-[#F5F7FA] px-4 py-3 text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                  />
                </div>

                {/* Slug */}
                <div className="rounded-2xl border border-[#10243A]/10 bg-white p-6 shadow-sm">
                  <label className="mb-1.5 block text-sm font-semibold text-[#10243A]">Slug</label>
                  <input
                    type="text"
                    value={editingArticle.slug}
                    onChange={(e) => handleArticleField('slug', slugify(e.target.value))}
                    placeholder="article-slug"
                    className="w-full rounded-lg border border-[#10243A]/15 bg-[#F5F7FA] px-4 py-3 font-mono text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                  />
                  <p className="mt-1.5 text-xs text-[#10243A]/40">
                    URL: /articles/{editingArticle.slug || '…'}
                  </p>
                </div>

                {/* Excerpt */}
                <div className="rounded-2xl border border-[#10243A]/10 bg-white p-6 shadow-sm">
                  <label className="mb-1.5 block text-sm font-semibold text-[#10243A]">Excerpt</label>
                  <textarea
                    value={editingArticle.excerpt}
                    onChange={(e) => handleArticleField('excerpt', e.target.value)}
                    rows={3}
                    placeholder="Brief description of the article…"
                    className="w-full resize-y rounded-lg border border-[#10243A]/15 bg-[#F5F7FA] px-4 py-3 text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                  />
                </div>

                {/* Content */}
                <div className="rounded-2xl border border-[#10243A]/10 bg-white p-6 shadow-sm">
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="text-sm font-semibold text-[#10243A]">Content (HTML)</label>
                    <span className="text-xs text-[#10243A]/40">
                      ~{Math.max(1, Math.ceil(editingArticle.content.split(/\s+/).filter(Boolean).length / 200))} min
                      read
                    </span>
                  </div>
                  <textarea
                    value={editingArticle.content}
                    onChange={(e) => handleArticleField('content', e.target.value)}
                    rows={18}
                    placeholder="<h2>Introduction</h2>\n<p>Write your article content here using HTML…</p>"
                    className="w-full resize-y rounded-lg border border-[#10243A]/15 bg-[#F5F7FA] px-4 py-3 font-mono text-sm leading-relaxed text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                  />
                </div>
              </div>

              {/* ---- Sidebar column ---- */}
              <div className="space-y-5">
                {/* Actions card */}
                <div className="rounded-2xl border border-[#10243A]/10 bg-white p-6 shadow-sm">
                  <h3 className="mb-4 text-sm font-semibold text-[#10243A]">Publish</h3>
                  {/* Status */}
                  <label className="mb-1.5 block text-xs font-medium text-[#10243A]/60">Status</label>
                  <select
                    value={editingArticle.status}
                    onChange={(e) => handleArticleField('status', e.target.value as ArticleStatus)}
                    className="mb-4 w-full rounded-lg border border-[#10243A]/15 bg-[#F5F7FA] px-3 py-2 text-sm text-[#10243A] focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="scheduled">Scheduled</option>
                  </select>

                  {/* Author */}
                  <label className="mb-1.5 block text-xs font-medium text-[#10243A]/60">Author</label>
                  <input
                    type="text"
                    value={editingArticle.author}
                    onChange={(e) => handleArticleField('author', e.target.value)}
                    className="mb-4 w-full rounded-lg border border-[#10243A]/15 bg-[#F5F7FA] px-3 py-2 text-sm text-[#10243A] focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                  />

                  {/* Buttons */}
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={handleSaveArticle}
                      disabled={articleSaving}
                      className="w-full rounded-lg bg-[#20B8A5] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1aa393] disabled:opacity-50"
                    >
                      {articleSaving ? <Spinner /> : isNewArticle ? 'Create Article' : 'Update Article'}
                    </button>
                    {!isNewArticle && (
                      <button
                        onClick={() => window.open(`/articles/${editingArticle.slug}`, '_blank')}
                        className="w-full rounded-lg border border-[#10243A]/15 bg-white px-4 py-2.5 text-sm font-medium text-[#10243A] transition hover:bg-[#F5F7FA]"
                      >
                        Preview ↗
                      </button>
                    )}
                    {!isNewArticle && (
                      <button
                        onClick={handleDeleteArticle}
                        disabled={articleDeleting}
                        className="w-full rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                      >
                        {articleDeleting ? <Spinner /> : 'Delete Article'}
                      </button>
                    )}
                  </div>
                </div>

                {/* Categories */}
                <div className="rounded-2xl border border-[#10243A]/10 bg-white p-6 shadow-sm">
                  <h3 className="mb-3 text-sm font-semibold text-[#10243A]">Categories</h3>
                  <div className="max-h-64 space-y-1.5 overflow-y-auto pr-1">
                    {CATEGORIES.map((cat) => (
                      <label
                        key={cat}
                        className="flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 text-sm transition hover:bg-[#F5F7FA]"
                      >
                        <input
                          type="checkbox"
                          checked={editingArticle.categories.includes(cat)}
                          onChange={() => handleCategoryToggle(cat)}
                          className="h-4 w-4 rounded border-[#10243A]/30 text-[#20B8A5] focus:ring-[#20B8A5]/40 accent-[#20B8A5]"
                        />
                        <span className="text-[#10243A]/80">{categoryLabel(cat)}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div className="rounded-2xl border border-[#10243A]/10 bg-white p-6 shadow-sm">
                  <h3 className="mb-3 text-sm font-semibold text-[#10243A]">Tags</h3>
                  <input
                    type="text"
                    value={editingArticle.tags.join(', ')}
                    onChange={(e) =>
                      handleArticleField(
                        'tags',
                        e.target.value
                          .split(',')
                          .map((t) => t.trim())
                          .filter(Boolean),
                      )
                    }
                    placeholder="tag1, tag2, tag3"
                    className="w-full rounded-lg border border-[#10243A]/15 bg-[#F5F7FA] px-3 py-2 text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                  />
                  <p className="mt-1.5 text-xs text-[#10243A]/40">Separate tags with commas</p>
                </div>

                {/* Featured Image */}
                <div className="rounded-2xl border border-[#10243A]/10 bg-white p-6 shadow-sm">
                  <h3 className="mb-3 text-sm font-semibold text-[#10243A]">Featured Image</h3>
                  <input
                    type="text"
                    value={editingArticle.featuredImage}
                    onChange={(e) => handleArticleField('featuredImage', e.target.value)}
                    placeholder="Image URL or upload below"
                    className="mb-2 w-full rounded-lg border border-[#10243A]/15 bg-[#F5F7FA] px-3 py-2 text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                  />
                  <input
                    type="text"
                    value={editingArticle.featuredImageAlt}
                    onChange={(e) => handleArticleField('featuredImageAlt', e.target.value)}
                    placeholder="Alt text for the image"
                    className="mb-3 w-full rounded-lg border border-[#10243A]/15 bg-[#F5F7FA] px-3 py-2 text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                  />
                  <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="w-full rounded-lg border border-dashed border-[#10243A]/20 bg-[#F5F7FA] px-4 py-2.5 text-sm font-medium text-[#10243A]/60 transition hover:border-[#20B8A5] hover:text-[#20B8A5] disabled:opacity-50"
                  >
                    {uploading ? <Spinner /> : '📁 Upload Image'}
                  </button>
                  {editingArticle.featuredImage && (
                    <div className="mt-3 overflow-hidden rounded-lg border border-[#10243A]/10">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={editingArticle.featuredImage}
                        alt={editingArticle.featuredImageAlt || 'Featured image preview'}
                        className="h-36 w-full object-cover"
                      />
                    </div>
                  )}
                </div>

                {/* SEO */}
                <div className="rounded-2xl border border-[#10243A]/10 bg-white p-6 shadow-sm">
                  <h3 className="mb-3 text-sm font-semibold text-[#10243A]">SEO</h3>
                  <label className="mb-1.5 block text-xs font-medium text-[#10243A]/60">SEO Title</label>
                  <input
                    type="text"
                    value={editingArticle.seoTitle}
                    onChange={(e) => handleArticleField('seoTitle', e.target.value)}
                    placeholder="Page title for search engines"
                    className="mb-3 w-full rounded-lg border border-[#10243A]/15 bg-[#F5F7FA] px-3 py-2 text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                  />
                  <label className="mb-1.5 block text-xs font-medium text-[#10243A]/60">SEO Description</label>
                  <textarea
                    value={editingArticle.seoDescription}
                    onChange={(e) => handleArticleField('seoDescription', e.target.value)}
                    rows={3}
                    placeholder="Meta description for search results"
                    className="mb-1 w-full resize-y rounded-lg border border-[#10243A]/15 bg-[#F5F7FA] px-3 py-2 text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                  />
                  <p className="text-xs text-[#10243A]/40">
                    {editingArticle.seoDescription.length}/160 characters
                  </p>

                  <label className="mb-1.5 mt-3 block text-xs font-medium text-[#10243A]/60">OG Image URL</label>
                  <input
                    type="text"
                    value={editingArticle.ogImage}
                    onChange={(e) => handleArticleField('ogImage', e.target.value)}
                    placeholder="Open Graph image URL"
                    className="w-full rounded-lg border border-[#10243A]/15 bg-[#F5F7FA] px-3 py-2 text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                  />
                </div>

                {/* Related Slugs */}
                <div className="rounded-2xl border border-[#10243A]/10 bg-white p-6 shadow-sm">
                  <h3 className="mb-3 text-sm font-semibold text-[#10243A]">Related Articles</h3>
                  <input
                    type="text"
                    value={editingArticle.relatedSlugs.join(', ')}
                    onChange={(e) =>
                      handleArticleField(
                        'relatedSlugs',
                        e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      )
                    }
                    placeholder="slug-1, slug-2"
                    className="w-full rounded-lg border border-[#10243A]/15 bg-[#F5F7FA] px-3 py-2 text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                  />
                  <p className="mt-1.5 text-xs text-[#10243A]/40">Comma-separated article slugs</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ============================================================ */}
        {/*  RESOURCES TAB                                               */}
        {/* ============================================================ */}
        {tab === 'resources' && (
          <section className="grid gap-6 lg:grid-cols-3">
            {/* Add form */}
            <div className="lg:col-span-1">
              <form
                onSubmit={handleAddResource}
                className="rounded-2xl border border-[#10243A]/10 bg-white p-6 shadow-sm"
              >
                <h3 className="mb-4 text-sm font-semibold text-[#10243A]">Add Resource</h3>
                <div className="space-y-3">
                  <input
                    type="text"
                    value={newResource.title}
                    onChange={(e) => setNewResource((p) => ({ ...p, title: e.target.value }))}
                    placeholder="Resource title *"
                    className="w-full rounded-lg border border-[#10243A]/15 bg-[#F5F7FA] px-3 py-2.5 text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                  />
                  <textarea
                    value={newResource.description}
                    onChange={(e) => setNewResource((p) => ({ ...p, description: e.target.value }))}
                    rows={2}
                    placeholder="Description"
                    className="w-full resize-y rounded-lg border border-[#10243A]/15 bg-[#F5F7FA] px-3 py-2.5 text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                  />
                  <input
                    type="url"
                    value={newResource.url}
                    onChange={(e) => setNewResource((p) => ({ ...p, url: e.target.value }))}
                    placeholder="URL *"
                    className="w-full rounded-lg border border-[#10243A]/15 bg-[#F5F7FA] px-3 py-2.5 text-sm text-[#10243A] placeholder:text-[#10243A]/40 focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                  />
                  <select
                    value={newResource.category}
                    onChange={(e) => setNewResource((p) => ({ ...p, category: e.target.value }))}
                    className="w-full rounded-lg border border-[#10243A]/15 bg-[#F5F7FA] px-3 py-2.5 text-sm text-[#10243A] focus:border-[#20B8A5] focus:outline-none focus:ring-2 focus:ring-[#20B8A5]/30"
                  >
                    <option value="">Select category</option>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {categoryLabel(c)}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    disabled={resourceAdding}
                    className="w-full rounded-lg bg-[#20B8A5] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1aa393] disabled:opacity-50"
                  >
                    {resourceAdding ? <Spinner /> : 'Add Resource'}
                  </button>
                </div>
              </form>
            </div>

            {/* Resource list */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-[#10243A]/10 bg-white shadow-sm">
                <div className="border-b border-[#10243A]/10 px-6 py-4">
                  <h3 className="text-sm font-semibold text-[#10243A]">
                    Resources{' '}
                    <span className="ml-1 text-[#10243A]/40 font-normal">({resources.length})</span>
                  </h3>
                </div>
                {resourcesLoading ? (
                  <div className="py-16 text-center">
                    <Spinner />
                  </div>
                ) : resources.length === 0 ? (
                  <div className="py-16 text-center text-sm text-[#10243A]/50">No resources yet.</div>
                ) : (
                  <ul className="divide-y divide-[#10243A]/5">
                    {resources.map((r) => {
                      const id = r._id ?? r.id ?? '';
                      return (
                        <li key={id} className="flex items-start justify-between gap-4 px-6 py-4 transition hover:bg-[#F5F7FA]/50">
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-medium text-[#10243A]">{r.title}</p>
                            {r.description && (
                              <p className="mt-0.5 truncate text-sm text-[#10243A]/60">{r.description}</p>
                            )}
                            <div className="mt-1 flex items-center gap-3 text-xs text-[#10243A]/40">
                              <a
                                href={r.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="truncate text-[#20B8A5] hover:underline"
                              >
                                {r.url}
                              </a>
                              {r.category && <span>· {categoryLabel(r.category)}</span>}
                            </div>
                          </div>
                          <button
                            onClick={() => handleDeleteResource(id)}
                            className="shrink-0 rounded-md px-3 py-1.5 text-xs font-medium text-red-500 transition hover:bg-red-50"
                          >
                            Delete
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          </section>
        )}

      </main>

      {/* ===== Footer ===== */}
      <footer className="mt-12 border-t border-[#10243A]/10 bg-white py-6 text-center text-xs text-[#10243A]/40">
        AcadFlow Admin Dashboard &middot; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
