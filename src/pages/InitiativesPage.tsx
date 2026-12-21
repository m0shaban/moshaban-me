import { ArrowUpRight, Building2, Code2, Cpu, Layers, Package } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { getSiteCopy, IDENTITY } from '@/data/identity';
import { DEPLOYED_SYSTEMS, OPEN_SOURCE_ASSETS } from '@/data/initiatives';
import { Reveal } from '@/components/Motion';

export function InitiativesPage() {
  const { locale, theme } = useSite();
  const copy = getSiteCopy(locale);

  const lockupSrc =
    theme === 'light'
      ? '/assets/brand/nisronix-lockup-light.svg'
      : '/assets/brand/nisronix-lockup-dark.svg';

  return (
    <main className="main">
      <div className="page-head">
        <span className="section-kicker">
          <Layers size={13} strokeWidth={1.8} aria-hidden="true" />
          <span>{copy.initiatives.kicker}</span>
        </span>
        <h1 className="page-title">{copy.initiatives.title}</h1>
        <p className="page-lede">{copy.initiatives.lede}</p>
      </div>

      {/* ── Flagship Entities ────────────────────────────────────────── */}
      <Reveal>
        <section className="section">
          <div className="section-header">
            <h2 className="section-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <Building2 size={19} strokeWidth={1.7} style={{ color: 'var(--brass)' }} aria-hidden="true" />
              <span>{copy.initiatives.flagshipsTitle}</span>
            </h2>
          </div>

          <div className="grid-2">
            <article className="card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <img src={lockupSrc} alt="Nisronix" style={{ height: 24, width: 'auto' }} />
                <span className="badge badge--brass">
                  {locale === 'ar' ? 'الذراع التكنولوجي' : 'Tech Company'}
                </span>
              </div>
              <h3 className="card__title">
                {locale === 'ar'
                  ? 'نسرونكس: هندسة البرمجيات والذكاء الاصطناعي للمؤسسات'
                  : 'Nisronix Systems: Custom Software & AI Engineering'}
              </h3>
              <p className="card__body">
                {locale === 'ar'
                  ? 'شركة هندسة برمجيات وحلول ذكاء اصطناعي تخدم الشركات والمؤسسات في مصر والخليج: تطوير البرمجيات المخصصة، ووكلاء الصوت وواتساب بالذكاء الاصطناعي بالعربية، وأتمتة أنظمة الـ ERP والعمليات، والمنصات المؤسسية المعزولة أوفلاين بالكامل، وأدوات التحقيق والتحليل الرقمي.'
                  : 'Custom software and AI engineering company serving Egypt and the GCC: bespoke enterprise platforms, Arabic AI voice and WhatsApp agents, ERP workflow automation, 100%-offline enterprise deployments, and digital forensics.'}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 6 }}>
                <a
                  href={IDENTITY.links.nisronix}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="section-more ltr"
                >
                  <span>nisronix.com</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={IDENTITY.links.nisronixGithub}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="section-more ltr"
                >
                  <span>github.com/nisronix</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </article>

            <article className="card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <img
                  src="/assets/brand/techno-egypt-logo.jpg"
                  alt="Techno Egypt"
                  style={{
                    height: 36,
                    width: 'auto',
                    borderRadius: 4,
                    objectFit: 'cover',
                  }}
                />
                <span className="badge badge--brass">
                  {locale === 'ar' ? 'مبادرة شبابية' : 'Civic Youth Initiative'}
                </span>
              </div>
              <h3 className="card__title">
                {locale === 'ar'
                  ? 'مبادرة تكنو إيجيبت (Techno Egypt)'
                  : 'Techno Egypt Initiative'}
              </h3>
              <p className="card__body">
                {locale === 'ar'
                  ? 'مبادرة شبابية أسستها لتأهيل وتمكين الشباب في التكنولوجيا والهندسة والأمن السيبراني وريادة الأعمال. نُفّذت فعالياتها بالشراكة مع IEEE Computer Society R8 و IEEE Egypt بمشاركة أكثر من 45 خبيراً دولياً ومحلياً وطلاب من أكثر من 20 جامعة مصرية، والمشاركة في هاكاثون GenZeurs وقمة الذكاء الاصطناعي مع DotPy، وعُرضت على معالي وزير الشباب والرياضة.'
                  : 'Youth initiative I founded to empower students and graduates in engineering, cybersecurity, and entrepreneurship, running flagship workshops with IEEE Computer Society R8 and IEEE Egypt (45+ experts across 20+ Egyptian universities), GenZeurs Hackathon, DotPy AI Summit, and a formal briefing with Egypt’s Minister of Youth & Sports.'}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 6 }}>
                <a
                  href={IDENTITY.links.technoEgypt}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="section-more"
                >
                  <span>{locale === 'ar' ? 'صفحة مبادرة تكنو إيجيبت' : 'Techno Egypt Page'}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </section>
      </Reveal>

      {/* ── Deployed Field & Enterprise Systems ──────────────────────── */}
      <Reveal>
        <section className="section">
          <div className="section-header">
            <h2 className="section-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <Cpu size={19} strokeWidth={1.7} style={{ color: 'var(--brass)' }} aria-hidden="true" />
              <span>{copy.initiatives.systemsTitle}</span>
            </h2>
          </div>

          <div className="rows">
            {DEPLOYED_SYSTEMS.map((sys) => (
              <div key={sys.id} className="row">
                <div className="row__main">
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                    <span className="row__title">{sys.name[locale]}</span>
                    <span className="badge badge--brass">{sys.outcome[locale]}</span>
                  </div>
                  <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink-secondary)' }}>
                    {sys.context[locale]}
                  </span>
                  <span className="row__sub">{sys.summary[locale]}</span>
                </div>
                <span className="row__meta ltr">{sys.year}</span>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* ── Open Source & Upstream Engineering Proof ─────────────────── */}
      <Reveal>
        <section className="section">
          <div className="section-header">
            <div>
              <h2 className="section-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <Code2 size={19} strokeWidth={1.7} style={{ color: 'var(--brass)' }} aria-hidden="true" />
                <span>{copy.initiatives.ossTitle}</span>
              </h2>
              <p style={{ margin: '4px 0 0', fontSize: 14, color: 'var(--ink-muted)' }}>
                {copy.initiatives.ossSub}
              </p>
            </div>
            <a
              href={IDENTITY.links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="section-more ltr"
            >
              <span>github.com/m0shaban</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="rows">
            {OPEN_SOURCE_ASSETS.map((pkg) => (
              <a
                key={pkg.id}
                href={pkg.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="row"
              >
                <div className="row__main">
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                    <Package size={15} strokeWidth={1.7} style={{ color: 'var(--brass)' }} aria-hidden="true" />
                    <span className="row__title mono ltr" style={{ fontSize: 15 }}>
                      {pkg.name}
                    </span>
                    <span className="badge badge--brass ltr">
                      {pkg.registry} · {pkg.version}
                    </span>
                  </div>
                  <span className="row__sub">{pkg.summary[locale]}</span>
                </div>
                <span className="row__meta ltr">
                  <span>GitHub / Live</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </section>
      </Reveal>
    </main>
  );
}
