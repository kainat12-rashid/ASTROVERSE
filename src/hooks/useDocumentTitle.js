import { useEffect } from "react";

// Sets the browser tab title to "ASTROVERSE | <page>" (or just ASTROVERSE).
export default function useDocumentTitle(page) {
  useEffect(() => {
    document.title = page ? `ASTROVERSE | ${page}` : "ASTROVERSE";
  }, [page]);
}
