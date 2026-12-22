import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  Clock,
  Code2,
  Compass,
  Film,
  Globe2,
  GraduationCap,
  Landmark,
  Mail,
  MapPin,
  Maximize2,
  ShieldCheck,
  Tv,
  User,
  Workflow,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { getSiteCopy, IDENTITY, POLICY_PILLARS } from '@/data/identity';
import { FIELD_PHOTOS, OFFICIAL_HONORS, TV_APPEARANCES } from '@/data/media';
import { getPublishedArticles } from '@/lib/articles';
import { Reveal } from '@/components/Motion';
import { Lightbox, type LightboxEntry } from '@/components/Lightbox';
import { TiltGlass } from '@/components/TiltGlass';
import { QuoteAudioPlayer } from '@/components/QuoteAudioPlayer';

const DIM_ICONS = [Landmark, Building2, Code2];
const PILLAR_ICONS = [ShieldCheck, Workflow, GraduationCap, Globe2];

export function HomePage() {
  const { locale, navigate } = useSite();
  const copy = getSiteCopy(locale);
  const DirArrow = locale === 'ar' ? ArrowLeft : ArrowRight;
  const publishedArticles = getPublishedArticles();
  const latestArticle = publishedArticles[0];
  const [bannerLightboxIdx, setBannerLightboxIdx] = useState<number | null>(null);

  const bannerSlides: LightboxEntry[] = [
    {
      src: '/assets/media/panorama-banner.jpg',
      title:
        locale === 'ar'
          ? 'بانوراما المسيرة الإعلامية والميدانية'
          : 'Media, Ministerial & Field Highlights Panorama',
      subtitle:
        locale === 'ar'
          ? 'لقاءات القنوات المصرية، والفعاليات مع وزارة الشباب والرياضة، والتكريمات، وندوات تأهيل الشباب.'
          : 'Egyptian TV interviews, Ministry of Youth briefings, official honors, and youth leadership sessions.',
    },
    {
      src: '/assets/media/mosaic-wall.jpg',
      title:
        locale === 'ar'
          ? 'الجدارية الشاملة للمحطات والتكريمات'
          : 'Full Career & Public Engagements Mosaic',
      subtitle:
        locale === 'ar'
          ? 'تجميعة موثقة للظهور الإعلامي، والفعاليات الوزارية، والهاكاثونات، والوفود الدولية، والشهادات.'
          : 'Verified mosaic of national broadcasts, ministerial sessions, hackathons, regional delegations, and honors.',
    },
  ];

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
      {/* ── Editorial Hero ───────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-aura" aria-hidden="true" />
        <div className="hero__content">
          <span className="section-kicker">
            <MapPin size={13} strokeWidth={1.8} aria-hidden="true" />
            <span>{copy.hero.kicker}</span>
          </span>
          <h1 className="hero__name">{IDENTITY.displayName[locale]}</h1>
          <p className="hero__roles">{copy.hero.roles}</p>
          <p className="hero__summary">{copy.hero.summary}</p>

          <blockquote className="hero__quote">
            <p>{copy.hero.quote}</p>
            <div className="hero__quote-foot">
              <cite>{copy.hero.quoteCite}</cite>
              <QuoteAudioPlayer
                src="/assets/audio/masr-elmostaqbal-quote.mp3"
                locale={locale}
              />
            </div>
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
              <User size={15} strokeWidth={1.7} aria-hidden="true" />
              <span>{copy.hero.ctaBio}</span>
              <DirArrow size={15} aria-hidden="true" />
            </a>

            <a
              href="/media"
              className="btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                navigate('/media');
              }}
            >
              <Tv size={15} strokeWidth={1.7} aria-hidden="true" />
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
              <Mail size={15} strokeWidth={1.7} aria-hidden="true" />
              <span>{copy.hero.ctaPress}</span>
            </a>
          </div>
        </div>

        <TiltGlass maxTilt={4.5} className="portrait-tilt">
          <figure className="portrait-frame" style={{ margin: 0 }}>
            <div className="portrait-frame__media">
              <img
                src="/assets/gallery/ms_01.jpg"
                alt={IDENTITY.fullName[locale]}
              />
            </div>
            <figcaption className="portrait-frame__caption">
              <strong>{IDENTITY.shortName[locale]}</strong>
              <span>{copy.hero.portraitSub}</span>
            </figcaption>
          </figure>
        </TiltGlass>
      </section>

      {/* ── Featured Dispatch Strip (Latest Essay) ───────────────────── */}
      {latestArticle && (
        <Reveal delay={60}>
          <a
            href={`/articles/${latestArticle.slug}`}
            className="dispatch-bar"
            onClick={(e) => {
              e.preventDefault();
              navigate(`/articles/${latestArticle.slug}`);
            }}
          >
            <div className="dispatch-bar__main">
              <span className="badge badge--brass" style={{ gap: 6 }}>
                <BookOpen size={12} strokeWidth={1.8} aria-hidden="true" />
                <span>{copy.home.dispatchLabel}</span>
              </span>
              <span className="dispatch-bar__title">{latestArticle.title[locale]}</span>
            </div>
            <span className="dispatch-bar__meta">
              <Clock size={13} strokeWidth={1.7} aria-hidden="true" />
              <span>{latestArticle.readTime[locale]}</span>
              <DirArrow size={14} aria-hidden="true" />
            </span>
          </a>
        </Reveal>
      )}

      {/* ── Visual Career & Media Panorama Strip ─────────────────────── */}
      <Reveal delay={90}>
        <figure className="panorama-card" style={{ marginInline: 0 }}>
          <button
            type="button"
            className="panorama-card__btn"
            onClick={() => setBannerLightboxIdx(0)}
            aria-label={
              locale === 'ar'
                ? 'فتح بانوراما المسيرة الإعلامية والميدانية بالحجم الكامل'
                : 'Open media and field panorama in full size'
            }
          >
            <div className="panorama-card__frame">
              <img
                src="/assets/media/panorama-banner.jpg"
                alt={
                  locale === 'ar'
                    ? 'بانوراما المسيرة الإعلامية والميدانية للمهندس محمد شعبان إبراهيم العتماني'
                    : 'Media and field engagements panorama of Eng. Mohamed Shaban Ibrahim El-Atmani'
                }
                loading="lazy"
              />
              <span className="panorama-card__zoom">
                <Maximize2 size={13} strokeWidth={1.8} aria-hidden="true" />
                <span>{locale === 'ar' ? 'عرض الجدارية كاملة' : 'Expand Panorama'}</span>
              </span>
            </div>
          </button>
          <figcaption className="panorama-card__bar">
            <span className="panorama-card__caption">
              {locale === 'ar'
                ? 'بانوراما موثقة: لقاءات تلفزيونية، وفعاليات وزارية، وتكريمات، وندوات شبابية'
                : 'Verified Panorama: National broadcasts, ministerial briefings, honors & youth sessions'}
            </span>
            <a
              href="/media"
              className="section-more"
              onClick={(e) => {
                e.preventDefault();
                navigate('/media');
              }}
            >
              <span>{copy.home.mediaMore}</span>
              <DirArrow size={14} aria-hidden="true" />
            </a>
          </figcaption>
        </figure>
      </Reveal>

      {/* ── The 3 Integrated Dimensions ──────────────────────────────── */}
      <Reveal>
        <section className="section">
          <div className="section-header">
            <div>
              <span className="section-kicker">
                <Compass size={13} strokeWidth={1.8} aria-hidden="true" />
                <span>{copy.home.dimsKicker}</span>
              </span>
              <h2 className="section-title">{copy.home.dimsTitle}</h2>
            </div>
          </div>

          <div className="grid-3">
            {copy.home.dims.map((dim, idx) => {
              const Icon = DIM_ICONS[idx % DIM_ICONS.length];
              return (
                <Reveal key={dim.num} delay={idx * 70}>
                  <TiltGlass maxTilt={3} style={{ height: '100%' }}>
                    <article className="card" style={{ height: '100%' }}>
                      <div className="card__head-row">
                        <span className="icon-chip" aria-hidden="true">
                          <Icon size={17} strokeWidth={1.65} />
                        </span>
                        <span className="card__num ltr">/{dim.num}</span>
                      </div>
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
                        <DirArrow size={14} aria-hidden="true" />
                      </a>
                    </article>
                  </TiltGlass>
                </Reveal>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* ── Four Core Vision Pillars ─────────────────────────────────── */}
      <Reveal>
        <section className="section">
          <div className="section-header">
            <div>
              <span className="section-kicker">
                <ShieldCheck size={13} strokeWidth={1.8} aria-hidden="true" />
                <span>{copy.home.visionKicker}</span>
              </span>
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
              <DirArrow size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="grid-2">
            {POLICY_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <Reveal key={pillar.index} delay={(idx % 2) * 70}>
                  <TiltGlass maxTilt={2.8} style={{ height: '100%' }}>
                    <article className="card" style={{ height: '100%' }}>
                      <div className="card__head-row">
                        <span className="icon-chip" aria-hidden="true">
                          <Icon size={17} strokeWidth={1.65} />
                        </span>
                        <span className="card__num ltr">/{pillar.index}</span>
                      </div>
                      <h3 className="card__title">{pillar.title[locale]}</h3>
                      <p className="card__body">{pillar.thesis[locale]}</p>
                    </article>
                  </TiltGlass>
                </Reveal>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* ── Verified Media & Official Field Highlights ───────────────── */}
      <Reveal>
        <section className="section">
          <div className="section-header">
            <div>
              <span className="section-kicker">
                <Film size={13} strokeWidth={1.8} aria-hidden="true" />
                <span>{copy.home.mediaKicker}</span>
              </span>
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
              <DirArrow size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="grid-3">
            {mediaHighlights.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 3) * 60}>
                <button
                  type="button"
                  className="media-card"
                  style={{ width: '100%', height: '100%' }}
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
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>

      {/* ── Recent Writing ───────────────────────────────────────────── */}
      <Reveal>
        <section className="section">
          <div className="section-header">
            <div>
              <span className="section-kicker">
                <BookOpen size={13} strokeWidth={1.8} aria-hidden="true" />
                <span>{copy.home.articlesKicker}</span>
              </span>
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
              <DirArrow size={14} aria-hidden="true" />
            </a>
          </div>

          {publishedArticles[0] && (
            <TiltGlass maxTilt={2.2} style={{ marginBottom: 'var(--space-4)' }}>
              <a
                href={`/articles/${publishedArticles[0].slug}`}
                className="article-lead"
                style={{ marginBottom: 0 }}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/articles/${publishedArticles[0].slug}`);
                }}
              >
                <div className="article-lead__media">
                  <img
                    src={publishedArticles[0].cover}
                    alt={publishedArticles[0].title[locale]}
                    loading="lazy"
                  />
                </div>
                <div className="article-lead__body">
                  <span className="badge badge--brass" style={{ alignSelf: 'flex-start' }}>
                    {publishedArticles[0].categoryLabel[locale]}
                  </span>
                  <h3 className="article-lead__title">{publishedArticles[0].title[locale]}</h3>
                  <p className="article-lead__excerpt">{publishedArticles[0].excerpt[locale]}</p>
                  <div className="article-card__foot" style={{ marginTop: 8 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Calendar size={13} strokeWidth={1.7} aria-hidden="true" />
                      <span>{publishedArticles[0].dateLabel[locale]}</span>
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--brass)', fontWeight: 600 }}>
                      <Clock size={13} strokeWidth={1.7} aria-hidden="true" />
                      <span>{publishedArticles[0].readTime[locale]}</span>
                      <DirArrow size={14} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </a>
            </TiltGlass>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {publishedArticles.slice(1, 4).map((art) => (
              <a
                key={art.slug}
                href={`/articles/${art.slug}`}
                className="article-row-thumb"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/articles/${art.slug}`);
                }}
              >
                <img
                  src={art.cover}
                  alt={art.title[locale]}
                  className="article-row-thumb__img"
                  loading="lazy"
                />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                    <span className="badge badge--brass">{art.categoryLabel[locale]}</span>
                    <span style={{ fontSize: 12.5, color: 'var(--ink-subtle)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Calendar size={12} aria-hidden="true" />
                      <span>{art.dateLabel[locale]}</span>
                    </span>
                    <span style={{ fontSize: 12.5, color: 'var(--ink-subtle)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={12} aria-hidden="true" />
                      <span>{art.readTime[locale]}</span>
                    </span>
                  </div>
                  <h3 className="article-card__title">{art.title[locale]}</h3>
                  <p className="article-card__excerpt" style={{ flex: 'none' }}>{art.excerpt[locale]}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
      </Reveal>
      <Lightbox
        items={bannerSlides}
        index={bannerLightboxIdx}
        closeLabel={copy.media.close}
        onClose={() => setBannerLightboxIdx(null)}
        onChange={setBannerLightboxIdx}
      />
    </main>
  );
}
