import { useCallback, useEffect, useState } from 'react';
import { isValidTrackId, TrackId } from '../config/audioConfig';

export type AppRoute =
  | { view: 'home' }
  | { view: 'transcript'; id: TrackId }
  | { view: 'summary' };

function parsePathname(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/summary') {
    return { view: 'summary' };
  }
  if (clean.startsWith('/transcript/')) {
    const rawId = decodeURIComponent(clean.slice('/transcript/'.length));
    if (isValidTrackId(rawId)) {
      return { view: 'transcript', id: rawId };
    }
  }
  return { view: 'home' };
}

export function useRouter() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parsePathname(window.location.pathname) : { view: 'home' }
  );

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parsePathname(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((path: string) => {
    const targetRoute = parsePathname(path);
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setRoute(targetRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goBack = useCallback(() => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      window.history.back();
    } else {
      navigate('/');
    }
  }, [navigate]);

  return { route, navigate, goBack };
}
