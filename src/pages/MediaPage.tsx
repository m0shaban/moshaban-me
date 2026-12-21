import { useState } from 'react';
import { ArrowUpRight, Award, Camera, Film, Tv } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { getSiteCopy } from '@/data/identity';
import { FIELD_PHOTOS, OFFICIAL_HONORS, TV_APPEARANCES } from '@/data/media';
import { Lightbox, type LightboxEntry } from '@/components/Lightbox';
import { Reveal } from '@/components/Motion';

export function MediaPage() {
  const { locale } = useSite();
  const copy = getSiteCopy(locale);

  const [lightboxItems, setLightboxItems] = useState<LightboxEntry[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openFieldGallery = (idx: number) => {
    setLightboxItems(
      FIELD_PHOTOS.map((p) => ({
        src: p.src,
        title: p.title[locale],
        subtitle: `${p.year} · ${p.context[locale]}`,
      })),
    );
    setLightboxIndex(idx);
  };

  const openHonorsGallery = (idx: number) => {
    setLightboxItems(
      OFFICIAL_HONORS.map((h) => ({
        src: h.src,
        title: h.title[locale],
        subtitle: `${h.issuer[locale]} (${h.year}) | ${h.detail[locale]}`,
      })),
    );
    setLightboxIndex(idx);
  };

  const openTvStill = (idx: number) => {
    const stills = TV_APPEARANCES.filter((t) => t.stillSrc);
    setLightboxItems(
      stills.map((t) => ({
        src: t.stillSrc!,
        title: `${t.program[locale]} | ${t.network[locale]}`,
        subtitle: t.quote[locale],
      })),
    );
    setLightboxIndex(idx);
  };

  return (
    <main className="main">
      <div className="page-head">
        <span className="section-kicker">
          <Film size={13} strokeWidth={1.8} aria-hidden="true" />
          <span>{copy.media.kicker}</span>
        </span>
        <h1 className="page-title">{copy.media.title}</h1>
        <p className="page-lede">{copy.media.lede}</p>
      </div>

      {/* ── National TV & Radio Appearances ──────────────────────────── */}
      <Reveal>
        <section className="section">
          <div className="section-header">
            <h2 className="section-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <Tv size={19} strokeWidth={1.7} style={{ color: 'var(--brass)' }} aria-hidden="true" />
              <span>{copy.media.tvTitle}</span>
            </h2>
            <span className="mono" style={{ fontSize: 12.5, color: 'var(--ink-subtle)' }}>
              {TV_APPEARANCES.length}
            </span>
          </div>

          <div className="grid-2">
            {TV_APPEARANCES.map((tv, idx) => (
              <article key={tv.id} className="media-card">
                <div className="media-card__frame">
                  {tv.youtubeId ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${tv.youtubeId}`}
                      title={tv.program[locale]}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  ) : (
                    <button
                      type="button"
                      style={{ width: '100%', height: '100%', padding: 0 }}
                      onClick={() => openTvStill(idx)}
                      aria-label={tv.program[locale]}
                    >
                      <img src={tv.stillSrc} alt={tv.program[locale]} loading="lazy" />
                    </button>
                  )}
                </div>

                <div className="media-card__body">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 4 }}>
                    <span className="badge badge--brass">{tv.network[locale]}</span>
                    <span className="badge ltr">{tv.year}</span>
                  </div>
                  <h3 className="media-card__title">{tv.program[locale]}</h3>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--brass)' }}>
                    {tv.roleTitle[locale]}
                  </span>
                  <p className="media-card__meta" style={{ margin: '4px 0' }}>
                    {tv.summary[locale]}
                  </p>
                  <p
                    style={{
                      margin: '6px 0 0',
                      paddingInlineStart: 12,
                      borderInlineStart: '2px solid var(--brass)',
                      fontSize: 13.5,
                      color: 'var(--ink)',
                    }}
                  >
                    {tv.quote[locale]}
                  </p>
                  {tv.youtubeUrl && (
                    <div style={{ paddingTop: 8 }}>
                      <a
                        href={tv.youtubeUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="section-more"
                      >
                        <span>{copy.media.watchYoutube}</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      {/* ── Ministerial, Institutional & Youth Photography ───────────── */}
      <Reveal>
        <section className="section">
          <div className="section-header">
            <h2 className="section-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <Camera size={19} strokeWidth={1.7} style={{ color: 'var(--brass)' }} aria-hidden="true" />
              <span>{copy.media.photosTitle}</span>
            </h2>
            <span className="mono" style={{ fontSize: 12.5, color: 'var(--ink-subtle)' }}>
              {FIELD_PHOTOS.length}
            </span>
          </div>

          <div className="grid-3">
            {FIELD_PHOTOS.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                className="media-card"
                onClick={() => openFieldGallery(idx)}
              >
                <div className="media-card__frame">
                  <img src={photo.src} alt={photo.title[locale]} loading="lazy" />
                </div>
                <div className="media-card__body">
                  <span className="badge" style={{ alignSelf: 'flex-start' }}>
                    {photo.year}
                  </span>
                  <h3 className="media-card__title">{photo.title[locale]}</h3>
                  <span className="media-card__meta">{photo.context[locale]}</span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </Reveal>

      {/* ── Official Certificates & Delegation Shields ───────────────── */}
      <Reveal>
        <section className="section">
          <div className="section-header">
            <h2 className="section-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <Award size={19} strokeWidth={1.7} style={{ color: 'var(--brass)' }} aria-hidden="true" />
              <span>
                {locale === 'ar'
                  ? `الشهادات والوثائق والدروع الرسمية (${OFFICIAL_HONORS.length})`
                  : `Official Certificates, Documents & Shields (${OFFICIAL_HONORS.length})`}
              </span>
            </h2>
          </div>

          <div className="grid-2">
            {OFFICIAL_HONORS.map((honor, idx) => (
              <button
                key={honor.id}
                type="button"
                className="media-card"
                onClick={() => openHonorsGallery(idx)}
              >
                <div className="media-card__frame">
                  <img src={honor.src} alt={honor.title[locale]} loading="lazy" />
                </div>
                <div className="media-card__body">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    <span className="badge badge--brass">{honor.year}</span>
                  </div>
                  <h3 className="media-card__title">{honor.title[locale]}</h3>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-secondary)' }}>
                    {honor.issuer[locale]}
                  </span>
                  <span className="media-card__meta">{honor.detail[locale]}</span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </Reveal>

      <Lightbox
        items={lightboxItems}
        index={lightboxIndex}
        closeLabel={copy.media.close}
        onClose={() => setLightboxIndex(null)}
        onChange={setLightboxIndex}
      />
    </main>
  );
}
