"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect, useLayoutEffect, useRef } from "react";
import "./motion.css";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const step = (index: number, ms: number, max = 3) => String(Math.min(index, max) * ms);

/**
 * Ported Elementor pages carry WordPress markup that is not edited by hand, so
 * their widgets are given the same motion attributes as the rest of the site:
 * each widget fades up, a beat after the one before it.
 */
function tagElementor(root: HTMLElement) {
  for (const wrap of root.querySelectorAll<HTMLElement>(".elementor .elementor-widget-wrap")) {
    const widgets = [...wrap.children].filter((child): child is HTMLElement =>
      child instanceof HTMLElement && child.classList.contains("elementor-widget") && !child.matches(".elementor-widget-shortcode"));
    widgets.forEach((widget, i) => {
      if (widget.closest("[data-reveal]") || widget.querySelector("[data-reveal]")) return;
      widget.dataset.reveal = "";
      widget.style.setProperty("--d", step(i, 90));
      widget.dataset.r = widget.matches(".elementor-widget-image") ? "wipe" : "";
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
 * Page motion: each block fades up once as it scrolls into view. Render it
 * inside the page's #content element: it then runs once that page has
 * hydrated, and again on every navigation. A layout effect, so content below
 * the fold is hidden before a client navigation paints.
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
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    blocks.forEach((block) => observer.observe(block));

    return () => {
      observer.disconnect();
      root.classList.remove("motion-on");
    };
  }, []);

  return null;
}
