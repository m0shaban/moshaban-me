import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Locale, Theme } from '@/types';

interface SiteContextValue {
  locale: Locale;
  theme: Theme;
  pathname: string;
  toggleLocale: () => void;
  toggleTheme: () => void;
  navigate: (to: string) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

function readInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'ar';
  const saved = window.localStorage.getItem('msalatmani_locale');
  return saved === 'en' || saved === 'ar' ? saved : 'ar';
}

function readInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem('msalatmani_theme');
  return saved === 'dark' || saved === 'light' ? saved : 'light';
}

function normalizePath(p: string): string {
  const cleaned = p.replace(/\/+$/, '');
  return cleaned || '/';
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(readInitialLocale);
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/',
  );

  useEffect(() => {
    document.documentElement.setAttribute('lang', locale);
    document.documentElement.setAttribute('dir', locale === 'ar' ? 'rtl' : 'ltr');
    try {
      window.localStorage.setItem('msalatmani_locale', locale);
    } catch {
      // ignore storage errors
    }
  }, [locale]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('msalatmani_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onPop = () => {
      setPathname(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

function runViewTransition(fn: () => void) {
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => unknown;
  };
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && typeof doc.startViewTransition === 'function') {
    doc.startViewTransition(fn);
  } else {
    fn();
  }
}

  const toggleLocale = useCallback(
    () => runViewTransition(() => setLocale((prev) => (prev === 'ar' ? 'en' : 'ar'))),
    [],
  );

  const toggleTheme = useCallback(
    () => runViewTransition(() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))),
    [],
  );

  const navigate = useCallback((to: string) => {
    const target = normalizePath(to);
    if (target === normalizePath(window.location.pathname)) {
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { duration: 0.8 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    runViewTransition(() => {
      window.history.pushState({}, '', target);
      setPathname(target);
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    });
  }, []);

  return (
    <SiteContext.Provider value={{ locale, theme, pathname, toggleLocale, toggleTheme, navigate }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
