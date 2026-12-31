import { useState, useEffect, useCallback } from 'react';

export function usePathname(): [string, (to: string) => void] {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (to.startsWith('#')) {
      const target = document.querySelector(to);
      target?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const qIdx = to.indexOf('?');
    const nextPathname = qIdx === -1 ? to : to.slice(0, qIdx) || '/';
    const currentFull = `${window.location.pathname}${window.location.search}`;

    if (currentFull !== to) {
      window.history.pushState({}, '', to);
      setPathname(nextPathname);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return [pathname, navigate];
}
