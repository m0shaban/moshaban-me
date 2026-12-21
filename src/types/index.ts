export type Locale = 'ar' | 'en';
export type Theme = 'light' | 'dark';

export interface Bilingual {
  ar: string;
  en: string;
}

export interface PolicyPillar {
  index: string;
  title: Bilingual;
  thesis: Bilingual;
  actions: {
    ar: string[];
    en: string[];
  };
}

export interface TimelineItem {
  period: string;
  track: 'institutional' | 'executive' | 'civic' | 'academic';
  role: Bilingual;
  entity: Bilingual;
  summary: Bilingual;
  evidence?: Bilingual;
}

export interface TvAppearance {
  id: string;
  program: Bilingual;
  network: Bilingual;
  year: string;
  roleTitle: Bilingual;
  summary: Bilingual;
  quote: Bilingual;
  stillSrc?: string;
  youtubeId?: string;
  youtubeUrl?: string;
}

export interface FieldPhotoItem {
  id: string;
  src: string;
  year: string;
  title: Bilingual;
  context: Bilingual;
}

export interface HonorDocument {
  id: string;
  src: string;
  year: string;
  title: Bilingual;
  issuer: Bilingual;
  detail: Bilingual;
}

export interface OpenSourceAsset {
  id: string;
  name: string;
  registry: 'PyPI' | 'npm' | 'MIT Kit' | 'Upstream PR';
  version: string;
  summary: Bilingual;
  repoUrl: string;
  liveUrl: string;
}

export interface DeployedSystemItem {
  id: string;
  year: string;
  name: Bilingual;
  context: Bilingual;
  summary: Bilingual;
  outcome: Bilingual;
}

export interface ArticleSection {
  id: string;
  heading: Bilingual;
  paragraphs: {
    ar: string[];
    en: string[];
  };
}

export interface EditorialArticle {
  slug: string;
  date: string;
  dateLabel: Bilingual;
  category: 'policy' | 'engineering' | 'youth';
  categoryLabel: Bilingual;
  readTime: Bilingual;
  featured?: boolean;
  title: Bilingual;
  excerpt: Bilingual;
  relatedUrl?: string;
  relatedLabel?: Bilingual;
  sections: ArticleSection[];
}
