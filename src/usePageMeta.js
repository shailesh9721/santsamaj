import { useEffect } from "react";

// हर पेज का अपना title, description और (ज़रूरत हो तो) noindex सेट करता है
export default function usePageMeta({ title, description, noindex = false }) {
  useEffect(() => {
    document.title = title;

    const set = (name, content) => {
      let tag = document.head.querySelector(`meta[name="${name}"]`);
      if (!tag) { tag = document.createElement("meta"); tag.name = name; document.head.appendChild(tag); }
      tag.content = content;
    };
    if (description) set("description", description);
    set("robots", noindex ? "noindex, nofollow" : "index, follow");

    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.appendChild(link); }
    link.href = `https://santsamaj.in${window.location.pathname === "/" ? "/" : window.location.pathname}`;
  }, [title, description, noindex]);
}