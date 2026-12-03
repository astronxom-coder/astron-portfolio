import { useEffect } from 'react';
import { buildCanonicalUrl } from '@/lib/seo';

interface DocumentMetaOptions {
  title: string;
  description: string;
  pathname?: string;
}

export function useDocumentMeta({ title, description, pathname = '/' }: DocumentMetaOptions): void {
  useEffect(() => {
    document.title = title;

    const setMetaContent = (selector: string, content: string) => {
      const element = document.querySelector<HTMLMetaElement>(selector);
      if (element) {
        element.setAttribute('content', content);
      }
    };

    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[name="twitter:title"]', title);
    setMetaContent('meta[name="twitter:description"]', description);

    const canonicalUrl = buildCanonicalUrl(pathname);
    setMetaContent('meta[property="og:url"]', canonicalUrl);

    const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    }
  }, [title, description, pathname]);
}
