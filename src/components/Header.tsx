import { useEffect, useState } from 'react';
import { Languages, Moon, Sun } from 'lucide-react';
import { useSite } from '@/context/SiteContext';
import { getSiteCopy, IDENTITY } from '@/data/identity';
import { BrandMonogram } from '@/components/BrandMonogram';
import { ScrollProgressBar } from '@/components/Motion';

const NAV_ITEMS = [
  { path: '/', key: 'home' as const },
  { path: '/biography', key: 'biography' as const },
  { path: '/vision', key: 'vision' as const },
  { path: '/initiatives', key: 'initiatives' as const },
  { path: '/media', key: 'media' as const },
  { path: '/articles', key: 'articles' as const },
  { path: '/press', key: 'press' as const },
];

export function Header() {
  const { locale, theme, pathname, navigate, toggleLocale, toggleTheme } = useSite();
  const copy = getSiteCopy(locale);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    if (path === '/articles') return pathname.startsWith('/articles');
    return pathname === path;
  };

  return (
    <>
      <div className="top-accent" aria-hidden="true" />
      <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="header__inner">
          <a
            href="/"
            className="identity-mark"
            aria-label={IDENTITY.displayName[locale]}
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
          >
            <span className="identity-mark__monogram" aria-hidden="true">
              <BrandMonogram size={34} />
            </span>
            <span className="identity-mark__divider" aria-hidden="true" />
            <span className="identity-mark__signature-wrap">
              <span className="identity-mark__signature">{IDENTITY.displayName[locale]}</span>
              <svg
                className="identity-mark__flourish"
                viewBox="0 0 120 8"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 5.5 C 34 1.5, 84 1.5, 118 4.5"
                  fill="none"
                  stroke="var(--brass)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeOpacity="0.72"
                />
              </svg>
            </span>
          </a>

          <nav className="nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.path}
                href={item.path}
                className={`nav__link${isActive(item.path) ? ' is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.path);
                }}
              >
                {copy.nav[item.key]}
              </a>
            ))}
          </nav>

          <div className="controls">
            <button
              type="button"
              className="ctrl-btn"
              onClick={toggleLocale}
              aria-label="Switch language"
            >
              <Languages size={14} strokeWidth={1.7} aria-hidden="true" />
              <span>{locale === 'ar' ? 'EN' : 'عربي'}</span>
            </button>
            <button
              type="button"
              className="ctrl-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={theme === 'light' ? 'الوضع الداكن' : 'الوضع النهاري'}
            >
              {theme === 'light' ? (
                <Moon size={15} strokeWidth={1.7} aria-hidden="true" />
              ) : (
                <Sun size={15} strokeWidth={1.7} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <nav className="mobile-nav" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.path}
              href={item.path}
              className={`nav__link${isActive(item.path) ? ' is-active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(item.path);
              }}
            >
              {copy.nav[item.key]}
            </a>
          ))}
        </nav>

        <ScrollProgressBar />
      </header>
    </>
  );
}
