import { useLayoutEffect } from "react";

/**
 * Marks <html> with the concept being shown (`data-scheme="studio"`), so its tokens, declared on
 * `:root[data-concept=…]` in tokens/concepts/, theme the whole document, the canvas behind overscroll included.
 */
export function useConcept(slug: string) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.scheme = slug;
    return () => { delete root.dataset.scheme; };
  }, [slug]);
}
