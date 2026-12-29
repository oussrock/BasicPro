import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./motion";

let lenis: Lenis | null = null;
const NAV_OFFSET = -72;

/** Starts Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger and WebGL stay in sync. */
export function initSmoothScroll(): () => void {
  if (lenis || prefersReducedMotion()) return () => {};

  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, anchors: { offset: NAV_OFFSET } });
  lenis.on("scroll", ScrollTrigger.update);

  const raf = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(raf);
    lenis?.destroy();
    lenis = null;
  };
}

/** Scroll speed in px per frame (0 without smooth scrolling). */
export const scrollVelocity = (): number => lenis?.velocity ?? 0;

export const scrollY = (): number => lenis?.scroll ?? window.scrollY;

/* Keeping the visitor's place when the page is rebuilt (language switch). */
let anchor: { id: string; offset: number } | null = null;

const anchorBox = (section: HTMLElement): HTMLElement =>
  section.parentElement?.classList.contains("pin-spacer") ? section.parentElement : section;

/** Notes which section is at the top of the screen, and how far into it we are. */
export function rememberAnchor(): void {
  anchor = null;
  for (const s of document.querySelectorAll<HTMLElement>("main section[id]")) {
    const top = anchorBox(s).getBoundingClientRect().top;
    if (top <= 120) anchor = { id: s.id, offset: top };
  }
}

/** Scrolls back to the remembered place, instantly, once the new page is laid out. */
export function restoreAnchor(): void {
  if (!anchor) return;
  const el = document.getElementById(anchor.id);
  if (el) {
    const y = anchorBox(el).getBoundingClientRect().top + window.scrollY - anchor.offset;
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
  }
  anchor = null;
}

export function scrollToId(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: NAV_OFFSET, duration: 1.4 });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + NAV_OFFSET });
}
