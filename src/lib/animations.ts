import { gsap, ScrollTrigger, SplitText, hasFinePointer } from "./motion";
import { scrollVelocity } from "./scroll";

/**
 * Every scroll and entrance animation of the page, set up inside a gsap
 * context (useGSAP) so a language switch or unmount reverts all of it.
 */
export function setupAnimations(root: HTMLElement): () => void {
  const q = <T extends Element = HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel, root);
  const cleanups: (() => void)[] = [];

  /* Scroll progress line under the nav */
  gsap.to(".progress__bar", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.3 },
  });

  /* Hero: letters rise out of a mask, then the rest follows */
  const heroTitle = root.querySelector("[data-hero-title]");
  if (heroTitle) {
    SplitText.create(heroTitle, {
      type: "words,chars",
      mask: "words",
      wordsClass: "split-word",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.chars, { yPercent: 115, rotate: 6, duration: 1.4, ease: "expo.out", stagger: 0.018, delay: 0.15 }),
    });
  }
  gsap
    .timeline({ defaults: { ease: "expo.out" }, delay: 0.15 })
    .from("[data-hero-fade]", { y: 30, autoAlpha: 0, duration: 1.2, stagger: 0.1 }, 0.45)
    .from("[data-hero-card]", { y: 60, autoAlpha: 0, duration: 1.3 }, 0.9);

  /* Headings reveal line by line */
  q("[data-split]").forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.25,
          ease: "expo.out",
          stagger: 0.09,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }),
    });
  });

  /* Generic fade-up, batched so siblings stagger */
  gsap.set("[data-reveal]", { y: 48, autoAlpha: 0 });
  ScrollTrigger.batch(q("[data-reveal]"), {
    start: "top 90%",
    once: true,
    onEnter: (els) => {
      // After an instant jump (End key, find-in-page, restored scroll) many
      // elements enter at once: show the ones already passed immediately and
      // keep the stagger of the visible ones short, so nothing waits seconds.
      const passed = els.filter((el) => el.getBoundingClientRect().bottom < 0);
      const visible = els.filter((el) => !passed.includes(el));
      gsap.set(passed, { y: 0, autoAlpha: 1, overwrite: true });
      gsap.to(visible, {
        y: 0,
        autoAlpha: 1,
        duration: 1.1,
        ease: "expo.out",
        stagger: Math.min(0.08, 0.5 / Math.max(1, visible.length)),
        overwrite: true,
      });
    },
  });

  /* Parallax: data-speed="0.15" moves at 15% of scroll */
  q("[data-speed]").forEach((el) => {
    const speed = parseFloat(el.dataset.speed ?? "0.1");
    gsap.fromTo(
      el,
      { yPercent: -speed * 100 },
      { yPercent: speed * 100, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
    );
  });

  /* Marquees: endless, pushed faster (and reversed) by scroll speed */
  q("[data-marquee]").forEach((track) => {
    const dir = track.dataset.marquee === "reverse" ? 1 : -1;
    const loop = gsap.to(track, { xPercent: 50 * dir, ease: "none", duration: 28, repeat: -1 });
    // Start far into the endless loop so scrolling up (negative timeScale)
    // can run it backwards instead of stopping at its very first frame.
    loop.totalTime(loop.duration() * 1000);
    const boost = () => {
      const v = scrollVelocity();
      loop.timeScale(gsap.utils.clamp(-6, 6, 1 + Math.abs(v) * 0.12) * (v < -0.5 ? -1 : 1));
    };
    gsap.ticker.add(boost);
    cleanups.push(() => gsap.ticker.remove(boost));
  });

  /* Counters: "200+" counts from 0 */
  q("[data-count]").forEach((el) => {
    const m = (el.dataset.count ?? "").match(/^(\d+)(.*)$/);
    if (!m) return;
    const target = parseInt(m[1], 10);
    const suffix = m[2];
    const n = { v: 0 };
    el.textContent = `0${suffix}`;
    gsap.to(n, {
      v: target,
      duration: 2,
      ease: "power3.out",
      onUpdate: () => (el.textContent = `${Math.round(n.v)}${suffix}`),
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });

  /* Services: a pinned, horizontal liquid gallery on large screens */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 1024px)", () => {
    const section = root.querySelector<HTMLElement>("[data-hscroll]");
    const track = section?.querySelector<HTMLElement>("[data-hscroll-track]");
    if (!section || !track) return;
    const distance = () => track.scrollWidth - window.innerWidth + 80;
    gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
        // Measured before every other trigger, so the ones below it include
        // the extra scroll space the pin adds.
        refreshPriority: 1,
      },
    });
  });

  /* Magnetic buttons (mouse only) */
  if (hasFinePointer()) {
    q("[data-magnetic]").forEach((el) => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.35);
        yTo((e.clientY - r.top - r.height / 2) * 0.35);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    });
  }

  return () => cleanups.forEach((fn) => fn());
}
