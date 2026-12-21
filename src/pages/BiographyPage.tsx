import { useSite } from '@/context/SiteContext';
import { CREDENTIALS_LIST, FULL_TIMELINE, getSiteCopy } from '@/data/identity';

export function BiographyPage() {
  const { locale } = useSite();
  const copy = getSiteCopy(locale);

  return (
    <main className="main">
      <div className="page-head">
        <span className="section-kicker">{copy.biography.kicker}</span>
        <h1 className="page-title">{copy.biography.title}</h1>
        <p className="page-lede">{copy.biography.lede}</p>
      </div>

      {/* ── Concise Executive Overview ───────────────────────────────── */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">{copy.biography.factsTitle}</h2>
        </div>

        <div className="grid-2">
          {copy.biography.facts.map((item) => (
            <div key={item.k} className="card" style={{ padding: '16px 20px', gap: 4 }}>
              <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-subtle)' }}>
                {item.k}
              </span>
              <span style={{ fontSize: 15.5, fontWeight: 600, color: 'var(--ink)' }}>{item.v}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Clean Experience & Roles ─────────────────────────────────── */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">{copy.biography.timelineTitle}</h2>
        </div>

        <div className="rows">
          {FULL_TIMELINE.map((item) => (
            <div key={`${item.entity.en}-${item.role.en}`} className="row">
              <div className="row__main">
                <span className="row__title">{item.role[locale]}</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--brass)' }}>
                  {item.entity[locale]}
                </span>
                <span className="row__sub">{item.summary[locale]}</span>
              </div>
              <span className="row__meta">{item.period}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Selected Credentials & Executive Programs ────────────────── */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">{copy.biography.credentialsTitle}</h2>
        </div>

        <div className="grid-2">
          {CREDENTIALS_LIST[locale].map((cred) => (
            <div key={cred} className="card" style={{ padding: '14px 18px' }}>
              <span style={{ fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                {cred}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
