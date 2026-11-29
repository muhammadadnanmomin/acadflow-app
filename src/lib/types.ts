export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  categories: string[];
  tags: string[];
  author: string;
  publishedAt: string;
  updatedAt?: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  readingTime: number;
  seoTitle?: string;
  seoDescription?: string;
  ogImage?: string;
  status: 'draft' | 'published' | 'scheduled';
  scheduledAt?: string;
  relatedSlugs?: string[];
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  icon?: string;
  color?: string;
  parentSlug?: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  fileUrl: string;
  fileType: 'pdf' | 'doc' | 'link';
  category: string;
  downloadCount: number;
  createdAt: string;
}

export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  videoId: string;
  thumbnailUrl?: string;
  publishedAt: string;
  duration?: string;
  isUpcoming?: boolean;
}

export interface SiteConfig {
  name: string;
  author: string;
  tagline: string;
  domain: string;
  url: string;
  description: string;
  socialLinks: {
    twitter?: string;
    linkedin?: string;
  };
}
