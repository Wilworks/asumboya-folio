import { useEffect, useState } from "react";

/** Click any photo or figure in the page to see it full size. Esc or a click closes it. */
export function Lightbox() {
  const [img, setImg] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName !== "IMG" || !t.closest("main") || t.closest("a") || t.closest(".fpm")) return;
      const el = t as HTMLImageElement;
      setImg({ src: el.dataset.full || el.currentSrc || el.src, alt: el.alt });
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setImg(null);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = img ? "hidden" : "";
  }, [img]);

  if (!img) return null;
  return (
    <div className="lightbox" role="dialog" aria-label={img.alt} onClick={() => setImg(null)}>
      <img src={img.src} alt={img.alt} />
      {img.alt && <p>{img.alt}</p>}
      <button type="button" aria-label="Close" onClick={() => setImg(null)}>
        ×
      </button>
    </div>
  );
}
