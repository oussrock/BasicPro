import { useEffect, useRef } from "react";
import { getScene } from "../webgl/GLScene";

interface GLImageProps {
  src: string;
  alt: string;
  className?: string;
  radius?: number;
  eager?: boolean;
}

/**
 * A photo that WebGL redraws as a liquid surface. The real <img> stays in the
 * page for layout, SEO and screen readers, and shows whenever WebGL is off.
 */
export function GLImage({ src, alt, className = "", radius = 20, eager = false }: GLImageProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const scene = getScene();
    if (!el || !scene) return;
    return scene.add(el, src, radius);
  }, [src, radius]);

  return (
    <div ref={ref} className={`gl-img ${className}`} style={{ borderRadius: radius }}>
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" crossOrigin="anonymous" />
    </div>
  );
}
