import { useEffect } from "react";

const SITE_TITLE = "Dany Sentiana, Full-stack Developer";

/** Sets the browser tab title; without a page name it uses the site title. */
export const usePageTitle = (page?: string) => {
  useEffect(() => {
    document.title = page ? `${page} | Dany Sentiana` : SITE_TITLE;
  }, [page]);
};
