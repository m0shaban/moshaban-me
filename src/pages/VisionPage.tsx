import { Compass, Globe2, GraduationCap, ShieldCheck, Workflow } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { getSiteCopy, POLICY_PILLARS } from '@/data/identity';
import { Reveal } from '@/components/Motion';

const PILLAR_ICONS = [ShieldCheck, Workflow, GraduationCap, Globe2];

export function VisionPage() {
  const { locale } = useSite();
  const copy = getSiteCopy(locale);

  return (
    <main className="main">
      <div className="page-head">
        <span className="section-kicker">
          <Compass size={13} strokeWidth={1.8} aria-hidden="true" />
          <span>{copy.vision.kicker}</span>
        </span>
        <h1 className="page-title">{copy.vision.title}</h1>
        <p className="page-lede">{copy.vision.lede}</p>
      </div>

      <section className="section">
        <div className="grid-2">
          {POLICY_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <Reveal key={pillar.index} delay={(idx % 2) * 70}>
                <article className="card" style={{ height: '100%' }}>
                  <div className="card__head-row">
                    <span className="icon-chip" aria-hidden="true">
                      <Icon size={17} strokeWidth={1.65} />
                    </span>
                    <span className="card__num ltr">/{pillar.index}</span>
                  </div>
                  <h2 className="card__title">{pillar.title[locale]}</h2>
                  <p className="card__body">{pillar.thesis[locale]}</p>
                  <div style={{ paddingTop: 10, borderTop: '1px solid var(--border)' }}>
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
              </Reveal>
            );
          })}
        </div>
      </section>
    </main>
  );
}
