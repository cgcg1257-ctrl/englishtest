import { useEffect } from "react";

/** 페이지마다 원본 HTML의 <title>, <meta name="description">과 같은 값을 설정합니다. */
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.append(meta);
    }
    meta.content = description;
  }, [title, description]);
}
