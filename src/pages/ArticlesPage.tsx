import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Copy,
  Rss,
  Search,
  Share2,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { getSiteCopy } from '@/data/identity';
import {
  CATEGORY_LABELS,
  getArticleBySlug,
  getArticleShareUrl,
  getPublishedArticles,
  getRelatedArticles,
  type ArticleCategory,
} from '@/lib/articles';
import { ReadingProgress, Reveal } from '@/components/Motion';
import { AuthorSignature } from '@/components/AuthorSignature';
import { ArticleDiagram } from '@/components/ArticleDiagram';

const CATEGORIES: Array<'all' | ArticleCategory> = [
  'all',
  'enterprise-ai',
  'fde',
  'policy',
  'youth',
  'engineering',
  'perspectives',
];

export function ArticlesPage({ slug }: { slug?: string }) {
  const { locale, navigate } = useSite();
  const copy = getSiteCopy(locale);
  const BackIcon = locale === 'ar' ? ArrowRight : ArrowLeft;
  const [selectedCategory, setSelectedCategory] = useState<'all' | ArticleCategory>('all');
  const [query, setQuery] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  const published = useMemo(() => getPublishedArticles(), []);

  if (slug) {
    const article = getArticleBySlug(slug);
    if (!article) {
      return (
        <main className="main">
          <button type="button" className="section-more" onClick={() => navigate('/articles')}>
            <BackIcon size={14} aria-hidden="true" />
            <span>{copy.articles.back}</span>
          </button>
          <h1 className="page-title" style={{ marginTop: 18 }}>
            404
          </h1>
        </main>
      );
    }

    const shareUrl = getArticleShareUrl(article.slug);
    const shareTitle = encodeURIComponent(article.title[locale]);
    const shareUrlEnc = encodeURIComponent(shareUrl);
    const related = getRelatedArticles(article, 3);

    const handleCopy = () => {
      void navigator.clipboard?.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1500);
    };

    return (
      <>
        <ReadingProgress />
        <main className="main">
          <button
            type="button"
            className="section-more"
            onClick={() => navigate('/articles')}
            style={{ marginBottom: 22 }}
          >
            <BackIcon size={14} aria-hidden="true" />
            <span>{copy.articles.back}</span>
          </button>

          <article className="prose">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
              <span className="badge badge--brass">{article.categoryLabel[locale]}</span>
              <span className="badge" style={{ gap: 5 }}>
                <Calendar size={11} aria-hidden="true" />
                <span>{article.dateLabel[locale]}</span>
              </span>
              <span className="badge" style={{ gap: 5 }}>
                <Clock size={11} aria-hidden="true" />
                <span>{article.readTime[locale]}</span>
              </span>
            </div>

            <h1 className="page-title">{article.title[locale]}</h1>
            <p className="page-lede" style={{ marginBottom: 22 }}>
              {article.excerpt[locale]}
            </p>

            {/* ── Editorial Cover Illustration ───────────────────────── */}
            <figure className="article-cover">
              <img src={article.cover} alt={article.title[locale]} />
            </figure>

            {article.sourceNote && (
              <div className="article-source-note">
                <BookOpen size={15} strokeWidth={1.7} style={{ color: 'var(--brass)', flexShrink: 0 }} aria-hidden="true" />
                <span>{article.sourceNote[locale]}</span>
              </div>
            )}

            {/* ── Auto Table of Contents for Long-Form Essays ────────── */}
            {(() => {
              const toc = article.blocks[locale].filter(
                (b): b is Extract<typeof b, { type: 'h2' }> => b.type === 'h2',
              );
              if (toc.length < 3) return null;
              return (
                <nav className="article-toc" aria-label={locale === 'ar' ? 'فهرس المقال' : 'Table of contents'}>
                  <span className="article-toc__title">
                    {locale === 'ar' ? 'في هذا المقال' : 'In this essay'}
                  </span>
                  <ol className="article-toc__list">
                    {toc.map((h) => (
                      <li key={h.id}>
                        <a href={`#${h.id}`}>{h.text}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              );
            })()}

            {article.relatedUrl && (
              <div style={{ marginBottom: 24 }}>
                <a
                  href={article.relatedUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="section-more"
                >
                  <span>
                    {copy.articles.related}: {article.relatedLabel || article.relatedUrl}
                  </span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            )}

            {article.blocks[locale].map((blk, idx) => {
              if (blk.type === 'h2') return <h2 key={idx} id={blk.id}>{blk.text}</h2>;
              if (blk.type === 'h3') return <h3 key={idx}>{blk.text}</h3>;
              if (blk.type === 'diagram') {
                return <ArticleDiagram key={idx} id={blk.id} locale={locale} />;
              }
              if (blk.type === 'table') {
                return (
                  <div key={idx} className="table-wrap">
                    <table className="prose-table">
                      <thead>
                        <tr>
                          {blk.headers.map((h, hi) => (
                            <th key={hi}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {blk.rows.map((r, ri) => (
                          <tr key={ri}>
                            {r.map((cell, ci) => (
                              <td key={ci}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }
              if (blk.type === 'quote') {
                return (
                  <blockquote key={idx} className="press-quote" style={{ margin: '20px 0' }}>
                    {blk.text}
                  </blockquote>
                );
              }
              if (blk.type === 'ul') {
                return (
                  <ul key={idx} className="card__list" style={{ marginBottom: 18, fontSize: 15.5 }}>
                    {blk.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                );
              }
              return <p key={idx}>{blk.text}</p>;
            })}

            {/* ── Clean Share Bar ──────────────────────────────────────── */}
            <div
              style={{
                marginTop: 40,
                paddingTop: 20,
                borderTop: '1px solid var(--border)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: 'var(--ink-subtle)',
                  marginInlineEnd: 4,
                }}
              >
                <Share2 size={13} aria-hidden="true" />
                <span>{locale === 'ar' ? 'مشاركة:' : 'Share:'}</span>
              </span>
              <button type="button" className="ctrl-btn" onClick={handleCopy}>
                {copiedLink ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>
                  {copiedLink
                    ? locale === 'ar'
                      ? 'تم نسخ الرابط'
                      : 'Link copied'
                    : locale === 'ar'
                      ? 'نسخ رابط المقال'
                      : 'Copy link'}
                </span>
              </button>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrlEnc}`}
                target="_blank"
                rel="noreferrer noopener"
                className="ctrl-btn"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrlEnc}`}
                target="_blank"
                rel="noreferrer noopener"
                className="ctrl-btn"
              >
                <span>X</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href={`https://wa.me/?text=${shareTitle}%20${shareUrlEnc}`}
                target="_blank"
                rel="noreferrer noopener"
                className="ctrl-btn"
              >
                <span>WhatsApp</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>

            {/* ── Author Signature Card with Editorial Ink Portrait ────── */}
            <AuthorSignature />
          </article>

          {/* ── Internal SEO Cross-Links (Related Articles) ────────────── */}
          {related.length > 0 && (
            <Reveal>
              <section className="section">
                <div className="section-header">
                  <h2 className="section-title">
                    {locale === 'ar' ? 'مقالات ذات صلة' : 'Related Articles'}
                  </h2>
                </div>
                <div className="article-grid">
                  {related.map((rel) => (
                    <a
                      key={rel.slug}
                      href={`/articles/${rel.slug}`}
                      className="article-card"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/articles/${rel.slug}`);
                      }}
                    >
                      <div className="article-card__cover">
                        <img src={rel.cover} alt={rel.title[locale]} loading="lazy" />
                      </div>
                      <div className="article-card__body">
                        <span className="badge badge--brass" style={{ alignSelf: 'flex-start' }}>
                          {rel.categoryLabel[locale]}
                        </span>
                        <h3 className="article-card__title">{rel.title[locale]}</h3>
                        <p className="article-card__excerpt">{rel.excerpt[locale]}</p>
                        <div className="article-card__foot">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                            <Calendar size={12} aria-hidden="true" />
                            <span>{rel.dateLabel[locale]}</span>
                          </span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                            <Clock size={12} aria-hidden="true" />
                            <span>{rel.readTime[locale]}</span>
                          </span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </section>
            </Reveal>
          )}
        </main>
      </>
    );
  }

  const filtered = published.filter((art) => {
    if (selectedCategory !== 'all' && art.category !== selectedCategory) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      art.title[locale].toLowerCase().includes(q) ||
      art.excerpt[locale].toLowerCase().includes(q) ||
      art.title.en.toLowerCase().includes(q)
    );
  });

  return (
    <main className="main">
      <div className="page-head">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <span className="section-kicker">
            <BookOpen size={13} strokeWidth={1.8} aria-hidden="true" />
            <span>{copy.articles.kicker}</span>
          </span>
          <a href="/rss.xml" target="_blank" rel="noreferrer noopener" className="ctrl-btn">
            <Rss size={14} aria-hidden="true" />
            <span>RSS</span>
          </a>
        </div>
        <h1 className="page-title">{copy.articles.title}</h1>
        <p className="page-lede">{copy.articles.lede}</p>
      </div>

      {/* ── Search & Category Filters ────────────────────────────────── */}
      <section className="section" style={{ marginTop: 32 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            marginBottom: 24,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const label =
                cat === 'all'
                  ? locale === 'ar'
                    ? `الكل (${published.length})`
                    : `All (${published.length})`
                  : CATEGORY_LABELS[cat][locale];
              return (
                <button
                  key={cat}
                  type="button"
                  className={`ctrl-btn${active ? ' badge--brass' : ''}`}
                  style={
                    active
                      ? {
                          borderColor: 'var(--brass-border)',
                          backgroundColor: 'var(--brass-soft)',
                          color: 'var(--brass)',
                        }
                      : undefined
                  }
                  onClick={() => setSelectedCategory(cat)}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '0 12px',
              height: 36,
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-strong)',
              backgroundColor: 'var(--bg-surface)',
              minWidth: 220,
            }}
          >
            <Search size={14} style={{ color: 'var(--ink-subtle)' }} aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={locale === 'ar' ? 'ابحث في المقالات...' : 'Search articles...'}
              aria-label={locale === 'ar' ? 'ابحث في المقالات' : 'Search articles'}
              style={{
                border: 'none',
                background: 'transparent',
                outline: 'none',
                color: 'var(--ink)',
                font: 'inherit',
                fontSize: 13.5,
                width: '100%',
              }}
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <BookOpen size={24} strokeWidth={1.6} style={{ color: 'var(--brass)' }} aria-hidden="true" />
            <h2 className="article-card__title">
              {locale === 'ar' ? 'لا توجد مقالات مطابقة لبحثك' : 'No matching articles found'}
            </h2>
            <p className="article-card__excerpt" style={{ maxWidth: 420 }}>
              {locale === 'ar'
                ? 'جرّب كلمة بحث مختلفة أو اعرض جميع التصنيفات المتاحة.'
                : 'Try another keyword or reset the category filter to browse all essays.'}
            </p>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setSelectedCategory('all');
                setQuery('');
              }}
            >
              {locale === 'ar' ? 'عرض جميع المقالات' : 'Show all articles'}
            </button>
          </div>
        ) : (
          <div className="article-grid">
            {filtered.map((art) => (
              <a
                key={art.slug}
                href={`/articles/${art.slug}`}
                className="article-card"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/articles/${art.slug}`);
                }}
              >
                <div className="article-card__cover">
                  <img src={art.cover} alt={art.title[locale]} loading="lazy" />
                </div>
                <div className="article-card__body">
                  <span className="badge badge--brass" style={{ alignSelf: 'flex-start' }}>
                    {art.categoryLabel[locale]}
                  </span>
                  <h2 className="article-card__title">{art.title[locale]}</h2>
                  <p className="article-card__excerpt">{art.excerpt[locale]}</p>
                  <div className="article-card__foot">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Calendar size={12} aria-hidden="true" />
                      <span>{art.dateLabel[locale]}</span>
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Clock size={12} aria-hidden="true" />
                      <span>{art.readTime[locale]}</span>
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
