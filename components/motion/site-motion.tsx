"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect, useLayoutEffect, useRef } from "react";
import "./motion.css";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

/** Counts a metric up from zero, keeping the existing suffix span after it. */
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

const step = (index: number, ms: number, max = 5) => String(Math.min(index, max) * ms);

/**
 * Ported Elementor pages carry WordPress markup that is not edited by hand, so
 * their widgets are given the same motion attributes as the rest of the site:
 * photos wipe open, dividers draw, list items follow one another, the rest rises.
 */
function tagElementor(root: HTMLElement) {
  for (const wrap of root.querySelectorAll<HTMLElement>(".elementor .elementor-widget-wrap")) {
    const widgets = [...wrap.children].filter((child): child is HTMLElement =>
      child instanceof HTMLElement && child.classList.contains("elementor-widget") && !child.matches(".elementor-widget-shortcode"));
    widgets.forEach((widget, i) => {
      if (widget.closest("[data-reveal]") || widget.querySelector("[data-reveal]")) return;
      widget.dataset.reveal = "";
      widget.style.setProperty("--d", step(i, 90));
      if (widget.matches(".elementor-widget-image")) widget.dataset.r = "wipe";
      else if (widget.matches(".elementor-widget-divider")) widget.querySelector<HTMLElement>(".elementor-divider-separator")?.setAttribute("data-r", "draw");
      else if (widget.matches(".elementor-widget-icon-list")) widget.querySelectorAll<HTMLElement>("li").forEach((item, j) => {
        item.dataset.r = "";
        item.style.setProperty("--d", step(j, 70, 8));
      });
      else widget.dataset.r = "";
    });
  }
}

/**
 * Site-wide motion, mounted once in the root layout: smooth wheel scrolling
 * (desktop) and the scroll progress line. Each page adds <PageMotion /> for
 * its own entrances and scroll effects.
 * Without JavaScript or with reduced motion, pages are shown as they are.
 */
export function SiteMotion() {
  const progress = useRef<HTMLDivElement>(null);

  // Smooth, weighted scrolling for mouse wheels, for the whole visit. Touch keeps native scrolling.
  useEffect(() => {
    if (reducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    const navHeight = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--navigation-height")) || 86;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.09, allowNestedScroll: true, anchors: { offset: -navHeight() }, stopInertiaOnNavigate: true });
    const toTop = (event: Event) => {
      if (!(event.target as Element).closest?.("#ast-scroll-top")) return;
      if (event instanceof KeyboardEvent && event.key !== "Enter") return;
      event.preventDefault();
      event.stopImmediatePropagation();
      lenis.scrollTo(0, { duration: 1.4 });
    };
    // Dialogs (project viewer) scroll on their own; pause page scrolling while one is open.
    const dialogs = new MutationObserver(() => (document.querySelector("dialog[open]") ? lenis.stop() : lenis.start()));
    dialogs.observe(document.body, { subtree: true, attributeFilter: ["open"] });
    document.addEventListener("click", toTop, true);
    document.addEventListener("keydown", toTop, true);
    return () => {
      dialogs.disconnect();
      document.removeEventListener("click", toTop, true);
      document.removeEventListener("keydown", toTop, true);
      lenis.destroy();
    };
  }, []);

  // Progress line, kept in step with scrolling and with the page's height as it changes.
  useEffect(() => {
    if (reducedMotion()) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.current?.style.setProperty("scale", `${max > 0 ? Math.min(window.scrollY / max, 1) : 0} 1`);
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resize = new ResizeObserver(request);
    resize.observe(document.body);
    window.addEventListener("scroll", request, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", request);
    };
  }, []);

  return <div ref={progress} className="m-progress" aria-hidden="true" />;
}

/**
 * Page motion: entrances as content arrives, parallax on photos, a fading hero
 * and a word-by-word testimonial. Render it inside the page's #content element:
 * it then runs once that page has hydrated, and again on every navigation.
 * A layout effect, so content below the fold is hidden before a client navigation paints.
 */
export function PageMotion() {
  useLayoutEffect(() => {
    if (reducedMotion()) return;
    const root = document.getElementById("content");
    if (!root) return;

    tagElementor(root);
    const blocks = [...root.querySelectorAll<HTMLElement>("[data-reveal]")];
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

      for (const image of parallax) {
        const box = image.parentElement!.getBoundingClientRect();
        if (box.bottom < -100 || box.top > vh + 100) continue;
        // Never move further than the photo's spare height, so its edges stay hidden.
        const spare = Math.max(0, (image.offsetHeight - box.height) / 2);
        const offset = (box.top + box.height / 2 - vh / 2) * -Number(image.dataset.parallax);
        image.style.translate = `0 ${Math.max(-spare, Math.min(spare, offset)).toFixed(1)}px`;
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
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    update();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      root.classList.remove("motion-on");
      [...parallax, heroCopy].forEach((element) => element?.style.removeProperty("translate"));
      heroCopy?.style.removeProperty("opacity");
    };
  }, []);

  return null;
}
