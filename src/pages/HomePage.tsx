import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { getSiteCopy, IDENTITY, POLICY_PILLARS, TRUST_ENTITIES } from '@/data/identity';
import { FIELD_PHOTOS, OFFICIAL_HONORS, TV_APPEARANCES } from '@/data/media';
import { getPublishedArticles } from '@/lib/articles';

export function HomePage() {
  const { locale, navigate } = useSite();
  const copy = getSiteCopy(locale);
  const DirArrow = locale === 'ar' ? ArrowLeft : ArrowRight;

  const mediaHighlights = [
    {
      id: TV_APPEARANCES[1].id,
      src: TV_APPEARANCES[1].stillSrc!,
      title: TV_APPEARANCES[1].program[locale],
      meta: TV_APPEARANCES[1].network[locale],
    },
    {
      id: FIELD_PHOTOS[0].id,
      src: FIELD_PHOTOS[0].src,
      title: FIELD_PHOTOS[0].title[locale],
      meta: FIELD_PHOTOS[0].year,
    },
    {
      id: FIELD_PHOTOS[2].id,
      src: FIELD_PHOTOS[2].src,
      title: FIELD_PHOTOS[2].title[locale],
      meta: FIELD_PHOTOS[2].year,
    },
    {
      id: OFFICIAL_HONORS[0].id,
      src: OFFICIAL_HONORS[0].src,
      title: OFFICIAL_HONORS[0].title[locale],
      meta: OFFICIAL_HONORS[0].year,
    },
    {
      id: FIELD_PHOTOS[1].id,
      src: FIELD_PHOTOS[1].src,
      title: FIELD_PHOTOS[1].title[locale],
      meta: FIELD_PHOTOS[1].year,
    },
    {
      id: FIELD_PHOTOS[4].id,
      src: FIELD_PHOTOS[4].src,
      title: FIELD_PHOTOS[4].title[locale],
      meta: FIELD_PHOTOS[4].year,
    },
  ];

  return (
    <main className="main">
      {/* ── Statesman Hero ───────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero__content">
          <span className="section-kicker">{copy.hero.kicker}</span>
          <h1 className="hero__name">{IDENTITY.fullName[locale]}</h1>
          <p className="hero__roles">{copy.hero.roles}</p>
          <p className="hero__summary">{copy.hero.summary}</p>

          <blockquote className="hero__quote">
            <p>{copy.hero.quote}</p>
            <cite>{copy.hero.quoteCite}</cite>
          </blockquote>

          <div className="hero__actions">
            <a
              href="/biography"
              className="btn-primary"
              onClick={(e) => {
                e.preventDefault();
                navigate('/biography');
              }}
            >
              <span>{copy.hero.ctaBio}</span>
              <DirArrow size={15} />
            </a>

            <a
              href="/media"
              className="btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                navigate('/media');
              }}
            >
              <span>{copy.hero.ctaMedia}</span>
            </a>

            <a
              href="/press"
              className="btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                navigate('/press');
              }}
            >
              <span>{copy.hero.ctaPress}</span>
            </a>
          </div>
        </div>

        <figure className="portrait-frame" style={{ margin: 0 }}>
          <img
            src="/assets/gallery/ms_01.jpg"
            alt={IDENTITY.fullName[locale]}
          />
          <figcaption className="portrait-frame__caption">
            <strong>{IDENTITY.shortName[locale]}</strong>
            <span>{copy.hero.portraitSub}</span>
          </figcaption>
        </figure>
      </section>

      {/* ── Institutional Trust Ribbon ───────────────────────────────── */}
      <section className="trust-ribbon" aria-label={copy.home.trustLabel}>
        <span className="trust-ribbon__label">{copy.home.trustLabel}</span>
        <div className="trust-ribbon__items">
          {TRUST_ENTITIES[locale].map((entity) => (
            <span key={entity}>· {entity}</span>
          ))}
        </div>
      </section>

      {/* ── The 3 Integrated Dimensions (Full-Picture Synthesis) ─────── */}
      <section className="section">
        <div className="section-header">
          <div>
            <span className="section-kicker">{copy.home.dimsKicker}</span>
            <h2 className="section-title">{copy.home.dimsTitle}</h2>
          </div>
        </div>

        <div className="grid-3">
          {copy.home.dims.map((dim) => (
            <article key={dim.num} className="card">
              <span className="card__num ltr">/{dim.num}</span>
              <h3 className="card__title">{dim.title}</h3>
              <p className="card__body">{dim.body}</p>
              <a
                href={dim.to}
                className="section-more"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(dim.to);
                }}
              >
                <span>{dim.cta}</span>
                <DirArrow size={14} />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* ── Four Core Policy & Action Pillars ────────────────────────── */}
      <section className="section">
        <div className="section-header">
          <div>
            <span className="section-kicker">{copy.home.visionKicker}</span>
            <h2 className="section-title">{copy.home.visionTitle}</h2>
          </div>
          <a
            href="/vision"
            className="section-more"
            onClick={(e) => {
              e.preventDefault();
              navigate('/vision');
            }}
          >
            <span>{copy.home.visionMore}</span>
            <DirArrow size={14} />
          </a>
        </div>

        <div className="grid-2">
          {POLICY_PILLARS.map((pillar) => (
            <article key={pillar.index} className="card">
              <span className="card__num ltr">/{pillar.index}</span>
              <h3 className="card__title">{pillar.title[locale]}</h3>
              <p className="card__body">{pillar.thesis[locale]}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── Verified Media & Official Field Highlights ───────────────── */}
      <section className="section">
        <div className="section-header">
          <div>
            <span className="section-kicker">{copy.home.mediaKicker}</span>
            <h2 className="section-title">{copy.home.mediaTitle}</h2>
          </div>
          <a
            href="/media"
            className="section-more"
            onClick={(e) => {
              e.preventDefault();
              navigate('/media');
            }}
          >
            <span>{copy.home.mediaMore}</span>
            <DirArrow size={14} />
          </a>
        </div>

        <div className="grid-3">
          {mediaHighlights.map((item) => (
            <button
              key={item.id}
              type="button"
              className="media-card"
              onClick={() => navigate('/media')}
            >
              <div className="media-card__frame">
                <img src={item.src} alt={item.title} loading="lazy" />
              </div>
              <div className="media-card__body">
                <h3 className="media-card__title">{item.title}</h3>
                <span className="media-card__meta">{item.meta}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ── Recent Writing & Policy Statements ───────────────────────── */}
      <section className="section">
        <div className="section-header">
          <div>
            <span className="section-kicker">{copy.home.articlesKicker}</span>
            <h2 className="section-title">{copy.home.articlesTitle}</h2>
          </div>
          <a
            href="/articles"
            className="section-more"
            onClick={(e) => {
              e.preventDefault();
              navigate('/articles');
            }}
          >
            <span>{copy.home.articlesMore}</span>
            <DirArrow size={14} />
          </a>
        </div>

        <div className="rows">
          {getPublishedArticles()
            .slice(0, 4)
            .map((art) => (
            <a
              key={art.slug}
              href={`/articles/${art.slug}`}
              className="row"
              onClick={(e) => {
                e.preventDefault();
                navigate(`/articles/${art.slug}`);
              }}
            >
              <div className="row__main">
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                  <span className="badge badge--brass">{art.categoryLabel[locale]}</span>
                  <span className="row__title">{art.title[locale]}</span>
                </div>
                <span className="row__sub">{art.excerpt[locale]}</span>
              </div>
              <span className="row__meta">{art.dateLabel[locale]}</span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
