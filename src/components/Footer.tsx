import { useSite } from '@/context/SiteContext';
import { getSiteCopy, IDENTITY } from '@/data/identity';

export function Footer() {
  const { locale } = useSite();
  const copy = getSiteCopy(locale);

  const links = [
    { label: 'nisronix.com', href: IDENTITY.links.nisronix },
    { label: 'LinkedIn', href: IDENTITY.links.linkedin },
    { label: 'GitHub', href: IDENTITY.links.github },
    { label: 'YouTube', href: IDENTITY.links.youtube },
    { label: 'PyPI', href: IDENTITY.links.pypi },
    { label: IDENTITY.emailOfficial, href: `mailto:${IDENTITY.emailOfficial}` },
  ];

  return (
    <footer className="footer">
      <div className="footer__inner">
        <span>{copy.footer.rights}</span>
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
        </div>
      </div>
    </footer>
  );
}
