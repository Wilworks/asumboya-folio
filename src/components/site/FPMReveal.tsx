import { useEffect, useRef } from "react";

/**
 * Shows a photo the way a Fourier ptychographic microscope builds an image:
 * it starts as one coarse low-resolution view, and tiles sharpen one by one,
 * from the centre outwards, until the full image is there.
 * Without JavaScript, or with reduced motion, the plain photo shows.
 */
export function FPMReveal({ src, alt, posY = 0.2 }: { src: string; alt: string; posY?: number }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!img || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let cancelled = false;

    const run = () => {
      if (cancelled) return;
      const w = img.clientWidth;
      const h = img.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.display = "block";
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // source crop that matches object-fit: cover; object-position: 50% posY
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(canvas.width / iw, canvas.height / ih);
      const sw = canvas.width / scale;
      const sh = canvas.height / scale;
      const sx = (iw - sw) / 2;
      const sy = (ih - sh) * posY;

      // one coarse view
      const low = document.createElement("canvas");
      low.width = 14;
      low.height = Math.max(1, Math.round((14 * canvas.height) / canvas.width));
      low.getContext("2d")!.drawImage(img, sx, sy, sw, sh, 0, 0, low.width, low.height);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(low, 0, 0, canvas.width, canvas.height);

      // tiles, centre first (bright field), then outwards (dark field)
      const cols = 6;
      const rows = Math.round((cols * canvas.height) / canvas.width);
      const tw = canvas.width / cols;
      const th = canvas.height / rows;
      const tiles: { c: number; r: number; d: number }[] = [];
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++)
          tiles.push({ c, r, d: Math.hypot(c + 0.5 - cols / 2, r + 0.5 - rows / 2) });
      tiles.sort((a, b) => a.d - b.d);

      const start = performance.now() + 250;
      const per = 1500 / tiles.length;
      let done = 0;
      const step = (t: number) => {
        if (cancelled) return;
        const target = Math.min(tiles.length, Math.floor((t - start) / per));
        ctx.imageSmoothingEnabled = true;
        for (; done < target; done++) {
          const { c, r } = tiles[done];
          ctx.drawImage(
            img,
            sx + (c * tw) / scale,
            sy + (r * th) / scale,
            tw / scale,
            th / scale,
            c * tw,
            r * th,
            tw,
            th,
          );
        }
        if (done < tiles.length) raf = requestAnimationFrame(step);
        else canvas.classList.add("done");
      };
      raf = requestAnimationFrame(step);
    };

    if (img.complete && img.naturalWidth) run();
    else img.addEventListener("load", run, { once: true });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [posY]);

  return (
    <div className="fpm">
      <img ref={imgRef} src={src} alt={alt} style={{ objectPosition: `50% ${posY * 100}%` }} />
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
