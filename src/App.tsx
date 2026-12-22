import { useEffect, useRef } from 'react';
import { SiteProvider, useSite } from '@/context/SiteContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/pages/HomePage';
import { BiographyPage } from '@/pages/BiographyPage';
import { VisionPage } from '@/pages/VisionPage';
import { InitiativesPage } from '@/pages/InitiativesPage';
import { MediaPage } from '@/pages/MediaPage';
import { ArticlesPage } from '@/pages/ArticlesPage';
import { PressPage } from '@/pages/PressPage';
import { getSiteCopy, IDENTITY } from '@/data/identity';
import { usePageChoreography, useSmoothScroll } from '@/components/Motion';

function SiteRouter() {
  const { pathname, locale } = useSite();
  const copy = getSiteCopy(locale);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useSmoothScroll(pathname);
  usePageChoreography(contentRef, `${pathname}:${locale}`);

  useEffect(() => {
    const base = `${IDENTITY.fullName[locale]} | moshaban.me`;
    if (pathname === '/biography') document.title = `${copy.nav.biography} | ${base}`;
    else if (pathname === '/vision') document.title = `${copy.nav.vision} | ${base}`;
    else if (pathname === '/initiatives') document.title = `${copy.nav.initiatives} | ${base}`;
    else if (pathname === '/media') document.title = `${copy.nav.media} | ${base}`;
    else if (pathname.startsWith('/articles')) document.title = `${copy.nav.articles} | ${base}`;
    else if (pathname === '/press') document.title = `${copy.nav.press} | ${base}`;
    else document.title = base;
  }, [copy.nav, locale, pathname]);

  const renderPage = () => {
    if (pathname === '/biography') return <BiographyPage />;
    if (pathname === '/vision') return <VisionPage />;
    if (pathname === '/initiatives') return <InitiativesPage />;
    if (pathname === '/media') return <MediaPage />;
    if (pathname === '/press') return <PressPage />;
    if (pathname === '/articles') return <ArticlesPage />;
    if (pathname.startsWith('/articles/')) {
      const slug = pathname.replace(/^\/articles\//, '').replace(/\/$/, '');
      return <ArticlesPage slug={slug} />;
    }
    return <HomePage />;
  };

  return (
    <div className="shell">
      <Header />
      <div ref={contentRef} key={pathname} className="page-enter">
        {renderPage()}
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <SiteRouter />
    </SiteProvider>
  );
}
