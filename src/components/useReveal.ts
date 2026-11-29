import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Animație de apariție la scroll pentru elementele cu clasa .reveal */
export function useReveal() {
  const loc = useLocation();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal:not(.shown)'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('shown'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('shown'); io.unobserve(en.target); } }),
      { rootMargin: '0px 0px -40px 0px' },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  });
  useEffect(() => { window.scrollTo(0, 0); }, [loc.pathname]);
}
