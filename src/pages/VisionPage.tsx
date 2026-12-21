import { useSite } from '@/context/SiteContext';
import { getSiteCopy, POLICY_PILLARS } from '@/data/identity';

export function VisionPage() {
  const { locale } = useSite();
  const copy = getSiteCopy(locale);

  return (
    <main className="main">
      <div className="page-head">
        <span className="section-kicker">{copy.vision.kicker}</span>
        <h1 className="page-title">{copy.vision.title}</h1>
        <p className="page-lede">{copy.vision.lede}</p>
      </div>

      <section className="section">
        <div className="grid-2">
          {POLICY_PILLARS.map((pillar) => (
            <article key={pillar.index} className="card">
              <span className="card__num ltr">/{pillar.index}</span>
              <h2 className="card__title">{pillar.title[locale]}</h2>
              <p className="card__body">{pillar.thesis[locale]}</p>
              <div style={{ paddingTop: 8, borderTop: '1px solid var(--border)' }}>
                <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--brass)' }}>
                  {copy.vision.actionLabel}
                </span>
                <ul className="card__list">
                  {pillar.actions[locale].map((act) => (
                    <li key={act}>{act}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
