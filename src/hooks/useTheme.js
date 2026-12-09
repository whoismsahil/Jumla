import { useLayoutEffect } from "react";

/** Sets body[data-theme] so the level colour variables in styles.css apply. */
export function useTheme(id) {
  useLayoutEffect(() => {
    document.body.dataset.theme = id;
  }, [id]);
}
