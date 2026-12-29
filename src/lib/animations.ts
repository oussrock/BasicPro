import { gsap, ScrollTrigger, SplitText } from "./motion";

/**
 * The page's motion, kept calm on purpose: content should read first and
 * animate second. Set up inside a gsap context (useGSAP), so a language
 * switch or unmount reverts all of it.
 */
export function setupAnimations(root: HTMLElement): () => void {
  const q = <T extends Element = HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel, root);

  /* Scroll progress line under the nav */
  gsap.to(".progress__bar", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.3 },
  });

  /* Hero: the two headline lines rise in, then the rest follows */
  gsap.from(q("[data-hero-line]"), { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.12, delay: 0.1 });

  /* Rotating business type: restaurant → bureau → commerce → …
     Built as one repeating timeline so the gsap context can revert it. */
  const rotator = root.querySelector<HTMLElement>("[data-rotator]");
  const words = rotator ? gsap.utils.toArray<HTMLElement>(".rotator__word", rotator) : [];
  if (words.length > 1) {
    gsap.set(words.slice(1), { yPercent: 110, autoAlpha: 0 });
    const hold = 2.2;
    const swap = 0.7;
    const tl = gsap.timeline({ repeat: -1, delay: 1.4 });
    words.forEach((word, i) => {
      const next = words[(i + 1) % words.length];
      const at = i * (hold + swap) + hold;
      tl.to(word, { yPercent: -110, autoAlpha: 0, duration: swap, ease: "power3.inOut" }, at);
      tl.fromTo(
        next,
        { yPercent: 110, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: swap, ease: "power3.inOut", immediateRender: false },
        at,
      );
    });
    // Pause when the hero is off screen; no need to animate what nobody sees
    ScrollTrigger.create({ trigger: rotator, start: "top bottom", end: "bottom top", onToggle: (s) => (s.isActive ? tl.play() : tl.pause()) });
  }
  gsap
    .timeline({ defaults: { ease: "expo.out" }, delay: 0.35 })
    .from("[data-hero-fade]", { y: 18, autoAlpha: 0, duration: 1, stagger: 0.08 })
    .from("[data-hero-card]", { y: 24, autoAlpha: 0, duration: 1 }, 0.5);

  /* Section headings reveal line by line */
  q("[data-split]").forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 105,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        }),
    });
  });

  /* Content fades up as it enters, batched so siblings stagger */
  gsap.set("[data-reveal]", { y: 24, autoAlpha: 0 });
  ScrollTrigger.batch(q("[data-reveal]"), {
    start: "top 92%",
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
        duration: 0.9,
        ease: "power3.out",
        stagger: Math.min(0.06, 0.4 / Math.max(1, visible.length)),
        overwrite: true,
      });
    },
  });

  /* Gentle parallax: data-speed="0.05" drifts 5% against the scroll */
  q("[data-speed]").forEach((el) => {
    const speed = parseFloat(el.dataset.speed ?? "0.05");
    gsap.fromTo(
      el,
      { yPercent: -speed * 100 },
      { yPercent: speed * 100, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
    );
  });

  /* Counters: "200+" counts up from 0 */
  q("[data-count]").forEach((el) => {
    const m = (el.dataset.count ?? "").match(/^(\d+)(.*)$/);
    if (!m) return;
    const target = parseInt(m[1], 10);
    const suffix = m[2];
    const n = { v: 0 };
    el.textContent = `0${suffix}`;
    gsap.to(n, {
      v: target,
      duration: 1.8,
      ease: "power3.out",
      onUpdate: () => (el.textContent = `${Math.round(n.v)}${suffix}`),
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
    });
  });

  return () => {};
}
