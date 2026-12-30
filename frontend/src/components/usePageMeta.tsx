import { useEffect } from "react";
import { site } from "../config/environment";
export const usePageMeta = (title: string, description: string) => {
  useEffect(() => {
    document.title = title + " | " + site.name;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", document.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", description);
    document
      .querySelector('meta[property="og:url"]')
      ?.setAttribute("content", site.url + location.pathname);
  }, [title, description]);
};
