import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Globe,
  Linkedin,
  Mail,
  MessageSquare,
  Newspaper,
  Youtube,
} from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { getSiteCopy, IDENTITY } from '@/data/identity';
import { Reveal } from '@/components/Motion';

export function PressPage() {
  const { locale } = useSite();
  const copy = getSiteCopy(locale);

  const [copiedBio, setCopiedBio] = useState(false);
  const [sender, setSender] = useState('');
  const [track, setTrack] = useState<string>(copy.press.tracks[0]);
  const [details, setDetails] = useState('');

  const handleCopyBio = () => {
    void navigator.clipboard?.writeText(copy.press.bioShort);
    setCopiedBio(true);
    window.setTimeout(() => setCopiedBio(false), 1600);
  };

  const formatMessage = () =>
    `From: ${sender.trim() || 'moshaban.me visitor'}\nType: ${track}\n\n${details.trim() || '-'}`;

  const handleEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[moshaban.me] ${track}`);
    const body = encodeURIComponent(formatMessage());
    window.location.href = `mailto:${IDENTITY.emailOfficial}?subject=${subject}&body=${body}`;
  };

  const handleWhatsapp = () => {
    const text = encodeURIComponent(formatMessage());
    window.open(`${IDENTITY.whatsapp}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const channels = [
    { icon: Mail, label: locale === 'ar' ? 'البريد الرسمي المباشر' : 'Direct Official Email', value: IDENTITY.emailOfficial, href: `mailto:${IDENTITY.emailOfficial}` },
    { icon: Mail, label: locale === 'ar' ? 'المكتب الإعلامي والشراكات' : 'Press & Institutional Inquiries', value: IDENTITY.emailPress, href: `mailto:${IDENTITY.emailPress}` },
    { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/msalatmani', href: IDENTITY.links.linkedin },
    { icon: Globe, label: locale === 'ar' ? 'الصفحة الرسمية على فيسبوك' : 'Official Facebook Page', value: 'facebook.com/MSAlAtmaniOfficial', href: IDENTITY.links.facebookOfficial },
    { icon: Globe, label: locale === 'ar' ? 'شركة نسرونكس' : 'Nisronix Official', value: 'nisronix.com', href: IDENTITY.links.nisronix },
    { icon: Github, label: 'GitHub', value: 'github.com/m0shaban', href: IDENTITY.links.github },
    { icon: Youtube, label: 'YouTube', value: 'youtube.com/@msalatmani', href: IDENTITY.links.youtube },
  ];

  return (
    <main className="main">
      <div className="page-head">
        <span className="section-kicker">
          <Newspaper size={13} strokeWidth={1.8} aria-hidden="true" />
          <span>{copy.press.kicker}</span>
        </span>
        <h1 className="page-title">{copy.press.title}</h1>
        <p className="page-lede">{copy.press.lede}</p>
      </div>

      {/* ── Official Press Bio & Editorial Portrait ──────────────────── */}
      <Reveal>
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">{copy.press.bioShortTitle}</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button type="button" className="ctrl-btn" onClick={handleCopyBio}>
                {copiedBio ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{copiedBio ? copy.press.copied : copy.press.copyBio}</span>
              </button>
              <a
                href="/assets/gallery/ms_01.jpg"
                download="Mohamed_Shaban_ElAtmani_Official.jpg"
                className="ctrl-btn"
              >
                <Download size={14} aria-hidden="true" />
                <span>{copy.press.downloadPortrait}</span>
              </a>
              <a
                href="/assets/brand/mohamed-editorial-portrait.jpg"
                download="Mohamed_Shaban_Editorial_Ink_Portrait.jpg"
                className="ctrl-btn"
              >
                <Download size={14} aria-hidden="true" />
                <span>{locale === 'ar' ? 'البورتريه الخطي' : 'Editorial Ink Portrait'}</span>
              </a>
              <a
                href="/assets/media/panorama-banner.jpg"
                download="Mohamed_Shaban_Media_Panorama_Banner.jpg"
                className="ctrl-btn"
              >
                <Download size={14} aria-hidden="true" />
                <span>{locale === 'ar' ? 'البانر الإعلامي العريض' : 'Media Panorama Banner'}</span>
              </a>
            </div>
          </div>

          <div className="author-card" style={{ marginTop: 0 }}>
            <img
              src="/assets/brand/mohamed-editorial-portrait.jpg"
              alt={
                locale === 'ar'
                  ? 'بورتريه خطي تحريري للمهندس محمد شعبان إبراهيم العتماني'
                  : 'Editorial ink line-art portrait of Eng. Mohamed Shaban Ibrahim El-Atmani'
              }
              className="author-card__avatar"
              style={{ width: 108, height: 108 }}
            />
            <blockquote className="press-quote" style={{ flex: 1, border: 'none', padding: '4px 16px' }}>
              {copy.press.bioShort}
            </blockquote>
          </div>

          <figure className="panorama-card" style={{ marginInline: 0, marginTop: 18 }}>
            <div className="panorama-card__frame">
              <img
                src="/assets/media/panorama-banner.jpg"
                alt={
                  locale === 'ar'
                    ? 'البانر الإعلامي الرسمي للمهندس محمد شعبان إبراهيم العتماني'
                    : 'Official media panorama banner of Eng. Mohamed Shaban Ibrahim El-Atmani'
                }
                loading="lazy"
              />
            </div>
            <figcaption className="panorama-card__bar">
              <span className="panorama-card__caption">
                {locale === 'ar'
                  ? 'غلاف إعلامي بانورامي جاهز للاستخدام الصحفي وتغطية الندوات والمؤتمرات'
                  : 'Press-ready panoramic header banner for media coverage, panels, and conference announcements'}
              </span>
              <a
                href="/assets/media/mosaic-wall.jpg"
                download="Mohamed_Shaban_Full_Mosaic_Archive.jpg"
                className="section-more"
              >
                <Download size={13} aria-hidden="true" />
                <span>{locale === 'ar' ? 'تحميل الجدارية الكاملة' : 'Download Full Mosaic'}</span>
              </a>
            </figcaption>
          </figure>
        </section>
      </Reveal>

      {/* ── Official Channels ────────────────────────────────────────── */}
      <Reveal>
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">{copy.press.channelsTitle}</h2>
          </div>

          <div className="rows">
            {channels.map((ch) => {
              const Icon = ch.icon;
              return (
                <a
                  key={ch.label}
                  href={ch.href}
                  target={ch.href.startsWith('http') ? '_blank' : undefined}
                  rel={ch.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                  className="row"
                >
                  <span className="row__title" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                    <Icon size={16} strokeWidth={1.7} style={{ color: 'var(--brass)' }} aria-hidden="true" />
                    <span>{ch.label}</span>
                  </span>
                  <span className="row__meta ltr">
                    <span>{ch.value}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* ── Structured Invitation / Partnership Form ─────────────────── */}
      <Reveal>
        <section className="section">
          <div className="section-header">
            <h2 className="section-title">{copy.press.formTitle}</h2>
          </div>

          <form className="form-stack" onSubmit={handleEmail}>
            <div className="field">
              <label htmlFor="press-name">{copy.press.name}</label>
              <input
                id="press-name"
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="press-track">{copy.press.track}</label>
              <select
                id="press-track"
                value={track}
                onChange={(e) => setTrack(e.target.value)}
              >
                {copy.press.tracks.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="press-details">{copy.press.details}</label>
              <textarea
                id="press-details"
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button type="submit" className="btn-primary">
                <Mail size={15} aria-hidden="true" />
                <span>{copy.press.sendEmail}</span>
              </button>
              <button type="button" className="btn-secondary" onClick={handleWhatsapp}>
                <MessageSquare size={15} aria-hidden="true" />
                <span>{copy.press.sendWhatsapp}</span>
              </button>
            </div>
            <p style={{ margin: 0, fontSize: 12.5, color: 'var(--ink-subtle)' }}>{copy.press.note}</p>
          </form>
        </section>
      </Reveal>
    </main>
  );
}
