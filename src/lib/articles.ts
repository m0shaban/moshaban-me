import type { Locale } from '@/types';

export type ArticleCategory = 'policy' | 'enterprise-ai' | 'fde' | 'youth' | 'engineering';

export type MarkdownBlock =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'ul'; items: string[] };

export interface MarkdownArticle {
  slug: string;
  status: 'published' | 'draft';
  publishDate: string;
  dateLabel: { ar: string; en: string };
  category: ArticleCategory;
  categoryLabel: { ar: string; en: string };
  featured: boolean;
  title: { ar: string; en: string };
  excerpt: { ar: string; en: string };
  readTime: { ar: string; en: string };
  relatedUrl?: string;
  relatedLabel?: string;
  blocks: {
    ar: MarkdownBlock[];
    en: MarkdownBlock[];
  };
}

export const CATEGORY_LABELS: Record<ArticleCategory, { ar: string; en: string }> = {
  'enterprise-ai': { ar: 'الذكاء الاصطناعي للمؤسسات', en: 'Enterprise AI' },
  fde: { ar: 'هندسة الحلول الميدانية', en: 'Field Engineering (FDE)' },
  policy: { ar: 'السياسات والسيادة الرقمية', en: 'Policy & Sovereignty' },
  youth: { ar: 'الشباب وسوق العمل', en: 'Youth & Careers' },
  engineering: { ar: 'الهندسة والمصدر المفتوح', en: 'Engineering & Open Source' },
};

const AR_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

const EN_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function formatDates(isoDate: string): { ar: string; en: string } {
  const parts = isoDate.split('-').map((n) => Number.parseInt(n, 10));
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return { ar: isoDate, en: isoDate };
  }
  const [y, m, d] = parts;
  const mIdx = Math.max(0, Math.min(11, m - 1));
  return {
    ar: `${d} ${AR_MONTHS[mIdx]} ${y}`,
    en: `${EN_MONTHS[mIdx]} ${d}, ${y}`,
  };
}

function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf(':');
    if (idx === -1) continue;
    const key = trimmed.slice(0, idx).trim();
    let val = trimmed.slice(idx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    meta[key] = val;
  }
  return { meta, body: match[2] };
}

function parseMarkdownBlocks(text: string): MarkdownBlock[] {
  const blocks: MarkdownBlock[] = [];
  const lines = text.split(/\r?\n/);
  let paraBuffer: string[] = [];
  let listBuffer: string[] = [];

  const flushPara = () => {
    if (paraBuffer.length) {
      blocks.push({ type: 'p', text: paraBuffer.join(' ').trim() });
      paraBuffer = [];
    }
  };

  const flushList = () => {
    if (listBuffer.length) {
      blocks.push({ type: 'ul', items: [...listBuffer] });
      listBuffer = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushPara();
      flushList();
      continue;
    }
    if (line.startsWith('## ')) {
      flushPara();
      flushList();
      blocks.push({ type: 'h2', text: line.slice(3).trim() });
    } else if (line.startsWith('> ')) {
      flushPara();
      flushList();
      blocks.push({ type: 'quote', text: line.slice(2).trim() });
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      flushPara();
      listBuffer.push(line.slice(2).trim());
    } else {
      flushList();
      paraBuffer.push(line);
    }
  }
  flushPara();
  flushList();
  return blocks;
}

const rawModules = import.meta.glob('/content/articles/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function normalizeCategory(value: string | undefined): ArticleCategory {
  if (
    value === 'policy' ||
    value === 'enterprise-ai' ||
    value === 'fde' ||
    value === 'youth' ||
    value === 'engineering'
  ) {
    return value;
  }
  return 'enterprise-ai';
}

const ALL_PARSED: MarkdownArticle[] = Object.entries(rawModules).map(([filePath, raw]) => {
  const { meta, body } = parseFrontmatter(raw);
  const fileSlug = filePath.split('/').pop()?.replace(/\.md$/, '') || 'article';
  const slug = meta.slug || fileSlug;
  const category = normalizeCategory(meta.category);
  const publishDate = meta.publishDate || '2026-12-20';

  const [arRaw, enRaw] = body.split(/\r?\n---EN---\r?\n/);

  return {
    slug,
    status: meta.status === 'draft' ? 'draft' : 'published',
    publishDate,
    dateLabel: formatDates(publishDate),
    category,
    categoryLabel: CATEGORY_LABELS[category],
    featured: meta.featured === 'true',
    title: {
      ar: meta.title_ar || slug,
      en: meta.title_en || meta.title_ar || slug,
    },
    excerpt: {
      ar: meta.excerpt_ar || '',
      en: meta.excerpt_en || meta.excerpt_ar || '',
    },
    readTime: {
      ar: meta.readTime_ar || '4 دقائق قراءة',
      en: meta.readTime_en || '4 min read',
    },
    relatedUrl: meta.relatedUrl || undefined,
    relatedLabel: meta.relatedLabel || undefined,
    blocks: {
      ar: parseMarkdownBlocks(arRaw || ''),
      en: parseMarkdownBlocks(enRaw || arRaw || ''),
    },
  };
});

export function getPublishedArticles(): MarkdownArticle[] {
  const today = new Date().toISOString().slice(0, 10);
  return ALL_PARSED.filter((a) => a.status === 'published' && a.publishDate <= today).sort((a, b) =>
    b.publishDate.localeCompare(a.publishDate),
  );
}

export function getScheduledCount(): number {
  const today = new Date().toISOString().slice(0, 10);
  return ALL_PARSED.filter((a) => a.status === 'published' && a.publishDate > today).length;
}

export function getArticleBySlug(slug: string): MarkdownArticle | undefined {
  return getPublishedArticles().find((a) => a.slug === slug);
}

export function getRelatedArticles(current: MarkdownArticle, limit = 3): MarkdownArticle[] {
  const all = getPublishedArticles().filter((a) => a.slug !== current.slug);
  const sameCategory = all.filter((a) => a.category === current.category);
  const others = all.filter((a) => a.category !== current.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export function getArticleShareUrl(slug: string): string {
  if (typeof window !== 'undefined' && window.location.origin.startsWith('http')) {
    return `${window.location.origin}/articles/${slug}`;
  }
  return `https://moshaban.me/articles/${slug}`;
}

export function getCategoryLabel(cat: ArticleCategory, locale: Locale): string {
  return CATEGORY_LABELS[cat][locale];
}
