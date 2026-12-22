import { Rss } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { getSiteCopy, IDENTITY } from '@/data/identity';
import { BrandMonogram } from '@/components/BrandMonogram';

export function Footer() {
  const { locale } = useSite();
  const copy = getSiteCopy(locale);

  const links = [
    { label: 'nisronix.com', href: IDENTITY.links.nisronix },
    { label: 'LinkedIn', href: IDENTITY.links.linkedin },
    { label: 'Facebook', href: IDENTITY.links.facebookOfficial },
    { label: 'GitHub', href: IDENTITY.links.github },
    { label: 'YouTube', href: IDENTITY.links.youtube },
    { label: 'PyPI', href: IDENTITY.links.pypi },
    { label: IDENTITY.emailOfficial, href: `mailto:${IDENTITY.emailOfficial}` },
  ];

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          <BrandMonogram size={24} />
          <span>{copy.footer.rights}</span>
        </div>
        <div className="footer__links ltr">
          {links.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noreferrer noopener' : undefined}
            >
              {item.label}
            </a>
          ))}
          <a
            href="/rss.xml"
            target="_blank"
            rel="noreferrer noopener"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
          >
            <Rss size={12} aria-hidden="true" />
            <span>RSS</span>
          </a>
          <a href="/llms.txt" target="_blank" rel="noreferrer noopener">
            llms.txt
          </a>
        </div>
      </div>
    </footer>
  );
}
