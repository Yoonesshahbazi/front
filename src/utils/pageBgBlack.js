import { useEffect } from 'react';

/** Solid black canvas — same as game detail (home, blog, game). */
export const PAGE_BG_BLACK_CLASS = 'page-bg-black';

export function usePageBgBlack() {
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    root.classList.add(PAGE_BG_BLACK_CLASS);
    body.classList.add(PAGE_BG_BLACK_CLASS);
    return () => {
      root.classList.remove(PAGE_BG_BLACK_CLASS);
      body.classList.remove(PAGE_BG_BLACK_CLASS);
    };
  }, []);
}
