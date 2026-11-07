import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { buildMeta, applyMetaToDocument } from './meta';
import { findPage } from './pages';
import { initAnalytics, track } from '../utils/analytics';

// Keeps <head> metadata (title, description, canonical, OG, Twitter, JSON-LD, robots) in sync with the route.
export default function RouteSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    initAnalytics();
    const page = findPage(pathname);
    // Legacy pages that set their own title (e.g. LegalPage) run later; others use the registry.
    applyMetaToDocument(buildMeta(pathname));
    if (page) track('view_landing_page', { page_path: page.path, page_type: page.article ? 'article' : 'page' });
  }, [pathname]);
  return null;
}
