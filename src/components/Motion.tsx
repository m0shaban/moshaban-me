import { useEffect, useState, type ReactNode, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis | null;
  }
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

/**
 * Inertial 60fps smooth scrolling (Lenis) synced lock-step to GSAP ScrollTrigger.
 * Automatically disabled when user prefers reduced motion.
 */
export function useSmoothScroll(pathname: string) {
  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) {
      window.__lenis = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.35,
    });

    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      if (window.__lenis === lenis) window.__lenis = null;
    };
  }, []);

  useEffect(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [pathname]);
}

/**
 * Master editorial GSAP ScrollTrigger choreography:
 * - Hero staggered entrance + subtle portrait scroll parallax
 * - Panorama & Mosaic scroll-linked depth parallax
 * - Batched section, card, and list-row reveals with clearProps so hover/fixed layers never break
 */
export function usePageChoreography(
  containerRef: RefObject<HTMLDivElement | null>,
  routeKey: string,
) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // 1. Hero content crisp cascade
      const heroChildren = gsap.utils.toArray<HTMLElement>('.hero__content > *', root);
      if (heroChildren.length > 0) {
        gsap.fromTo(
          heroChildren,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.52,
            stagger: 0.055,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
        );
      }

      // 2. Hero portrait frame entrance + delicate scroll parallax
      const portraitFrame = root.querySelector<HTMLElement>('.portrait-frame');
      const portraitImg = root.querySelector<HTMLElement>('.portrait-frame img');
      if (portraitFrame) {
        gsap.fromTo(
          portraitFrame,
          { opacity: 0, y: 18, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.62,
            delay: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
        );
      }
      if (portraitFrame && portraitImg) {
        gsap.fromTo(
          portraitImg,
          { yPercent: -3, scale: 1.05 },
          {
            yPercent: 5,
            scale: 1.05,
            ease: 'none',
            scrollTrigger: {
              trigger: portraitFrame,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          },
        );
      }

      // 3. Inner page header cascade
      const pageHeadItems = gsap.utils.toArray<HTMLElement>('.page-head > *', root);
      if (pageHeadItems.length > 0) {
        gsap.fromTo(
          pageHeadItems,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.46,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
        );
      }

      // 4. Scroll-linked architectural parallax on Panorama & Mosaic frames
      const panoramaImgs = gsap.utils.toArray<HTMLElement>('.panorama-card__frame img', root);
      for (const img of panoramaImgs) {
        const frame = img.closest('.panorama-card__frame');
        if (!frame) continue;
        gsap.fromTo(
          img,
          { yPercent: -4, scale: 1.05 },
          {
            yPercent: 4,
            scale: 1.01,
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );
      }

      // 5. Section headers gentle entrance
      const sectionHeaders = gsap.utils.toArray<HTMLElement>('.section-header', root);
      for (const hdr of sectionHeaders) {
        gsap.fromTo(
          hdr,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.44,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: hdr,
              start: 'top 90%',
              once: true,
            },
          },
        );
      }

      // 6. Batched GPU reveals for cards, media, articles, rows, and FAQ items
      const batchSelector =
        '.dispatch-bar, .panorama-card, .card, .media-card, .article-lead, .article-row-thumb, .article-card, .row, .faq-item, .author-card, .diagram-figure';
      const batchTargets = gsap.utils.toArray<HTMLElement>(batchSelector, root);

      if (batchTargets.length > 0) {
        // Only pre-hide elements below the fold so above-the-fold stays instant
        const belowFold = batchTargets.filter(
          (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92,
        );
        if (belowFold.length > 0) {
          gsap.set(belowFold, { opacity: 0, y: 18 });
        }

        ScrollTrigger.batch(belowFold, {
          start: 'top 92%',
          once: true,
          onEnter: (elements) => {
            gsap.to(elements, {
              opacity: 1,
              y: 0,
              duration: 0.48,
              stagger: 0.055,
              ease: 'power3.out',
              overwrite: true,
              clearProps: 'transform,opacity',
            });
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, [containerRef, routeKey]);
}

/**
 * Thin GPU-accelerated sovereign brass scroll progress bar pinned to the header hairline.
 */
export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 12) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div
        className="scroll-progress__bar"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

/**
 * Pass-through wrapper preserved for clean JSX compatibility while GSAP ScrollTrigger handles choreography.
 */
export function Reveal({
  children,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return className ? <div className={className}>{children}</div> : <>{children}</>;
}

/**
 * Retained export for article pages (unified ScrollProgressBar now covers all routes cleanly).
 */
export function ReadingProgress() {
  return null;
}
