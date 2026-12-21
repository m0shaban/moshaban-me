import {
  Award,
  BadgeCheck,
  Briefcase,
  Cpu,
  GraduationCap,
  HelpCircle,
  Landmark,
  User,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { CREDENTIALS_LIST, FAQ_ITEMS, FULL_TIMELINE, getSiteCopy } from '@/data/identity';
import { Reveal } from '@/components/Motion';

const FACT_ICONS = [GraduationCap, Cpu, Landmark, Award];

export function BiographyPage() {
  const { locale } = useSite();
  const copy = getSiteCopy(locale);

  return (
    <main className="main">
      <div className="page-head">
        <span className="section-kicker">
          <User size={13} strokeWidth={1.8} aria-hidden="true" />
          <span>{copy.biography.kicker}</span>
        </span>
        <h1 className="page-title">{copy.biography.title}</h1>
        <p className="page-lede">{copy.biography.lede}</p>
      </div>

      {/* ── Concise Executive Overview ───────────────────────────────── */}
      <Reveal>
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">{copy.biography.factsTitle}</h2>
          </div>

          <div className="grid-2">
            {copy.biography.facts.map((item, idx) => {
              const Icon = FACT_ICONS[idx % FACT_ICONS.length];
              return (
                <div
                  key={item.k}
                  className="card"
                  style={{ padding: '16px 20px', flexDirection: 'row', alignItems: 'flex-start', gap: 14 }}
                >
                  <span className="icon-chip" aria-hidden="true">
                    <Icon size={16} strokeWidth={1.65} />
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-subtle)' }}>
                      {item.k}
                    </span>
                    <span style={{ fontSize: 15.5, fontWeight: 600, color: 'var(--ink)' }}>{item.v}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* ── Clean Experience & Roles ─────────────────────────────────── */}
      <Reveal>
        <section className="section">
          <div className="section-header">
            <h2 className="section-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <Briefcase size={19} strokeWidth={1.7} style={{ color: 'var(--brass)' }} aria-hidden="true" />
              <span>{copy.biography.timelineTitle}</span>
            </h2>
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
      </Reveal>

      {/* ── Selected Credentials & Executive Programs ────────────────── */}
      <Reveal>
        <section className="section">
          <div className="section-header">
            <h2 className="section-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <Award size={19} strokeWidth={1.7} style={{ color: 'var(--brass)' }} aria-hidden="true" />
              <span>{copy.biography.credentialsTitle}</span>
            </h2>
          </div>

          <div className="grid-2">
            {CREDENTIALS_LIST[locale].map((cred) => (
              <div
                key={cred}
                className="card"
                style={{ padding: '14px 18px', flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}
              >
                <BadgeCheck
                  size={17}
                  strokeWidth={1.7}
                  style={{ color: 'var(--brass)', flexShrink: 0, marginTop: 3 }}
                  aria-hidden="true"
                />
                <span style={{ fontSize: 14.5, color: 'var(--ink-secondary)', lineHeight: 1.65 }}>
                  {cred}
                </span>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* ── AEO Direct Questions & Answers ───────────────────────────── */}
      <Reveal>
        <section className="section">
          <div className="section-header">
            <h2 className="section-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <HelpCircle size={19} strokeWidth={1.7} style={{ color: 'var(--brass)' }} aria-hidden="true" />
              <span>{locale === 'ar' ? 'أسئلة شائعة وإجابات مباشرة' : 'Frequently Asked Questions'}</span>
            </h2>
          </div>

          <div className="faq-list">
            {FAQ_ITEMS[locale].map((faq) => (
              <article key={faq.q} className="faq-item">
                <h3 className="faq-item__q">{faq.q}</h3>
                <p className="faq-item__a">{faq.a}</p>
              </article>
            ))}
          </div>
        </section>
      </Reveal>
    </main>
  );
}
