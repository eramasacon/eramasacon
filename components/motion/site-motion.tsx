"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect, useRef } from "react";

const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

/** Counts a metric up from zero, keeping the existing "+" span after it. */
function countUp(element: HTMLElement) {
  const node = element.firstChild;
  const target = Number(element.dataset.count);
  if (!node || node.nodeType !== Node.TEXT_NODE || !target) return;
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min((now - start) / 1800, 1);
    node.nodeValue = String(Math.round(easeOut(t) * target));
    if (t < 1) requestAnimationFrame(tick);
  };
  node.nodeValue = "0";
  requestAnimationFrame(tick);
}

/**
 * Home page motion: smooth wheel scrolling (desktop), entrances as content
 * arrives, parallax on photos, a word-by-word testimonial and a progress line.
 * Without JavaScript or with reduced motion, the page is shown as is.
 */
export function HomeMotion() {
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.querySelector<HTMLElement>("[data-home]");
    if (!root) return;

    // Smooth, weighted scrolling for mouse wheels. Touch keeps native scrolling.
    const navHeight = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--navigation-height")) || 86;
    const lenis = window.matchMedia("(pointer: fine)").matches
      ? new Lenis({ autoRaf: true, lerp: 0.09, allowNestedScroll: true, anchors: { offset: -navHeight() }, stopInertiaOnNavigate: true })
      : null;
    const toTop = (event: Event) => {
      if (!lenis || !(event.target as Element).closest?.("#ast-scroll-top")) return;
      if (event instanceof KeyboardEvent && event.key !== "Enter") return;
      event.preventDefault();
      event.stopImmediatePropagation();
      lenis.scrollTo(0, { duration: 1.4 });
    };
    document.addEventListener("click", toTop, true);
    document.addEventListener("keydown", toTop, true);

    // Entrances: hide what is below the fold, then play each block once.
    const blocks = [...root.querySelectorAll<HTMLElement>("[data-reveal]")];
    const cta = root.querySelector<HTMLElement>(":scope > section:last-of-type");
    if (cta && !cta.hasAttribute("data-reveal")) { cta.dataset.reveal = "split"; blocks.push(cta); }
    root.classList.add("motion-on");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        element.classList.add("in");
        element.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
        observer.unobserve(element);
      }
    }, { rootMargin: "0px 0px -12% 0px" });
    blocks.forEach((block) => observer.observe(block));

    // Scroll-linked effects, computed once per frame.
    const parallax = [...root.querySelectorAll<HTMLElement>("[data-parallax]")];
    const heroCopy = root.querySelector<HTMLElement>("[data-hero-copy]");
    const quote = root.querySelector<HTMLElement>("[data-words]");
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - vh;
      progress.current?.style.setProperty("scale", `${max > 0 ? y / max : 0} 1`);

      for (const image of parallax) {
        const box = image.parentElement!.getBoundingClientRect();
        if (box.bottom < -100 || box.top > vh + 100) continue;
        const offset = (box.top + box.height / 2 - vh / 2) * -Number(image.dataset.parallax);
        image.style.translate = `0 ${offset.toFixed(1)}px`;
      }
      if (heroCopy && y < vh * 1.2) {
        heroCopy.style.opacity = String(Math.max(0, 1 - y / (vh * 0.65)));
        heroCopy.style.translate = `0 ${(y * -0.18).toFixed(1)}px`;
      }
      if (quote) {
        const box = quote.getBoundingClientRect();
        // 0 when the quote enters the lower part of the screen, 1 by mid-screen.
        const p = Math.min(Math.max((vh * 0.9 - box.top) / (vh * 0.55), 0), 1);
        quote.style.setProperty("--p", p.toFixed(3));
      }
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(update); };
    const offScroll = lenis?.on("scroll", request);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    update();

    return () => {
      cancelAnimationFrame(frame);
      offScroll?.();
      lenis?.destroy();
      observer.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      document.removeEventListener("click", toTop, true);
      document.removeEventListener("keydown", toTop, true);
      root.classList.remove("motion-on");
      [...parallax, heroCopy].forEach((element) => element?.style.removeProperty("translate"));
      heroCopy?.style.removeProperty("opacity");
    };
  }, []);

  return <div ref={progress} className="m-progress" aria-hidden="true" />;
}
